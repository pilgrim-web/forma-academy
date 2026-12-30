const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const p=await browser.newPage();p.setDefaultTimeout(2500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 for(const [subject,grade,unit,correct] of [['biology',4,2,1],['communication',8,51,0],['biology',9,72,1]]){
  const key=subject+'-'+grade;
  await p.goto(pathToFileURL(subject+'.html').href+'#unit-'+unit);
  assert(await p.isVisible('#pilot'),key);
  const url=await p.locator('#pilot').evaluate(a=>a.href);
  assert(url.endsWith(key));
  if(subject==='biology'){
   await p.goto(pathToFileURL('curriculum.html').href+'#'+key);
   assert.equal(await p.locator('#pilot').evaluate(a=>a.href),url);
  }
  await p.goto(url);
  await p.setViewportSize({width:320,height:800});
  await p.check('#keep');
  const btn=name=>p.getByRole('button',{name,exact:true}).click();
  await p.locator('.actions button').nth(1-correct).click();
  assert(await p.locator('article .primary').isDisabled());
  await p.locator('.actions button').nth(correct).click();await btn('첫 과제 시작');
  for(let i=0;i<3;i++){
   if(i===2){
    if(grade===9)await p.clock.setFixedTime(new Date(Date.now()+8*86400000));
    await p.locator('nav button').nth(3).click();
    await btn(grade===9?'확인 시작':'미리 연습하기');
   }
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(subject==='communication'){
    await btn('발표 연습 시작');await btn('초기화');assert.equal(await p.innerText('[role=timer]'),'60초');
   }
   await btn('답 남기고 예시 비교');
   if(!i){await p.fill('textarea','초안');await btn('힌트 보기')}
   await p.fill('textarea','내 답 '+i);await btn('답 남기고 예시 비교');
   const answers={4:[[5,1],[6,0],[3,2]],8:[[1,2],[0,1],[2,0]],9:[[2,0],[0,2],[3,1]]};
   const probes=p.locator('article .probe');
   const enter=async vals=>{
    for(const [j,v] of vals.entries()){
     const a=probes.nth(j);
     if(await a.evaluate(el=>el.tagName==='SELECT'))await a.selectOption(String(v));
     else await a.fill(String(v));
    }
    await btn('근거 확인하기');
   };
   await enter(answers[grade][i].map(v=>(v+1)%3));
   assert.equal(await p.locator('.comparison').count(),0);
   await enter(answers[grade][i]);
   if(subject==='communication')assert((await p.innerText('article')).includes('추가로 확인한 사실'));
   for(const s of await p.locator('article select').all())await s.selectOption('일부 확인');
   await p.fill('textarea','내 답 '+i);await btn('자기점검 마치기');
   assert(await p.isVisible('article [role=alert]'));
   await p.fill('textarea','수정 '+i);await btn('자기점검 마치기');
   if(!i)await btn('새 문제 →');
  }
  await btn('내 기록');await p.reload();
  const text=await p.innerText('article');
  for(const s of ['초안','도움을 받은 답','독립 응답','내 답 0','수정 2',grade===9?'7일 뒤 확인':'미리 연습'])assert(text.includes(s),s);
  await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
  assert((await p.textContent('#record')).includes('내 답 1'));
  await p.uncheck('#keep');await p.reload();assert(await p.isVisible('.actions'));
  console.log(key,'PASS');
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})()
