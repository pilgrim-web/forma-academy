const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const p=await b.newPage({viewport:{width:320,height:820}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(pathToFileURL('curriculum.html').href+'?review=1');
 const report=await p.evaluate(()=>{
  const find=s=>document.querySelector(s);
  function type(el,value){el.value=value;el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'))}
  const counts={routes:0,lessons:0,assessments:0,extras:0,featured:0},urls=new Set();
  for(const nav of document.querySelectorAll('nav button')){
   nav.click();
   const subject=nav.dataset.id;
   for(const grade of [...find('#grade').options].map(o=>o.value)){
    type(find('#grade'),grade);counts.routes++;
    const key=subject+'-'+grade;
    if(!find('#pilot').hidden){
     if(!find('#pilot').href.endsWith(key))throw Error(key);
     counts.featured++;
    }
    const steps=find('#steps').children;
    steps[steps.length-1].click();if(find('form'))throw Error('early final '+key);
    for(let i=0;i<steps.length;i++){
     steps[i].click();
     const item=academyCourses[subject].courses[grade].steps[i];
     if(item.kind!=='Q')counts.assessments++;
     if(!item.prompt||!item.rubric||find('article').textContent.includes('undefined'))throw Error(key);
     for(const el of document.querySelectorAll('.resource a')){urls.add(el.href);counts.lessons++}
     for(const el of document.querySelectorAll('.resource input'))el.click();
     if(find('textarea[form]'))type(find('textarea[form]'),'관찰값');
     type(find('form textarea'),'모의 응답');
     type(find('form select'),'스스로 응답');
     find('form > button').click();
     type(find('form textarea'),'모의 보완');
     for(const el of document.querySelectorAll('form input'))el.click();
     find('form > button').click();
     if(item.kind==='M'&&renewalData.transfer[key]){
      const section=find('article section');
      type(section.querySelector('textarea'),'처음 설명');section.querySelector('button').click();
      type(find('article section textarea'),'수정한 설명');counts.extras++;
     }
     if(document.documentElement.scrollWidth>innerWidth+1)throw Error('overflow '+key);
    }
    if(!renewalData.special[subject]&&find('#award').hidden)throw Error('award '+key);
    if(renewalData.special[subject]&&!find('#award').hidden)throw Error('draft '+key);
    window.dispatchEvent(new Event('beforeprint'));
    if(renewalData.transfer[key]&&!find('#record').textContent.includes('수정한 설명'))throw Error('print '+key);
   }
  }
  return {...counts,unique:urls.size};
 });
 console.log(report);assert.deepEqual(report,{routes:69,lessons:662,assessments:138,extras:42,featured:8,unique:662});
 for(const [room,anchor] of Object.entries({math:'lesson-69',physics:'lesson-force',biology:'unit-72',economy:'week-1',philosophy:'unit-13',communication:'unit-51',music:'unit-25'})){
  await p.goto(pathToFileURL(room+'.html').href+'#'+anchor);
  for(const i of [0,1,2,3,4]){
   await p.selectOption('header select',{index:i});
   assert(await p.isVisible('#retrieval'),room+i+' missing practice');
   await p.locator('#retrieval summary').focus();await p.keyboard.press('Enter');
   await p.locator('#retrieval button').first().focus();await p.keyboard.press('Enter');
   assert((await p.innerText('#retrieval [role=status]')).length>10);
   await p.locator('#retrieval summary').click();
   assert.equal(await p.isVisible('#pilot'),i===1,room+i);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),room+i);
  }
 }
 assert.deepEqual(errors,[]);console.log('review paths + locale navigation PASS');
 }finally{await b.close()}
})();
