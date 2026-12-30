const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 for(const id of ['68','70','measurement','collision']){
 const p=await b.newPage();
 const room=Number(id)?'math':'physics';
 await p.goto(require('node:url').pathToFileURL(room+'.html').href+'#lesson-'+id);
 await p.selectOption('header select',{index:1});
 const outcome=await p.evaluate(id=>{
  const q=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
  const tab=n=>q('.menu6 [data-tab="'+n+'"]').click();
  const press=(s,pattern)=>{const b=all(s).find(b=>pattern.test(b.textContent));if(!b)throw Error('Missing '+pattern+' '+q('article').innerText.slice(0,300));b.click()};
  const input=(el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))};
  tab(0); const slider=q('article input[type=range]');if(slider)input(slider,Number(slider.min)+Number(slider.step||1));
  tab(1);for(const d of all('.authored-lesson details'))d.open=true;
  tab(2);for(const d of all('.pane6:not([hidden]) details'))d.open=true;
  tab(3);
  if(Number(id)){
   function solve(t){const m=t.match(/a = (\d+)\D+b = (\d+)/);if(!m)throw Error(t);return id==='68'?m[1]*m[2]:+m[1]+ +m[2]}
   const quick=solve(q('#quiz6').innerText);
   press('#quiz6 button',new RegExp('^'+quick+'$'));
   tab(4);q('[data-n="10"]').click();q('#start').click();
   const responses=all('.cell').map(c=>{const n=solve(c.innerText);input(c.querySelector('input'),n);return n});
   q('#grade').click();
   return [quick,responses,all('.cell b').filter(x=>x.textContent==='✓').length,q('#practice').innerText.slice(-110)];
  }
  press('#panel [data-choice]',/범위가 더 작은|두 힘의 크기가 같/);
  press('#panel button',/→$/);
  press('#panel [data-choice]',/범위가 작으면|두 힘은 다른/);
  press('#panel button',/→$/);
  function solvePhysical(){
   if(id==='collision')press('#panel [data-choice]',/서로 다른|두 힘의 크기가 같/);
   else{
    const text=q('#panel').innerText;
    const values=[...text.matchAll(/= ([\d.]+) cm/g)].map(m=>Number(m[1]));
    if(values.length!==3)throw Error(text);
    const val=text.includes('범위')?Math.max(...values)-Math.min(...values):values.reduce((a,b)=>a+b)/3;
    input(q('#response'),val.toFixed(2));q('#answer-form button').click();
   }
  }
  solvePhysical();
  const check=q('#panel').innerText.slice(0,115);
  tab(4);
  const count=Number(q('#panel').innerText.match(/문제 1 \/ (\d+)/)[1]);
  for(let n=1;n<=count;n++){
   solvePhysical();
   if(n<count)q('#advance').click();
  }
  return [check,count,q('#panel').innerText.slice(0,150)];
 },id);
 if(Number(id))assert.equal(outcome[2],10);
 else{
  assert(outcome[0].includes('틀린 횟수 0'));
  assert.equal(outcome[1],id==='measurement'?6:2);
  assert(outcome[2].includes('✓ '+outcome[1]));
 }
 console.log(id,'PASS');await p.close();
 }
 }finally{await b.close()}
})();
