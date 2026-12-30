'use strict';
(() => {
  const el = id => document.getElementById(id);
  const langs = FormaI18n.codes;
  activity.lessons['sw-UG']=FormaI18n.translateData(activity.lessons.en);
  const storageKey = 'forma-inquiry-v1-' + activity.key;
  const validUnit=n=>Number.isInteger(n)&&n>=1&&n<=108;
  const openUnit=(start,end=108,step=1)=>visibleNumber(activity.key,'unit-',start,end,step);
  const resolveUnit=n=>openUnit(n)??openUnit(n,1,-1);
  const hashUnit=()=>/^#unit-[1-9]\d{0,2}$/.test(location.hash)?Number(location.hash.slice(6)):0;
  const blank=()=>({answers:['','',''],first:['','',''],shares:[0,0,0,0],beats:[1,1,0,1],empty:false,retries:0,review:false});
  let book, state, unit, failed=false, locked=false, snapshot;
  const key=()=> 'forma-inquiry-v2.1-'+activity.key+'-'+el('profile').value;
  function validRow(r){
    return r && (r.journal===undefined||(
        Array.isArray(r.journal)&&r.journal.length===5&&r.journal.every(a=>typeof a==='string'))) &&
      (r.skills===undefined||(Array.isArray(r.skills)&&r.skills.length===7&&r.skills.every(a=>[-1,0,1,2].includes(a)))) &&
      (r.pages===undefined||(Number.isInteger(r.pages)&&r.pages>=0&&r.pages<=31)) &&
      (r.checks===undefined||(Array.isArray(r.checks)&&r.checks.length===2&&r.checks.every(v=>[-1,0,1].includes(v)))) && ['answers','first'].every(k=>Array.isArray(r[k])&&r[k].length===3&&r[k].every(a=>typeof a==='string'))
      && Array.isArray(r.shares)&&r.shares.length===4&&r.shares.every(n=>Number.isInteger(n)&&n>=0)&&r.shares.reduce((a,b)=>a+b)<=8
      && Array.isArray(r.beats)&&r.beats.length===4&&r.beats.every(n=>[0,1].includes(n))
      && typeof r.empty==='boolean'&&Number.isSafeInteger(r.retries)&&r.retries>=0&&typeof r.review==='boolean';
  }
  function validate(b){
    if((b.edition!==undefined&&b.edition!==2)||
       (b.previous!==undefined&&(!b.previous||typeof b.previous!=='object'||Array.isArray(b.previous)||
        !Object.entries(b.previous).every(([k,r])=>String(+k)===k&&validUnit(+k)&&+k>=37&&validRow(r))))||
       b.format!=='forma-private-2.1'||b.course!==activity.key||b.profile!==el('profile').value||
       !langs.includes(b.lang)||!validUnit(b.last)||!b.rows||Array.isArray(b.rows)||typeof b.rows!=='object'||
       !Object.entries(b.rows).every(([k,r])=>String(+k)===k&&validUnit(+k)&&validRow(r))||!b.rows[b.last])throw Error();
    if(activity.key==='philosophy'&&!b.edition){
      b.previous={};
      for(const [id,row] of Object.entries(b.rows)){
        const n=+id,slot=(n-1)%12;
        if(n<37||(n<=72?slot===0:slot===11))continue;
        if([...row.first,...row.answers].some(Boolean)||row.retries||row.review)b.previous[id]=row;
        b.rows[id]=blank();
      }
      b.edition=2;
    }
    return b;
  }
  function load(){
    locked=false;
    book={format:'forma-private-2.1',edition:2,course:activity.key,profile:el('profile').value,lang:'ko',rows:{},last:1};
    try{
      snapshot=localStorage.getItem(key());
      if(snapshot!==null)book=validate(JSON.parse(snapshot));
      else if(book.profile==='A'){
        const old=JSON.parse(localStorage.getItem(storageKey));
        if(old){
          const r=blank();
          for(const k of ['first','answers','shares','beats','empty'])if(validRow({...r,[k]:old[k]}))r[k]=old[k];
          book.rows[activity.original]=r;
          if(langs.includes(old.lang))book.lang=old.lang;
        }
      }
    }catch{locked=true;}
    select(validUnit(hashUnit())?hashUnit():book.last);
    if(!validUnit(hashUnit()))history.replaceState(null,'','#unit-'+unit);
  }
  function select(n){
    n=resolveUnit(n);
    if(n!==hashUnit())history.replaceState(null,'','#unit-'+n);
    stop();
    panel=0;unit=book.last=n;
    state=book.rows[n] ||= blank();
    state.lang=book.lang;
    render();save();
  }
  function save(){
    book.lang=state.lang;
    try{
      if(locked||snapshot!==localStorage.getItem(key()))throw Error();
      const data=JSON.stringify(book);
      if(data===snapshot){failed=false;progress();return true;}
      localStorage.setItem(key(),data);
      snapshot=data;failed=false;
    }catch{failed=true;}
    progress();
    return !failed;
  }
  function go(n){
    if(!validUnit(n)||!save()){navigation();return;}
    n=resolveUnit(n);history.pushState(null,'','#unit-'+n);
    select(n);el('lesson-content').focus();
  }
  const two=n=>String(n).padStart(2,'0');
  let panel=0;
  function showPanel(next){
    panel=next;
    if(panel!==0)stop();
    document.querySelectorAll('.menu6 [aria-controls]').forEach((tab,i)=>{
      tab.setAttribute('aria-pressed',String(i===panel));
      el(tab.getAttribute('aria-controls')).hidden=i!==panel;
    });
    if(next===2){
      const compare=el('comparison');
      compare.replaceChildren();
      state.answers.forEach((answer,i)=>{
        line(compare,el('questions').querySelectorAll('label')[i].textContent,'h3');
        if(state.first[i])line(compare,t('First answer|첫 답변|Primera respuesta|首次回答')+' · '+state.first[i]);
        line(compare,t('Current answer|현재 답변|Respuesta actual|当前回答')+' · '+(answer||'—'));
      });
    }
  }
  function navigation(){
    const grade=Math.floor((unit-1)/12);
    const gradeName=i=>t('Grade '+i+'|'+i+'학년|Grado '+i+'|'+i+'年级');
    write('outline',t('Course outline|학습 목차|Temario|课程目录'));
    el('bands').setAttribute('aria-label',t('Grade bands|학년군|Niveles|学段'));
    el('bands').replaceChildren(...['4–6','7–9','10–12'].map((range,i)=>{
      const b=button(gradeName(range),()=>go(i*36+1));
      b.disabled=!openUnit(i*36+1,i*36+36);
      b.classList.toggle('on',Math.floor(grade/3)===i);
      b.setAttribute('aria-pressed',String(b.classList.contains('on')));
      return b;
    }));
    const year=el('year');
    year.setAttribute('aria-label',t('Grade|학년|Grado|年级'));
    year.replaceChildren(...Array.from({length:9},(_,i)=>new Option(gradeName(4+i),12*i+1)));
    for(const option of year.options)option.disabled=!openUnit(+option.value,+option.value+11);
    year.selectedIndex=grade;
    year.onchange=()=>go(+year.value);
    el('lessons').replaceChildren(...activity.themes.map((theme,i)=>{
      const n=grade*12+i+1;
      if(!openUnit(n,n))return null;
      const name=n===activity.original?activity.lessons[state.lang][0]:t(theme.concepts[Math.floor(grade/3)]||theme.concepts[0]).split(' · ')[0];
      const b=button(name,()=>go(n)),num=document.createElement('span');
      num.textContent=two(i+1);b.prepend(num);
      if(n===unit){b.className='on';b.setAttribute('aria-current','page');}
      return b;
    }).filter(Boolean));
    const list=el('lessons'),active=list.querySelector('.on');
    if(list.scrollWidth>list.clientWidth)list.scrollLeft=active.offsetLeft-list.offsetLeft;
    el('back-unit').disabled=!openUnit(unit-1,1,-1);el('next-unit').disabled=!openUnit(unit+1);
    el('back-unit').onclick=()=>go(openUnit(unit-1,1,-1));el('next-unit').onclick=()=>go(openUnit(unit+1));
    write('unit-progress',gradeName(4+grade)+' · '+two((unit-1)%12+1)+' / 12');
    el('unit-progress').dataset.unit=unit;
    const pilot=el('pilot');
    if(pilot){
      const key=activity.key+'-'+(grade+4);
      const name={'biology-4':'잎과 물의 이동','biology-9':'생물다양성','communication-8':'엇갈린 진술','philosophy-5':'공평한 분배','music-6':'박과 쉼'}[key];
      pilot.hidden=state.lang!=='ko'||!name||!lessonVisible(activity.key,'unit-'+({'biology-4':2,'biology-9':72,'communication-8':51,'philosophy-5':13,'music-6':25}[key]));
      if(!pilot.hidden){
        pilot.href='pilot.html?lesson='+key;
        pilot.textContent='시범 수업 · '+name+' ↗';
      }
    }
    write('back-unit','← '+t('Previous|이전|Anterior|上一课'));
    write('next-unit',t('Next|다음|Siguiente|下一课')+' →');
    const tabs=['Activity|탐구 활동|Actividad|探究活动',activity.key==='biology'?'Deeper inquiry|심화 탐구|Exploración a fondo|深入探究':'My thinking|생각 기록|Mis ideas|我的想法','Review|확인과 수정|Revisión|检查与修改'].map(t);
    document.querySelectorAll('.menu6 [aria-controls]').forEach((tab,i)=>{
      tab.textContent=tabs[i];tab.onclick=()=>showPanel(i);
    });
    write('to-journal',tabs[1]+' →');write('to-review',tabs[2]+' →');
    el('to-journal').onclick=()=>{showPanel(1);el(activity.key==='biology'?'depth':'answer-0').focus();};
    el('to-review').onclick=()=>{showPanel(2);el('review-tab').focus();};
    const size=()=>{
      const large=el('lesson-content').classList.contains('big6');
      write('large',large?'A−':'A+');
      el('large').setAttribute('aria-label',t('Large text|큰 글씨|Texto grande|大字'));
      el('large').setAttribute('aria-pressed',String(large));
    };
    size();
    el('large').onclick=()=>{el('lesson-content').classList.toggle('big6');size();};
  }
  const t = label => FormaI18n.text(label,langs.indexOf(state.lang));
  const write = (id,text) => { el(id).textContent=text; };
  const button = (text, action) => {
    const b=document.createElement('button');
    b.textContent=text;
    b.onclick=action;
    return b;
  };
  function progress() {
    write('count',state.retries+' · '+t('Retries|재도전|Reintentos|重试')+' / '+state.answers.filter(a=>a.trim()).length+' / 3 · '+t('Drafts|작성한 답|Respuestas|已作答'));
    write('notice',failed ? t('Not saved. Print your work before leaving.|저장하지 못했어요. 나가기 전에 인쇄하세요.|No se guardó. Imprime antes de salir.|未保存，请在退出前打印。') : '');
  }
  function share(model) {
    const names=t('Ara,Bo,Cam,Dee|아라,보람,찬,다온|Ara,Bea,Cam,Dani|阿拉,小博,小晨,小丹').split(',');
    const rows=[];
    const left=document.createElement('p');
    const change=button('',()=>{state.empty=!state.empty; refresh(); save();});
    function refresh() {
      const rest=8-state.shares.reduce((a,b)=>a+b);
      left.textContent=t('New pencils left|남은 새 색연필|Lápices nuevos sin repartir|剩余新笔')+' · '+rest;
      change.textContent=state.empty?t('Start Ara with six|아라가 여섯 자루 가진 경우|Ara empieza con seis|阿拉原有六支'):t('Try everyone starting with zero|모두 빈손인 경우|Todos empiezan sin lápices|大家原来都没有笔');
      rows.forEach(({label,bar,minus,plus,value},i)=>{
        const n=state.shares[i], base=i===0&&!state.empty?6:0;
        label.textContent=names[i];
        value.textContent=base+' + '+n+' = '+(base+n);
        bar.style.width=((base+n)*100/14)+'%';
        minus.disabled=n===0;
        plus.disabled=rest===0;
      });
    }
    model.append(t('Start + new = total|처음 가진 수 + 새로 받은 수 = 전체|Iniciales + nuevos = total|原有 + 新分到 = 总数'),left);
    names.forEach((name,i)=>{
      const row=document.createElement('div'), group=document.createElement('div');
      row.className='share';
      const label=document.createElement('span'), bar=document.createElement('i'), value=document.createElement('output');
      const step=d=>{state.shares[i]+=d; refresh(); save();};
      const minus=button('−',()=>step(-1)), plus=button('+',()=>step(1));
      minus.setAttribute('aria-label',name+' − 1');
      plus.setAttribute('aria-label',name+' + 1');
      group.append(label,bar);
      row.append(group,value,minus,plus);
      model.append(row);
      rows.push({label,bar,value,minus,plus});
    });
    model.append(change);
    const more=document.createElement('details'), heading=document.createElement('summary');
    heading.textContent=t('Explore further · Grades 4–6|더 탐구하기 · 4~6학년|Para explorar · 4.º a 6.º|继续探究 · 四至六年级');
    more.append(heading);
    for(const prompt of [
      '4 · Draw two different ways to share. Point to the one you prefer and explain it aloud.|4학년 · 두 가지 분배 방법을 그리고, 더 마음에 드는 그림을 짚어 이유를 말해요.|4.º · Dibuja dos repartos. Señala el que prefieres y explica por qué.|四年级 · 画出两种分法。指出更喜欢的一种并说出理由。',
      '6 · Groups of 2, 4 and 6 share six pencils. The smallest group needs to make a large poster. When would your rule fail? Revise it.|6학년 · 2명, 4명, 6명인 세 모둠이 여섯 자루를 나눠요. 가장 작은 모둠만 큰 포스터를 만든다면 내 규칙은 어디서 어긋날까요? 규칙을 고쳐 보세요.|6.º · Grupos de 2, 4 y 6 reparten seis lápices. El más pequeño debe hacer un cartel grande. ¿Cuándo falla tu regla? Ajústala.|六年级 · 三组分别有两人、四人和六人，要分六支笔。只有最小的一组要画大海报。你的规则在什么情况下不合适？试着修改。'
    ]) {
      const line=document.createElement('p');
      line.textContent=t(prompt);
      more.append(line);
    }
    model.append(more);
    refresh();
  }

  let audio;
  function rhythm(model) {
    const row=document.createElement('div');
    row.className='beats';
    const keys=state.beats.map((_,i)=>{
      const b=button('',()=>{state.beats[i]=1-state.beats[i]; update(); save();});
      function update(){
        b.textContent=(i+1)+(state.beats[i]?' ●':' ○');
        b.setAttribute('aria-pressed',String(!!state.beats[i]));
      }
      update();
      row.append(b);
      return b;
    });
    model.append(row);
    listen(model,state.beats,100,.18,keys);
  }
  let playing,serial=0;
  function stop(){
    serial++;
    if(playing){
      playing.timers.forEach(clearTimeout);
      playing.nodes.forEach(n=>{try{n.stop();}catch{}});
      playing.keys.forEach(b=>{b.disabled=false;b.classList.remove('pulse');});
      playing=null;
    }
  }
  function listen(model,notes,tempo,level,keys=[]){
    const play=button(t('Play|듣기|Escuchar|播放'),async()=>{
      stop();
      const ticket=serial;
      playing={keys:[play,...keys],timers:[],nodes:[]};
      playing.keys.forEach(b=>b.disabled=true);
      try{
        audio ||= new AudioContext();await audio.resume();
        if(ticket!==serial)return;
        const step=60/tempo,start=audio.currentTime+.05;
        notes.forEach((n,i)=>{
          const at=start+i*step;
          if(keys[i]){
            playing.timers.push(setTimeout(()=>keys[i].classList.add('pulse'),50+i*step*1000),
              setTimeout(()=>keys[i].classList.remove('pulse'),50+(i+.8)*step*1000));
          }
          if(!+n)return;
          const osc=audio.createOscillator(),gain=audio.createGain();
          playing.nodes.push(osc);
          osc.frequency.value=[0,330,392,494][n];
          gain.gain.setValueAtTime(level,at);
          gain.gain.exponentialRampToValueAtTime(.001,at+step*.7);
          osc.connect(gain).connect(audio.destination);osc.start(at);osc.stop(at+step*.75);
        });
        playing.timers.push(setTimeout(stop,60+notes.length*step*1000));
      }catch{if(ticket===serial){stop();play.textContent=t('Tap by hand|손으로 짚어요|Marca a mano|用手打拍');}}
    });
    model.append(play);
  }
  const rubrics={
    philosophy:'Which detail supports your rule? Explain a rival view fairly. Change one fact and test both views again.|어떤 사실이 내 기준을 뒷받침하나요? 반대편 이유도 공정하게 설명하고 사실 하나를 바꿔 두 입장을 다시 시험해요.|¿Qué dato apoya tu criterio? Explica otra postura con justicia. Cambia un dato y prueba ambas.|哪个细节支持你的标准？公平说明另一观点，改变一个事实后再检验两者。',
    communication:'Can someone act on your words alone? Underline a possible misunderstanding. Revise it and compare with your first answer.|말만 듣고 행동할 수 있나요? 오해할 표현에 밑줄을 그어요. 고친 뒤 첫 답변과 비교하세요.|¿Se puede actuar solo con tu mensaje? Subraya una ambigüedad, corrígela y compara con tu primera respuesta.|只凭这段话能行动吗？标出可能误解之处，修改并对照初稿。',
    biology:'Which observation supports your claim? Name another cause and a comparison that could separate the two.|어떤 관찰이 근거인가요? 다른 원인과 두 설명을 구별할 비교 방법을 제시해요.|¿Qué observación apoya tu idea? Propón otra causa y una comparación para distinguirlas.|哪项观察支持你的说法？提出另一原因并设计能区分两者的比较。',
    music:'Point to a beat as evidence. Can a partner reproduce your change from the symbols alone?|근거가 되는 박을 짚어요. 친구가 기호만 보고 바꾼 부분을 연주할 수 있나요?|Señala un pulso como evidencia. ¿Puede otra persona reproducir el cambio solo con signos?|指出作为依据的拍子。同伴只看符号能重现变化吗？'
  };
  function line(parent,text,tag='p'){
    const p=document.createElement(tag);p.textContent=text;parent.append(p);return p;
  }
  function quiz(index,prompt,correct,other,reason){
    const group=line(el('checks'),'','fieldset');
    line(group,(index+1)+'. '+prompt,'legend');
    const output=document.createElement('output');
    output.setAttribute('aria-live','polite');
    const choices=[correct,other];
    const order=(unit+Math.floor(unit/5)+index)%2?[1,0]:[0,1];
    function respond(value){
      for(const b of group.querySelectorAll('button'))b.setAttribute('aria-pressed',String(+b.dataset.choice===value));
      output.textContent=(value===0?t('Correct. |맞았어요. |Correcto. |正确。'):t('Try again. |다시 생각해 보세요. |Inténtalo de nuevo. |再试一次。'))+reason;
    }
    for(const value of order){
      const b=button(choices[value],()=>{
        state.checks ||= [-1,-1];
        state.checks[index]=value;
        respond(value);save();
      });
      b.dataset.choice=value;
      group.append(b);
    }
    group.append(output);
    if(state.checks?.[index]>=0)respond(state.checks[index]);
  }
  function biologyReview(theme,g,pairs){
    const [mechanism,story,question,right,wrong,reason]=theme.depth.map(t);
    write('explanation',mechanism);
    line(el('depth'),t('Look closer|한 걸음 더|Para profundizar|深入思考'),'strong');
    line(el('depth'),story);
    line(el('depth'),t(theme.transfer));
    line(el('depth'),t('Now return to the original observation above.|이제 위의 첫 관찰 자료로 돌아가 아래 질문에 답해 보세요.|Ahora vuelve a la observación inicial.|现在回到上方的原始观察。'));
    if(unit===97){
      quiz(0,t('Which result supports unequal cell elongation rather than a simple initial tilt?|처음부터 줄기가 기울어 있었다는 설명과 구분해 세포 신장 차이를 지지하는 결과는 무엇인가요?|¿Qué resultado apoya el alargamiento celular desigual frente a una inclinación inicial?|哪项结果支持细胞伸长不均，而非最初倾斜？'),
        t('After the light switches sides, cells on the new shaded side elongate more.|빛의 방향을 바꾸자 새로 그늘진 쪽 세포가 더 길어진다.|Al cambiar la luz de lado, se alargan más las células del nuevo lado sombreado.|换边照光后，新背光侧细胞伸长更多。'),
        t('One final photo shows a curved stem.|마지막 사진 한 장에서 줄기가 굽어 있다.|Una foto final muestra un tallo curvo.|最后一张照片显示茎弯曲。'),
        t('Compare cell length changes on both sides before and after switching the light. A final angle alone cannot show how growth differed.|빛의 방향을 바꾸기 전후에 양쪽 세포 길이의 변화를 비교하세요. 마지막 각도만으로는 양쪽이 어떻게 다르게 자랐는지 알 수 없습니다.|Compara cambios en la longitud celular a ambos lados antes y después de mover la luz. El ángulo final no revela cómo creció cada lado.|比较换边照光前后两侧细胞长度的变化。最终角度不能说明两侧如何生长。'));
    }else quiz(0,question,right,wrong,reason);
    if(!pairs){
      quiz(1,t('What can the two drawings alone show?|그림 두 장만 보고 확인할 수 있는 것은 무엇인가요?|¿Qué muestran por sí solos los dos dibujos?|仅凭两幅图可以确定什么？'),
        t('The tip bent to the right.|줄기 끝이 오른쪽으로 굽었다.|La punta se curvó a la derecha.|茎尖向右弯。'),
        t('Light was the only cause.|빛만이 원인이었다.|La luz fue la única causa.|光是唯一原因。'),
        t('Compare the outline before and after. To test a cause we need another comparison.|두 그림의 윤곽을 비교해요. 원인을 확인하려면 조건을 바꾼 다른 비교가 필요해요.|Compara las siluetas. Probar una causa requiere otra comparación.|比较前后轮廓。判断原因还需要对照。'));
      return;
    }
    const delta=pairs.map(([a,b])=>b-a),[a,b]=pairs[0],total=delta.reduce((s,v)=>s+v,0);
    const diff=(x,y)=>y+' − '+x+' = '+(y-x);
    let ask=t('First pair|첫째 쌍|Primer par|第一组')+' · B − A',answer=b-a,work=diff(a,b);
    if(g===0){
      ask=t('How far apart are the two readings?|두 측정값의 차이의 크기는 얼마인가요?|¿Cuánto separa las dos mediciones?|两个测量值相差多少？');
      answer=Math.abs(b-a);work=diff(Math.min(a,b),Math.max(a,b));
    }else if([1,2,3].includes(g)){
      const j=pairs.length-1;
      ask=t('Last pair|마지막 쌍|Último par|最后一组')+' · B − A';
      answer=delta[j];work=diff(...pairs[j]);
      if(g<3){ask=t('How far apart are A and B in the last pair?|마지막 쌍에서 A와 B는 얼마나 차이 나나요?|¿Cuánto difieren A y B en el último par?|最后一组A和B相差多少？');answer=Math.abs(answer);work=diff(Math.min(...pairs[j]),Math.max(...pairs[j]));}
    }else if(g===6){
      ask=t('Range of B − A|B − A의 범위|Rango de B − A|B − A 的极差');
      const lo=Math.min(...delta),hi=Math.max(...delta);
      answer=hi-lo;work=hi+' − ('+lo+') = '+answer;
    }else if(g>=4){
      const d=g===7?delta.slice(1):delta;
      ask=(g===7?t('Exclude pair 1. |첫째 쌍 제외 · |Excluye el primer par. |去掉第一组。'):'')+t('Mean of B − A (round to hundredths)|B − A의 평균(소수 둘째 자리까지)|Media de B − A (a centésimas)|B − A 的均值（保留两位小数）');
      answer=+((g===7?total-delta[0]:total)/d.length).toFixed(2);
      work='('+d.map(n=>n<0?'('+n+')':n).join(' + ')+') ÷ '+d.length+' ≈ '+answer;
    }
    quiz(1,ask,String(answer),String(+(answer+1).toFixed(2)),work);
  }
  function objective(theme,g,concept){
    const band=Math.floor(g/3),k=activity.key;
    write('grade-label',t('Grade goal|학년 목표|Meta del grado|年级目标'));
    write('unit-label',t('Unit goal|단원 목표|Meta de la unidad|单元目标'));
    write('lesson-label',t('Today’s goal|오늘의 수업 목표|Meta de hoy|本课目标'));
    write('grade-goal',t(activity.grades[g]));
    write('unit-goal',t(theme.objectives[band]||theme.objectives[0]));
    if(k==='philosophy'&&g<3)return t(theme.elementary[g]);
    if(unit===activity.original)return activity.lessons[state.lang][1];
    const focus=theme.focus?t(theme.focus[k==='philosophy'?band-1:band]):k==='biology'?t(theme.measure).split(' · ')[0]:concept.split(' · ')[0];
    return focus+' · '+t(activity.outcomes[g]);
  }
  function lesson(model){
    const g=Math.floor((unit-1)/12),i=(unit-1)%12,band=Math.floor(g/3),k=activity.key;
    const theme=activity.themes[i],concept=t(theme.concepts[band]||theme.concepts[0]);
    const questions=t(activity.tasks[g]).split(' / ');
    let scene='',check=t(rubrics[k]),pairs;
    el('depth').replaceChildren();el('checks').replaceChildren();
    write('explanation',concept.split(' · ').slice(1).join(' · '));
    const pilot=unit===activity.original;
    if(pilot){
      if(k==='philosophy'){
        share(model);
        check=t('Do the new shares total 8? Explain the objection of someone receiving less. Would empty hands change your rule?|새로 준 합이 8인가요? 적게 받은 사람의 반론을 말해요. 모두 빈손이면 기준이 바뀌나요?|¿Suman 8 los lápices nuevos? Explica la objeción de quien recibe menos. ¿Y si nadie tenía lápices?|新分的笔共8支吗？解释少分者的异议。如果原来都没有呢？');
      }
      if(k==='biology')model.append(el('sprout').content.cloneNode(true),t('Start → Two days later|처음 → 이틀 뒤|Inicio → Dos días después|开始 → 两天后'));
      if(k==='music')rhythm(model);
    }else if(k==='philosophy'){
      scene=t(theme.cases[g<3?g:band+2]);
      if(g>=3&&g%3)scene+=' · '+t(theme.changes[(band-1)*2+g%3-1]);
      if(g>=3){
        const [a,b,...tests]=theme.seminar[band-1].map(s=>t(s));
        line(model,'A · '+a);
        line(model,'B · '+b);
        const test=tests[g%3];
        line(model,test,'strong');
        model.dataset.material=[a,b,test].join(' · ');
        const example=line(model,'','details');
        line(example,t('Worked example|다른 사례로 연습하기|Ejemplo resuelto|示例解析'),'summary');
        line(example,t(activity.seminarExamples[g-3]));
        questions[1]=test+' '+questions[1];
        check=t(activity.seminarChecks[g-3])+' '+t(theme.probes[band-1]);
      }
    }else if(k==='communication'){
      scene=t(theme.cases[band]);
      if(g%3)scene+=' · '+t(g%3===1?'Listener|청자|Público|听众':'After publication|발표 뒤|Tras publicar|发布后')+' — '+t(theme.listener);
      if(g%3===2)scene+=' · '+t('Add a one-sentence clarification for this reader.|이 독자를 위해 한 문장의 보충 설명을 덧붙여요.|Añade una aclaración de una oración para este lector.|为这位读者补充一句说明。');
      check=concept+' '+check;
    }else if(k==='biology'){
      scene=t(theme.fact)+' '+t('Simulated data|수업용 모의 자료|Datos simulados|模拟数据')+' · A / B · '+t(theme.measure);
      pairs=theme.pairs.slice(0,Math.min(3,g+1)).map(([a,b],j)=>[a+((g+j)%3)-1,b+((g*2+j+Math.floor(g/3))%5)-2]);
      const max=Math.max(...pairs.flat());
      pairs.forEach((pair,j)=>{
        const row=g===2&&j===2?line(model,'','details'):model;
        if(row!==model)line(row,t('Reveal 3|3번 열기|Ver 3|展开3'),'summary');
        pair.forEach((v,a)=>{
          const label=line(row,(j+1)+' '+(a?'B':'A')+' · '+v+' ');
          const bar=line(label,'','meter');bar.max=max;bar.value=v;
        });
      });
      const d=pairs.map(([a,b])=>b-a),mean=x=>+(x.reduce((a,b)=>a+b)/x.length).toFixed(2);
      check='B − A = '+d.join(', ')+(g>=4?' · '+t('Means|평균|Medias|平均值')+' A, B, Δ ≈ '+[0,1].map(j=>mean(pairs.map(p=>p[j]))).concat(mean(d)).join(', ')+' · max Δ − min Δ = '+(Math.max(...d)-Math.min(...d)):'')+' · '+check;
    }else{
      const tempo=72+g*5;
      scene=t('0 rest · 1 low · 2 middle · 3 high|0 쉼 · 1 낮음 · 2 중간 · 3 높음|0 silencio · 1 grave · 2 medio · 3 agudo|0 休止 · 1 低 · 2 中 · 3 高');
      scene+=' · '+t('BPM = beats per minute, p soft, f loud|BPM은 분당 박 수, p는 여리게, f는 세게|BPM = pulsos por minuto, p suave, f fuerte|BPM为每分钟拍数，p弱，f强');
      const scores=theme.sounds.map((s,j)=>{
        const notes=[...s].map(Number);
        if(g>0)notes.push(1+Math.floor(g/3),g%3);
        const bpm=tempo+(i===5&&j?32:0),level=i===6&&!j?.04:.16;
        const row=line(model,(j?'B':'A')+' · '+notes.join(' ')+' · '+bpm+' BPM · '+(level<.1?'p':'f')+' ');
        listen(row,notes,bpm,level);
        return notes;
      });
      check=(i===5?'Δ BPM = 32':i===6?'p → f':t('First difference at beat|첫 차이가 나는 박|Primera diferencia en pulso|首次不同的拍子')+' '+(1+scores[0].findIndex((n,j)=>n!==scores[1][j])))+' · '+check;
    }
    if(!pilot&&['music','biology'].includes(k))model.dataset.material=model.textContent;
    if(k==='music')model.append(button(t('Stop|정지|Detener|停止'),stop));
    el('criteria').replaceChildren();
    const help=line(el('criteria'),'','details');help.open=k!=='biology';
    line(help,t('Check and try again|확인하고 다시 해 보기|Revisa e intenta otra vez|检查并重试'),'summary');
    line(help,check);
    help.append(button(t('Revise|다시 쓰기|Revisar|修改'),()=>{state.retries++;state.review=true;save();showPanel(1);el('answer-0').focus();}));
    const target=objective(theme,g,concept);
    if(k==='biology'){
      if(unit===49)questions[1]=t('For the three matched trials, compare mean bend angles under overhead light (A) and side light (B). Find the mean of B − A in degrees. Which trial differs most from that mean?|세 쌍에서 위쪽 빛(A)과 옆쪽 빛(B)의 평균 굽힘 각도를 비교하세요. B − A의 평균을 도 단위로 구하세요. 그 평균 차이와 가장 멀리 떨어진 쌍은 몇 번인가요?|Compara los ángulos medios con luz superior (A) y lateral (B). Calcula la media de B − A en grados. ¿Qué par se aleja más de esa media?|比较顶光(A)与侧光(B)下的平均弯曲角度。求三组B减A的平均差（度）。哪一组的差离平均差最远？');
      if(unit===97)questions[2]=t('Compare two models, unequal cell growth and an initial tilt. Predict what each would show if the light changed sides. What must you measure besides angle?|양쪽 세포의 성장 차이와 처음부터 기울어진 줄기라는 두 모형을 비교하세요. 빛의 방향을 바꾸면 각각 어떤 결과를 예상하나요? 각도 외에 무엇을 재야 할까요?|Compara el crecimiento celular desigual y la inclinación inicial. ¿Qué predice cada modelo al invertir la luz? ¿Qué medirás además del ángulo?|比较细胞生长不均和初始倾斜两种模型。换边照光后各自预测什么？除了角度还要测什么？');
      biologyReview(theme,g,pairs);
      model.append(biologyReading(theme,i,g,pairs,t));

    }
    if(pilot){
      const [title,,example,...prompts]=activity.lessons[state.lang];
      write('prompt',prompts[0]);
      return [title,target,example,...prompts];
    }
    if(k==='philosophy'&&g<3){
      questions[0]=target;
      questions[2]=g===0?t('What might a friend say differently? Give a reason.|친구가 다르게 생각한다면 어떤 이유를 들까요?|¿Qué razón daría alguien que piensa distinto?|不同意的朋友会有什么理由？'):questions[2];
      questions[1]=t('Which detail supports your answer? Explain how.|이야기 속 어떤 사실이 내 답을 뒷받침하나요? 그 이유를 설명해요.|¿Qué detalle apoya tu respuesta y por qué?|哪个细节支持你的回答？为什么？');
    }
    if(k==='biology'){
      write('prompt',t('Match A and B by number. A is the first condition and B is the second. Use the unit above the bars.|같은 번호의 A와 B가 한 쌍이에요. A는 먼저 적힌 조건, B는 다음 조건이에요. 막대 위의 측정 기준을 확인하세요.|Lee cada par con A como primera condición y B como segunda. Revisa la unidad indicada.|每组中A是前一个条件，B是后一个条件。注意上方的计量单位。'));
    }else{
      write('prompt',k==='philosophy'?(g<3?questions[1]:t('Read A and B. Mark where their reasons differ or fit together.|A와 B를 읽고 두 근거가 갈리거나 맞물리는 지점을 찾아보세요.|Lee A y B. Identifica dónde difieren o se complementan sus razones.|读完A和B，找出理由的分歧或互补之处。')):t(theme.transfer));
    }
    const title=concept.split(' · ')[0]+' — '+(k==='philosophy'&&g<3?scene.split(/[.。]/)[0]:t(activity.methods[g]));
    return [title,target,scene,...questions];
  }
  function render() {
    stop();navigation();
    const model=el('model');model.replaceChildren();delete model.dataset.material;
    const [title,goal,scene,...questions]=lesson(model);

    write('profile-label',t('Profile|학습자|Perfil|用户'));
    write('backup',t('Private backup|개인 백업|Copia privada|个人备份'));
    write('restore-label',t('Restore|복원|Restaurar|恢复'));
    document.documentElement.lang=state.lang;
    document.title=title+' · Forma Academy';
    el('language').selectedIndex=langs.indexOf(state.lang);
    el('language').setAttribute('aria-label',t('Language|언어|Idioma|语言'));
    localizeStudy(t);
    write('subject',t(activity.title)+' · '+t('Review draft|검토본|Borrador|草稿'));
    document.querySelector('h1').textContent=title;
    write('goal',goal);
    write('scene',scene);
    if(activity.key==='biology'){
      el('scene').parentElement.querySelector('.authored-lesson')?.remove();
      if(state.lang==='ko')el('scene').before(authoredLesson('biology',unit));
    }

    write('record',t(activity.key==='biology'?'Deeper inquiry|심화 탐구|Exploración a fondo|深入探究':'My thinking|생각 기록|Mis ideas|我的想法'));
    el('questions').replaceChildren();
    const old=book.previous?.[unit];
    if(old&&activity.key==='philosophy'){
      const prior=2*((unit-1)%12)+(unit>72?1:0);
      const previous=activity.themes[prior%12];
      const archive=line(el('questions'),'','details');
      line(archive,t('Earlier case and answers|개정 전 사례와 답변|Caso y respuestas anteriores|修订前的案例和回答'),'summary');
      line(archive,t(previous.cases[prior<12?3:4]));
      const g=Math.floor((unit-1)/12);
      if(g%3)line(archive,t(activity.themes[(unit-1)%12].changes[(Math.floor(g/3)-1)*2+g%3-1]));
      old.answers.forEach((a,i)=>line(archive,(i+1)+'. '+old.first[i]+' → '+a));
    }
    questions.forEach((question,i)=>{
      const label=document.createElement('label'), field=document.createElement('textarea'), copy=document.createElement('div');
      copy.className='print-copy';
      label.textContent=(i+1)+'. '+question;
      label.htmlFor=field.id='answer-'+i;
      field.value=copy.textContent=state.answers[i];
      field.oninput=()=>{copy.textContent=state.answers[i]=field.value; save();};
      const draft=document.createElement('details'), headline=document.createElement('summary'), original=document.createElement('p');
      headline.textContent=t('First answer|첫 답변|Primera respuesta|首次回答');
      original.textContent=state.first[i];
      draft.hidden=!state.first[i];
      draft.append(headline,original);
      field.onchange=()=>{
        if (!state.first[i] && field.value.trim()) {
          original.textContent=state.first[i]=field.value;
          draft.hidden=false;
          save();
        }
      };
      el('questions').append(label,field,copy,draft);
    });
    if(activity.atlas){
      const updateGrowth=philosophyStudio({unit,state,book,t,save,go,line,button,showPanel,two});
      showReading(unit,state.lang,t,bit=>{
        if((state.pages||0)&bit)return;
        state.pages=(state.pages||0)|bit;
        save();updateGrowth();
      });
    }
    showPanel(panel);
    write('summary',t('Export progress|진도 요약 저장|Exportar avance|导出进度'));
    write('print',t('Print|인쇄|Imprimir|打印'));
    write('privacy',t('Answers stay in this browser. The summary omits your text. Use a private device profile.|답은 이 브라우저에 남아요. 요약에는 답변 내용이 없어요. 개인별 기기 프로필에서 사용하세요.|Las respuestas quedan en este navegador. El resumen no incluye el texto. Usa un perfil personal.|答案保存在本浏览器中，摘要不含原文。请使用个人设备账户。'));
    if(activity.atlas)write('privacy',t('Your writing stays on this device. Progress reports share visit counts, writing status and self-assessments. A private backup includes your words.|글은 기기에 저장됩니다. 진도 요약에 방문 쪽 수, 작성 상태와 자기 점검이 포함됩니다. 개인 백업에는 글도 포함됩니다.|Tus textos quedan en el dispositivo. El informe incluye páginas abiertas, avance y autoevaluaciones. La copia privada contiene tus textos.|文字保存在本设备。进度报告包含打开页数、填写情况与自评。私人备份包括文字内容。'));
    progress();
  }
  el('language').onchange=e=>{ state.lang=langs[e.target.selectedIndex]; render(); save(); };
  el('print').onclick=()=>window.print();
  const responses=r=>r.answers.map((a,i)=>!a.trim()?'open':r.first[i]&&r.first[i]!==a?'revised':'attempted');
  el('summary').onclick=()=>exportProgress(activity.key,{responses:responses(state),units:Object.entries(book.rows).map(([id,r])=>({id:+id,responses:responses(r),retries:r.retries,review:r.review,
    ...(activity.atlas?{growth:{pages:(r.pages||0).toString(2).split('1').length-1,
      notes:(r.journal||[]).filter(v=>v.trim()).length,skills:r.skills||Array(7).fill(-1)}}:{})}))});
  el('backup').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(book)],{type:'application/json'}));
    a.download=activity.key+'-'+book.profile+'-private.json';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  };
  el('restore').onchange=async e=>{
    const file=e.target.files[0];e.target.value='';
    if(!file)return;
    const before=JSON.stringify(book);
    try{
      if(file.size>16000000)throw Error();
      const b=validate(JSON.parse(await file.text()));
      if(before!==JSON.stringify(book))throw Error();
      const ids=x=>Object.keys(x.rows).join(', ');
      if(!confirm(t('Replace ALL local lessons? Current → backup|현재 단원 기록 전체를 교체할까요? 현재 → 백업|¿Reemplazar todas las clases? Actual → copia|替换全部课程记录？当前 → 备份')+' '+b.profile+'\n'+ids(book)+' → '+ids(b)))return;
      if(locked||localStorage.getItem(key())!==snapshot)throw Error();
      localStorage.setItem(key(),JSON.stringify(b));
      history.replaceState(null,'','#unit-'+b.last);load();
    }catch{write('notice',t('Restore failed. Check profile, version and storage.|복원 실패. 학습자, 버전과 저장 공간을 확인하세요.|Error al restaurar. Revisa perfil, versión y espacio.|恢复失败。请检查用户、版本及空间。'));}
  };
  el('profile').onchange=e=>{
    const next=e.target.value;e.target.value=book.profile;
    if(!save())return;
    e.target.value=next;try{localStorage.setItem("forma-slot-"+activity.key,next);}catch{}history.replaceState(null,'',location.pathname+location.search);load();
  };
  addEventListener('hashchange',()=>{
    if(location.hash==='#lesson-content')return;
    if(!save()){history.replaceState(null,'','#unit-'+unit);return;}
    select(validUnit(hashUnit())?hashUnit():book.last);
  });
  addEventListener('beforeunload',e=>{if(failed){e.preventDefault();e.returnValue='';}});
  try{const saved=localStorage.getItem('forma-slot-'+activity.key);if(['A','B','C'].includes(saved))el('profile').value=saved;}catch{}
  load();
})();
