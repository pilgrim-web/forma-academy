const {config,visible}=require('./settings.cjs'),{chromium}=require('playwright'),assert=require('assert/strict'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch();
 try{
 const p=await b.newPage();p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const open=(key,id='')=>p.goto(pathToFileURL(key+'.html').href+'#'+id);
 const ids=selector=>p.locator(selector).evaluateAll(a=>a.map(x=>x.dataset.course));
 await open('index');
 for(const lang of ['en','ko','es','zh-Hans']){
   await p.selectOption('#home-language',lang);
   assert.deepEqual(await ids('.course-heading'),visible);
   assert.deepEqual(await ids('.course-switch a'),visible);
 }
 for(const [key,c] of Object.entries(config)){
   await open(key);
   assert.deepEqual(await ids('.course-switch a'),visible);
   for(const id of c.hiddenLessons){
     await open(key,id);
     await p.waitForFunction(id=>location.hash!=='#'+id,id);
   }
 }
 await p.route('**/publication.js',route=>{
   const copy=JSON.parse(JSON.stringify(config));
   for(const key of Object.keys(copy))copy[key].hiddenLessons=[({math:'lesson-1',physics:'lesson-shadow',economy:'week-2'})[key]||'unit-2'];
   return route.fulfill({contentType:'text/javascript',body:'self.publication='+JSON.stringify(copy)});
 });
 for(const key of Object.keys(config)){
   await open('index');
   const id=({math:'lesson-1',physics:'lesson-shadow',economy:'week-2'})[key]||'unit-2';
   await open(key,id);
   await p.waitForSelector('h1');
   assert(!p.url().endsWith('#'+id),key);
   assert.equal(await p.locator('#lessons [data-k="1"],#lessons [data-lesson="shadow"],#lessons [data-week="2"]').count(),0);
   if(id==='unit-2'){
     assert.equal(await p.locator('#lessons button').count(),11);
     await p.click('#back-unit');assert(p.url().endsWith('#unit-1'));
     await p.click('#next-unit');assert(p.url().endsWith('#unit-3'));
   }
 }
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
