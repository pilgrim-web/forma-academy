'use strict';
(()=>{
const lessons={
 'biology-4':{
  unit:2,title:'잎이 있으면 물이 어디로 갈까요?',time:30,
  goal:'두 나뭇가지에서 줄어든 물의 양을 비교하고, 잎이 하는 일을 증거로 설명해요.',
  ready:'뿌리는 물을 흡수하고 줄기는 물을 옮겨요. 잎은 빛을 받아 양분을 만들어요. 물은 잎에서 수증기로 빠져나가기도 해요. 이렇게 물이 빠져나가는 일을 증산이라고 해요.',
  model:'흰 꽃을 색소 물에 꽂았어요. 시간이 지나자 줄기 안쪽과 꽃잎에 색 선이 생겼어요. 색 선은 직접 본 사실이에요. 색소를 담은 물이 줄기를 따라 이동했다는 말은 그 사실에 대한 설명이에요. 뿌리를 자른 꽃이라서 이 관찰만으로 뿌리의 역할을 알 수는 없어요.',
  practice:'같은 시간 동안 물이 20mL에서 14mL로 줄었어요. 직접 확인한 사실은 무엇일까요?',
  options:['잎이 물 6mL를 모두 저장했어요.','용기 속 물이 6mL 줄었어요.'],
  correct:1,why:'20에서 14를 빼면 6이에요. 줄어든 양을 알아도 물이 어디로 갔는지는 더 살펴야 해요.',
  setup:'같은 종류와 비슷한 굵기의 나뭇가지를 물에 꽂았어요. 용기 입구를 막아 표면에서 물이 바로 날아가지 않게 했어요. 빛과 온도, 관찰 시간은 같아요. 막대는 줄어든 물의 양이에요.',
  tasks:[
   ['잎의 역할','잎이 있는 가지와 잎을 뗀 가지를 비교해요.',[['잎 있음',6],['잎 없음',1]],'잎을 통해 물이 빠져나간다는 설명과 맞아요. 잎을 감싼 봉지에만 물방울이 맺힌 것도 물 일부가 밖으로 나왔다는 단서예요. 다만 잎을 떼며 생긴 상처도 영향을 줄 수 있어요.'],
   ['잎의 넓이','잎의 전체 넓이가 다른 두 나뭇가지예요.',null,'넓은 쪽은 20−14=6mL, 좁은 쪽은 16−13=3mL로 넓은 쪽이 3mL 더 줄었어요. 줄기를 거쳐 잎으로 간 물이 더 많이 증발했을 수 있어요. 시작량과 바람도 같게 맞춰 반복해 봐요.'],
   ['잎의 수를 비교해요','두 병에 나뭇가지를 하나씩 꽂았어요. 잎 한 장의 크기는 같아요.',[['잎 2장',2],['잎 7장',5]],'잎이 많은 쪽에서 더 줄었어요. 바람이 다르면 잎 수 때문이라고 단정할 수 없어요. 바람을 맞추고 다시 비교해요.']
  ],
  prompt:'두 수를 넣어 차이를 말하고, 물이 지나간 길을 설명해요. 한 번 더 확인하고 싶은 점도 적어요. 그림을 그렸다면 화살표의 뜻을 써 주세요.',
  hint:'줄어든 양이 큰 쪽을 찾아요. 물 → 줄기 → 잎 → 공기 순서로 손가락을 움직여 봐요.',
  rubric:['두 병에서 줄어든 양을 mL로 비교했다','줄기와 잎을 통해 물이 이동하는 과정을 설명했다','비교할 조건이나 다시 확인할 점을 들었다'],
  repair:['두 양 중 큰 값에서 작은 값을 빼요. 남은 물과 줄어든 물을 구별해요.','물이 모두 잎에 남았다고 생각했나요? 잎을 투명한 봉지로 감싸면 왜 안쪽에 물방울이 맺힐지 생각해요.','다른 가지에서도 같은 결과가 나올까요? 한 쌍의 비교로 모든 식물에 대한 결론을 내리기는 어려워요.'],
  deepen:'같은 식물에서 바람의 영향만 보려면 잎의 넓이와 빛, 관찰 시간을 어떻게 맞출까요?'
 },
 'communication-8':{
  unit:51,title:'두 사람의 말이 모두 맞을 수 있을까?',time:35,
  goal:'서로 다른 진술을 공정하게 요약하고, 추측을 확인할 질문을 만들어 60초 안에 전달합니다.',
  ready:'“내 메시지에 답이 없었다”는 관찰입니다. “나를 무시했다”는 의도에 관한 해석입니다. 상대의 말을 바꿔 말할 때는 누가 무엇을 보았는지 남기고, 내 해석에는 ‘일 수도 있다’를 붙여 보세요.',
  model:'유나는 “게시판에 금요일이라고 적었어”, 현은 “나는 목요일이라고 봤어”라고 합니다. 두 사람은 서로 다른 날짜를 읽었습니다. 공지가 수정됐을 수도 있습니다. “누가 틀렸어?” 대신 “각자 언제 본 공지인지 확인할 수 있을까?”라고 물으면 수정 전후를 구별할 수 있습니다.',
  practice:'“발표할 때 수아가 창밖을 봤어.” 어떻게 되물으면 상대의 의도를 미리 단정하지 않을까요?',
  options:['그때 창밖에서 무슨 일이 있었어?','왜 내 발표를 듣기 싫었어?'],
  correct:0,why:'듣기 싫었다는 전제가 들어가면 다른 가능성을 놓칩니다. 상대가 직접 상황을 설명할 여지를 주세요.',
  tasks:[
   ['엇갈린 약속','민지　“약속 시각에 도착했는데 모두 떠난 뒤였어.”\n준　“안내문대로 정문에서 십 분 더 기다렸어.”',null,'민지는 도착했을 때 일행이 떠났다고 했고 준은 정문에서 더 기다렸다고 했다. 서로 다른 문에 있었을 수 있다. 각자 도착한 문 옆에 무엇이 보였는지 물어보자.'],
   ['보이지 않는 파일','예진　“어젯밤에 발표 파일을 공유했어.”\n진호　“오늘 아침에도 공유 폴더가 비어 있었어.”',null,'예진은 공유했다고 했고 진호는 빈 폴더를 봤다고 했다. 서로 다른 폴더를 열었을 수 있다. 두 사람이 본 폴더 주소를 대조해 볼까?'],
   ['끝난 투표','다온　“마감 전에 투표를 눌렀어.”\n솔　“마감 뒤 명단에서 네 이름을 찾지 못했어.”',null,'다온은 누른 시각을, 솔은 명단에서 본 결과를 말했다. 제출이 완료되기 전에 창이 닫혔을 수 있다. 누른 뒤 어떤 확인 화면이 나왔는지 물어보자.']
  ],
  prompt:'두 사람에게 들려줄 설명을 준비하세요. 각자의 말을 요약하고 두 진술이 함께 참일 수 있는 이유 한 가지와 확인 질문을 제시하세요. 발표했다면 실제로 한 말을 기록하세요.',
  hint:'“○○는 …라고 했고 △△는 …라고 했어. 혹시 …일 수도 있어. …를 같이 확인해 볼까?”라는 틀을 써 보세요.',
  rubric:['각자의 말을 섞거나 빠뜨리지 않았다','가설을 사실처럼 말하지 않았다','답에 따라 가설을 바꿀 수 있는 질문을 했다'],
  repair:['이름을 가리고 읽은 뒤 각 문장이 누구의 말인지 되짚어 보세요.','다른 설명도 가능하다면 단정하는 표현을 바꿔 보세요.','“네가 잘못한 거지?”에는 결론이 이미 들어 있습니다. 시간·장소·기록 중 확인할 것을 고르세요.'],
  deepen:'친구에게 새 질문을 말하고 받은 답에 따라 한 문장을 수정하세요. 혼자라면 ‘두 사람이 본 시계가 15분 달랐다’는 단서를 사용하세요.'
 },
 'biology-9':{
  unit:72,title:'개체가 늘면 복원에 성공한 걸까?',time:45,
  goal:'총개체 수와 관찰 종 수를 계산하고, 자료가 뒷받침하는 범위 안에서 복원 주장을 수정합니다.',
  ready:'개체 수는 관찰한 생물을 한 마리씩 센 값입니다. 관찰 종 수는 한 마리 이상 확인한 종류의 수입니다. 한 종에 개체가 몰린 정도도 다양성을 이해하는 단서입니다. 이 조사로 유전적 다양성까지 알 수는 없습니다.',
  model:'숲에 나무가 세 종류로 각각 4, 3, 3그루라면 총 10그루, 관찰 3종입니다. 복원 뒤 12, 0, 0그루라면 총 12그루, 관찰 1종입니다. 나무 수를 늘리는 목표와 여러 종을 회복하는 목표의 판정이 달라집니다.',
  practice:'조사구에서 세 종의 수가 0, 5, 5로 기록됐습니다. 어떤 보고가 정확한가요?',
  options:['총 10개체, 관찰 3종','총 10개체, 관찰 2종','첫 번째 종이 멸종했다'],
  correct:1,why:'5+5=10이고 양수인 칸은 둘입니다. 0은 이번에 관찰하지 못했다는 뜻입니다. 다른 계절이나 조사구에서 발견될 수도 있습니다.',
  setup:'같은 면적을 같은 계절에 같은 시간 동안 같은 방법으로 조사했습니다. 막대의 각 구간은 순서대로 가·나·다 종이며 두 막대의 눈금은 같습니다.',
  tasks:[
   ['연못 복원','담당자는 “총수가 늘었으니 종도 더 다양해졌다”고 말합니다.',[['복원 전',10,6,4],['복원 후',28,2,0]],'총수는 20→30, 관찰 종 수는 3→2입니다. 가 종 비율은 10÷20=50%에서 28÷30≈93%로 늘어 더 쏠렸습니다. 다 종의 미관찰이 멸종을 뜻하지는 않습니다. 계절을 바꿔 다시 조사합니다.'],
   ['초지 복원','“전체 수가 줄었으므로 관찰 종 수도 줄었다”는 주장을 검토하세요.',[['복원 전',18,2,0],['복원 후',5,5,5]],'총수는 20→15, 관찰 종 수는 2→3입니다. 두 변화의 방향이 반대입니다. 지역 전체에서는 두 곳이 모두 3종씩 증가했습니다. 공통된 날씨 변화가 있었는지, 비슷한 다른 지역도 그런지 조사해야 합니다.'],
   ['갯벌 복원','“관찰 종 수가 같으므로 종별 구성에도 변화가 없다”는 주장을 검토하세요.',[['복원 전',6,6,6],['복원 후',16,1,1]],'두 번 모두 18개체, 3종입니다. 가 종이 6에서 16으로 늘며 한 종에 집중됐습니다. 약 33%에서 89%로 늘었습니다. 추가 구역의 나 종을 한 번만 세면 모두 3종입니다. 여러 구역에서 같은 쏠림이 나타나는지 봅니다.']
  ],
  prompt:'전후 총수와 관찰 종 수를 계산하고 종별 분포를 근거로 주장을 고쳐 쓰세요. 아직 알 수 없는 점과 다음 조사 방법도 제안하세요.',
  hint:'행의 세 값을 더한 뒤 0보다 큰 칸만 세세요. 가장 많은 종이 전체에서 차지하는 비중도 비교하세요.',
  rubric:['총수와 관찰 종 수를 각각 계산했다','종별 수치로 주장을 수정했다','관찰의 한계와 이를 줄일 후속 조사를 연결했다'],
  repair:['칸 수 자체를 세지 말고 실제로 관찰한 종에만 표시하세요.','한 종만 늘어도 총수는 커질 수 있습니다. 가장 많이 변한 종을 찾으세요.','복원하지 않은 비교 지역이 없다면 날씨의 영향을 구분할 수 있을까요?'],
  deepen:'두 조사구에서 각각 (10,10,10)과 (28,1,1)을 기록했습니다. 가장 흔한 종의 비율을 비교하고 조사 예산을 어디에 더 쓸지 설명하세요.'
 }
};
const $=s=>document.querySelector(s), page=$('article');
const review=new URLSearchParams(location.search).has('review');
const key=new URLSearchParams(location.search).get('lesson')||'biology-4';
for(const [id,c] of Object.entries(newCourses)){
 const tasks=c.cases.map(([title,text,,answer])=>[title,text,null,answer]);
 lessons[id]={...c,tasks:tasks.slice(0,3)};
 pilotDepth[id]={...c,later:tasks[3],extra:c.cases.map(r=>r[2]),probes:c.cases.map(r=>r[4])};
}
const lesson=Object.hasOwn(lessons,key)&&lessons[key];
const [subject,grade]=key.split('-'),talk=subject==='communication';
const local=['file:'].includes(location.protocol)||['localhost','127.0.0.1'].includes(location.hostname);
if(!lesson||(!local&&publication[subject]?.status!=='published')||publication[subject].hiddenLessons.includes(lesson.anchor?.replace(/-reader$/,'')||'unit-'+lesson.unit)){
 document.querySelector('main').textContent='현재 열려 있는 수업이 아닙니다.';return;
}
document.body.dataset.subject=subject;
$('#back').href=subject+'.html#'+(lesson.anchor||'unit-'+lesson.unit);
$('#intro strong').textContent=(lesson.subject||(talk?'소통의 기술':'생물학'))+' · '+grade+'학년 · 약 '+lesson.time+'분 · 시범 수업';
document.title=$('h1').textContent=lesson.title;
$('#intro p').textContent=lesson.goal;
const depth=pilotDepth[key];
lesson.tasks.push(depth.later);
const labels=['함께 익히기','첫 과제','새 문제','7일 뒤 확인','내 기록'];
const storage='forma-pilot-v2-'+key,week=7*86400000;
let timer;
let state={index:0,work:[{},{},{}]},keep=$('#keep');
try{
 const raw=!review&&localStorage.getItem(storage);
 if(raw){state=JSON.parse(raw);keep.checked=true}
 const previous=!review&&localStorage.getItem('forma-pilot-v1-'+key);
 if(previous){
  const old=add($('aside'),'details');
  add(old,'summary','이전 수업 기록 · 읽기 전용');
  JSON.parse(previous).work.forEach((w,j)=>{
   add(old,'strong',labels[j+1]);
   for(const [name,value] of [['초안',w.before],['첫 답',w.first||w.draft],['수정',w.revision]])if(value)add(old,'p',name+' · '+value);
  });
  $('aside small').textContent+=' 이전 수업 기록은 별도로 유지돼요.';
 }
}catch{ $('#status').textContent='기기 저장을 사용할 수 없어요. 기록을 인쇄하세요.' }
if(review){
 $('#back').href='pilot-review.html';
 $('#back').textContent='대표 수업 목록';
 $('aside label').hidden=$('aside small').hidden=$('#print').hidden=true;
 $('#status').textContent='검토용 화면입니다. 순서에 관계없이 열 수 있으며 답을 저장하지 않습니다.';
 labels[4]='평가 기준';
}
function save(){
 if(!keep.checked)return;
 try{localStorage.setItem(storage,JSON.stringify(state));$('#status').textContent='이 기기에 저장했어요.'}
 catch{$('#status').textContent='저장 실패 · 기록을 인쇄하세요.'}
}
keep.onchange=()=>{
 if(keep.checked)return save();
 try{localStorage.removeItem(storage);$('#status').textContent='기기 저장본을 지웠어요. 현재 탭에는 남아 있어요.'}
 catch{$('#status').textContent='저장본 삭제를 확인할 수 없어요.'}
};
function add(parent,tag,text='',cls=''){
 const e=document.createElement(tag);e.textContent=text;e.className=cls;parent.append(e);return e;
}
function button(parent,text,fn,cls=''){
 const b=add(parent,'button',text,cls);b.onclick=fn;return b;
}
function go(index){
 state.index=index;save();render();page.focus({preventScroll:true});page.scrollIntoView({block:'start'});
}
function draw(rows){
 const fig=add(page,'figure');
 add(fig,'figcaption','수업용 가상 자료 · '+lesson.setup);
 const max=Math.max(...rows.map(([, ...n])=>n.reduce((a,b)=>a+b)));
 for(const [label,...values] of rows){
  add(fig,'strong',label+'　'+values.map((n,j)=>values.length===1?n+' mL':'가나다'[j]+' '+n+'마리').join('　'));
  const bar=add(fig,'div','','meter');bar.setAttribute('aria-hidden','true');
  for(const v of values)add(bar,'i').style.width=100*v/max+'%';
 }
}
function chapters(parts){
 for(const [title,text] of parts){add(page,'h3',title);add(page,'p',text)}
}
function checkpoint(w,n){
 const questions=depth.probes[n];
 const section=add(page,'section','','lab');
 add(section,'h3','근거 확인 · 두 문제');
 const fields=questions.map(([q,opts,answer,tip],j)=>{
  const label=add(section,'label',q);
  const choice=Array.isArray(opts);
  const input=add(label,choice?'select':'input');
  input.className='probe';
  if(choice){
   input.add(new Option('고르세요',''));
   opts.forEach((v,k)=>input.add(new Option(v,String(k))));
  }else{input.type='number';input.inputMode='decimal';input.step='any'}
  input.value=w.responses?.[j]??'';
  input.onchange=()=>{w.responses??=[];w.responses[j]=input.value;save()};
  const note=add(section,'small');
  if(review)note.textContent='답 · '+(choice?opts[answer]:opts)+' — '+(choice?tip:answer);
  return {input,note,correct:choice?answer:opts,tip:choice?tip:answer,opts};
 });
 if(review)return;
 const msg=add(section,'p');msg.setAttribute('role','status');
 button(section,'근거 확인하기',()=>{
  if(fields.some(f=>f.input.value==='')){msg.textContent='두 문제에 모두 답해 주세요.';return}
  const ok=fields.map(f=>Number(f.input.value)===f.correct);
  w.attempts??=[];
  w.attempts.push(fields.map(f=>Array.isArray(f.opts)?f.opts[f.input.value]:f.input.value));
  w.verified=ok.every(Boolean);save();
  if(w.verified){render();page.querySelector('.comparison').focus();return}
  fields.forEach((f,j)=>f.note.textContent=ok[j]?'맞아요.':f.tip);
  msg.textContent='첫 답은 그대로 남아요. 위 설명을 읽고 근거 문제를 다시 풀어 보세요.';
 });
}
function teach(){
 add(page,'h2',labels[0]);add(page,'p',lesson.ready);chapters(depth.before);
 if(key==='biology-4'){
  const f=add(page,'figure');
  f.innerHTML='<svg viewBox="0 0 320 160" role="img" aria-label="뿌리에서 줄기를 거쳐 잎으로 이동한 물 일부가 공기로 나가는 길"><path d="M10 120H310" stroke="#9b622c" stroke-width="3"/><path d="M130 125V24M130 118l-23 30m23-30 23 30m-23-30v36" fill="none" stroke="#28654a" stroke-width="5"/><path d="M130 91Q63 97 63 48Q124 41 130 91M130 63Q140 11 204 27Q190 80 130 63" fill="#53b97c"/><path d="M119 126V97M113 104l6-7 6 7M137 56l37-17-9-2m9 2-4 9M196 43l35-22-10 1m10-1-4 10" fill="none" stroke="#1549bc" stroke-width="3"/><g fill="#14244a" font-size="15"><text x="164" y="147">뿌리</text><text x="145" y="106">줄기</text><text x="39" y="63">잎</text><text x="237" y="25">공기</text></g></svg>';
  add(f,'figcaption','파란 화살표를 따라 뿌리 → 줄기 → 잎 → 공기로 이어지는 길을 말해 보세요.');
 }
 add(page,'h3',talk?'먼저 한 대화를 읽어 볼까요?':'함께 살펴보기');
 add(page,'p',lesson.model,'example');
 if(lesson.cases)courseLab(page,key);else pilotLab(page,key);
 chapters(depth.after);
 add(page,'h3',lesson.practice);
 const group=add(page,'div','','actions'),msg=add(page,'p');msg.setAttribute('role','status');
 lesson.options.forEach((v,i)=>button(group,v,()=>{
  state.practice=i;save();feedback();
 }));
 function feedback(){
  const ok=state.practice===lesson.correct;
  [...group.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===state.practice));
  msg.textContent=(ok?'맞아요. ':'다시 생각해 보세요. ')+lesson.why;
  if(review)return;
  next.disabled=!ok;
  $('nav').children[1].disabled=!ok&&!state.work[0].submitted;
 }
 const next=button(page,'첫 과제 시작',()=>go(1),'primary');next.disabled=!review;
 if(state.practice!==undefined)feedback();
}
function input(parent,title,w,field){
 const t=add(add(parent,'label',title),'textarea',w[field]||'');
 t.oninput=()=>{w[field]=t.value;save()};return t;
}
function rehearsal(){
 const group=add(page,'div','','actions');
 const clock=add(group,'strong','60초');
 clock.setAttribute('role','timer');
 const start=button(group,'발표 연습 시작',()=>{
  const end=Date.now()+60000;
  start.disabled=true;
  timer=setInterval(()=>{
   const left=Math.max(0,Math.ceil((end-Date.now())/1000));
   clock.textContent=left?left+'초':'시간 종료';
   if(!left){clearInterval(timer);start.disabled=false}
  },250);
 });
 button(group,'초기화',()=>{clearInterval(timer);start.disabled=false;clock.textContent='60초'});
 add(page,'small','녹음하지 않아요. 시간이 끝나도 계속 말할 수 있어요.');
}
const clues=['두 사람은 같은 정문에 왔습니다.','두 사람이 사용한 폴더 주소가 같습니다.','다온에게 제출 완료 화면이 떴습니다.','발행일과 판본이 같습니다.'];
function task(i){
 const n=i===2&&(state.work[3]||review&&state.alternate)?3:i;
 const w=state.work[n]||{}, [title,caseText,rows,solution]=lesson.tasks[n];
 add(page,'strong',labels[i+1]);add(page,'h2',title);
 if(review&&i===2)button(page,n===2?'미리 연습 후 열리는 별도 문제 보기':'기본 문제 보기',()=>{state.alternate=!state.alternate;render()});
 if(i===2&&!review){
  const due=state.work[0].submitted+week;
  add(page,'p','첫 답에서 7일 뒤인 '+new Date(due).toLocaleString('ko-KR')+'부터 지연 확인으로 기록합니다. 그 전에 열면 미리 연습한 기록이 남아요.');
  if(n===2&&w.opened<due&&Date.now()>=due){
   button(page,'다른 자료로 지연 확인 시작',()=>{state.work[3]={opened:Date.now()};save();go(3)},'primary');
  }
  if(!w.opened){if(Date.now()<due)add(page,'small','지금 열면 연습으로 기록하고 7일 뒤에는 다른 문제를 제공합니다.');button(page,Date.now()<due?'미리 연습하기':'확인 시작',()=>{w.opened=Date.now();save();render()},'primary');return}
 }
 add(page,'blockquote',caseText);
 if(rows)draw(rows);
 if(key==='music-6'){
  const box=add(page,'section','','lab');
  const d=rhythm(box,lesson.cases[n][5]);
  if(!review){
   if(w.symbols)d.open=true;
   d.ontoggle=()=>{if(d.open&&!w.submitted){w.symbols=true;save()}};
   if(!w.submitted){
    const performed=add(add(box,'label',' 직접 손뼉이나 악기로 연주했어요.'),'input');
    performed.type='checkbox';performed.parentElement.prepend(performed);performed.checked=!!w.played;
    performed.onchange=()=>{w.played=performed.checked;save()};
   }
  }
 }
 if(key==='math-8')plotLine(page,lesson.cases[n][5],n>=2);
 if(key==='biology-4'&&n===1)add(page,'small','가상 자료 · 두 병 모두 입구를 막고 같은 시간 동안 같은 빛과 온도에 두었어요.');
 add(page,'p',depth.extra[n]);
 if(!w.started){w.started=Date.now();save()}
 add(page,'p',lesson.prompt);
 if(!review&&!w.submitted)add(page,'small','첫 답을 남긴 뒤 근거 문제 두 개를 풀면 예시를 볼 수 있어요.');
 if(review){
  if(talk)rehearsal();
  add(page,'h3','도움말');add(page,'p',lesson.hint);
  checkpoint(w,n);add(page,'h3','예시와 피드백');

 }else if(!w.submitted){
  if(talk)rehearsal();
  if(w.hint)add(page,'p',lesson.hint,'example');
  const t=input(page,talk?'발표문 또는 설명':'내 설명',w,'draft');
  const help=add(add(page,'label',' 예시 풀이를 참고하거나 다른 도움을 받았어요.'),'input');
  help.type='checkbox';help.parentElement.prepend(help);help.checked=!!w.help;help.onchange=()=>{w.help=help.checked;save()};
  const actions=add(page,'div','','actions');
  if(!w.hint)button(actions,'힌트 보기',()=>{w.before=w.draft||'';w.hint=Date.now();save();render()});
  button(actions,'답 남기고 예시 비교',()=>{
   if(!t.value.trim()){t.focus();t.placeholder='먼저 생각을 한 문장으로 적어 주세요.';return}
   w.first=t.value.trim();w.submitted=Date.now();w.checks=[];save();render();page.querySelector('.probe').focus();
  },'primary');return;
 }
 if(!review){add(page,'h3',mode(w,i));add(page,'blockquote',w.first);}
 if(!review&&!w.verified){checkpoint(w,n);return}
 if(!review)add(page,'small',w.attempts.length===1?'근거 문제 첫 시도 정답 · 서술은 별도 검토':'근거 문제 재도전 정답 · 서술은 별도 검토');
 add(page,'h3','비교할 설명의 한 예','comparison').tabIndex=-1;
 if(key==='biology-4'&&rows){
  const [[a,x],[b,y]]=rows;
  add(page,'p',a+'에서 '+x+'mL, '+b+'에서 '+y+'mL 줄어 차이는 '+Math.abs(x-y)+'mL예요. 물이 줄기를 지나 잎에 이르고 일부는 공기로 빠져나가요.');
 }
 add(page,'p',solution);
 if(review){
  if(talk)add(page,'p','추가 단서 · '+clues[n]+' 설명과 질문을 다시 구성합니다.');
  lesson.rubric.forEach((r,j)=>{add(page,'h3',r);add(page,'p',lesson.repair[j])});
  add(page,'p','더 생각하기 · '+lesson.deepen);
  button(page,labels[i+2]+' →',()=>go(i+2),'primary');return;
 }
 add(page,'h3','내 첫 답을 돌아보기');
 add(page,'small','직접 비교하는 자기평가예요. 글의 정답이나 발표 능력을 자동으로 판정하지 않아요.');
 const selects=lesson.rubric.map((r,j)=>{
  const label=add(page,'label',r+'　'),s=add(label,'select');
  for(const v of ['선택','확인','일부 확인','미확인'])s.add(new Option(v,v));
  s.selectedIndex=w.checks[j]||0;s.disabled=!!w.done;
  const tip=add(label,'small',lesson.repair[j]);
  tip.hidden=s.selectedIndex<2;
  s.onchange=()=>{w.checks[j]=s.selectedIndex;tip.hidden=s.selectedIndex<2;save()};return s;
 });
 if(talk){
  const spoken=add(add(page,'label',' 60초 발표를 직접 해 봤어요.'),'input');
  spoken.type='checkbox';spoken.parentElement.prepend(spoken);spoken.checked=!!w.spoken;spoken.disabled=!!w.done;
  spoken.onchange=()=>{w.spoken=spoken.checked;save()};
 }
 if(!w.done){
  if(talk)add(page,'p','추가로 확인한 사실 · '+clues[n]+' 처음 설명이 여전히 가능한지 판단하세요. 유지하거나 바꾸는 이유를 밝히고 다음 질문을 쓰세요.','example');
  const t=input(page,talk?'새 사실을 반영한 설명과 다음 확인 질문':'예시를 본 뒤 고친 답 또는 원래 생각을 유지한 근거',w,'revision');
  const msg=add(page,'p');msg.setAttribute('role','alert');
  button(page,'자기점검 마치기',()=>{
   const empty=selects.find(s=>!s.selectedIndex);
   if(empty||!t.value.trim()){msg.textContent='세 기준을 점검하고 수정한 내용이나 근거를 적어 주세요.';(empty||t).focus();return}
   if(t.value.trim()===w.first){msg.textContent='첫 답을 반복하기보다 어떤 자료나 단서 때문에 판단을 유지하거나 바꿨는지 덧붙여 주세요.';t.focus();return}
   w.done=Date.now();save();go(i+1);
  },'primary');
 }else{
  add(page,'blockquote',w.revision);
  if(talk)add(page,'p',[
   '같은 정문이면 다른 문이라는 가설은 약해져요. 서로 생각한 약속 시각이나 실제 도착 시각을 비교해 보세요.',
   '주소가 같아도 공유 권한은 다를 수 있어요. 계정을 확인하기 전에 상대의 걱정을 어떻게 되짚었나요?',
   '완료 화면은 제출을 지지하는 증거예요. 명단 갱신 시각과 접수 시각을 비교해 보세요.',
   '같은 책자에 서로 다른 학년의 준비물이 함께 실렸을 수도 있어요. 쪽과 학년을 확인하세요.'
  ][n],'example');
  if(!i)add(page,'p','더 생각하기 · '+lesson.deepen);
  if(i===1)add(page,'p','7일 뒤 다시 오려면 이 기기에 답안을 저장하고 이 페이지를 즐겨찾기에 추가하세요. 공용 기기에서는 기록을 인쇄하세요.');
  button(page,labels[i+2]+' →',()=>go(i+2),'primary');
 }
}
function mode(w,i){
 return (i>=2?(w.opened-state.work[0].submitted<week?'미리 연습 · ':'7일 뒤 확인 · '):'')+(w.hint||w.help?'도움을 받은 답':'독립 응답 · 자기보고');
}

function report(parent){
 add(parent,'h2','내 기록 · 자기점검');
 add(parent,'small','이 기록은 시범 과제용입니다. 학년별 평가와 수료에는 포함되지 않습니다.');
 state.work.forEach((w,i)=>{
  add(parent,'h3',labels[Math.min(i+1,3)]+' · '+lesson.tasks[i][0]);
  if(w.submitted||w.draft){
   add(parent,'p',lesson.tasks[i][1]+' '+depth.extra[i]);
   for(const [name,...values] of lesson.tasks[i][2]||[])add(parent,'p',name+' · '+(values.length===1?values[0]+' mL':values.map((v,j)=>'가나다'[j]+' '+v).join(', ')));
  }
  if(key==='math-8'&&(w.submitted||w.draft)){
   const [x,y,m,b,end]=lesson.cases[i][5];
   add(parent,'p',x+' / '+y+'　'+Array.from({length:end+1},(_,t)=>'('+t+','+(m*t+b)+')').join(' '));
  }
  if(w.hint)add(parent,'p','힌트 열람 '+new Date(w.hint).toLocaleString('ko-KR')+' · 이전 초안 '+(w.before||'없음'));
  if(!w.submitted){add(parent,'p',w.draft?'작성 중 · '+w.draft:'미제출');return}
  if(key==='music-6')add(parent,'small',(w.symbols?'기호 참고':'기호 미열람')+' · '+(w.played?'연주 자기보고':'연주 미확인')+' · 청음·연주 관찰 대기');
  add(parent,'strong',mode(w,i)+' · '+new Date(w.submitted).toLocaleString('ko-KR'));
  add(parent,'blockquote',w.first);
  if(w.started)add(parent,'small','과제 열람부터 첫 답까지 '+Math.max(0,Math.round((w.submitted-w.started)/1000))+'초 · 자리 비운 시간 포함');
  for(const [j,pair] of (w.attempts||[]).entries())add(parent,'small','근거 문제 '+(j+1)+'회 · '+pair.join(' / ')+(w.verified&&j===w.attempts.length-1?' · 정답':' · 보충 필요'));
  if(w.revision)add(parent,'p','예시 확인 후 · '+w.revision);
  if(talk)add(parent,'small','추가 단서 · '+clues[i]);
  lesson.rubric.forEach((r,j)=>add(parent,'p',r+' — '+['미응답','확인','일부 확인','미확인'][w.checks[j]||0]));
  add(parent,'small',(w.done?'자기점검 완료 · 서술 검토 대기':'점검 중')+(talk?' · '+(w.spoken?'발표 자기보고':'글만 기록')+' · 말하기 수행 검토 대기':''));
 });
}
function render(){
 clearInterval(timer);stopRhythm();
 const nav=$('nav');nav.replaceChildren();page.replaceChildren();
 labels.forEach((v,i)=>{
  const b=button(nav,v,()=>go(i));
  b.disabled=i===1?state.practice!==lesson.correct&&!state.work[0].submitted:i===2||i===3?!state.work[i-2].done:false;
  if(review)b.disabled=false;
  if(state.index===i)b.setAttribute('aria-current','step');
 });
 if(!state.index)teach();else if(state.index===4&&review){
  add(page,'h2','무엇을 확인할까요?');
  lesson.rubric.forEach((r,j)=>{add(page,'h3',r);add(page,'p',lesson.repair[j])});
  add(page,'p','첫 답과 도움을 받은 뒤의 수정 답을 구별하고, 새 문제와 7일 뒤 확인에서 근거가 유지되는지 살펴보세요.');
  if(talk)add(page,'p','발표와 토론은 관찰자가 직접 듣고 확인해야 합니다.');
 }else if(state.index===4)report(page);else task(state.index-1);
}
window.addEventListener('beforeprint',()=>{$('#record').replaceChildren();report($('#record'))});
$('#print').onclick=()=>window.print();
render();
})();
