const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.BROWSER_PATH});
  try{
    const p=await b.newPage({viewport:{width:375,height:800}});
    p.setDefaultTimeout(5500);
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    await p.context().setOffline(true);
    await p.goto(pathToFileURL(process.env.READER_FILE||'philosophy.html').href+'#unit-37');
    for(const l of ['0','2','3','1']){
      await p.selectOption('#language',l);
      const tasks=new Set();
      for(const n of (l==='1'?Array.from({length:108},(_,i)=>i+1):[1,13,32,37,58,67,73,95,108])){
        await p.selectOption('#year',String(1+12*Math.floor((n-1)/12)));
        await p.locator('#lessons button').nth((n-1)%12).click();
        assert.equal(await p.locator('#phil-study summary').count(),2);
        assert.equal(await p.locator('#phil-study select').count(),0);
        if(l==='1'){
          const task=await p.textContent('.phil-task');
          assert(task && !tasks.has(task));
          tasks.add(task);
          assert.equal(await p.textContent('#phil-lab blockquote'),task);
        }
        assert.equal(await p.locator('#phil-lab textarea').count(),5);
        assert.equal(await p.locator('#phil-growth select').count(),7);
        await p.evaluate(()=>document.querySelectorAll('.phil-tools details').forEach(node=>node.open=true));
        for(const i of [1,2,0]){
          const width=await p.evaluate(i=>{
            document.querySelectorAll('.menu6 [aria-controls]')[i].click();
            return document.documentElement.scrollWidth-innerWidth;
          },i);
          assert(width<2,[l,n,i,width].join('/'));
        }
      }
    }
    await p.click('#reading-open');await p.keyboard.press('ArrowRight');await p.keyboard.press('Escape');
    await p.locator('#phil-quick button').first().click();
    await p.fill('#journal-note-0','PRIVATE note');
    await p.fill('#answer-1','PRIVATE draft');
    await p.locator('#phil-quick button').last().click();
    await p.selectOption('#growth-2','2');
    await p.reload();
    assert.equal(await p.inputValue('#journal-note-0'),'PRIVATE note');
    assert.equal(await p.inputValue('#growth-2'),'2');
    const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#summary')]);
    const bytes=fs.readFileSync(await dl.path());
    assert(!bytes.toString().includes('PRIVATE'));
    const summary=JSON.parse(bytes);
    assert.deepEqual(summary.units.find(x=>x.id===108).growth,{pages:2,notes:1,skills:[-1,-1,2,-1,-1,-1,-1]});
    await p.selectOption('#profile','B');
    assert.equal(await p.inputValue('#journal-note-0'),'');
    await p.selectOption('#profile','A');
    assert.equal(await p.inputValue('#journal-note-0'),'PRIVATE note');
    await p.goto(pathToFileURL('teacher/review.html').href);
    await p.setInputFiles('#files',{name:'progress.json',mimeType:'application/json',buffer:bytes});
    await p.waitForSelector('#items small');
    assert.match(await p.innerText('#items'),/논리 스스로 가능/);
    assert.deepEqual(errors,[]);
    console.log('PASS studio, 4 languages, grades 4–12, private notes, profiles, teacher import');
  } finally {await b.close();}
})();
