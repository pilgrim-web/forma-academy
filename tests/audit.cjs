const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert/strict'),{pathToFileURL}=require('url');
const out=process.env.LOGDIR;
const url=(c,root='.')=>pathToFileURL(root+'/'+c+'.html').href;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const p=await b.newPage();p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 for(const c of ['math','physics','economy','philosophy','communication','music','biology']){
   for(const root of [process.env.BASELINE,'.']){
     if(!root)continue;
     const times=[];
     for(let j=0;j<5;j++){
       await p.goto(url(c,root));
       times.push(await p.evaluate(async()=>{
         await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
         return performance.getEntriesByName('first-contentful-paint')[0]?.startTime||performance.now();
       }));
     }
     const bytes=await p.evaluate(()=>[...document.querySelectorAll('link[rel=stylesheet],script[src]')].map(x=>x.getAttribute('src')||x.getAttribute('href')));
     console.log(c,root==='.'?'after':'before',[...bytes,c+'.html'].reduce((s,x)=>s+fs.statSync(root+'/'+x).size,0),times.sort((a,b)=>a-b)[2]);
   }
   if(!['math','physics','economy'].includes(c))continue;
   const result=await p.evaluate(c=>{
     const rows=[],issues=[];
     for(let l=0;l<4;l++){
       const lang=document.querySelector('header select');lang.selectedIndex=l;lang.dispatchEvent(new Event('change',{bubbles:true}));
       const check=(n,tab)=>{
         const text=document.querySelector('main')?.textContent||document.body.textContent;
         if(/\b(undefined|NaN)\b/.test(text))issues.push([n,l,tab]);
       };
       if(c==='math')topics.forEach(([title,goal],j)=>{
         visit(j,false);
         document.querySelectorAll('.menu6 [data-tab]').forEach(x=>{x.click();check(j,x.dataset.tab);});
         if(l!==1)return;
         const [[q,a,s],[other]]=pack8(j,1,2,21);
         const tip=chapters[j]?.tips?.[0]?.[1];
         rows.push([j,T(tracks[year(j)]),T(title),T(goal),j>=8&&j<84?T(words[j-8][0]):T(tracks[year(j)]),q,tip?T(tip):'풀이의 계산 순서를 바꾸면 같은 결과가 나올까?',s,other,'math.js #'+j]);
       });
       if(c==='physics')content.forEach((x,j)=>{
         pick(x,false);for(let t=0;t<5;t++){changeTab(t);check(j,t);}
         if(l===1)rows.push([x[0][1],localized(levels[+x[0][0]]),localized(x[1]),localized(x[2]),modelAssumption(modelType(x)),localized(x[3]),localized(x[6]),localized(x[4])+' → '+localized(x[5])+' · '+result(examples(x)[0]),questionLine(examples(x)[1]),x[0][3]]);
       });
       if(c==='economy')economyWeeks.forEach((w,j)=>{
         for(const t of Object.keys(sections)){navigate(j+1,t,false);check(j,t);
           if(!j&&t==='reader'&&document.querySelectorAll('.harvest-table tbody tr').length<2)throw Error('harvest '+l);
           if(!j&&t==='assessment'&&!document.querySelector('#lesson-content').textContent.includes('64'))throw Error('marginal '+l);}
         if(l!==1)return;
         const a=economyTranslations[j],ko=x=>x.split('|')[0],title=ko(a.title);
         const wrong=ko(a.choices[(w.quiz.answer+1)%a.choices.length]);
         rows.push([j+1+'A','12 · '+(j+1)+'주',title+' · '+ko(a.case),ko(a.question),w.branch,ko(a.reading),wrong,ko(a.choices[w.quiz.answer])+' · '+w.rubric,ko(a.write),w.sources[0][0]]);
         rows.push([j+1+'B','12 · '+(j+1)+'주',title+' · 자료 적용',ko(a.quiz),ko(a.case),ko(a.lab),wrong,ko(a.solution),w.exp.problem,w.sources[0][0]]);
       });
     }
     return {rows,issues};
   },c);
   if(c==='math'){
     const count=await p.evaluate(()=>{
       let count=0;
       for(let j=0;j<156;j++)for(let level=1;level<=4;level++){
         for(const [raw,answer,,sign] of pack8(j,level,4,2026)){
           if(!Number.isFinite(answer))throw Error(j+' '+raw);
           count++;
           const q=raw.replaceAll('−','-').replaceAll(' ','');
           const lin=x=>{
             if(!x.includes('x'))return [0,+x];
             const [m,k]=x.split('x');return [m==='-'?-1:+(m||1),+(k||0)];
           };
           if(j<2){
             const [[a,b],[c,d]]=q.split(/[=<>]/).map(lin);
             if((d-b)/(a-c)!==answer||j===1&&((sign==='<')!==((a>c)===q.includes('<'))))throw Error(raw);
           }
           if(j===2){
             const [x,y,z,w]=q.match(/-?\d+/g).map(Number);
             if((w-y)/(z-x)!==answer)throw Error(raw);
           }
           if(j===7){
             let large;
             if(level===1)large=Math.max(...q.match(/x[+-]\d+/g).map(x=>-Number(x.slice(1))));
             else {
               const [coef,k]=lin(q.split('=')[0].slice(2));
               large=(-coef+Math.sqrt(coef**2-4*k))/2;
             }
             if(large!==answer)throw Error(raw);
           }
         }
       }
       return count;
     });
     console.log('finite answers',count,'independent solutions',64);
   }
   console.log(c,result.rows.length,'issues',result.issues.length);
   fs.writeFileSync(out+'/'+c+'.json',JSON.stringify(result));
 }
 assert.deepEqual(errors,[]);
 await p.goto(url('philosophy')+'#unit-1');
 await p.evaluate(()=>{
   localStorage.clear();
   localStorage.setItem('forma-inquiry-v1-philosophy',JSON.stringify({answers:['old','',''],shares:[2,2,2,2]}));
 });
 await p.reload();
 const read=()=>p.inputValue('#answer-0');
 assert.equal(await read(),'');
 for(const n of [12,13,36,37,72,73,108,0,109,1]){
   await p.goto(url('philosophy')+'#unit-'+n);
   await p.waitForFunction(n=>+document.querySelector('#unit-progress').dataset.unit===(n===0||n>108?108:n),n);
   assert.equal(await read(),n===13?'old':'');
 }
 await p.goto(url('philosophy')+'#unit-13');
 await p.waitForSelector('.share');
 await p.click('#journal-tab');await p.fill('#answer-0','draft A');await p.focus('#answer-1');
 await p.selectOption('#language','2');assert.equal(await read(),'draft A');
 await p.focus('#next-unit');await p.keyboard.press('Enter');
 await p.goBack();await p.waitForSelector('.share');assert.equal(await read(),'draft A');
 await p.goForward();await p.waitForFunction(()=>!document.querySelector('.share'));
 const download=async id=>{
   const [file]=await Promise.all([p.waitForEvent('download'),p.click('#'+id)]);
   return fs.readFileSync(await file.path());
 };
 const backup=await download('backup');
 const restore=async(data,accept)=>{
   if(accept!=null)p.once('dialog',d=>accept?d.accept():d.dismiss());
   await p.setInputFiles('#restore',{name:'input.json',mimeType:'application/json',buffer:data});
   await p.waitForTimeout(100);
 };
 await p.selectOption('#profile','B');
 await p.click('#journal-tab');await p.fill('#answer-0','draft B');await p.focus('#answer-1');
 await restore(backup);assert.equal(await read(),'draft B');
 await p.reload();assert.equal(await read(),'draft B');
 await p.selectOption('#profile','A');await p.click('#journal-tab');await p.fill('#answer-0','keep');
 for(const data of [Buffer.from('{'),Buffer.from(JSON.stringify({...JSON.parse(backup),format:'future'})),Buffer.from(JSON.stringify({...JSON.parse(backup),course:'music'}))]){
   await restore(data);assert.equal(await read(),'keep');
 }
 await restore(backup,false);assert.equal(await read(),'keep');
 for(let j=0;j<2;j++){await restore(backup,true);assert.equal(await read(),'');}
 await p.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')};});
 await p.click('#journal-tab');await p.fill('#answer-0','unsaved');await p.click('#next-unit');
 assert.equal(await read(),'unsaved');assert((await download('backup')).includes('unsaved'));
 assert(await p.innerText('#notice'));
 console.log('PASS migration, history, keyboard, profiles, restore, quota');
 await p.close();
 const q=await b.newPage();q.setDefaultTimeout(3500);
 await q.goto(url('physics')+'#lesson-speed');
 await q.focus('#control');await q.keyboard.press('ArrowRight');
 assert.equal(await q.inputValue('#control'),await q.innerText('#setting'));
 await q.click('[data-tab="4"]');
 await q.fill('#response','-9999');await q.click('#answer-form button');
 const msg=await q.innerText('#feedback');
 await q.fill('#response',await q.evaluate(()=>String(problems[index].answer)));await q.click('#answer-form button');
 assert.notEqual(await q.innerText('#feedback'),msg);
 await q.goto(url('economy')+'#week-3-assessment');await q.fill('#draft','synthetic');await q.reload();
 assert.equal(await q.inputValue('#draft'),'synthetic');
 console.log('PASS physics retry, economy persistence');
 await q.goto(url('music',process.env.STUDENT)+'#unit-6');
 await q.evaluate(()=>{
   window.signals=[];
   const orig=AudioContext.prototype.createOscillator;
   AudioContext.prototype.createOscillator=function(){
     const o=orig.call(this),start=o.start;
     o.start=function(at){signals.push({at,now:o.context.currentTime});start.call(o,at);};
     return o;
   };
   const gain=AudioParam.prototype.setValueAtTime;
   window.gains=[];
   AudioParam.prototype.setValueAtTime=function(v,at){gains.push(v);return gain.call(this,v,at);};
 });
 for(const unit of [6,7]){
   await q.goto(url('music',process.env.STUDENT)+'#unit-'+unit);
   await q.waitForFunction(u=>+document.querySelector('#unit-progress').dataset.unit===u,unit);
   const data=[];
   for(const btn of await q.locator('#model p button').all()){
     await q.evaluate(()=>{signals=[];gains=[];});
     await btn.click();
     await q.waitForFunction(()=>signals.length>=2);
     assert(await btn.isDisabled());
     data.push(await q.evaluate(()=>[signals[1].at-signals[0].at,gains[0]]));
     await q.click('#model > button');
     assert(await btn.isEnabled());
   }
   assert.equal(data.length,2);
   if(unit===6)assert(data[0][0]>data[1][0]);
   else assert(data[0][1]<data[1][1]);
   console.log('audio',unit,data);
 }
 await q.goto(url('teacher/review'));
 const examples=['A','B'].map(x=>process.env.STUDENT+'/../teacher/'+x+'.json');
 await q.setInputFiles('#files',examples);
 await q.locator('#items input').nth(1).fill('feedback B');
 await q.reload();await q.setInputFiles('#files',examples.reverse());
 assert.equal(await q.locator('#items input').first().inputValue(),'feedback B');
 console.log('PASS offline audio and teacher notes');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
