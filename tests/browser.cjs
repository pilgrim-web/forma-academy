const {visible,config}=require('./settings.cjs');
const {chromium, webkit, devices} = require('playwright');
const fs=require('node:fs'), http=require('node:http'), assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const courses=['math','physics','economy','philosophy','music','communication','biology'];
const server=http.createServer((req,res)=>{
  const file=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
  const mime={js:'text/javascript',html:'text/html',css:'text/css',svg:'image/svg+xml',webp:'image/webp'};
  if(!/^(?:subjects\/[a-z]+\/)?[a-z-]+\.(js|html|css|svg|webp)$/.test(file)||!fs.existsSync(file)) return res.writeHead(404).end();
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Type',mime[file.split('.')[1]]+';charset=utf-8');
  res.end(fs.readFileSync(file));
});
(async()=>{
  const engine=process.argv[2]==='webkit'?webkit:chromium;
  const b=await engine.launch({executablePath:process.env.BROWSER_PATH});
  try {
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    const base='http://127.0.0.1:'+server.address().port+'/';
    const reports=[];
    const c=await b.newContext(process.env.TABLET ? devices['Galaxy Tab S9'] : {}), p=await c.newPage(), errors=[];
    c.setDefaultTimeout(6000);
    c.on('weberror',e=>errors.push(String(e.error())));
    const checkWidth=async label=>{
      const excess=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
      if(excess>1)errors.push(label+' overflow '+excess);
    };
    for(const page of ['index','support',...courses]){
      await p.goto(base+page+'.html');
      await p.locator('h1').first().waitFor();
      const course=courses.includes(page);
      if(page!=='support'){
        await p.click('.course-switch summary');
        assert.equal(await p.locator('.course-switch a:visible').count(),visible.length);
        await p.keyboard.press('Escape');
        assert.equal(await p.locator('.course-switch details[open]').count(),0);
      }
      for(const width of (process.env.TABLET ? [800,1280] : [320,390,1280])){
        await p.setViewportSize({width,height:840});
        if(!course && page!=="index") await checkWidth(page+width);
        else for(const [index,lang] of ['en','ko','es','zh-Hans'].entries()){
          await p.locator('header select').selectOption({index});
          assert.equal((await p.locator('html').getAttribute('lang')).split('-')[0],lang.split('-')[0]);
          await checkWidth(page+width+lang);
        }
      }
      if(process.env.SHOTS && ['index','philosophy'].includes(page))await p.screenshot({path:process.env.SHOTS+'/'+page+'.png'});
      if(!course)continue;
      await p.locator('header select').selectOption({index:1});
      if(page==='math')assert.equal(await p.title().then(x=>x.includes('Forma Academy')),true);
      if (process.env.ALL_LESSONS && ['math','physics','economy'].includes(page)) {
        const checked=await p.evaluate(course=>{
          const names=new Set();
          const record=()=>names.add(document.querySelector('h1').textContent);
          if(course==='math')topics.forEach((_,i)=>{visit(i,false);record()});
          if(course==='physics')content.forEach(x=>{pick(x,false);record()});
          if(course==='economy'){economyWeeks.forEach(w=>{navigate(w.number,'lesson',false);record()});navigate(1,'lesson',false);}
          return [course==='math'?topics.length:course==='physics'?content.length:economyWeeks.length,names.size];
        },page);
        console.log('lesson render',page,checked);
        assert.equal(checked[0],{math:156,physics:38,economy:18}[page]);
      }
      if(process.env.ALL_LESSONS&&courses.indexOf(page)>=3){
        await p.setViewportSize({width:320,height:840});
        const rows=await p.evaluate(()=>{
          const out=[];
          for(let l=0;l<4;l++){
            const lang=document.querySelector('#language');
            lang.selectedIndex=l;lang.dispatchEvent(new Event('change'));
            for(let n=1;n<=108;n++){
              const sel=document.querySelector('#year');
              if((n-1)%12===0){sel.selectedIndex=(n-1)/12;sel.onchange();}
              else document.querySelector('#next-unit').click();
              const read=s=>document.querySelector(s).textContent;
              const q=[...document.querySelectorAll('#questions label')].map(x=>x.textContent);
              const goals=['#grade-goal','#unit-goal','#goal'].map(read);
              if(goals.some(x=>!x.trim())||new Set(goals).size!==3)throw Error('objectives '+n);
              const row=[read('h1'),goals.join(' / '),[read('#explanation'),read('#scene'),document.querySelector('#model').dataset.material||'',read('#prompt'),read('#depth')].join(' '),...q,read('#criteria')];
              if(activity.key==='biology'){
                if(!read('#depth')||document.querySelectorAll('#checks fieldset').length!==2)throw Error('biology '+n);
                document.querySelector('#journal-tab').click();
                if(document.documentElement.scrollWidth>innerWidth+1)throw Error('depth width '+n);
                document.querySelector('#review-tab').click();
                for(const group of document.querySelectorAll('#checks fieldset')){
                  group.querySelector('[data-choice="1"]').click();
                  const error=group.querySelector('output').textContent;
                  group.querySelector('[data-choice="0"]').click();
                  const ok=group.querySelector('output').textContent;
                  if(!error||!ok||ok===error||/undefined|NaN/.test(ok+error))throw Error('feedback '+n);
                  row[6]+=' · '+group.querySelector('legend').textContent+' → '+group.querySelector('[data-choice="0"]').textContent+' · '+ok;
                  if(new Set([...group.querySelectorAll('button')].map(b=>b.textContent)).size!==2)throw Error('choices '+n);
                  if(document.documentElement.scrollWidth>innerWidth+1)throw Error('quiz width '+n);
                }
              }
              if(location.hash!=='#unit-'+n||q.length!==3||row.some(x=>!x.trim()||/undefined|NaN/.test(x)))throw Error(n+' '+l);
              if(document.documentElement.scrollWidth>innerWidth+1)throw Error('overflow '+n+' '+l);
              if(document.querySelector('#lessons .on span').textContent!==String((n-1)%12+1).padStart(2,'0'))throw Error('number '+n);
              if(document.querySelector('main').textContent.includes('차시'))throw Error('number label');
              out.push(row);
            }
          }
          return out;
        });
        assert.equal(rows.length,432);
        if(process.env.LOGDIR)fs.writeFileSync(process.env.LOGDIR+'/'+page+'.json',JSON.stringify(rows));
        console.log('opened',page,rows.length);
        await p.goto(base+page+'.html#unit-1');
        await p.locator('#language').selectOption({index:1});
      }
      if(page==='physics'||page==='economy'){
        await p.goto(base+(page==='physics'?'physics.html#lesson-speed':'economy.html#week-1'));
        await p.locator('.inquiry-check:not(#retrieval):not(#application) summary').click();
      }
      if(page==='math'){
        await p.goto(base+'math.html#lesson-7');
        await p.click('.menu6 [data-tab="0"]');
        await p.locator('#explore svg').first().waitFor();
        assert(await p.locator('#explore svg *').count()>0);
        await p.click('.menu6 [data-tab="2"]');
        await p.locator('.inquiry-check:not(#retrieval):not(#application) summary').click();
        await p.click('.menu6 [data-tab="4"]');
        await p.locator('#start').click();
        const cell=p.locator('.cell').first();
        assert.match(await cell.innerText(),/더 큰 근/);
        assert.equal(await cell.locator('input').getAttribute('aria-describedby'),'worksheet-question-0');
      }
      if(page==='philosophy'&&!process.env.PIN_ONLY){
        await p.goto(base+'philosophy.html#unit-13');
        const plus=p.locator('.share button').nth(1);
        if(process.env.TABLET) await plus.tap(); else await plus.click();
        await p.click('#to-journal');
        await p.fill('#answer-0','private');
        await p.focus('#answer-1');
        await p.fill('#answer-0','private revised');
        await p.click('#summary',{trial:true});
        const [report]=await Promise.all([p.waitForEvent('download'),p.click('#summary')]);
        const data=fs.readFileSync(await report.path(),'utf8');
        assert(!data.includes('private'));
        assert.equal(JSON.parse(data).responses[0],'revised');
        const teacher=await b.newPage();
        await teacher.goto(pathToFileURL('teacher/review.html').href);
        await teacher.setInputFiles('#files',[{name:'ok.json',mimeType:'application/json',buffer:Buffer.from(data)},{name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{}')}]);
        await teacher.locator('#items section').nth(1).waitFor();
        assert.match(await teacher.innerText('#items'),/수정/);
        assert.match(await teacher.innerText('#items'),/읽을 수 없는/);
        await teacher.close();
        await p.reload();
        assert.equal(await p.inputValue('#answer-0'),'private revised');
        assert.equal(await p.locator('.share output').first().textContent(),'6 + 1 = 7');
      }
      if(page==='music'){
        await p.locator('.beats button').first().click();
        await p.locator('#model > button').first().click();
        await p.waitForSelector('#model > button:enabled');
      }
      if(!process.env.PIN_ONLY){
        const [d]=await Promise.all([p.waitForEvent('download'),p.click('#progress-export, #summary')]);
        const buffer=fs.readFileSync(await d.path());
        const report=JSON.parse(buffer);
        assert.equal(report.course,page);
        assert(!buffer.toString().includes('private'));
        reports.push({name:d.suggestedFilename(),mimeType:'application/json',buffer});
      }
      if(page==='biology')await p.locator('#sprout').count().then(n=>assert.equal(n,1));
      if(page==='biology')assert.equal(await p.locator('#model svg path').count(),3);
      await p.click('#pin-course');
      await p.waitForSelector('#pin-course:enabled');
      const status=await p.innerText('#download-status');
      console.log(page,status,errors.slice(0,2));
      assert.match(status,/KB/);
      if(process.env.PIN_ONLY)continue;
      const [d]=await Promise.all([p.waitForEvent('download'),p.click('#download')]);
      const path=(await d.path())+'.html';
      await d.saveAs(path);
      if(process.env.OUTPUT) await d.saveAs(process.env.OUTPUT+'/'+page+'.html');
      const f=await b.newPage({serviceWorkers:"block"});
      await f.goto(pathToFileURL(path).href);
      await f.locator('h1').first().waitFor();
      await f.locator('header select').selectOption({index:2});
      assert.equal(await f.locator('html').getAttribute('lang'),'es');
      await f.close();console.log('file OK', page);
    }
    if(reports.length){
      const teacher=await b.newPage();
      await teacher.goto(pathToFileURL('teacher/review.html').href);
      await teacher.setInputFiles('#files',reports);
      await teacher.locator('#items input').nth(6).waitFor({timeout:5000});
      assert.equal(await teacher.locator('#items input').count(),7);
      assert(!(await teacher.innerText('#items')).includes('undefined'));
      await teacher.close();
    }
    // Disconnect the origin. Playwright's WebKit offline emulation can block
    // navigation before the worker has a chance to respond.
    if(engine===webkit) {
      server.close();
      server.closeAllConnections();
    } else await c.setOffline(true);
    for(const name of visible){
      const q=await c.newPage();
      await q.goto(base+name+'.html?offline=1');
      await q.locator('h1').first().waitFor();
      const saved=await q.locator('html').getAttribute('data-standalone');
      if (!saved) console.log('diagnostic',await q.title(), await q.evaluate(async()=>[navigator.serviceWorker.controller?.scriptURL,await caches.keys(),location.href]));
      assert.equal(saved,'true');
      if(name==='philosophy'&&!process.env.PIN_ONLY)assert.equal(await q.inputValue('#answer-0'),'private revised');
      await q.close();console.log('offline OK',name);
    }
    const normal=await c.newPage();
    await normal.goto(base+visible[0]+'.html');
    assert.equal(await normal.locator('html').getAttribute('data-standalone'),'true');
    await normal.close();
    await p.goto(base);
    assert.equal(await p.locator('li a').count(),visible.length);
    assert.deepEqual(errors,[]);
    console.log('PASS',engine.name());
  } finally {await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
