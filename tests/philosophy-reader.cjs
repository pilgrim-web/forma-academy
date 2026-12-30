// Run from the repository root. READER_PAGES saves chapters for reader_books.py.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH});
  try {
    const page=await browser.newPage({viewport:{width:375,height:760}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(5000);
    const url=pathToFileURL(process.env.READER_FILE||'philosophy.html').href;
    await page.context().setOffline(true);
    await page.goto(url+'#unit-36');
    assert.equal(await page.locator('#reading-open').count(),0);
    for(const [index,lang] of ['en','ko','es','zh-Hans'].entries()){
      if(process.env.ONLY_LANG && lang!==process.env.ONLY_LANG)continue;
      await page.selectOption('#language',String(index));
      const titles=new Set();
      if(process.env.READER_PAGES)fs.mkdirSync(path.join(process.env.READER_PAGES,lang),{recursive:true});
      for(let i=+(process.env.FROM||37);i<=+(process.env.TO||108);i++){
        const metrics=await page.evaluate(async({i,lang})=>{
          if(location.hash!=='#unit-'+i)await new Promise(done=>{
            addEventListener('hashchange',done,{once:true});location.hash='unit-'+i;
          });
          document.getElementById('reading-open').click();
          const dialog=document.querySelector('#reading-book');
          const pages=dialog.querySelectorAll('section');
          if(pages.length!==5||!dialog.querySelector('aside a'))throw Error('sections '+i);
          for(let j=0;j<5;j++){
            if(j)dialog.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));
            if(pages[j].hidden||pages[j].lang!==lang||dialog.scrollWidth>dialog.clientWidth+1||
               dialog.querySelector('output').innerText!==(j+1)+' / 5') throw Error([lang,i,j,'layout'].join('/'));
          }
          return dialog.getAttribute('aria-label');
        },{i,lang});
        assert(!titles.has(metrics));
        titles.add(metrics);
        if(process.env.READER_PAGES)await page.pdf({path:path.join(process.env.READER_PAGES,lang,i+'.pdf'),preferCSSPageSize:true});
        await page.evaluate(()=>new Promise(done=>{
          const d=document.querySelector('#reading-book');
          d.addEventListener('close',()=>done(),{once:true});d.close();
        }));
      }
      console.log('PASS',lang,titles.size,'readers',titles.size*5,'pages');
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})();
