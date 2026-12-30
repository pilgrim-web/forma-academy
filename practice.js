'use strict';
// Page memory only. Keep attempts separate when switching learners or lessons.
const appliedAttempts=new Map();
function renderApplication(room,current){
 const article=document.getElementById('lesson-content');
 const old=document.getElementById('application');
 const id=current.replace(/^(lesson|unit|week)-/,'');
 const tab=article.querySelector('[data-tab][aria-pressed=true]')?.dataset.tab;
 const suffix=room==='economy'?({reader:'A',practice:'B'}[tab]||'-'):'';
 const key=room+'/'+id+suffix;
 const learner=room==='math' && typeof user==='string'?user:document.getElementById('profile')?.value;
 const owner=JSON.stringify([learner||'',key]);
 const data=appliedLessons[key];
 if(document.documentElement.lang!=='ko'||!data||!lessonVisible(room,current)){old?.remove();return}
 if(old?.dataset.owner===owner)return;
 old?.remove();
 const root=document.createElement('details');
 root.className='inquiry-check';root.id='application';root.dataset.key=key;root.dataset.owner=owner;
 article.append(root);
 const [title,...body]=data;
 const state=appliedAttempts.get(owner)||{steps:[]};
 appliedAttempts.set(owner,state);
 function add(parent,tag,text){
  const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
 }
 function button(parent,label,action){
  const b=add(parent,'button',label);b.type='button';b.className='button button-quiet';b.onclick=action;return b;
 }
 function draw(focus=false){
  root.replaceChildren();
  const summary=add(root,'summary','스스로 적용하기 · '+title);
  if(focus)summary.focus();
  add(root,'p','이 화면을 새로 열면 답안이 지워져요. 필요한 기록은 마치고 저장하세요.');
  const full=body.length===7;
  const [intro,example,q,hint,answer,next,model]=full?body:[body[0],'',...body.slice(1)];
  if(intro)add(root,'h3',intro);
  if(example)add(root,'p',example);
  const stages=full?[[q,hint,answer],[next,'앞에서 사용한 조건이 이번에도 맞는지 확인해요.',model]]:[[q,hint,answer]];
  for(const [i,[question,help,guide]] of stages.entries()){
   const s=state.steps[i]??={};
   const panel=add(root,'section','');
   add(panel,'h3',question);
   function response(name,label,done){
    const field=add(panel,'label',label);
    const input=add(field,'textarea','');input.rows=3;input.cols=18;input.value=s[name]||'';input.readOnly=!!done;
    input.oninput=()=>s[name]=input.value;
    return input;
   }
   const first=response('first',s.help?'도움말을 본 뒤의 답':'내 첫 답과 까닭',s.sent);
   if(s.help)add(panel,'p',help);
   if(!s.sent){
    if(!s.help)button(panel,'도움말 보기',()=>{s.help=true;draw();root.querySelector('textarea:not([readonly])').focus()});
    const msg=add(panel,'p','');msg.setAttribute('role','status');
    button(panel,'답을 남기고 비교하기',()=>{
     if(!first.value.trim()){msg.textContent='말이나 그림으로 풀었다면 어떻게 했는지 짧게 남겨요.';first.focus();return}
     s.first=first.value;s.sent=true;draw();root.querySelector('textarea:not([readonly])').focus();
    });
    return;
   }
   add(panel,'p','비교할 풀이 · '+guide);
   const revision=response('revision','근거를 보완하거나 내 답을 유지한 이유',s.done);
   if(!s.done){
    const msg=add(panel,'p','');msg.setAttribute('role','status');
    button(panel,i+1<stages.length?'새 상황에서 풀기':'자기 점검으로',()=>{
     if(!revision.value.trim()){msg.textContent='비교한 내용을 먼저 적어 보세요.';revision.focus();return}
     s.revision=revision.value;s.done=true;draw();root.querySelector('textarea:not([readonly]),select').focus();
    });
    return;
   }
  }
  if(!full)add(root,'p','한 걸음 더 · '+next);
  const select=add(add(root,'label','자기 점검 · 자동 채점은 하지 않아요 '),'select','');
  for(const t of ['선택하세요','혼자 설명할 수 있어요','도움이 필요했어요','다시 연습할래요'])add(select,'option',t);
  select.selectedIndex=state.level||0;
  const feedback=add(root,'p','');feedback.setAttribute('role','status');
  select.onchange=()=>{
   state.level=select.selectedIndex;
   feedback.textContent=['','다른 예에서도 같은 근거를 써 보세요.',hint,'본문의 예시로 돌아가 달라진 조건을 하나씩 짚어 보세요.'][state.level];
  };
  select.onchange();
  button(root,'내 답안 저장',()=>{
   const text=[title,intro,example,...stages.flatMap(([question,,guide],i)=>{
    const s=state.steps[i];return [question,s.help?'도움말 사용':'도움말 미사용',s.first,guide,s.revision];
   }),full?'':next,select.value].join('\n');
   const a=document.createElement('a');a.download='Forma-'+room+'-'+id+suffix+'.txt';
   a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  });
  button(root,'새로 풀기',()=>{state.steps=[];state.level=0;draw(true)});
 }
 draw();
}
