const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const page=await browser.newPage();
 page.setDefaultTimeout(4000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const url=file=>pathToFileURL(file).href;
 await page.goto(url('index.html'));
 await page.click('#curriculum-entry');
 await page.waitForSelector('nav button[aria-pressed=true]');
 const counts=await page.evaluate(()=>{
  const counts={courses:0,activities:0,lessons:0};
  const find=s=>document.querySelector(s);
  function type(s,value){
   const input=find(s);input.value=value;input.dispatchEvent(new Event('input'));input.dispatchEvent(new Event('change'));
  }
  for(const b of document.querySelectorAll('nav button')){
   b.click();
   for(const opt of [...find('#grade').options]){
    type('#grade',opt.value);counts.courses++;
    if(b.dataset.id!=='economy'){
     if(find('#investigate').hidden)throw Error('missing investigation');
     find('#investigate').click();
     if(!find('article h2').textContent.startsWith('개념'))throw Error('missing concept');
    }
    find('#steps button:last-child').click();
    if(find('form')||!find('#award').hidden)throw Error('early final');
    const len=find('#steps').childElementCount;
    for(let i=0;i<len;i++){
     find('#steps').children[i].click();counts.activities++;
     counts.lessons+=document.querySelectorAll('.resource').length;
     if(find('form').checkValidity())throw Error('empty');
     for(const c of document.querySelectorAll('.resource input'))c.click();
     type('form select','스스로 응답');
     if(find('textarea[form]'))type('textarea[form]','자료 관찰');
     type('form textarea','첫 풀이');
     find('form > button').click();
     if(i===0){
      find('form > button:last-child').click();type('textarea','다시 도전');find('form > button').click();
      if(!find('form').textContent.includes('해설 후 재연습'))throw Error('retry');
     }
     type('textarea','검토');for(const tick of document.querySelectorAll('form input'))tick.click();find('form > button').click();
     if(find('#award').hidden!==(i<len-1))throw Error('gate '+location.hash);
    }
   }
  }
  return counts;
 });
 console.log(counts);assert.deepEqual(counts,{courses:42,activities:280,lessons:338});
 await page.fill('#name','예시 학습자');
 await page.evaluate(()=>{window.print=()=>{}});
 await page.click('#print');
 const pdf=await page.pdf({format:'A4'});
 assert.equal((pdf.toString('latin1').match(/\/Type \/Page\b/g)||[]).length,1);
 await page.click('#worksheet');
 const sheets=await page.pdf({format:'A4'});
 assert((sheets.toString('latin1').match(/\/Type \/Page\b/g)||[]).length>=6);
 assert(await page.evaluate(()=>{
  const content=document.querySelector('#record').innerText;
  return content.includes('풀이를 비교한 뒤')&&!content.includes('다시 도전')&&!content.includes(academyCourses.economy.courses['12'].steps.at(-1).rubric);
 }));
 await page.click('#report');
 await page.pdf({format:'A4'});
 assert((await page.locator('#record').textContent()).includes('해설 후 재연습'));
 await page.setViewportSize({width:375,height:812});
 for(const [file,g] of [['math.html#lesson-69','8'],['biology.html#unit-105','12'],['physics.html#lesson-dynamics','11'],['economy.html#week-9','12']]){
  const [f,anchor]=file.split('#');await page.goto(url(f)+'#'+anchor);
  const a=page.locator('a[href^="curriculum.html"]');
  await a.focus();const href=await a.getAttribute('href');
  await page.goto(new URL(href,page.url()).href);
  assert.equal(await page.inputValue('#grade'),g);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert((await page.locator('.resource a').evaluateAll(links=>links.map(a=>a.href))).some(s=>s.includes(anchor)));
 }
 const routes=await page.evaluate(()=>Object.entries(academyCourses).map(([subject,data])=>[subject,Object.values(data.courses).flatMap(c=>c.steps.flatMap(s=>s.links.map(l=>l.anchor)))]));
 for(const [subject,anchors] of routes){
  await page.goto(url(subject+'.html'));
  const failed=await page.evaluate(([id,anchors])=>{
   const failed=[];
   for(const anchor of anchors){
    history.replaceState(null,'','#'+anchor);
    dispatchEvent(new Event('hashchange'));
    const [,n,tab]=anchor.split('-');
    const current=document.querySelector('#lessons button.on');
    const check=id==='math'?current?.dataset.k===n:
     id==='physics'?current?.dataset.lesson===n:
     id==='biology'?Number(current?.querySelector('span')?.textContent)===(Number(n)-1)%12+1:
     !!document.querySelector('[data-week="'+n+'"].on')&&!!document.querySelector('[data-tab="'+tab+'"][aria-pressed=true]');
    if(!check||location.hash!=='#'+anchor)failed.push(anchor);
   }
   return failed;
  },[subject,anchors]);
  console.log(subject,anchors.length,'failed',failed.slice(0,5));assert.equal(failed.length,0);
 }
 assert.deepEqual(errors,[]);console.log('course routes, grading flow, mobile, print PASS');
 }finally{await browser.close()}
})();
