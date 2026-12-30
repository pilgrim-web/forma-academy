const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch();
 try{
 const p=await b.newPage({viewport:{width:390,height:820}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(pathToFileURL('physics.html').href);
 console.log(await p.evaluate(()=>{
 let count=0;
 for(language=0;language<4;language++){
 for(const item of content){
 pick(item,false);
 if(!document.querySelector('.physics-guide small')?.innerText||!document.querySelector('.physics-guide p')?.innerText)throw Error(item[0][1]);
 changeTab(3);
 const next=document.querySelector('.physics-guide [data-lesson]');
 if(!next||!content.some(x=>x[0][1]===next.dataset.lesson))throw Error(item[0][1]);
 if(document.documentElement.scrollWidth>innerWidth+1)throw Error('overflow '+item[0][1]);
 count++;
 }}
 language=1;pick(content.find(x=>x[0][1]==='push'));return count
 }));
 await p.click('[data-tab="3"]');await p.getByText('바닥과 시작 위치',{exact:true}).first().click();
 assert.match(await p.innerText('.physics-guide p'),/관찰/);
 for(let i=0;i<2;i++){
   await p.click('.physics-guide .primary');
   const answer=await p.evaluate(()=>localized(evidenceTask(lesson,evidence.push).correct));
   await p.getByRole('button',{name:answer,exact:true}).click();
 }
 await p.click('.physics-guide [data-lesson]');assert(p.url().endsWith('lesson-balance'));
 await p.evaluate(()=>pick(content.find(x=>x[0][1]==='momentum')));
 await p.click('[data-tab="1"]');
 await p.locator('.physics-guide input').fill('0.4');
 assert.match(await p.innerText('.physics-guide output'),/30.0 N ✓/);
 console.log(await p.evaluate(()=>{
 let count=0;
 const check=(ok,name)=>{if(!ok)throw Error(name+' '+lesson[0][1]+' '+language)};
 for(language=0;language<4;language++){
  for(const item of content){
   const id=item[0][1];
   evidence[id]=freshEvidence();
   pick(item,false);changeTab(1);
   check($('.physics-story p').innerText.length>10,'reading');
   changeTab(3);
   const state=evidence[id];
   for(let step=0;step<3;step++){
    const q=evidenceTask(item,state);
    const choices=[...document.querySelectorAll('[data-choice]')];
    check(state.step===step,'wrong stage');
    if(step===1&&language===1){
     choices.find(x=>x.textContent!==localized(q.correct)).click();
     check(state.errors===1&&state.step===1&&$('.physics-guide [role=status]').textContent===localized(physicsBridge[id]),'coaching');
    }
    if(step===0&&language===2)$('.physics-guide .primary').click();
    if(step===0&&language===3)$('#panel summary').click();
    if(q.choices)choices.find(x=>x.textContent===localized(q.correct)).click();
    else{
     check(Number.isFinite(q.answer),'numeric');
     $('#response').value=String(num(q.answer));$('#answer-form').requestSubmit();
    }
    check(state.step===step+1,'progress');
    if(step<2)$('.physics-guide .primary').click();
   }
   check(evidenceStatus(state)===(language===0?3:4),'result');
   check(!$('.physics-guide [data-lesson]').hidden,'next');
   check(!/undefined|NaN/.test($('#panel').innerText),'text');
   count++;
  }
 }
 language=1;pick(content.find(x=>x[0][1]==='dynamics'));return count;
 }));
 await p.reload();await p.click('[data-tab="3"]');
 assert.match(await p.innerText('.physics-stage'),/다시 살펴본/);
 await p.click('.physics-guide .primary');
 assert.match(await p.innerText('.physics-stage'),/1 \/ 3/);
 assert.deepEqual(errors,[]);console.log('PASS');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
