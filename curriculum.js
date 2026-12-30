'use strict';
(()=>{
 const $=s=>document.querySelector(s);
 const article=$('article'), sessions=new Map();
 const methods={
  math:['그림·식·표를 연결하고 다른 방법으로 검산합니다.','풀이의 근거와 검산','수나 조건 하나를 바꿔도 풀이가 통하는지 예를 들어 보세요.'],
  physics:['예측과 관측을 비교하고 모형이 통하는 조건을 찾습니다.','예측과 관측 또는 계산 근거','같게 둔 것과 바꾼 것을 짚고 다른 결과가 나올 조건을 생각해 보세요.'],
  biology:['관찰과 추론을 구분하고 생물의 구조와 변화를 설명합니다.','관찰한 사실과 그 사실로 설명할 수 있는 것','그림에 관계를 화살표로 표시하고 아직 모르는 것을 찾아보세요.'],
  economy:['사료와 수치를 대조하고 선택의 비용과 수혜자를 분석합니다.','자료의 출처, 판단 근거와 다른 선택의 비용','다른 집단의 반론을 쓰고 어떤 자료가 생기면 결론을 바꿀지 설명하세요.']
 };
 Object.assign(methods,{
  philosophy:['규칙을 정하고 반례를 만나면 적용 범위를 다시 따집니다.','내 주장과 이유, 가장 강한 반론','내 규칙이 불리하게 작용하는 위치에서도 유지할 이유를 쓰세요.'],
  communication:['상대의 말을 확인하고 듣는 사람에 맞춰 다시 전합니다.','내가 전할 말과 상대가 정정한 내용','다른 청중에게 다시 말하고 반응에 따라 한 문장을 바꾸세요. 실제로 말하지 못했다면 원고라고 적으세요.'],
  music:['듣고 표현한 뒤 달라진 순간을 찾아 다시 연주합니다.','들은 위치와 직접 해 본 부분','한 요소만 바꿔 다시 연주하세요. 듣기·연주 없이 기호만 본 경우에는 그 사실을 적으세요.']
 });
 const criteria={
  math:['그림이나 식으로 나타낸 양','다른 풀이, 대입 또는 반례를 이용한 확인'],
  physics:['같게 둔 조건과 비교한 값','예상과 관찰의 차이나 측정의 한계'],
  biology:['직접 관찰했거나 자료에서 읽은 사실','자료가 뒷받침하는 설명과 더 필요한 관찰'],
  economy:['자료명과 계산에 사용한 단위·기준량','이익과 비용을 부담하는 집단, 반론에 대한 답']
 };
 Object.assign(criteria,{
  philosophy:['주장과 근거를 잇는 전제','반대 입장을 공정하게 다룬 부분'],
  communication:['청중과 변하지 않은 사실','상대 질문에 따라 수정한 문장'],
  music:['다시 들을 위치와 근거','바꾼 요소와 표현 의도']
 });
 const preview=(location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname))&&new URLSearchParams(location.search).get('review')==='1';
 if(preview){
  Object.assign(academyCourses,renewalData.special);
  $('header .shell > span').textContent='한국어 학년별 과정 · 로컬 검토본';
 }
 const subjects=Object.keys(academyCourses).filter(id=>preview||publication[id]?.status==='published');
 let id,grade,course,state;
 const youngGrade=()=>grade==='K'||Number(grade)<=3;
 const evidence=()=>id==='economy'&&grade!=='12'?'표에서 읽은 값과 선택한 이유':methods[id][1];
 const checks=()=>id==='economy'&&grade!=='12'?['계산한 금액과 단위','선택해서 얻는 것과 포기하는 것']:criteria[id];
 const stages={Q:'퀴즈',M:'중간평가',F:'기말평가'};
 function add(parent,tag,text=''){
  const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
 }
 function button(parent,label,fn){
  const el=add(parent,'button',label);el.type='button';el.onclick=fn;return el;
 }
 function field(parent,label,value,update){
  const input=add(add(parent,'label',label),'textarea',value||'');
  input.required=true;
  input.oninput=()=>{update(input.value);input.setCustomValidity(input.value.trim()?'':'내용을 입력하세요.')};
  return input;
 }
 function check(parent,label,active,update){
  const box=add(parent,'label',label),input=document.createElement('input');
  input.type='checkbox';input.required=true;input.checked=!!active;
  input.onchange=()=>update(input.checked);box.prepend(input);
 }
 const title=()=>academyCourses[id].label+' · '+(grade==='K'?'K':grade+'학년')+' · '+course.title;
 const visible=link=>!publication[id].hiddenLessons.includes(link.anchor.replace(/-(reader|practice)$/,''));
 function name(s,i){
  if(s.phase)return s.phase+' · '+s.title;
  if(s.kind!=='Q')return stages[s.kind];
  if(id==='economy'&&!s.links.length)return s.lesson.split(' · ')[0];
  if(id==='economy')return s.links[0].topic.split(' ')[0].slice(0,-1)+'주 · '+s.links[0].topic.split(' ').slice(1).join(' ');
  return s.links.filter(visible).slice(0,2).map(l=>l.topic).join(' · ')||s.lesson.split(/[.!?]/)[0].slice(0,24);
 }
 function open(subject,g,anchor){
  id=subjects.includes(subject)?subject:subjects[0];
  document.body.dataset.subject=id;
  if(!id){article.textContent='현재 열려 있는 과정이 없습니다.';return}
  const courses=academyCourses[id].courses;
  const grades=['K',...Array.from({length:12},(_,i)=>String(i+1))].filter(x=>courses[x]);
  const match=anchor&&Object.entries(courses).find(([,c])=>c.steps.some(s=>s.links.some(l=>l.anchor===anchor&&visible(l))));
  grade=match?.[0]||(grades.includes(g)?g:grades[0]);
  course=courses[grade];
  const key=id+'-'+grade;
  if(!sessions.has(key))sessions.set(key,{index:0,items:course.steps.map(()=>({history:[],work:{}}))});
  state=sessions.get(key);
  if(match)state.index=course.steps.findIndex(s=>s.links.some(l=>l.anchor===anchor));
  $('#grade').replaceChildren();
  for(const x of grades)add($('#grade'),'option',x==='K'?'K · 유치':x+'학년').value=x;
  $('#grade').value=grade;
  for(const b of document.querySelectorAll('nav button'))b.setAttribute('aria-pressed',b.dataset.id===id);
  $('h1').textContent=course.title;$('#goal').textContent=id==='economy'&&grade!=='12'?(grade==='5'?'한정된 돈으로 선택하고 포기한 것과 얻은 것을 설명해요.':'기간과 단위를 통일해 예산과 거래량을 비교합니다.'):methods[id][0];
  const pilot=$('#pilot');
  const featured={'music-6':['unit-25','박과 쉼'],'philosophy-5':['unit-13','공평한 분배'],'communication-8':['unit-51','엇갈린 진술'],'biology-4':['unit-2','잎과 물의 이동'],'biology-9':['unit-72','생물다양성'],'math-8':['lesson-69','그래프와 요금'],'physics-8':['lesson-force','수레 실험'],'economy-12':['week-1','기회비용']}[key];
  pilot.hidden=!featured||publication[id].hiddenLessons.includes(featured[0]);
  if(!pilot.hidden){
   pilot.href='pilot.html?lesson='+key;
   pilot.textContent='대표 수업 · '+featured[1]+' ↗';
  }
  const added=course.steps.findIndex(s=>s.phase==='개념');
  const jump=$('#investigate');
  jump.hidden=added<0;
  if(added>=0){
   jump.textContent='새 단원 · '+course.steps[added].title+' →';
   jump.onclick=()=>go(added);
  }
  document.title=title()+' | Forma Academy';
  history.replaceState(null,'','#'+key);
  render();
 }
 function go(i){
  state.index=i;render();
  article.focus({preventScroll:true});
  article.scrollIntoView({block:'start'});
 }
 function transferTask(item,[topic,prompt,guide]){
  const box=add(article,'section');
  add(box,'h3','새 자료로 확인 · '+topic);
  add(box,'small','선택 연습 · 기존 평가와 수료 조건에는 영향을 주지 않아요.');
  add(box,'p',prompt);
  if(!item.transferFirst){
   const t=field(box,'예시를 보기 전 내 생각',item.transferDraft,v=>item.transferDraft=v);
   t.required=false;
   button(box,'첫 답 남기고 해설 확인',()=>{
    if(!t.value.trim()){t.focus();return}
    item.transferFirst=t.value;render();article.querySelector('section:last-of-type').scrollIntoView({block:'center'});
   });
  }else{
   add(box,'p','첫 답 · '+item.transferFirst);
   add(box,'blockquote',guide);
   field(box,'보완한 근거와 아직 확인할 점',item.transferRevision,v=>item.transferRevision=v).required=false;
  }
 }
 function render(){
  const i=state.index,step=course.steps[i],item=state.items[i],done=state.items.filter(x=>x.complete).length;
  const all=done===course.steps.length;
  const extra=renewalData.transfer[id+'-'+grade];
  $('#total').textContent=done+' / '+course.steps.length;
  $('progress').max=course.steps.length;$('progress').value=done;
  $('#steps').replaceChildren();
  course.steps.forEach((s,j)=>{
   const b=button($('#steps'),(state.items[j].complete?'✓ ':j+1+'. ')+name(s,j),()=>go(j));
   b.setAttribute('aria-current',i===j);
   if(i===j)$('#steps').scrollLeft=b.offsetLeft-$('#steps').offsetLeft;
  });
  $('#award').hidden=!all||!!renewalData.special[id];
  if(all){
   state.date??=new Date().toLocaleDateString('ko-KR');
   $('#date').textContent=state.date;$('#course').textContent=title();
   $('#name').value=state.name||'';$('#student').textContent=state.name||'';
   $('#evidence').textContent=evidence()+' · 퀴즈와 탐구 '+(done-2)+'회 및 중간·기말 수행 과제 완료';
  }
  article.replaceChildren();
  add(article,'small',academyCourses[id].label+'　/　'+stages[step.kind]+'　·　'+(i+1)+' / '+course.steps.length);
  add(article,'h2',name(step,i));
  if(renewalData.special[id])add(article,'small','검토본 · 자기점검 기록입니다. 글만으로 발표·청음·연주 수행을 판정하지 않습니다. 수료증은 발급하지 않습니다.');
  if(step.kind==='Q'&&id==='economy'&&grade==='12')add(article,'small','A에서 원자료를 확인하고 B에서 다른 상황을 해석하세요. 아래 계산 수치는 수업용 가상 자료입니다.');
  if(i===0){
   add(article,'blockquote','시작 전　'+course.readiness);
   const guide=add(article,'details');add(guide,'summary','수료 기준과 심화 목표');
   add(guide,'p',course.extension);
   add(guide,'p','연결 수업을 공부하고 적용 문제를 풀어 보세요. 퀴즈와 중간·기말 답안을 제출한 뒤 기준과 비교하면 수료증이 열립니다. 도움을 받았다면 응답 방식에 표시하세요.');
  }
  if(step.lesson){
   add(article,'p',step.lesson);
   if(step.phase==='탐구'){
    const record=({math:'그림이나 표에서 내가 발견한 규칙',physics:'예상과 실제 관찰 또는 모형의 결과',biology:'관찰하거나 자료에서 읽은 사실'})[id];
    if(!item.submitted&&!item.complete){
     const input=field(article,record,item.observation,v=>item.observation=v);
     input.setAttribute('form','task-form');
    }else add(article,'p',record+'　'+item.observation);
   }
   const links=step.links.filter(visible);
   if(links.length)add(article,'h3',id==='economy'?'A 사료 읽기 → B 새 자료 적용':'함께 공부할 수업');
   if(links.length)add(article,'small','수업을 연 뒤 아래 문제를 종이나 말로 먼저 풀어 보세요. 막히면 풀이를 확인하고, 다른 점을 고쳐 보세요.');
   links.forEach(l=>{
    const box=add(article,'div');box.className='resource';
    const a=add(box,'a',l.topic+' ↗');a.target='_blank';a.rel='noopener';a.href=id+'.html'+(['math','physics'].includes(id)?'?read=1':'')+'#'+l.anchor;
    add(box,'p',l.task);
    const detail=add(box,'details');
    detail.ontoggle=()=>{
     if(!detail.open||item.complete||item.submitted)return;
     item.viewed??={};item.viewed[l.anchor]=true;
    };
    add(detail,'summary',youngGrade()?'생각 비교하기':'풀이와 판단 근거');
    add(detail,'p',l.guide);
    if(!item.complete&&!item.submitted){
     const input=add(box,'label',' 이 활동을 마쳤습니다.');
     const tick=document.createElement('input');tick.type='checkbox';tick.required=true;
     tick.checked=!!item.work[l.anchor];tick.setAttribute('form','task-form');
     tick.onchange=()=>item.work[l.anchor]=tick.checked;input.prepend(tick);
    }
   });
   add(article,'h3',step.phase==='탐구'?'탐구 결과 설명하기':'직접 해 보기 · 퀴즈');
  }else{
   const missing=state.items.findIndex((x,j)=>j<i&&!x.complete);
   if(missing>=0){
    add(article,'p','앞선 수업을 마치면 이 평가가 열립니다. 목차에서 다른 수업을 미리 둘러볼 수 있습니다.');
    button(article,'남은 수업으로',()=>go(missing));return;
   }
   add(article,'p',id==='economy'&&grade==='12'?'사료를 펼쳐 두고 인용한 자료명을 표시하세요.':'예시를 덮고 먼저 혼자 설명해 보세요. 그림이나 종이 풀이를 사용해도 됩니다.');
  }
  add(article,'blockquote',step.prompt);
  const young=youngGrade();
  if(young)add(article,'small','그림을 그리거나 말로 답해도 좋아요. 함께 보는 어른이 아이가 한 말을 적어 주세요.');
  if(item.history.length){
   const d=add(article,'details');add(d,'summary','이전 응답 '+item.history.length+'회');
   for(const a of item.history)add(d,'p',a.mode+' · '+a.answer+'\n자기점검　'+a.review);
  }
  if(item.complete){
   add(article,'h3','자기점검 완료');add(article,'p',item.answer);
   add(article,'blockquote',step.rubric);
   add(article,'p',item.mode+' · '+item.review);
   add(article,'h3',step.kind==='F'?'더 깊이 탐구하기':'다른 상황에서도 확인하기');
   add(article,'p',step.kind==='F'?course.extension:methods[id][2]);
   if(step.kind==='M'&&extra)transferTask(item,extra);
   if(all&&renewalData.special[id]){
    button(article,'기록 인쇄',()=>$('#report').click());return;
   }
   const next=state.items.findIndex((x,j)=>j>i&&!x.complete);
   const fallback=next<0?state.items.findIndex(x=>!x.complete):next;
   add(article,'br');
   button(article,fallback<0?'수료증 보기':step.phase==='개념'&&!state.items[i+1].complete?'탐구로 이어가기':'남은 학습으로',()=>fallback<0?$('#name').focus():go(fallback)).className='action';
   return;
  }
  const form=add(article,'form');form.id='task-form';
  if(!item.submitted&&step.kind!=='Q'&&!young){
   const expectations=add(form,'details');
   add(expectations,'summary','어떤 근거가 필요한가요?');
   for(const c of checks())add(expectations,'p',c);
  }
  form.addEventListener('invalid',e=>{
   if(e.target.type==='checkbox')e.target.closest('label').classList.add('missing');
  },true);
  if(!item.submitted){

   field(form,young?'내가 알아낸 것':evidence(),item.answer,v=>item.answer=v);
   if(!item.history.length){
    const mode=add(add(form,'label','응답 방식　'),'select');
    for(const t of ['선택하세요','스스로 응답','도움을 받아 응답'])add(mode,'option',t).value=t==='선택하세요'?'':t;
    mode.required=true;mode.value=item.mode||'';mode.onchange=()=>item.mode=mode.value;
   }else add(form,'p','해설 후 재연습으로 기록됩니다.');
   add(form,'button','제출하고 기준 보기').className='action';
   form.onsubmit=e=>{e.preventDefault();item.submitted=true;render();article.querySelector('textarea').focus()};
  }else{
   add(form,'p',item.mode+'　·　'+item.answer);
   add(form,'h3','비교할 설명');add(form,'blockquote',step.rubric);
   add(form,'p',young?'내 말과 같은 점, 다른 점을 찾아봐요.':methods[id][2]);
   const support=add(form,'details');add(support,'summary','어려웠다면 다시 보기');
   if(step.kind==='Q'){
    add(support,'p',step.lesson);
    for(const l of step.links.filter(visible))add(support,'p',l.topic+' · '+l.guide);
   }else{
    add(support,'p',course.support);
    const end=i;
    course.steps.slice(0,end).forEach((s,j)=>{
     if(s.kind==='Q')button(support,name(s,j)+' 복습',()=>go(j));
    });
   }
   if(!young&&step.kind!=='Q'){
    add(form,'h3','답안에서 찾아볼 근거');
    checks().forEach((c,k)=>check(form,c+' 확인',item['check'+k],v=>item['check'+k]=v));
   }
   field(form,young?'다시 설명해 봐요':'자기점검 · 근거를 보완하거나 생각이 달라진 부분',item.review,v=>item.review=v);
   check(form,'답과 근거를 비교하고 부족한 부분을 보완했습니다.',item.checked,v=>item.checked=v);
   add(form,'button','자기점검 마치기').className='action';
   button(form,'다시 풀기',()=>{
    item.history.push({mode:item.mode,answer:item.answer,review:item.review||'다시 도전'});
    Object.assign(item,{submitted:false,mode:'해설 후 재연습',answer:'',review:'',checked:false,check0:false,check1:false});go(i);
   });
   form.onsubmit=e=>{e.preventDefault();item.complete=true;go(i)};
  }
  add(article,'small','서술 답안은 직접 비교합니다. 수료는 활동 완료 기록이며 정답 판정과 구분됩니다.');
 }
 for(const subject of subjects)button($('nav'),academyCourses[subject].label,()=>open(subject,grade)).dataset.id=subject;
 $('#grade').onchange=e=>open(id,e.target.value);
 $('#name').oninput=e=>{state.name=e.target.value.trim();$('#student').textContent=state.name};
 $('#print').onclick=()=>{
  if(!state.name){$('#name').value='';$('#name').reportValidity();return}
  document.body.classList.add('certificate');window.print();
 };
 $('#worksheet').onclick=()=>{document.body.classList.add('worksheet');window.print()};
 function record(){
  if(!state)return;
  const page=$('#record');page.replaceChildren();add(page,'h1',title());
  if(document.body.classList.contains('worksheet')){
   add(page,'p','이름 ____________________　날짜 ____________________');
   add(page,'p','시작 전　'+course.readiness);
   for(const [i,s] of course.steps.entries()){
    const section=add(page,'section');
    add(section,'h2',name(s,i));
    if(s.lesson)add(section,'p',s.lesson);
    if(s.phase==='탐구')add(section,'p','관찰·계산 기록').className='lines';
    for(const l of s.links.filter(visible))add(section,'p',l.topic+' · '+l.task).className='lines';
    add(section,'p',stages[s.kind]+'　'+s.prompt).className='lines';
    add(section,'p','□ 스스로 응답　□ 도움을 받아 응답　□ 해설 후 연습');
    add(section,'p','풀이를 비교한 뒤 고칠 점').className='lines';
   }
   return;
  }
  state.items.forEach((x,i)=>{
   const s=course.steps[i];add(page,'h2',name(s,i)+' · '+(x.complete?'자기점검 완료':'미완료'));
   for(const l of s.links.filter(visible))add(page,'p',(x.work[l.anchor]?'✓ ':'□ ')+l.topic+' · '+l.task);
   if(x.transferFirst||x.transferDraft){
    add(page,'p',renewalData.transfer[id+'-'+grade][1]);
    add(page,'p','추가 도전 · '+(x.transferFirst||x.transferDraft)+' / 보완 · '+(x.transferRevision||'미작성'));
   }
   if(x.observation)add(page,'p','탐구 기록　'+x.observation);
   if(x.viewed)add(page,'p','활동 풀이 열람 · '+Object.keys(x.viewed).join(', '));
   if(!x.answer&&!x.submitted)return;
   add(page,'p',s.prompt);
   for(const a of [...x.history,x])add(page,'p',(a.mode||'초안')+'　'+a.answer+'\n자기점검　'+(a.review||'미작성'));
  });
 }
 window.addEventListener('beforeprint',record);
 window.addEventListener('afterprint',()=>document.body.classList.remove('certificate','worksheet'));
 $('#report').onclick=()=>{document.body.classList.remove('certificate','worksheet');window.print()};
 function route(){const [subject,g,...anchor]=location.hash.slice(1).split('-');open(subject,g,anchor.join('-'))}
 window.addEventListener('hashchange',route);route();
})();
