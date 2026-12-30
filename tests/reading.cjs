// Run with jsdom 26 and Node 22+. No network, no writes to student storage.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const {JSDOM,VirtualConsole}=require('jsdom');
const excerpts=[];
for(const [course,count] of [['math',156],['physics',38],['biology',108]]){
 const entries=[];
 const errors=[],vc=new VirtualConsole();
 vc.on('jsdomError',e=>errors.push(e));
 const dom=new JSDOM(fs.readFileSync(course+'.html','utf8'),{url:'https://school.test/'+course+'.html',runScripts:'outside-only',virtualConsole:vc,pretendToBeVisual:true});
 const w=dom.window,d=w.document;
 w.scrollTo=w.HTMLElement.prototype.scrollIntoView=()=>{};
 w.TextEncoder=TextEncoder;
 const run=source=>vm.runInContext(source,dom.getInternalVMContext());
 for(const s of d.querySelectorAll('script[src]'))run(fs.readFileSync(s.getAttribute('src'),'utf8'));
 const lang=d.querySelector(course==='math'?'#lang':'#language');
 for(let l=0;l<4;l++){
   lang.selectedIndex=l;
   lang.dispatchEvent(new w.Event('change'));
   const seen=new Set();
   for(let i=0;i<count;i++){
     if(course==='math'){run('visit('+i+',false)'); d.querySelector('.menu6 [data-tab="1"]').click();}
     if(course==='physics')run('pick(content['+i+'],false);changeTab(1)');
     if(course==='biology'){
       w.history.replaceState(null,'','#unit-'+(i+1));
       w.dispatchEvent(new w.Event('hashchange'));
     }
     if(errors.length)throw errors[0];
     const target=d.querySelectorAll('.worked-reading');
     const label=[course,i,l].join('/');
     assert.equal(target.length,1,label);
     const box=target[0];
     assert(!box.closest('[hidden]'),label);
     assert.doesNotMatch(box.textContent,/undefined|NaN|<br|\[object Object\]/,label);
     assert(box.querySelector('details p').textContent.trim().length,label);
     assert(box.querySelectorAll('li').length,label);
     if(course==='math'&&[2,69].includes(i))assert(box.querySelector('svg path'),label);
     if(course==='physics' && run('lesson[0][1]')==='dynamics'){
       assert.equal(box.querySelectorAll('svg path').length,3);
       assert.equal(box.querySelectorAll('tr').length,4);
     }
     if(course==='math'&&i===57){
       assert(run('Array.from({length:100},()=>makeItem(57,1)).every(item=>item[1]>0)'));
     }
     if(course==='biology'&&i>=36)assert.equal(box.querySelectorAll('svg rect').length,4);
     if(course==='biology'&&i===48)assert(box.textContent.includes('Ā'));
     if(course==='biology'&&i===96)assert.match(d.querySelector('#checks').textContent,/cell|세포|célul|细胞/i);
     const entry=entries[i]??={course,index:i,locales:{}};
     const text=selector=>box.querySelector(selector).textContent.trim();
     entry.locales[['en','ko','es','zh-Hans'][l]]=[
       d.querySelector('#lesson-content h1').textContent.trim(),text('h3'),text('p'),
       [...box.querySelectorAll('ol li')].map(li=>li.textContent).join(' → '),
       text('strong'),text('details p')
     ];
     seen.add(box.textContent);
   }
   assert.equal(seen.size,count,course);
   console.log(course,l,seen.size);
 }
 excerpts.push(...entries);
 dom.window.close();
}
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(excerpts));
