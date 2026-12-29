const {visible,config}=require('./settings.cjs');
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
  const p=await browser.newPage({hasTouch:true});
  p.setDefaultTimeout(4000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL('index.html').href);
  const shot=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'.png'});};
  await p.selectOption('#home-language','ko');
  assert.equal(await p.locator('.learn-guide h2').count(),4);
  assert.equal(await p.locator('.course-card').count(),visible.length);
  assert.equal(await p.locator('.course-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),3);
  for(const desc of await p.locator('.course-heading p').allTextContents())assert.equal(desc.split(/[.?!]/).length,4);
  await shot('home');
  await p.locator('#courses').scrollIntoViewIfNeeded();await shot('grid');
  for(const [i,key] of ['math','physics','economy','philosophy','communication','music','biology'].entries()){
    await p.setViewportSize({width:i%2?320:1280,height:820});
    if(!visible.includes(key))continue;
    await p.tap('.course-switch summary');
    if(key==='physics')await shot('menu');
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await p.tap('.course-switch a[data-course="'+key+'"]');
    await p.waitForURL('**/'+key+'.html*');
    await p.waitForSelector('.course-switch [aria-current="page"][data-course="'+key+'"]',{state:'attached'});
    if(i<3)continue;
    await p.setViewportSize({width:1280,height:820});
    await p.click('#bands button:nth-child(2)');
    await p.click('#lessons button:nth-child(3)');
    assert(p.url().endsWith('#unit-39'));
    if(i===3)await shot('lesson');
    await p.click('#large');
    await p.click('#to-journal');
    await p.fill('#answer-0','first');
    await p.focus('#answer-1');await p.fill('#answer-0','edited');
    await p.selectOption('#language','2');
    assert.equal(await p.inputValue('#answer-0'),'edited');
    await p.click('#to-review');
    assert.match(await p.innerText('#comparison'),/first[\s\S]*edited/);
    if(key==='biology'){
      assert(await p.isVisible('#checks'));
      for(const group of await p.locator('#checks fieldset').all()){
        await group.locator('[data-choice="1"]').click();
        const msg=await group.locator('output').innerText();
        await group.locator('[data-choice="0"]').click();
        assert.notEqual(await group.locator('output').innerText(),msg);
      }
      await p.selectOption('#language','1');
      assert.equal(await p.locator('#checks button[aria-pressed=true]').count(),2);
      await shot('bio-review');
      await p.click('#criteria summary');
    }
    await p.click('#criteria button');assert(await p.isVisible('#answer-0'));
    await p.setViewportSize({width:320,height:800});
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await p.emulateMedia({media:'print'});
    await p.waitForSelector('#questions .print-copy');assert(!await p.isVisible('#lessons'));
    await p.emulateMedia({media:'screen'});
    await p.selectOption('#language','1');
  }
  assert.deepEqual(errors,[]);console.log('PASS course links, cards, grade, journal, revision, print layout');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
