const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
const answers=require('./attempts/responses.cjs');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 const p=await b.newPage({viewport:{width:320,height:840}}),errors=[],log=[];
 p.on('pageerror',e=>errors.push(e.message));
 for(const room of (process.argv.length>2?process.argv.slice(2):'math physics biology economy philosophy communication music'.split(' '))){
  await p.goto(pathToFileURL(room+'.html').href);
  await p.selectOption('header select',{index:1});
  const ids=await p.evaluate(()=>Object.keys(appliedLessons));
  for(const [idx,key] of ids.entries()){
   const id=key.split('/')[1];
   const url=room==='economy'?'week-'+id.slice(0,-1)+(id.endsWith('A')?'-reader':'-practice'):(['math','physics'].includes(room)?'lesson-':'unit-')+id;
   await p.evaluate(hash=>{location.hash=hash},url);
   try{await p.waitForFunction(k=>document.querySelector('#application')?.dataset.key===k,key,{timeout:1800,polling:10})}
   catch(e){throw Error(key+' '+await p.evaluate(()=>[location.hash,document.querySelector('#application')?.dataset.key,document.documentElement.lang])+' '+errors)}
   const task=await p.evaluate(room=>{
    const order=[];
    if(['math','physics'].includes(room)){
      for(const btn of document.querySelectorAll('.menu6 [data-tab]')){
       btn.click();order.push(btn.textContent);
       if(btn.getAttribute('aria-pressed')!=='true')throw Error('tab '+btn.textContent);
      }
    }else if(room!=='economy'){
      for(const id of ['activity-tab','journal-tab','review-tab']){
       const btn=document.getElementById(id);btn.click();order.push(btn.textContent);
      }
    }else order.push(document.querySelector('.menu6 [aria-pressed=true]').textContent);

    const box=document.querySelector('#application');if(!box.open)box.querySelector('summary').click();
    return [document.querySelector('h1').textContent,box.innerText,order];
   },room);
   const attempts=answers(room,idx,task[1]);
   const result=await p.evaluate(({attempts,key})=>{
    const box=document.querySelector('#application'),get=s=>box.querySelector(s);
    function enter(value){
     const field=get('textarea:not([readonly])');field.value=value;field.dispatchEvent(new Event('input'));
    }
    function click(text){
     const btn=[...box.querySelectorAll('button')].find(b=>b.textContent===text);
     if(!btn)throw Error(key+' missing '+text);btn.click();
    }
    const width=()=>{if(document.documentElement.scrollWidth>innerWidth+1)throw Error(key+' overflow '+document.documentElement.scrollWidth)};
    width();click('답을 남기고 비교하기');
    if(!get('[role=status]').textContent||box.innerText.includes('비교할 풀이'))throw Error(key+' early solution');
    const result=[];
    for(const [j,[first,revision]] of attempts.entries()){
     const q=[...box.querySelectorAll('section h3')].at(-1).textContent;
     const data=appliedLessons[key];
     const pos=data.length===8?3+3*j:2;
     if(!q.trim()||q!==data[pos]||!first.trim())throw Error(key+' question '+q);
     enter(first);click('답을 남기고 비교하기');width();
     const guide=[...box.querySelectorAll('section p')].at(-2).textContent;
     if(guide!=='비교할 풀이 · '+data[pos+(j?1:2)])throw Error(key+' no solution');
     enter(revision);click(j===attempts.length-1?'자기 점검으로':'새 상황에서 풀기');
     result.push({q,first,guide,revision});
    }
    const select=get('select');select.selectedIndex=key.startsWith('music/')?3:1;select.onchange();width();
    if([...box.querySelectorAll('textarea')].some((el,i)=>!el.readOnly||el.value!==attempts.flat()[i]))throw Error(key+' response mismatch');
    click('새로 풀기');click('도움말 보기');
    if(get('textarea').value||!box.innerText.includes('도움말을 본 뒤')||!box.innerText.includes(appliedLessons[key][attempts.length===2?4:3]))throw Error(key+' retry');
    return result;
   },{attempts,key});
   log.push({key,url:room+'.html#'+url,title:task[0],tabs:task[2],result});
  }
  console.log(room,ids.length,errors);
 }
 assert.deepEqual(errors,[]);
 if(!process.argv[2])assert.equal(log.length,662);
 if(process.env.REPORT)fs.writeFileSync(process.env.REPORT,JSON.stringify(log,null,1)+'\n');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
