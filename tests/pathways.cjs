const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const p=await browser.newPage();
 p.setDefaultTimeout(3500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 for(const [id,values] of Object.entries({math:[4,6,4],physics:[-4,-4,3],biology:[20,20,25],economy:[8,25,30]})){
 await p.setViewportSize({width:['math','biology'].includes(id)?390:1280,height:800});
 await p.goto(pathToFileURL(id+'.html').href);
 const href=await p.locator('a[href^="pathways.html"]').getAttribute('href');
 assert.equal(href,'pathways.html#'+id);
 await p.goto(new URL(href,p.url()).href);
 for(const value of values){
 for(const attempt of [999,value]){
 assert.equal(await p.isVisible('#award'),false);
 await p.fill('input[type=number]',String(attempt));
 await p.fill('textarea','자료를 비교합니다.');
 await p.click('form button');
 await p.fill('textarea','단위를 확인했습니다.');
 await p.click('form button');
 }}
 assert(await p.isVisible('#award'));
 await p.fill('#name','예시 학습자');
 assert.equal(await p.innerText('#learner'),'예시 학습자');
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const pdf=await p.pdf({preferCSSPageSize:true});
 assert.equal((pdf.toString('latin1').match(/\/Type \/Page\b/g)||[]).length,1);
 console.log(id,'PASS');
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
