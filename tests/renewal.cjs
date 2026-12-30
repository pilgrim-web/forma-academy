const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
const answers={
'economy-12':[1,
 ['한 시간에 동시에 못 하니 11점 동아리가 최선이다. 포기한 독서는 8점이다.','산책과 합산하지 않는다. 독서가 11을 넘으면 바꾼다.',8,3],
 ['추가 편익은 18−13=5점인데 다른 일의 7점을 포기해야 한다.','순편익이 −2점이라 중단한다. 대안이 4점이면 계속한다.',5,-2],
 ['손실 6상자를 피하는 대신 오늘 4상자를 포기하니 2상자 이득이다.','당장 배급이 필요한 사람에게는 불리하다. 오늘 한 상자를 두 배로 평가하면 결론이 뒤집힌다.',6,2],
 ['환불 불가 비용은 양쪽에 같다. 가면 지금부터 6천 원, 집은 7천 원이다.','집을 고른다. 교통비가 없다면 행사 8천 원이 더 크다.',0,6]],
'philosophy-5':[2,
 ['가위를 같은 수로 주면 편애가 줄지만 쓰기 어려우면 참여할 수 없다.','같은 수를 먼저 주되 학생들이 써 보고 필요하면 바꾼다.',1,0],
 ['열 분씩이면 기다리는 사람이 시간을 알지만 한 사람은 7분밖에 못 읽는다.','다른 예약도 지키려면 미리 준비하거나 남은 17분을 반으로 나눈다.',7,1],
 ['순서가 같아도 실제로 뛴 시간은 1분이다. 시간표를 지킬 이유도 있다.','나머지 4분은 다음날 먼저 쓰게 하되 다음날 참여가 가능한지 묻겠다.',1,0],
 ['발언 횟수는 같지만 4분은 240초라서 20초의 12배다.','한 번씩 보장하고 기본 시간을 맞춘 뒤 남은 시간에 질문을 받자. 통역 시간은 따로 두자.',0,240]],
'music-6':[1,
 ['기호로 1,2,4를 치고 3은 쉬었다가 4에 돌아온다.','3에 손은 쉬고 발만 짚어 늦거나 빨라지지 않게 연습한다.',3,4],
 ['두 묶음에서 2는 쉬고 강세가 첫째에서 셋째로 옮겨 간다.','발 간격은 같게 하고 3박의 손뼉만 더 크게 한다.',3,0],
 ['원래 1,3,4에서 소리를 내고 2는 쉰다. 새 리듬은 1,2,4이다.','3에서 손을 쉬고 발은 유지한다. 손뼉 세 번인 것은 같다.',2,3],
 ['1과 4에서 치고 2와 3은 연달아 쉰다.','하나의 쉼보다 기다림이 길어서 2와 3도 발로 센다.',2,4]],

'math-8':[1,
 ['(1,6)과 (3,12)를 읽었다. 6÷2=3천 원씩 늘고 처음 3천 원이므로 y=3x+3. 3시간에 12천 원, 0~4시간까지다.','처음 점의 6은 기본료가 아니다. 4시간은 15천 원이고 연장 요금은 모른다.',3,15],
 ['2분간 4L가 빠져 분당 −2L다. y=12−2x이므로 3분 6L, 6분이면 빈다.','7분에 −2L라고 볼 수 없다. 0~6분에서만 이 직선을 쓴다.',-2,6],
 ['A는 묶음당 1천 원에 기본 6천 원이다. x+6=3x에서 x=3이고 양쪽 9천 원이다.','4묶음은 10과 12라 A가 싸다. 정수 0~6에 한정한다.',3,10],
 ['1주 6, 3주 14이므로 주당 4천 원. 처음 2천 원이라 4주 말 18천 원이다.','y=4x+2에서 3주 14가 맞다. 입금은 주말에만 하므로 중간에는 일정하다.',2,18]],
'physics-8':[2,
 ['질량 2kg인 A와 B만 비교했다. 2초간 2와 6m/s가 늘어 1과 3m/s²다. 힘을 세 배로 하니 가속도도 세 배다.','같은 바닥에서 출발과 시간도 맞춰 반복하고 마찰을 확인한다.',1,3],
 ['B의 끝 속도 10이 더 크지만 6에서 시작했다. A는 8÷2=4, B는 4÷2=2m/s²다.','힘이 같고 무거운 쪽 변화가 작다. 처음 속도도 같게 하고 센서를 점검하겠다.',4,4],
 ['3−7=−4m/s, 2초로 나누면 −2m/s²다. 3kg에 곱하면 −6N이다.','아직 오른쪽 이동 중이고 힘은 왼쪽이다. 초기 속도를 고정하고 마찰을 바꾸어 보겠다.',-2,-6],
 ['합 18을 3번으로 나누면 6m/s이다. 3초로 나누면 2m/s²다.','반복해도 센서가 한 방향으로 틀리면 평균도 믿기 어렵다. 기준 장치와 비교한다.',6,2]]
};
(async()=>{
 const b=await chromium.launch({executablePath:process.env.BROWSER_PATH});
 try{
 let log='# 대표 수업 학생용 화면 모의 수행\n\n제작자가 작성한 답을 학생용 브라우저에 입력했다. 3번은 미리 연습, 4번은 기기 시각을 옮긴 별도 문항이다. 실제 학습자 응답이나 7일 뒤 성취 자료가 아니다.\n';
 for(const [key,[practice,...rows]] of Object.entries(answers)){
  const p=await b.newPage();p.setDefaultTimeout(3200);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL('pilot.html').href+'?lesson='+key);
  const btn=t=>p.getByRole('button',{name:t,exact:true}).click();
  const slider=p.locator('input[type=range]');
  await p.check('#keep');
  log+='\n## '+await p.innerText('h1')+'\n';
  if(key==='math-8'){
   await slider.first().press('ArrowRight');await slider.last().press('ArrowRight');
   assert.match(await p.innerText('.lab'),/두 점이 모두/);
  }else if(key==='physics-8'){
   for(const [v,j] of [[1,-1],[2,0],[3,1]]){
    if(j>=0)await slider.nth(j).press('ArrowRight');
    await p.selectOption('.lab select',{index:v});await btn('2초 뒤 기록');
   }
   assert.match(await p.innerText('.lab'),/예상과 맞아요/);
  }
  if(key==='economy-12'||key==='philosophy-5'){
   for(const index of [0,1,2])await p.selectOption('.lab select',{index});
  }
  if(key==='music-6')await btn('준비 네 박과 예시 듣기');
  log+='\n'+(await p.innerText('.lab')).replaceAll('\n',' ')+'\n';
  await p.locator('article .actions button').nth(practice).click();await btn('첫 과제 시작');
  for(const [i,[text,revision,a,c]] of rows.entries()){
   if(i===2){await btn('7일 뒤 확인');await btn('미리 연습하기')}
   if(i===3){await p.clock.setFixedTime(new Date(Date.now()+8*86400000));await btn('7일 뒤 확인');await btn('다른 자료로 지연 확인 시작')}
   const title=await p.innerText('article h2');
   if(key==='math-8')assert(await p.isVisible('article svg'));
   if(key==='music-6'){
    await btn('준비 네 박과 예시 듣기');
    await p.locator('article .lab summary').click();
    assert.match(await p.innerText('.lab'),/●|강/);
   }
   await p.fill('textarea',text);await btn('답 남기고 예시 비교');
   const choices=[];
   for(const [j,v] of [a,c].entries()){
    const f=p.locator('.probe').nth(j);
    if(await f.evaluate(e=>e.tagName==='SELECT')){await f.selectOption(String(v));choices.push(await f.evaluate(e=>e.selectedOptions[0].text))}
    else{await f.fill(String(v));choices.push(v)}
   }
   await btn('근거 확인하기');assert(await p.isVisible('.comparison'),title);
   for(const s of await p.locator('article select').all())await s.selectOption('확인');
   await p.fill('textarea',revision);await btn('자기점검 마치기');
   assert((await p.innerText('article')).includes(revision));
   log+='\n### '+(i+1)+'. '+title+'\n\n첫 제출 — '+text+'\n\n근거 확인 — '+choices.join(' / ')+'\n\n수정·보완 — '+revision+'\n';
   if(!i)await btn('새 문제 →');
  }
  await btn('내 기록');await p.reload();
  for(const [a,r] of rows)for(const s of [a,r])assert((await p.innerText('article')).includes(s));
  await p.uncheck('#keep');await p.reload();
  await p.locator('article .actions button').nth((practice+1)%2).click();
  assert(await p.locator('article .primary').isDisabled());
  await p.locator('article .actions button').nth(practice).click();await btn('첫 과제 시작');
  await p.fill('textarea','아직 잘 모르겠다');await btn('힌트 보기');await btn('답 남기고 예시 비교');
  for(const f of await p.locator('.probe').all())if(await f.evaluate(e=>e.tagName==='SELECT'))await f.selectOption('0');else await f.fill('999');
  await btn('근거 확인하기');assert(!await p.isVisible('.comparison'));
  assert.deepEqual(errors,[]);console.log(key,'PASS');await p.close();
 }
 if(process.env.WRITE_REPORT)fs.writeFileSync('curriculum/3.0/renewal/walkthrough.md',log);
 }finally{await b.close()}
})();
