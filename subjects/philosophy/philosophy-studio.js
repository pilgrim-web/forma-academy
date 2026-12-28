'use strict';
// All notes belong to the selected private row. Reports get counts and self-ratings only.
function philosophyStudio({unit,state,book,t,save,go,line,button,showPanel,two}){
  const grade=4+Math.floor((unit-1)/12),topic=(unit-1)%12;
  const el=id=>document.getElementById(id);
  const themes=activity.themes,atlas=activity.atlas,card=atlas[topic];
  const band=Math.floor((grade-4)/3);
  const themeName=(n,b=band)=>t(themes[n].concepts[b]).split(' · ')[0];
  const period=i=>t([
    '','Ancient China|고대 중국|China antigua|中国古代','Ancient China|고대 중국|China antigua|中国古代',
    '4th c. BCE|기원전 4세기|Siglo IV a. C.|公元前4世纪',
    '1st–2nd c.|1~2세기|Siglos I y II|1至2世纪','2nd c.|2세기|Siglo II|2世纪',
    '','Around 1600|1600년 무렵|Hacia 1600|约1600年','',
    '17th c.|17세기|Siglo XVII|17世纪','17th c.|17세기|Siglo XVII|17世纪',
    '18th c.|18세기|Siglo XVIII|18世纪','19th c.|19세기|Siglo XIX|19世纪'
  ][i]);
  function mount(id,before){
    el(id)?.remove();
    const box=document.createElement('div');
    box.className='phil-tools';box.id=id;el(before).before(box);
    return box;
  }
  function fold(parent,title){
    const node=line(parent,'','details');
    line(node,title,'summary');
    return node;
  }
  function link(parent,label,url){
    const a=line(parent,label,'a');
    a.href=url;a.target='_blank';a.rel='noopener noreferrer';
    return a;
  }
  const study=mount('phil-study','model');
  if(state.lang==='ko'){
    const step=(grade-4)%3;
    const [title,reading,...cases]=philosophyLessonsKo[band][topic];
    const method=[
      '내 선택과 이유','입장 바꾸기','규칙 고치기',
      '개념의 경계','숨은 전제','두 주장 비교',
      '논증의 타당성','원칙의 충돌','반론과 재논증'
    ][grade-4];
    const task=cases[step];
    line(study,method+' · '+title,'h3');
    line(study,reading);
    line(study,task,'blockquote').className='phil-task';
    el('prompt').textContent=['이야기에서 실마리를 찾아 내 생각을 써 봐요.','위 질문을 중심으로 A와 B의 이유를 검토하라.','위 논제를 중심으로 A와 B를 검토한 뒤 자신의 논증을 작성하라.'][band];

    line(el('criteria').querySelector('details'),[
      '내가 고른 답과 그 까닭이 이야기 속 한 장면으로 이어지나요?',
      '다른 생각을 가진 친구가 내 설명을 듣고 자기 뜻이 맞다고 할까요?',
      '고친 규칙으로 처음 사례와 새 사례를 모두 설명할 수 있나요?',
      '정의에 들어가는 예와 빠지는 예가 어떤 특징 하나로 갈리는지 표시하라.',
      '찾은 전제를 부정해 보라. 사실은 그대로인데 결론이 흔들리는지 확인하라.',
      '양쪽이 동의하는 사실을 먼저 지우고도 남는 차이를 한 문장으로 요약하라.',
      '반례에서 전제가 모두 참인지 다시 확인하라. 전제 자체에 대한 반박과 추론의 오류를 구분하라.',
      '우선하지 않은 원칙을 지지하는 사람이 감수할 손실을 구체적으로 밝혀라.',
      '가장 강한 반론을 수용한 뒤에도 유지되는 결론과 철회할 부분을 구분하라.'
    ][grade-4]);
  }
  const source=fold(study,t('Read a source|원전 읽기|Lectura de una fuente|读原典')+' · '+t(card.work).split(' · ')[0]);
  line(source,period(card.period)+' · '+t(card.work),'h3');
  const excerpt=line(source,card.excerpt,'blockquote');
  excerpt.lang=/[一-龥]/.test(card.excerpt)?'zh-Hant':'en';
  if(state.lang==='sw-UG')line(source,t(card.excerpt),'p');
  line(source,t('In our words|뜻풀이|En otras palabras|白话解读')+' · '+t(card.reading));
  line(source,t(card.context));
  link(source,t('Source edition ↗|발췌 판본 ↗|Edición consultada ↗|原文版本 ↗'),card.url);
  line(source,t('Another perspective|다른 관점|Otra perspectiva|换个角度'),'h3');
  line(source,t(card.other));
  link(source,t('Background ↗|배경 자료 ↗|Para profundizar ↗|背景资料 ↗'),card.reference);
  line(source,t('Which detail in today’s case challenges this idea? Point to a word in the passage and explain.|오늘 사례에서 이 생각과 잘 맞지 않는 부분은 무엇인가요? 발췌문의 낱말 하나와 연결해 설명하세요.|¿Qué detalle del caso pone en duda esta idea? Relaciónalo con una palabra del fragmento.|今天的案例中，哪个细节对这一观点提出了挑战？请联系原文中的一个词说明。'));
  const discussion=fold(study,t('Logic and dialogue|논리와 문답|Lógica y diálogo|逻辑与对话'));
  line(discussion,t(card.logic),'h3');
  const argumentsBox=line(discussion,'','div');argumentsBox.className='phil-flow';
  ['Evidence · What happened?|근거 · 무슨 일이 있었나요?|Evidencia · ¿Qué ocurrió?|证据 · 发生了什么？','Rule · Why does it matter?|전제 · 왜 중요한가요?|Premisa · ¿Por qué importa?|前提 · 为什么重要？','Claim · What follows?|주장 · 어떤 결론이 나오나요?|Tesis · ¿Qué se concluye?|主张 · 能推出什么？'].forEach(s=>line(argumentsBox,t(s),'span'));
  line(discussion,t('Socratic dialogue · Work with a partner or write both voices.|소크라테스식 문답 · 짝과 함께 말하거나 혼자 두 역할을 써 보세요.|Diálogo socrático · Trabaja en pareja o escribe ambas voces.|苏格拉底式问答 · 与同伴对话，或自己写出双方的话。'));
  const prompts=[
    'What do you mean by “{term}”? Give an example.|‘{term}’란 무슨 뜻인가요? 예를 들어 주세요.|¿Qué entiendes por «{term}»? Da un ejemplo.|你说的“{term}”指什么？请举例。',
    'Repeat your partner’s reason in your own words. Ask if you got it right.|상대의 이유를 내 말로 되짚고 맞게 들었는지 물으세요.|Explica con tus palabras la razón de tu compañero y comprueba si lo entendiste bien.|用自己的话复述对方的理由，请对方确认。',
    'Change one detail. Would your rule still work? Which word might need to change?|사실 하나를 바꿔 보세요. 내 기준을 계속 쓸 수 있나요? 어떤 말을 고칠까요?|Cambia un detalle. ¿Sigue funcionando tu regla? ¿Qué palabra ajustarías?|改变一个细节。原来的规则还适用吗？哪个词需要调整？'
  ];
  const turns=line(discussion,'','ol');
  for(const prompt of prompts)line(turns,t(prompt).replace('{term}',themeName(topic)),'li');
  const lab=mount('phil-lab','questions');
  if(state.lang==='ko')line(lab,study.querySelector('.phil-task').textContent,'blockquote');
  const journal=fold(lab,t('Philosophy journal|철학 노트|Diario de filosofía|哲学笔记'));
  const writing=[
    'Finish “I think … because …”. Add what a friend might say.|‘나는 …라고 생각해요. 왜냐하면 …’을 완성하고 친구의 생각도 써 보세요.|Completa «Pienso que… porque…». Añade lo que diría un amigo.|写完“我认为……因为……”，再写朋友可能怎么说。',
    'Choose a rule, show who it helps and test a different choice.|기준을 정하고 누구에게 도움이 되는지 쓴 뒤 다른 선택을 시험하세요.|Elige una regla, explica a quién ayuda y prueba otra opción.|选一条规则，说明谁受益，再试另一种选择。',
    'Apply one rule to two cases. Explain any change.|한 기준을 두 사례에 적용하고 판단이 달라진 이유를 쓰세요.|Aplica una regla a dos casos y explica cualquier cambio.|用同一规则分析两个案例，解释判断的变化。',
    'Define the term. Use an example and a borderline case to refine it.|개념을 정의하고 예와 경계 사례로 정의를 다듬으세요.|Define el concepto y afínalo con un ejemplo y un caso límite.|先下定义，再用典型例子和边界案例修正。',
    'Separate the facts, the assumption and the conclusion in a paragraph.|한 문단에서 사실·숨은 가정·결론을 구분하세요.|Distingue hechos, supuesto y conclusión en un párrafo.|用一段话区分事实、隐含假设和结论。',
    'Write the strongest case for each side. Locate their first disagreement.|양쪽의 가장 강한 논거를 쓰고 처음 갈리는 곳을 짚으세요.|Defiende lo mejor de cada postura y ubica el primer desacuerdo.|尽力为双方辩护，找出最初的分歧。',
    'State two premises and a conclusion. Try a counterexample and revise.|전제 둘과 결론을 쓰고 반례로 시험한 뒤 논증을 고치세요.|Escribe dos premisas y una conclusión. Ponlas a prueba con un contraejemplo y revisa.|写两个前提和一个结论，用反例检验后修改。',
    'Test rival principles before and after one change. Justify your priority.|한 조건의 변화 전후에 두 원칙을 적용하고 우선순위를 논증하세요.|Prueba dos principios antes y después de un cambio. Justifica cuál priorizas.|改变一个条件，比较两条原则的判断，说明为何优先采用其中一条。',
    'Pose your own research question. Cite two readings by title and page, answer the strongest objection and name evidence that would change your mind.|연구 질문을 세우고 두 글의 제목과 쪽을 인용하세요. 가장 강한 반론에 답하고 입장을 바꿀 증거를 밝히세요.|Plantea una pregunta propia. Cita título y página de dos lecturas, responde a la objeción más fuerte y di qué evidencia te haría cambiar de opinión.|自拟研究问题，注明两篇读物的标题和页码，回应最有力的反驳，并说明什么证据会改变你的看法。'
  ];
  line(journal,t(writing[grade-4]));
  const fields=[
    'My first view|처음 생각|Mi primera idea|最初的看法',
    'What I learned and where I found it|배운 점과 그 근거가 있는 곳|Qué aprendí y dónde lo encontré|我学到了什么，依据在哪里',
    'The strongest objection|가장 설득력 있는 반론|La objeción más convincente|最有力的反驳',
    'My reply and what I changed or kept, with reasons|반론에 대한 답과 생각을 바꾸거나 유지한 이유|Mi respuesta y por qué cambié o mantuve mi postura|我的回应，以及改变或保留观点的理由',
    'My next question|남은 질문|Lo que aún me pregunto|还想追问的问题'
  ];
  fields.forEach((s,i)=>{
    const field=document.createElement('textarea');
    field.id='journal-note-'+i;
    line(journal,t(s),'label').htmlFor=field.id;
    journal.append(field);
    const copy=line(journal,'','div');copy.className='print-copy';
    copy.textContent=field.value=state.journal?.[i]||'';
    field.oninput=()=>{
      state.journal ||= Array(5).fill('');
      copy.textContent=state.journal[i]=field.value;
      save();updateGrowth();
    };
  });
  const portfolio=mount('phil-growth','comparison');
  const growth=fold(portfolio,t('Portfolio · My growth|포트폴리오 · 성장 기록|Portafolio · Mi progreso|成长档案'));
  const skills=[
    'Concept · I can give an example.|개념 이해 · 예를 들어 설명할 수 있다.|Concepto · Puedo dar un ejemplo.|理解概念 · 我能举例说明。',
    'Evidence · I can point to a supporting fact.|근거 판단 · 주장을 뒷받침하는 사실을 짚는다.|Evidencia · Señalo un dato que apoya mi idea.|判断依据 · 我能指出支持观点的事实。',
    'Logic · I can explain why my conclusion follows.|논리적 사고 · 근거에서 결론이 나오는 이유를 설명한다.|Lógica · Explico cómo llegué a mi conclusión.|逻辑思考 · 我能说明结论是怎么得出的。',
    'Perspective · I can explain someone else’s view fairly.|관점 이해 · 다른 사람의 입장을 공정하게 설명한다.|Perspectiva · Explico otra postura con justicia.|理解视角 · 我能公正地说明别人的立场。',
    'Objection · I can challenge my own claim.|반론 구성 · 내 주장에 반대할 이유를 제시한다.|Objeción · Puedo cuestionar mi propia tesis.|构建反驳 · 我能质疑自己的主张。',
    'Revision · I can justify a change or defend my view after testing it.|판단 수정 · 다시 검토하고 생각을 유지하거나 바꾼 이유를 설명한다.|Revisión · Tras examinar mi idea, justifico por qué la cambié o la mantuve.|反思修正 · 检验后能说明改变或保留观点的原因。',
    'Writing · I can build an argument in my own words.|독립적 글쓰기 · 내 말로 논증을 구성한다.|Escritura · Desarrollo un argumento con mis palabras.|独立写作 · 我能用自己的话展开论证。'
  ];
  const levels=['Not yet reviewed|미점검|Sin revisar|未自评','Still practicing|연습 중|Sigo practicando|练习中','With help|도움을 받아 가능|Con ayuda|需要帮助','Independently|스스로 가능|Por mi cuenta|能独立完成'].map(t);
  line(growth,t('Self-assessment, not a grade. Point to a sentence in your work for each choice. Pages opened show visits only.|학생 자기 점검입니다. 각 선택의 근거가 되는 문장을 찾아보세요. 열어 본 쪽 수는 방문 기록입니다.|Autoevaluación sin calificación. Busca una frase que justifique cada elección. Las páginas abiertas solo registran visitas.|这是自评，不计分。为每一项找一句作业中的话作为依据。打开页数只代表访问记录。'));
  skills.forEach((s,i)=>{
    const row=line(growth,'','div');row.className='phil-skill';
    const label=line(row,t(s),'label'),sel=line(row,'','select');
    sel.id=label.htmlFor='growth-'+i;
    levels.forEach((v,j)=>sel.add(new Option(v,j-1)));
    sel.value=state.skills?.[i]??-1;
    sel.onchange=()=>{
      state.skills ||= Array(7).fill(-1);
      state.skills[i]=Number(sel.value);save();updateGrowth();
    };
  });
  const overview=line(growth,'','div');
  function updateGrowth(){
    overview.replaceChildren();
    line(overview,t('Across my lessons|수업별 기록|Mis clases|各课记录'),'h3');
    const records=Object.entries(book.rows).filter(([id,r])=>+id===unit||r.pages||r.skills?.some(x=>x>=0)||r.journal?.some(v=>v.trim())||r.answers.some(v=>v.trim()));
    for(const [id,r] of records){
      const j=(id-1)%12,g=4+Math.floor((id-1)/12);
      const row=line(overview,'','div');
      const title=g+' · '+two(j+1)+' '+themeName(j,Math.floor((g-4)/3));
      const nav=button(title,()=>go(Number(id)));
      if(+id===unit)nav.setAttribute('aria-current','true');
      row.append(nav);
      const visits=(r.pages||0).toString(2).split('1').length-1;
      const counts=[...(g>=7?[t('Pages opened|열어 본 쪽|Páginas abiertas|打开页数')+' '+visits+'/5']:[]),
        t('Notes|노트|Notas|笔记')+' '+(r.journal||[]).filter(v=>v.trim()).length+'/5',
        t('Revisions|수정한 답|Respuestas revisadas|已修改回答')+' '+r.answers.filter((a,k)=>a.trim()&&r.first[k]&&r.first[k]!==a).length+'/3'];
      line(row,counts.join(' · '),'small');
      if(r.skills?.some(x=>x>=0)){
        const data=line(row,'','div');data.className='phil-levels';
        r.skills.forEach((v,k)=>{
          const tag=line(data,t(skills[k]).split(' · ')[0]+' '+(v<0?'–':v),'small');
          tag.title=levels[v+1];
        });
      }
    }
  }
  updateGrowth();
  const quick=mount('phil-quick','explanation');
  quick.append(button(t('Open journal|철학 노트 열기|Abrir diario|打开笔记'),()=>{showPanel(1);journal.open=true;el('journal-note-0').focus();}),
    button(t('Portfolio|성장 기록|Portafolio|成长档案'),()=>{showPanel(2);growth.open=true;growth.querySelector('summary').focus();}));
  return updateGrowth;
}

