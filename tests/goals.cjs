const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs');
const url=(key,n)=>pathToFileURL(key+'.html').href+'#unit-'+n;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:880}});
  page.setDefaultTimeout(5000);
  const capture=async name=>{if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+name+'.png'});};
  await page.goto(pathToFileURL('index.html').href);
  const size=selector=>page.locator(selector).first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  assert(await size('.learn-guide p')>=18);
  assert(await size('.learn-guide h2')>=20);
  await page.locator('.learn-guide').evaluate(el=>el.scrollIntoView());
  await capture('guide');
  await page.goto(url('philosophy',39));
  await page.evaluate(()=>{
    const k='forma-inquiry-v2.1-philosophy-A',b=JSON.parse(localStorage.getItem(k));
    delete b.edition;
    b.rows[39].first[0]='old first';b.rows[39].answers[0]='old revised';
    localStorage.setItem(k,JSON.stringify(b));
  });
  await page.reload();
  assert.match(await page.innerText('#scene'),/사진/);
  assert.match(await page.innerText('#unit-goal'),/동의/);
  await page.click('#journal-tab');
  assert.equal(await page.inputValue('#answer-0'),'');
  await page.click('#questions details:first-child summary');
  assert.match(await page.innerText('#questions'),/코딩 대회[\s\S]*old first[\s\S]*old revised/);
  await page.fill('#answer-0','new response');
  await page.reload();assert.equal(await page.inputValue('#answer-0'),'new response');
  assert.match(await page.textContent('#questions'),/old revised/);
  const source=fs.readFileSync('authoring/philosophy-upper.txt','utf8').trim().split('\n').slice(1);
  const seminarQuestions=new Set();
  for(let grade=7;grade<=12;grade++){
    await page.selectOption('#year',String(1+(grade-4)*12));
    for(let i=0;i<12;i++){
      const j=(grade>=10?24:0)+2*i;
      assert((await page.innerText('#scene')).startsWith(source[j+1].split('|')[1]));
      assert((await page.innerText('h1')).startsWith(source[j].split('|')[1].split(' · ')[0]));
      const question=await page.textContent('#model strong');
      assert(question && (await page.textContent('label[for="answer-1"]')).includes(question));
      assert.equal(await page.locator('#model > p').count(),2);
      assert(await page.textContent('#model details p'));
      seminarQuestions.add(question);
      if(i<11)await page.click('#next-unit');
    }
  }
  assert.equal(seminarQuestions.size,72);
  await page.goto(url('philosophy',2));
  await page.waitForFunction(()=>document.querySelector('#scene').textContent.includes('화분'));
  await capture('evidence');
  await page.goto(url('biology',1));
  assert.equal(await page.innerText('#journal-tab'),'심화 탐구');
  await page.click('#to-journal');
  await page.locator('#depth').evaluate(el=>el.scrollIntoView({block:'center'}));
  await capture('depth');
  await page.click('#to-review');
  await page.locator('#checks fieldset').first().locator('[data-choice="0"]').click();
  await page.reload();await page.click('#review-tab');
  assert.match(await page.locator('#checks output').first().innerText(),/맞았어요/);
  await page.click('#next-unit');await page.click('#review-tab');
  assert.equal(await page.locator('#checks [aria-pressed=true]').count(),0);
  console.log('PASS guide font sizes, 72 philosophy case mappings, legacy and revised answers, biology check persistence');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
