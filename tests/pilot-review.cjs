const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
  const p=await browser.newPage(),errors=[];
  p.setDefaultTimeout(3000);
  p.on('pageerror',e=>errors.push(e.message));
  for(const width of [1280,320]){
   await p.setViewportSize({width,height:900});
   await p.goto(pathToFileURL('pilot-review.html').href);
   const links=await p.locator('.reviews a.button-quiet').evaluateAll(nodes=>nodes.map(n=>n.href));
   assert.equal(links.length,8);
   for(const [i,url] of links.entries()){
    await p.goto(url);
    const sliders=p.locator('.lab input');
    if(i===0){
     await sliders.press('End');assert.match(await p.innerText('.lab [role=status]'),/차이는 6mL/);
    }else if(i===1){
     await p.locator('.questions button').nth(1).click();await p.locator('.questions button').nth(2).click();
     assert.match(await p.innerText('.lab'),/오늘 입장/);
    }else if(i===2){
     await sliders.nth(2).press('Home');
     for(let x=0;x<3;x++)await sliders.first().press('ArrowRight');
     assert.match(await p.innerText('.lab [role=status]'),/총 10그루 · 관찰 2종/);
    }
    await p.locator('.lab').scrollIntoViewIfNeeded();
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/pilot-'+i+'-'+width+'.jpg'});
    for(const n of [0,1,2,3,4]){
     await p.locator('nav button').nth(n).click();
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
     if(n>0&&n<4)assert.match(await p.innerText('article'),/비교할 설명/);
    }
    assert.equal(await p.evaluate(()=>localStorage.length),0);
   }
   console.log(width,'review PASS');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})();
