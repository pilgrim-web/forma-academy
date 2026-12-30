const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
  const ctx=await browser.newContext({offline:true,viewport:{width:320,height:700}});
  const p=await ctx.newPage(), errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('requestfailed',r=>errors.push(r.url()));
  await p.goto(pathToFileURL(path.resolve(process.argv[2]||'.','pilot-review.html')).href);
  const links=await p.locator('.reviews a.primary').evaluateAll(as=>as.map(a=>a.href));
  assert.equal(new Set(links).size,8);
  for(const link of links){
   await p.goto(link);
   assert(await p.locator('#keep').isVisible(),link);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),link);
   await p.focus('#keep');
   await p.keyboard.press('Space');
   assert(await p.isChecked('#keep'));
  }
  assert.deepEqual(errors,[]);
  console.log('Offline entry + keyboard PASS',links.length);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