// Each row pairs a concept with three successive grades' investigations.
const philosophyLessonsKo = [
  [
    ['무엇을 똑같이 나눌까?', '같은 양을 주어도 먹고 나서 한 사람만 배고플 수 있어요. 공평하다는 말을 쓸 때 무엇을 같게 하고 싶은지 먼저 정해요.', '간식이 네 조각이면 두 접시에 어떻게 놓을까요?', '두 자루씩 받은 뒤 아라와 다른 친구가 가진 수를 각각 세어 봐요. 누구의 눈에는 불공평해 보일까요?', '모둠마다 두 자루를 주는 방법과 두 명당 한 자루를 주는 방법을 비교해요. 포스터를 그릴 때도 같은 기준을 쓸까요?'],
    ['본 것과 짐작한 것', '젖은 길은 비가 왔다는 단서예요. 하지만 청소차가 물을 뿌려도 길은 젖어요. 두 이야기를 가를 단서가 더 필요해요.', '민이가 도와주러 왔다면 눈앞의 모습은 어떻게 달라질까요?', '두 친구가 처음 들은 곳까지 화살표로 그려 봐요. 출발점이 같으면 왜 중요할까요?', '사진을 찍은 시각만 바꿔도 결론이 달라질까요? 주장을 확인할 촬영 계획을 세워요.'],
    ['약속을 들은 사람의 계획', '약속을 들으면 상대는 그 말을 믿고 다른 계획을 포기하기도 해요. 약속을 바꿀 때는 무엇을 다시 준비해야 하는지도 살펴요.', '기다리는 친구에게 보낼 말을 한 문장으로 만들어 봐요.', '공을 쓰려고 미리 모인 팀원이 되어 어떤 허락이 필요했는지 말해요.', '먼저 한 약속을 지킨다는 규칙에 예외가 필요한 상황을 만들어요.'],
    ['같다는 말의 두 뜻', '새 양말 두 짝은 똑같이 생겨도 두 개예요. 어제 신은 양말은 구멍이 생겨도 어제의 그 양말일 수 있어요.', '새 곰과 귀를 고친 곰이 나란히 있다면 내 곰을 어떻게 찾을까요?', '옛 선수들이 다른 이름으로 모였어요. 팬과 선수가 서로 다른 팀을 응원할 이유를 찾아요.', '한 척만 상을 받을 수 있어요. 판자와 항해 기록 중 무엇을 따라 상을 줄지 정해요.'],
    ['규칙과 선택', '한 사람이 오래 놀 자유를 누리면 다른 사람은 시작할 기회조차 없을 수 있어요. 규칙을 만들기 전과 후에 각자 무엇을 할 수 있는지 세어 봐요.', '그네를 가장 늦게 타러 온 친구의 하루를 이야기해요.', '술래를 좋아하는 친구와 쉬고 싶은 친구가 모두 받아들일 방법을 찾아요.', '다음 투표에서 가장 큰 모둠이 작아져도 받아들일 규칙을 써요.'],
    ['틀린 말과 속이려는 마음', '말이 맞는지는 실제 일과 비교하면 돼요. 속이려고 했는지는 말한 사람이 그때 무엇을 알고 있었는지도 알아봐야 해요.', '시계가 멈춘 걸 미리 알았다면 판단이 달라질까요?', '본 일과 아직 모르는 일을 나눠서 양 팀에 알릴 말을 써요.', '같은 기록으로 광고 문구를 두 개 만들어요. 읽는 사람이 어떤 결과를 기대할지 비교해요.'],
    ['친구를 위하는 방법', '친구가 원하는 일을 해 주는 것과 친구에게 도움이 되는 일은 가끔 달라요. 오늘의 기분과 내일 생길 일을 함께 떠올려요.', '다른 놀이를 하고 싶다는 말을 다정하게 건네 봐요.', '떨어진 배우가 심사 기준을 물어봐요. 친구도 납득할 답을 만들어 봐요.', '친구의 말을 들어 주는 일과 친구가 옳다고 말하는 일을 구별하는 규칙을 써요.'],
    ['느낌의 까닭', '“좋아”라는 말에 한 가지 특징을 더하면 다른 사람도 내가 어디를 보고 무엇을 들었는지 따라갈 수 있어요.', '돌을 만지지 못하는 친구에게 두 돌의 매력을 각각 설명해요.', '같은 빠른 박자가 춤추는 사람과 쉬는 사람에게 어떻게 들릴까요?', '그림값을 가린 전시를 계획해요. 가격이 감상에 영향을 줬는지 어떻게 확인할까요?'],
    ['잘못과 뒷정리', '누가 일을 일으켰는지, 누가 조심할 수 있었는지, 지금 누가 도울 수 있는지는 서로 다른 질문이에요.', '물을 쏟은 사람이 손을 다쳤다면 누가 수건을 가져오면 좋을까요?', '등이 깨지지 않은 쪽 아이의 말을 들어 본 뒤 두 아이에게 각각 할 일을 정해요.', '자리를 바꿀 수 있는 사람과 프로그램을 고칠 수 있는 사람에게 각각 요청서를 써요.'],
    ['즐거움은 언제 올까?', '하는 동안 신나는 일도 있고, 마친 뒤 뿌듯한 일도 있어요. 어느 순간에 묻느냐에 따라 같은 하루의 점수가 달라져요.', '지금의 나와 내일의 나에게 각각 한 표를 줘 봐요.', '공연이 취소돼도 함께 연습한 시간에 남는 것이 있을까요?', '기계가 준 뿌듯함과 직접 배운 기술이 다음 도전에서 어떤 차이를 만들지 예측해요.'],
    ['말할 수 없는 이웃', '회의에 오지 못해도 결정의 영향을 받는 이웃이 있어요. 그 이웃에게 필요한 것을 알아보려면 생활 모습을 살펴야 해요.', '길을 걷는 사람과 벌레가 모두 머물 자리를 그려 봐요.', '새를 대신해 말하기 전에 들판에서 무엇을 관찰할까요?', '미래 학생이 결정을 되돌리려면 얼마나 걸릴까요? 그 시간을 투표 규칙에 반영해요.'],
    ['맞힌 이유', '두 사람이 같은 답을 말해도 한 명은 세어 보고 한 명은 찍었을 수 있어요. 조금 다른 문제를 주면 어떤 방법을 썼는지 드러나요.', '구슬을 두 개 더 넣으면 누가 새 답을 설명할 수 있을까요?', '지도를 그린 날과 길을 걸은 날 사이에 일어났을 일을 상상해요.', '답을 외워도 풀 수 있는 문제와 풀이 방법을 알아야 풀 수 있는 문제를 하나씩 만들어요.']
  ],
  [
    ['절차의 평등과 기회의 평등','선착순은 줄에 선 사람을 같은 방식으로 다룬다. 그런데 줄에 설 시각을 학교가 정한다면 버스 배정이 대출 순위까지 정하는 셈이다. 절차를 평가하려면 경쟁이 시작되는 시점부터 정해야 한다.','늦잠과 버스 지연을 비교하라. 언제부터 기회가 불평등하다고 부를 수 있는가?','선착순이 노력을 보상한다는 주장에는 도착 시각과 선택 사이에 어떤 관계가 전제되는가?','버스별 할당과 전날 예약을 비교하라. 각 방법에서 여전히 배제되는 학생을 찾아 개선안을 제안하라.'],
    ['정확도와 독립된 증거','항상 2초 빠른 시계는 절대 시각을 틀려도 순위를 맞힐 수 있다. 반대로 정확한 두 사람이 같은 각도에서 보면 같은 실수를 할 수 있다. 증거의 수를 세기 전에 어떤 오류가 판정을 뒤집는지 따져야 한다.','기록 측정과 순위 판정에서 각각 믿을 만하다는 말의 뜻을 정하라.','두 증언이 한 증언보다 강하려면 왜 두 사람의 관찰 위치를 알아야 하는가?','결승선 영상을 기준으로 삼을 때 영상 자체의 오차는 어떻게 점검할지 설계하라.'],
    ['동의와 거절의 비용','동의에는 허락의 대상과 범위가 있다. 촬영을 허락해도 공개까지 허락했는지는 별개다. 거절한 사람이 잃는 기회가 촬영 목적과 관계있는지도 살펴야 한다.','단체 사진에 남는 일과 홍보물에 실리는 일을 나눠 각각의 허락 범위를 정하라.','가입을 포기하면 된다는 말은 다른 동아리에 대해 무엇을 가정하는가?','가입 전 선택과 가입 후 철회 중 하나만 보장하는 두 규정을 비교하고 빠진 보호 장치를 써라.'],
    ['기억의 내용과 출처','같은 영상을 두 명이 보았다고 둘이 한 사람이 되지는 않는다. 기억이 나의 과거를 잇는 이유가 생생한 내용 때문인지 실제 경험에서 이어진 과정 때문인지 구별해 보자.','직접 겪은 일과 사진을 보고 떠올린 일을 구별할 기준을 제시하라.','기억이 같으니 한 사람이라는 추론에는 기억을 복사할 수 있는지에 관해 어떤 가정이 필요한가?','일기를 빌려 읽은 사람과 기억을 잃은 주인을 비교해 기억이 꼭 필요한 조건인지 검토하라.'],
    ['허용과 실질적 가능성','금지 조항이 없어도 장비가 없으면 선택지는 종이에만 남는다. 반면 모든 참가자의 실력까지 같게 해야 하는지는 또 다른 문제다. 참가 조건과 승리 조건을 나누면 논점이 보인다.','컴퓨터가 없는 경우와 연습량이 적은 경우 사이에 경계를 그어라.','집에서만 참가하라는 규칙이 중립적이려면 가정환경에 관해 무엇이 참이어야 하는가?','기기 대여와 공용 실습실 중 하나를 선택하고 돌봄을 맡은 학생의 입장에서 재검토하라.'],
    ['증언과 검증','영수증은 특정 거래가 있었다는 단서다. 그것만으로 누가 무엇을 위해 지출했는지까지 밝혀지지는 않는다. 제보자가 믿을 만한지와 자료가 어디까지 뒷받침하는지를 나누자.','영수증으로 확인할 수 있는 주장과 추가 증언이 필요한 주장을 하나씩 써라.','대표의 인기가 회계에 관한 신뢰로 이어지려면 어떤 연결 근거가 필요한가?','제보자의 익명성을 유지하면서도 반박할 기회를 주는 조사 순서를 설계하라.'],
    ['역할 의무와 이해 충돌','친구에게 조언할 때는 친분이 도움이 된다. 선발권을 맡은 순간 같은 친분이 심사에 대한 신뢰를 떨어뜨릴 수 있다. 결과의 공정성과 결정 절차에 대한 신뢰를 따로 평가하자.','친구를 응원해도 되는 순간과 심사에서 물러나야 할 순간을 구분하라.','추첨이면 충분하다는 주장은 동점이 만들어진 과정에 대해 무엇을 가정하는가?','외부 심사와 공개 추첨이 각각 막는 문제를 비교하고 둘 중 하나로 부족한 경우를 제시하라.'],
    ['작품이 되는 조건','빗물 무늬와 벽화가 눈에 똑같이 보이면 형태만으로는 둘을 구별하기 어렵다. 누군가 무늬를 골라 전시했다면 만든 행위와 선택한 행위 중 무엇이 작품의 시작일까?','무늬를 발견한 순간과 전시한 순간 사이에 예술의 경계를 정하라.','의도가 꼭 필요하다면 우연히 번진 물감을 그대로 둔 화가에게 어떤 의도가 있어야 하는가?','벽을 떼어 전시한 경우와 사진만 전시한 경우를 비교해 작품이 무엇인지 판정하라.'],
    ['작은 원인과 공동 책임','내 컵 하나를 치워도 운동장은 여전히 더럽다. 그러나 모두가 같은 이유로 컵을 남기면 청소는 끝나지 않는다. 혼자 해결할 힘과 자기 몫을 맡을 이유는 다르다.','문제를 일으킨 반과 해결할 수 있는 반의 범위를 각각 정하라.','한 반이 빠져도 결과가 같다는 말에서 빠져도 좋다는 결론을 이끌려면 어떤 원칙이 필요한가?','컵 수에 따른 분담과 순번제를 비교하라. 참여하지 않은 반이 있을 때 누가 부담하는가?'],
    ['경험으로 바뀌는 선호','정원을 써 보기 전에는 관리 부담을, 이용한 뒤에는 쉼터의 가치를 더 잘 알 수 있다. 나중의 만족에는 이미 들인 노력을 아깝게 여기지 않으려는 마음도 섞일 수 있다.','새 정보를 얻어 바뀐 선택과 단순히 익숙해진 선택을 어떻게 가를 수 있는가?','나중의 투표가 더 정확하다는 주장은 정원을 떠난 학생들에 대해 무엇을 전제하는가?','시험 운영 전후 설문을 설계하라. 두 결과가 다르면 어떤 응답에 무게를 둘지 정하라.'],
    ['이해관계와 대표권','탐방객은 관찰의 즐거움을 직접 말할 수 있지만 새의 피해는 행동 변화를 통해 추정해야 한다. 피해를 설명할 전문성과 규칙을 결정할 권한이 언제 일치하는지 따져 보자.','둥지를 떠나는 횟수가 달라진다면 무엇을 방해의 기준으로 삼을까?','방문객 수만 줄이면 된다는 주장은 시간대별 영향에 대해 무엇을 가정하는가?','번식기 폐쇄와 거리 제한을 비교하고 규칙을 다시 논의할 관찰 결과를 정하라.'],
    ['필요조건과 충분조건','모든 게임에 승자가 있어야 한다면 승자는 필요조건이다. 승자가 있기만 하면 게임이라는 주장은 방향이 반대다. 전자를 깨려면 승자가 없는 게임을, 후자를 깨려면 게임이 아닌 승부를 찾아야 한다.','시간 제한 없이 함께 푸는 퍼즐을 게임으로 분류할 기준을 세워라.','협동 퍼즐에서 모두가 이겼다는 말은 성공과 승리의 관계를 어떻게 가정하는가?','승자 대신 규칙을 기준으로 삼아 보라. 교통 규칙까지 게임으로 분류되는지 시험하라.']
  ],
  [
    ['분배 정의와 위험','세 수를 사람별 이득으로 보고 서로 비교할 수 있다고 가정하자. 총합을 최대화하면 29가 24를 이기지만, 가장 작은 몫을 최대화하면 8이 3을 이긴다. 내 위치를 모른다는 조건만으로 어느 원칙도 자동으로 선택되지 않는다.','총합이 크면 더 정의롭다는 추론에서 개인의 손실을 타인의 이득으로 상쇄해도 된다는 전제를 검토하라. 총합이 같은 세 번째 분배안을 만들어 시험하라.','각 위치의 확률이 같을 때 기대 이득을 계산하라. 이득 한 단위의 가치가 가난할 때 더 크다면 기대 이득과 기대 만족이 같은 순위를 보장하는가?','최저선 5를 넘는 분배안 (5, 11, 15)를 추가하라. 충분한 몫을 보장한 뒤에는 총합을 따져도 된다는 주장을 최저 몫 우선론자의 반론에 맞서 옹호하거나 수정하라.'],
    ['귀납과 증거의 적용 범위','관찰한 모든 시험의 성공과 앞으로의 실패는 논리적으로 양립한다. 예측을 뒷받침하는 힘은 반복 횟수뿐 아니라 실패를 일으킬 만한 조건을 얼마나 다양하게 시험했는가에 달려 있다.','지금까지의 기록을 똑같이 설명하면서 다음 시험의 결과는 다르게 예측하는 가설 두 개를 세워라. 둘을 가를 실험을 제안하라.','모형 하나를 100번 시험한 자료와 100개를 한 번씩 시험한 자료를 비교하라. 내구성과 제작 편차 중 무엇을 추론할 때 각각 유리한가?','습도와 접합부 손상의 관계를 가설로 세워라. 기후가 달라도 기존 결과를 쓸 수 있다는 최선의 논거에 답하고, 예측을 철회할 관찰값을 정하라.'],
    ['자율성과 동의의 효력','동의는 타인에게 특정 행위를 허락하는 기능을 한다. 클릭 기록은 선택 행위를 보여 주지만, 어떤 권한을 넘기는지 이해했는지와 거절할 수 있었는지는 별도의 증거가 필요하다.','약관을 전부 읽고도 유효하게 동의하지 못한 사례를 구성하라. 읽기와 이해, 자발성 중 어느 조건이 빠졌는가?','이해하기 쉬운 요약이 선택권의 결여를 보완할 수 있는가? 수업 운영에 꼭 필요한 정보와 선택적 정보의 수집을 구분해 판정하라.','종이 과제가 이틀 늦게 도착한다. 대안이 존재하므로 자유롭다는 반론에 대해 마감일과 평가상 불이익을 고려한 동의 기준을 제안하라.'],
    ['동일성의 추이성과 분기','원래 사람을 P, 서로 다른 복제인을 Q와 R이라 하자. P=Q이고 P=R이면 Q=R이어야 한다. 그러나 두 복제인은 서로 다른 장소에서 다른 행동을 한다. 심리적 연결은 두 갈래로 이어질 수 있지만 한 사람이라는 관계에는 모순이 생긴다.','기억의 연속성만으로 동일성이 성립한다는 전제를 분기 사례로 검토하라. 동일성이 성립하지 않아도 약속이 이어질 근거가 있는가?','채권자는 한 번만 돌려받아야 하고 두 복제인은 같은 과거를 갖는다. 균등 분담과 한 사람의 전액 상환을 비교하고 책임 배분의 원칙을 세워라.','한 사람만 약속을 기억한다. 기억을 지우면 의무도 사라진다는 반론을 검토하고, 인격의 동일성을 판정하지 않고도 채권자의 권리를 보호할 방안을 논증하라.'],
    ['민주주의의 자기 폐지','투표 결과가 권위를 갖는 이유를 시민이 결정에 참여하고 다음 기회에 다시 바꿀 수 있다는 데서 찾는다면, 마지막 투표는 자신의 권위를 뒷받침하는 조건을 없앤다. 한 시점의 동의와 지속적인 통치 권한을 구분해야 한다.','정해진 절차를 지켰으므로 정당하다는 추론을 재구성하라. 같은 절차로 일부 시민의 투표권만 없애는 사례를 적용하라.','만장일치라면 현재 소수자의 문제는 사라진다. 지금의 자기 결정과 훗날 결정을 철회할 자유 중 무엇이 우선하는가?','후대가 모든 제도를 다시 승인해야 한다면 제도는 불안정해진다. 이 반론에 답하면서 재승인이 필요한 결정의 범위와 절차를 설계하라.'],
    ['문장의 진리와 대화의 함축','‘일부’를 ‘적어도 한 명’으로 읽으면 전원이 합격해도 문장은 참이다. 그런데 더 정확히 말할 수 있는 화자가 약한 표현을 택하면 독자는 전원 합격은 아니라고 추측할 수 있다. ‘일부, 사실은 전부’라고 덧붙일 때 모순이 생기는지 살펴보자.','문장이 참이면 독자를 속이지 않았다는 추론의 반례를 구성하라. 화자가 아는 범위만 바꾸어 책임을 다시 검토하라.','탈락자가 있는지 묻는 질문에 같은 문장으로 답했다. 문자 그대로의 정확성과 질문에 협력할 의무가 각각 요구하는 답을 비교하라.','정확한 수를 밝힐 수 없을 때 침묵도 단서가 될 수 있다. 모든 합격률에 똑같이 쓸 수 있는 답변을 만들고 정보 은폐라는 비판에 답하라.'],
    ['특별한 의무와 공평성','같은 필요를 똑같이 고려한다는 원칙은 관계가 주는 이유를 어디까지 허용할까? 형제라는 관계에서 생긴 도움의 이유가 타인의 자원을 배분하는 권한으로도 이어지는지 구별해 보자.','더 큰 이득을 주는 행동이 언제나 옳다는 주장을 돌봄을 전적으로 맡은 사람의 사례로 시험하라. 반례가 성립하려면 어떤 의무가 필요한가?','먼저 한 약속의 무게를 따져라. 약속을 믿고 다른 도움을 거절한 경우와 아무 계획도 바꾸지 않은 경우에 우선순위가 달라지는가?','공공 기금 심사에서 친족을 배제하면 오히려 친족이 불리하다는 반론에 답하라. 지원 자격과 심사 권한을 분리한 규정을 정당화하라.'],
    ['해석의 권위와 증거','작가가 무엇을 의도했는지와 독자가 공개된 문장에서 무엇을 정당하게 읽을 수 있는지는 서로 다른 탐구다. 작가의 증언은 첫 질문에 강한 증거여도 본문의 반복과 모순을 모두 설명하지 못할 수 있다.','작가가 부정하면 해석은 틀렸다는 논증을 세워라. 작가가 의도하지 않은 반복이 일관된 의미를 이루는 짧은 예를 만들어 검토하라.','출간 당시의 기록과 뒤늦은 작가의 설명이 충돌한다. 창작 당시의 의도와 현재의 의미를 각각 판단할 때 증거의 순위를 정하라.','해석의 핵심이 한 번역어에 달려 있다. 두 번역 모두에서 살아남는 주장과 특정 번역에서만 가능한 주장을 구분하고 원문을 모르는 독자의 판단 범위를 논증하라.'],
    ['결과적 운과 책임','통제할 수 있었던 일에 대해서만 비난한다면 똑같은 위험을 감수한 두 사람의 과실은 같다. 그러나 실제 피해가 생긴 쪽에만 정정할 대상이 있다. 행위에 대한 평가와 피해자에게 진 의무는 다른 근거를 가질 수 있다.','피해가 더 크면 과실도 반드시 더 크다는 추론을 검토하라. 두 편집자의 원고를 우연히 맞바꿔도 유지되는 판단은 무엇인가?','마감 압박까지 같다면 징계와 복구 부담을 모두 같게 해야 하는가? 위험을 예방하는 목적과 피해를 보상하는 목적을 나누어 논증하라.','오류를 내지 않은 쪽에만 정정 권한이 있다고 하자. 무고한 사람에게 부담을 떠넘긴다는 반론에 답하고 정정 의무와 비용을 배분하라.'],
    ['쾌락과 삶의 저자','즐거움의 양으로 삶을 평가하면 추천의 성공은 만족도의 상승으로 측정된다. 자기 목표를 세우는 활동에도 독립적인 가치가 있다면 같은 만족을 누리는 두 삶의 평가가 달라질 수 있다.','만족도가 같고 목표를 선택한 주체만 다른 두 삶을 구성하라. 두 삶이 동등하게 좋다는 결론을 위해 필요한 가치 전제를 밝혀라.','모든 추천을 거부할 수 있어도 선택할 목록 자체는 알고리즘이 정한다. 거부권과 의제 설정권 중 무엇이 자율성에 더 중요한가?','스스로 위임한 선택을 존중해야 한다는 반론에 답하라. 1년 후 판단 능력의 저하를 확인할 방법과 개입을 중단할 조건을 제시하라.'],
    ['시간 할인과 미래 세대','미래의 이익이 실현될 가능성이 낮다는 판단과, 같은 이익도 늦게 생기면 덜 중요하다는 판단은 다르다. 전자는 불확실성에 관한 예측이고 후자는 누구의 이익을 얼마나 셀 것인지에 관한 가치 판단이다.','혜택의 크기와 확률을 고정하고 시점만 바꿔라. 지금 사는 사람이 먼저라는 결론에 필요한 전제를 찾아 출생 연도만 다른 두 사람에게 적용하라.','공원은 확실한 편익 50, 습지는 성공하면 100, 실패하면 0이라고 하자. 성공률 60%일 때 기대 편익과 최악의 결과를 각각 따져 어느 기준을 택할지 논증하라.','현재 홍수 예방 효과까지 더하면 미래 세대의 권리를 인정하지 않아도 복원을 지지할 수 있다. 같은 정책을 지지하는 두 논증이 갈라지는 조건을 만들고 자신의 입장을 방어하라.'],
    ['타자의 마음과 설명의 한계','통증을 보고하고 손상을 피하는 기능을 설명하는 일과 아픔이 실제로 느껴지는지를 설명하는 일 사이에 간격이 있는가? 같은 관찰을 경험 가설과 모방 가설이 모두 예측한다면, 그 관찰만으로 어느 한쪽을 확정할 수 없다.','아프면 회피한다는 전제와 회피했다는 사실에서 아프다는 결론이 따라오는가? 같은 형식의 잘못된 추론을 만들고 추가로 필요한 증거를 제안하라.','말은 대본이고 회피는 학습한 결과다. 낯선 손상에 대한 적응과 일관된 자기 보고 중 무엇에 더 무게를 둘지 정하고 사람에게도 같은 기준을 적용하라.','말없이 큰 비용까지 감수하는 회피가 단순 최적화일 수 있다는 반론에 답하라. 경험을 인정할 증거의 기준과 보호 조치를 시작할 기준을 따로 정당화하라.']
  ]
];
