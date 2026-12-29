const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const errors=[];
 for(const [id,count] of Object.entries({math:156,physics:38,biology:108,economy:36})){
  const p=await b.newPage({viewport:{width:360,height:840},reducedMotion:'reduce'});
  p.on('pageerror',e=>errors.push(id+' '+e.message));
  await p.goto(pathToFileURL(id+'.html').href+'?read=1');
  if(['math','physics'].includes(id))assert(await p.locator('.authored-lesson').isVisible());
  const checked=await p.evaluate(id=>{
   const checked=[];
   for(const [key,row] of Object.entries(koreanTextbook)){
    const anchor=id==='biology'?'unit-'+key:id==='economy'?'week-'+key.slice(0,-1)+(key.endsWith('A')?'-reader':'-practice'):'lesson-'+key;
    history.replaceState(null,'','#'+anchor);
    dispatchEvent(new Event('hashchange'));
    if(['math','physics'].includes(id))document.querySelector('.menu6 [data-tab="1"]').click();
    const nodes=document.querySelectorAll('.authored-lesson'),node=nodes[0];
    if(nodes.length!==1||node.dataset.unit!==key||!node.offsetHeight||!row.body.every(t=>node.textContent.includes(t))||node.querySelector('.authored-check details').open)throw Error(id+'/'+key+' render '+nodes.length);
    if(document.documentElement.scrollWidth>innerWidth+1)throw Error(id+'/'+key+' width');
    checked.push(key);
   }
   return checked.length;
  },id);
  assert.equal(checked,count);
  const picker=p.locator(id==='math'?'#lang':'#language');
  await picker.selectOption({index:0},{timeout:2500});
  assert.equal(await p.locator('.authored-lesson').count(),0);
  console.log(id,checked,'PASS');await p.close();
 }
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})();
