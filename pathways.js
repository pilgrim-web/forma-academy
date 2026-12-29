"use strict";
(()=>{
// Each task pairs a first application with a different case after feedback.
const courses={
math:['수학','8학년 · 일차함수와 요금 비교','두 점에서 변화율과 초기값을 구하고 요금제가 유리한 구간을 설명합니다.',[
['두 점 사이에서 무엇이 변했나요?','좌표 (2, 7)은 2시간에 7천 원이라는 뜻입니다. (5, 13)까지 오른쪽으로 3시간, 위로 6천 원 이동합니다. 같은 속도로 오른다면 한 시간에는 6 ÷ 3 = 2천 원씩 늘어요. 종이에 두 점을 찍고 가로와 세로 변화량을 표시하세요.','7 ÷ 2는 처음부터 낸 돈도 나눕니다. 출발점이 0원일 때만 전체 요금 ÷ 시간이 일정한 시간당 요금과 같아요.',
['1시간에 5천 원, 4시간에 14천 원입니다. 일정한 시간당 증가액은 몇 천 원인가요?',3,'요금 차이 9를 시간 차이 3으로 나눕니다.'],
['2시간에 9천 원, 5시간에 21천 원인 다른 가게의 일정한 시간당 증가액은 몇 천 원인가요?',4,'12천 원을 3시간으로 나눕니다.']],
['그래프를 왼쪽으로 연장하면','매시간 2천 원씩 오르고 2시간에 7천 원이라면 두 칸 왼쪽으로 갈 때 4천 원이 줄어요. 세로축과 만나는 3이 기본료입니다. 요금 y(천 원) = 2t + 3에 t = 5를 넣어 앞의 13과 비교하세요.','먼저 가로축의 단위를 확인하세요. 두 점만으로 모든 구간이 직선임을 보장할 수 없어요. 정액 상한이 있으면 그 이후는 따로 그립니다.',
['일정하게 오르는 요금이 2시간에 11천 원, 5시간에 20천 원입니다. 기본료는 몇 천 원인가요? 식과 검산을 쓰세요.',5,'시간당 3천 원이므로 y = 3t + 5입니다. 5시간에 20이 됩니다.'],
['1시간에 8천 원, 4시간에 14천 원인 직선 요금의 기본료는 몇 천 원인가요? 식과 검산을 쓰세요.',6,'y = 2t + 6이고 4시간에 14입니다.']],
['만나는 점 양쪽을 확인하기','두 비용이 2t + 3과 3t라면 3시간에 같습니다. 1시간에는 5와 3, 4시간에는 11과 12입니다. 만나는 점 양쪽에서 순서가 바뀌는 까닭을 기울기로 설명해 보세요.','초기값이 커도 기울기가 작으면 따라잡힐 수 있어요. 교점이 실제 이용 가능한 시간 안인지 확인하세요.',
['두 물통에 각각 12 L와 4 L가 있습니다. 매분 각각 1 L와 3 L씩 더합니다. 0~6분 중 몇 분 후 양이 같아지나요? 전후의 양도 비교하세요.',4,'12+t = 4+3t입니다. 4분에 16 L로 같고 이후 두 번째가 더 많습니다.'],
['두 팀이 5점과 17점에서 시작해 매회 각각 5점과 2점을 얻습니다. 몇 회 뒤 동점인가요? 전후의 순위를 설명하세요.',4,'5+5t = 17+2t입니다. 4회에 25점이고 이후 첫 팀이 앞섭니다.']]
]],
physics:['물리','고등 · 힘과 운동의 측정','부호를 정해 알짜힘을 계산하고 측정 자료로 운동 모형을 검토합니다.',[
['힘을 받는 물체부터 정하기','오른쪽을 양으로 정합니다. 수레 하나에 오른쪽 8 N, 왼쪽 3 N이 작용하면 수평 알짜힘은 +5 N입니다. 화살표를 받는 물체 위에 그려 보세요.','수레가 바닥에 가하는 힘은 바닥의 그림에 그립니다. 운동 방향과 알짜힘 방향은 다를 수 있어요.',
['오른쪽으로 움직이는 수레에 오른쪽 4 N, 왼쪽 7 N만 수평으로 작용합니다. 오른쪽을 양으로 한 알짜힘(N)은?',-3,'4−7 = −3 N입니다. 순간적으로 오른쪽으로 가면서 느려질 수 있어요.'],
['오른쪽을 양으로 합니다. 왼쪽 9 N과 오른쪽 5 N의 합력(N)은?',-4,'−9+5 = −4 N입니다.']],
['속도 기록으로 가속도 구하기','일정한 질량의 수레에서 알짜힘 = 질량 × 가속도입니다. 2초에 걸쳐 속도가 1에서 7 m/s로 변하면 평균 가속도는 (7−1)/2 = 3 m/s²입니다. 질량 2 kg에 일정한 힘이라면 6 N입니다.','끝 속도를 시간으로 나누기 전에 처음 속도를 빼세요. 평균값만으로 순간마다 힘이 일정했다고 단정할 수는 없습니다.',
['3 kg 수레의 속도가 2초 동안 +2에서 +6 m/s로 변했습니다. 평균 알짜힘(N)은?',6,'속도 변화 4를 2초로 나눈 뒤 3 kg을 곱합니다.'],
['2 kg 수레의 속도가 3초 동안 +8에서 +2 m/s로 변했습니다. 평균 알짜힘(N)은?',-4,'평균 가속도는 −2 m/s²이고 힘은 −4 N입니다.']],
['예측과 측정을 구분하기','예시 측정표를 그려 보세요. 질량 2 kg, 당기는 힘 4·6·8 N, 가속도 1·2·3 m/s²입니다. 각 열에서 당기는 힘과 ma의 차이는 2 N입니다. 일정한 저항이라는 설명과 맞지만 힘 센서의 일정한 오차도 검토해야 합니다.','한 행만으로는 일정함을 시험할 수 없어요. 다른 힘에서도 차이가 유지되는지 계산하고 센서 영점을 독립적으로 확인합니다.',
['모의 자료입니다. 3 kg, 당기는 힘 5·8·11 N, 가속도 1·2·3 m/s²입니다. 반대 방향 저항의 추정 크기(N)는? 두 행의 근거와 다른 설명을 쓰세요.',2,'5−3과 11−9 모두 2 N입니다. 영점 오차 가능성이 있어 저항이라고 확정할 수 없습니다.'],
['모의 자료입니다. 2 kg, 당기는 힘 5·7·9 N, 가속도 1·2·3 m/s²입니다. 저항의 추정 크기(N)와 두 행의 근거, 대안 설명은?',3,'5−2와 9−6은 3 N입니다. 센서 영점도 점검해야 합니다.']]
]],
biology:['생물','고등 · 위장과 자연선택','세대별 형질 비율을 비교하고 자연선택을 설명하는 데 필요한 증거를 구분합니다.',[
['개체 수가 늘면 비율도 늘까요?','갈색 딱정벌레 10마리와 녹색 30마리를 색점으로 그려 보세요. 갈색은 10/40 = 25%입니다. 다음 조사에서 갈색이 15마리여도 전체가 100마리라면 비율은 15%로 낮아집니다.','분모에는 두 색을 모두 넣어요. 관찰 표본이 서식지 전체를 대표하는지도 물어보세요.',
['갈색 18마리, 녹색 42마리를 관찰했습니다. 갈색의 비율(%)은?',30,'18/(18+42) = 0.30입니다.'],
['밝은색 16마리, 어두운색 64마리 중 밝은색의 비율(%)은?',20,'16/80 = 0.20입니다.']],
['개체의 변화와 집단의 변화','배경이 어두워지기 전부터 여러 색이 있었다고 합시다. 색이 자손에게 전달되고 어두운 개체가 평균적으로 더 많은 자손을 남기면 여러 세대에 걸쳐 비율이 달라질 수 있습니다. 20%에서 35%는 15%포인트 증가입니다.','살아남은 수만으로 자손 수를 알 수 없어요. 개체가 필요에 따라 색을 바꿨다는 주장과 세대별 구성 변화를 구분하세요.',
['어두운 색이 첫 세대 10/50, 다음 세대 45/100입니다. 몇 %포인트 증가했나요? 개체의 색 변화 없이 가능한 이유를 쓰세요.',25,'45−20 = 25%포인트입니다. 유전되는 색에 따라 남긴 자손 수가 다를 수 있어요.'],
['무늬가 있는 개체가 12/40에서 다음 세대 30/60이 됐습니다. 증가 폭(%포인트)과 가능한 이유는?',20,'50−30 = 20%포인트입니다. 무늬가 유전되고 번식 성공에 차이가 날 수 있습니다.']],
['어떤 증거가 더 필요한가요?','두 집단에서 같은 색의 비율이 10과 4%포인트씩 상승했다면 변화 폭 차이는 6%포인트입니다. 배경 외 조건이 비슷할수록 비교가 쉬워집니다. 이동이나 우연으로도 비율이 달라질 수 있어요.','색과 배경만 관찰했다면 유전 여부, 색별 자손 수, 표본 추출 방식 중 무엇이 빠졌는지 적어 보세요.',
['모의 나방 자료입니다. 검은 나방 비율이 세 세대 뒤 숲 A에서 20→60%, B에서 20→30%가 됐습니다. A의 증가 폭이 몇 %포인트 더 큰가요? 위장 효과를 확정할 수 없는 이유와 필요한 자료를 쓰세요.',30,'40−10 = 30%포인트입니다. 이동도 가능하므로 색의 유전과 배경별 번식 성공을 확인해야 합니다.'],
['모의 달팽이 자료입니다. 줄무늬 비율이 여러 세대 뒤 A에서 10→45%, B에서 15→25%로 변했습니다. 증가 폭 차이(%포인트)와 추가로 필요한 근거는?',25,'35−10 = 25%포인트입니다. 표본 편향을 점검하고 형질 유전과 자손 수 차이를 확인합니다.']]
]],
economy:['돈과 경제','12학년 · 생산성과 선택','노동시간당 산출을 비교하고 생산성 증가의 이익이 누구에게 돌아가는지 분석합니다.',[
['더 많이 만들면 더 효율적일까요?','두 사람이 각 3시간 동안 48개를 만들면 총 6인시, 노동 한 시간당 8개입니다. 세 사람이 각 3시간에 63개를 만들면 시간당 7개예요. 총생산과 생산성 순위를 각각 적어 보세요.','사람 수와 각자의 작업 시간을 곱합니다. 품질이 같은 제품끼리 비교하고 준비 시간도 같은 방식으로 넣으세요.',
['4명이 각 2시간 일해 같은 품질의 제품 72개를 만들었습니다. 인시당 몇 개인가요?',9,'72 ÷ (4×2) = 9입니다.'],
['3명이 각 4시간 일해 96개를 만들었습니다. 인시당 몇 개인가요?',8,'96 ÷ 12 = 8입니다.']],
['기술 도입 전후의 기준 맞추기','시간당 8개에서 10개로 늘면 증가율은 (10−8)/8 = 25%입니다. 도입 전후에 제품 종류나 숙련도가 달라졌는지 확인하세요.','처음 값을 분모로 둡니다. 동시에 바뀐 조건이 있다면 기술만의 효과라고 단정하기 어렵습니다.',
['도입 전 10인시에 100개, 후 8인시에 96개입니다. 생산성 증가율(%)과 기술 이외의 가능한 원인을 쓰세요.',20,'10에서 12로 20% 증가했습니다. 숙련도 차이도 가능해요.'],
['도입 전 12인시에 96개, 후 10인시에 100개입니다. 생산성 증가율(%)과 다른 설명은?',25,'8에서 10으로 25% 늘었습니다. 제품 구성이 달라졌을 수 있어요.']],
['추가로 생긴 가치를 누가 얻나요?','가상 공장에서 추가 매출 100만 원 중 원재료와 기계 비용이 60만 원 늘면 임금과 이익에 나눌 추가 금액은 40만 원입니다. 임금이 10만 원 늘면 나머지는 30만 원입니다. 다른 비용은 고정이라고 가정합니다.','매출 전체를 이익으로 보면 비용이 빠집니다. 임금 총액이 늘어도 인원과 노동시간을 모르면 개인의 시급은 알 수 없어요.',
['가상 인쇄소의 월 추가 매출 90만 원, 추가 비임금 비용 50만 원, 임금 총액 증가 16만 원입니다. 남는 추가 이익은 몇 만 원인가요? 노동자 개개인의 처우도 나아졌는지 설명하세요.',24,'90−50−16 = 24입니다. 인원과 개인별 시간·임금을 알아야 합니다.'],
['가상 제과점의 추가 매출 120만 원, 추가 비임금 비용 65만 원, 임금 증가 25만 원입니다. 추가 이익은 몇 만 원이며 개인별 혜택 판단에 무엇이 필요한가요?',30,'120−65−25 = 30입니다. 개인별 근무 시간과 임금 분포가 필요합니다.']]
]]};
const $=s=>document.querySelector(s);
function add(parent,tag,text){
 const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
}
const stages=['퀴즈','중간평가','기말평가'], article=$('article'), states=new Map();
let key,course,state;
function activate(id){
 key=id;course=courses[id];
 if(!states.has(id))states.set(id,{step:0,attempts:[],review:false,name:''});
 state=states.get(id);
 for(const button of document.querySelectorAll('nav button'))button.setAttribute('aria-pressed',button.dataset.id===key);
 $('h1').textContent=course[1];$('#goal').textContent=course[2];render();
}
function render(){
 const n=state.step;
 $('ol').replaceChildren();
 stages.forEach((label,j)=>{
  const li=add($('ol'),'li',(j<n?'✓ ':String(j+1)+' · ')+label);
  if(j<n)li.className='done';
  if(j===n)li.setAttribute('aria-current','step');
 });
 article.replaceChildren();$('#award').hidden=n!==3;
 if(n===3){
  add(article,'h2','주제 과정을 마쳤습니다');
  state.attempts.forEach((tries,j)=>{
   const d=add(article,'details','');add(d,'summary',stages[j]+' · '+(tries.length===1?'첫 응답에서 수치 일치':'해설 후 연습 포함'));
   for(const t of tries)add(d,'p',t.q[0]+'\n내 답  '+t.value+' · '+t.reason+'\n자기점검  '+t.reflection);
  });
  $('#name').value=state.name;$('#learner').textContent=state.name;
  $('#paper strong').textContent=course[0]+' · '+course[1];
  $('#work').textContent='학습 목표　'+course[2];
  $('#date').textContent=state.date;
  return;
 }
 const [title,lesson,help,...tasks]=course[3][n];
 const tries=state.attempts[n]??=[];
 add(article,'h2',title);add(article,'p',lesson);
 const detail=add(article,'details','');add(detail,'summary','헷갈릴 때 살펴보기');add(detail,'p',help);
 const last=tries.at(-1),q=state.review?last.q:tasks[tries.length%2];
 add(article,'h3',stages[n]+(tries.length&&!state.review?' · 해설 후 연습':''));
 add(article,'blockquote',q[0]);
 const form=add(article,'form','');
 function field(label,type,value=''){
  const box=add(form,'label',label);
  const input=add(box,type==='text'?'textarea':'input','');
  if(type==='number'){input.type=type;input.step='any'}
  input.required=true;input.value=value;
  input.oninput=()=>{if(type==='text')input.setCustomValidity(input.value.trim()?'':'자신의 말로 적어 보세요.');if(!state.review)state[type]=input.value};
  return input;
 }
 if(!state.review){
  const value=field('수치만 입력하세요','number',state.number);
  const reason=field('어떤 자료와 원리를 썼나요? 풀이와 이유를 설명하세요.','text',state.text);
  add(form,'button','제출하고 비교하기');
  form.onsubmit=e=>{
   e.preventDefault();tries.push({q,value:value.value,reason:reason.value});
   state.number=state.text='';state.review=true;render();article.focus();
  };
 }else{
  const correct=Number(last.value)===q[1];
  add(form,'p','내 답　'+last.value+' · '+last.reason);
  add(form,'h3',correct?'수치가 맞습니다. 설명도 비교해 보세요.':'수치를 다시 확인해 보세요.');
  add(form,'p',q[2]);
  add(form,'small','설명은 자동 채점하지 않습니다. 자료의 값, 판단 근거와 적용 조건을 비교하세요.');
  const reflection=field('자기점검 · 내 설명에서 맞은 부분이나 고칠 점은 무엇인가요?','text',last.reflection);
  reflection.addEventListener('input',()=>{last.reflection=reflection.value});
  add(form,'button',correct?(n===2?'수료 기록 보기':'다음 학습으로'):'다른 사례로 다시 연습');
  form.onsubmit=e=>{
   e.preventDefault();state.review=false;
   if(correct)state.step++;
   if(state.step===3)state.date=new Date().toLocaleDateString('ko-KR');
   render();article.focus();
  };
 }
}
for(const [id,c] of Object.entries(courses)){
 const button=add($('nav'),'button',c[0]);button.dataset.id=id;
 button.onclick=()=>{history.replaceState(null,'','#'+id);activate(id)};
}
$('#name').oninput=e=>{state.name=e.target.value.trim();$('#learner').textContent=state.name};
$('#print').onclick=()=>{if(!state.name){$('#name').value='';$('#name').reportValidity();return}window.print()};
activate(Object.hasOwn(courses,location.hash.slice(1))?location.hash.slice(1):'math');
})();
