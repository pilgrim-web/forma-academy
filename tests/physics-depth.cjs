const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch();
 try{
 const p=await b.newPage({viewport:{width:320,height:800}}),errors=[];
 p.setDefaultTimeout(6000);
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.argv[2]||pathToFileURL('physics.html').href);
 console.log(await p.evaluate(()=>{
 const expected=[6,16,6,8,8,9,1,36,2,-4,14,-0.5,480,40,-200,400,14,1.2,1,4,10];
 const target=content.filter(item=>['1','2'].includes(item[0][0]));
 if(target.length!==expected.length)throw Error('coverage');
 let n=0;
 for(language=0;language<4;language++)target.forEach((item,i)=>{
   pick(item,false);changeTab(1);
   const id=item[0][1],box=document.querySelector('.physics-inquiry');
   const check=(ok,why)=>{if(!ok)throw Error([language,id,why].join(' '))};
   check(box&&!/undefined|NaN|\[object|\|/.test(box.textContent),'text');
   check(document.documentElement.scrollWidth<=innerWidth+1,'width');
   const input=box.querySelector('input'),form=box.querySelector('form'),feedback=box.querySelector('[role=status]');
   input.value='999';form.requestSubmit();const first=feedback.textContent;
   form.requestSubmit();check(feedback.textContent!==first,'correction');
   input.value=String(expected[i]);form.requestSubmit();
   check(feedback.textContent!==localized(physicsCases[id][6]),'solution');
   const note=box.querySelector('textarea');note.value='<b>test</b>';note.dispatchEvent(new Event('input'));
   box.querySelectorAll('input[type=checkbox]').forEach(cb=>cb.click());
   changeTab(2);changeTab(1);
   check(document.querySelector('.physics-inquiry textarea').value==='<b>test</b>','draft');
   check(!document.querySelector('.physics-inquiry b'),'safe text');
   n++;
 });
 return n;
 }));
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
