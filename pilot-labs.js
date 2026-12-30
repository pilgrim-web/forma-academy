'use strict';
function pilotLab(parent,key){
 const box=document.createElement('section');
 box.className='lab';parent.append(box);
 const el=(tag,text='',host=box)=>{
  const node=document.createElement(tag);node.textContent=text;host.append(node);return node;
 };
 const range=(name,max,value,host=box)=>{
  const label=el('label',name,host),input=el('input','',label);
  input.type='range';input.min=0;input.max=max;input.value=value;
  return input;
 };
 const status=()=>{
  const p=el('p');p.setAttribute('role','status');return p;
 };
 if(key==='biology-4'){
  el('h3','두 병의 물 높이를 따라가요');
  el('p','같은 크기의 병에 물을 20mL씩 담고 입구를 막았어요. 빛과 온도는 같아요. 3시간 뒤 어느 병의 물이 더 많이 줄어들까요?');
  const pair=el('div');pair.className='pair';
  const plants=['잎이 있는 가지','잎을 뗀 가지'].map((name,i)=>{
   const cell=el('div','',pair);
   el('strong',name,cell);
   const art=el('div','',cell);
   art.innerHTML=`<svg viewBox="0 0 150 180" aria-hidden="true">
    <rect x="35" y="83" width="80" height="88" rx="8" fill="white" stroke="#27577b" stroke-width="2"/>
    <rect class="water" x="37" width="76" fill="#75cefa"/>
    <path d="M75 149V18M75 52L48 31M75 65L102 46" stroke="#257453" stroke-width="5" fill="none"/>
    ${i?'':'<path d="M66 45Q25 52 22 10Q64 8 66 45M87 55Q83 19 129 24Q121 61 87 55" fill="#23a56d"/>'}
    <rect x="30" y="75" width="90" height="12" rx="5" fill="#254863"/>
    <path d="M35 99h80M35 134h12M35 169h12" stroke="#27577b" stroke-dasharray="3 2"/>
    <g font-size="11" fill="#243655"><text x="5" y="103">20</text><text x="5" y="138">10</text><text x="12" y="173">0</text></g></svg>`;
   return [art.querySelector('rect.water'),el('div','',cell)];
  });
  const time=range('시간을 움직여 보세요',3,0),msg=status();
  time.oninput=()=>{
   const h=Number(time.value),loss=[[0,2,5,8],[0,0,1,2]];
   plants.forEach(([water,label],i)=>{
    const left=20-loss[i][h];
    water.setAttribute('height',left*3.5);water.setAttribute('y',169-left*3.5);
    label.textContent='남은 물 '+left+'mL';
   });
   time.setAttribute('aria-valuetext',h+'시간');
   msg.textContent=h===0?'시작할 때 두 병의 눈금이 같아요.':h+'시간 뒤 · 잎이 있는 쪽은 '+loss[0][h]+'mL, 없는 쪽은 '+loss[1][h]+'mL 줄었어요. 차이는 '+(loss[0][h]-loss[1][h])+'mL예요.';
  };
  time.oninput();
  el('small','연습용 가상 관찰값이에요. 물 높이만으로 줄어든 물이 모두 잎에서 나왔다고 확정할 수는 없어요. 가지를 자른 곳에서도 물이 나갈 수 있어요.');
 }else if(key==='communication-8'){
  el('h3','어떤 질문을 먼저 건넬까요?');
  el('p','모둠 발표를 앞두고 두 친구의 말이 엇갈립니다. 한쪽의 실수를 가정하지 않고 이유를 알아보세요.');
  el('blockquote','지우　“어제 모두에게 연습 장소를 보냈어.”');
  el('blockquote','하람　“난 장소가 바뀐 줄 몰랐어.”');
  const choices=el('div');choices.className='questions';
  const answer=status(),why=el('small');
  const question=el('input','',el('label','먼저 내 질문 한 문장을 써 보고, 아래에서 가장 가까운 질문을 골라 보세요.'));
  question.type='text';question.className='probe';question.style.width='100%';
  box.insertBefore(question.parentElement,choices);
  const prompts=[
   ['하람아, 왜 공지를 무시했어?','하람　“무시한 게 아니야. 공지를 못 봤어.”','이 질문은 공지를 봤다는 전제를 담고 있어요. 전달 경로부터 확인해 보세요.'],
   ['지우야, 어디에 몇 시에 올렸어?','지우　“어제 오후 다섯 시에 새 단체방에 올렸어.”','보낸 시각과 장소를 알았어요. 하람이 언제 그 방에 들어왔는지도 확인해 보세요.'],
   ['하람아, 새 단체방에 언제 들어왔어?','하람　“오늘 아침에 처음 방에 들어왔어.”','보낸 시각과 입장 시각을 비교하세요. 입장 전 메시지를 볼 수 있었는지는 아직 확인하지 않았어요.']
  ];
  const seen=new Set();
  const note=el('p');
  const reply=el('div');
  function respond(){
   reply.replaceChildren();
   el('p','내 질문 · '+(question.value||'선택한 질문으로 연습합니다.'),reply);
   el('blockquote','하람　“결국 내가 잘못했다는 거야?”',reply);
   const feedback=el('p','',reply);feedback.setAttribute('role','status');
   for(const [q,a] of [
    ['“맞아. 네가 먼저 읽었어야 해.”','하람　“입장도 안 했는데 어떻게 읽어?” 책임을 단정했어요. 확인할 수 있는 기록으로 돌아가세요.'],
    ['“탓하는 것처럼 들렸구나. 들어온 뒤 이전 글이 보였어?”','하람　“입장 전 글은 안 보여. 그런데 초대는 어제 왔어.” 초대와 입장은 다른 사건입니다. 이제 지우에게 두 시각과 메시지 공개 범위를 요약해 보세요.']
   ]){
    const b=el('button',q,reply);b.onclick=()=>{feedback.textContent=a};
   }
   reply.append(feedback);
  }
  prompts.forEach(([q,a,feedback],i)=>{
   const b=el('button',q,choices);
   b.onclick=()=>{
    seen.add(i);if(seen.has(1)&&seen.has(2))respond();
    for(const item of choices.children)item.setAttribute('aria-pressed',item===b);
    answer.textContent=a;why.textContent=feedback;
    note.textContent=seen.has(1)&&seen.has(2)?'이제 두 사람에게 설명해 보세요. “어제 전송했고 오늘 입장했어. 이전 메시지가 보이는지 같이 확인해 볼까?”처럼 사실과 확인할 일을 나눠 말할 수 있어요.':'';
   };
  });
 }else{
  el('h3','숲의 나무 수를 바꿔 보세요');
  el('p','세 종이 4, 3, 3그루인 숲에서 시작합니다. 총수를 10그루로 유지하면서 관찰 종 수를 2종으로 줄일 수 있을까요?');
  const graph=el('div');graph.className='meter';
  const bars=[],inputs=[];
  const toggle=el('button','개체 수로 보기');
  let percent=true;
  toggle.onclick=()=>{percent=!percent;toggle.textContent=percent?'개체 수로 보기':'구성비로 보기';update()};
  const scale=el('small');
  for(const [i,n] of [4,3,3].entries()){
   bars.push(el('i','',graph));
   const slider=range('가나다'[i]+' 종',15,n);
   inputs.push([slider,el('output','',slider.parentElement)]);
  }
  const msg=status(),explain=el('small');
  function update(){
   const v=inputs.map(([s])=>Number(s.value));
   const total=v.reduce((a,b)=>a+b),count=v.filter(Boolean).length;
   scale.textContent=percent?'구성비 · 전체 폭은 100%입니다.':'개체 수 · 전체 폭은 45그루입니다. 흰 부분은 남은 눈금입니다.';
   inputs.forEach(([s,o],i)=>{
    bars[i].style.width=(total?100*v[i]/(percent?total:45):0)+'%';
    o.textContent=v[i]+'그루';s.setAttribute('aria-valuetext',o.textContent);
   });
   msg.textContent='총 '+total+'그루 · 관찰 '+count+'종'+(total?' · 가장 많은 종의 비율 '+Math.round(100*Math.max(...v)/total)+'%':'');
   explain.textContent=!total?'관찰된 나무가 없어 비율을 구할 수 없습니다.':total===10&&count===2?'성공했습니다. 총수가 같아도 관찰 종 수가 달라집니다. 이제 한 종의 수만 더 늘리면 무엇이 바뀔까요?':'양수인 칸의 수를 세세요. 0으로 만든 종의 개체 수만큼 다른 종에 더해 보세요.';
  }
  inputs.forEach(([s])=>s.oninput=update);
  el('button','처음 수로 되돌리기').onclick=()=>{inputs.forEach(([s],i)=>s.value=[4,3,3][i]);update()};
  update();
 }
}
