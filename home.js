'use strict';
(() => {
  const picker=document.getElementById('home-language');
  const grid=document.querySelector('.course-grid');
  const cards=document.getElementById('course-cards').content;
  for(const card of [...cards.querySelectorAll('.course-card')]){
    const key=card.querySelector('.course-heading').dataset.course;
    if(!publishedCourses.includes(key))continue;
    grid.append(card);
    for(const link of card.querySelectorAll('.course-levels a')){
      if(!lessonVisible(key,link.hash.slice(1)))link.hash='';
    }
  }
  document.getElementById('course-cards').remove();
  const labels={
    '.skip-link':'Skip to content|본문으로 건너뛰기|Ir al contenido|跳到正文',
    '.hero-copy > p':'Choose a course and a level that suits you. Explore a model, try a problem and check your reasoning at your own pace.|과목을 고르고 나에게 맞는 수준에서 시작하세요. 모형을 움직이고 문제를 풀며 내 속도로 배울 수 있어요.|Elige una materia y tu nivel. Explora modelos, resuelve problemas y comprueba tus ideas a tu ritmo.|选择适合自己的科目和级别。操作模型，尝试解题，按自己的节奏检验思路。',
    '.graph-caption h2':'Vertex of a parabola|이차함수의 꼭짓점|Vértice de una parábola|抛物线的顶点',
    'label[for="vertex"]':'Vertex x-coordinate|꼭짓점의 x좌표|Coordenada x del vértice|顶点的横坐标',
    '.footer-links a:first-child':'Give with Zelle|Zelle 후원|Donar con Zelle|通过 Zelle 捐赠',
    '.footer-links a:last-child':'Feedback|피드백|Comentarios|反馈'
  };
  const descriptions={
    math:'Start with numbers and work up to functions and calculus. Move a graph to see how an equation changes. Try a worksheet and check each step.|수와 연산부터 함수와 미적분까지 배워요. 그래프를 움직이며 식과 그림이 어떻게 연결되는지 살펴보세요. 연습 문제를 풀고 풀이 과정을 한 단계씩 확인해요.|Estudia desde los números hasta las funciones y el cálculo. Mueve la gráfica y observa cómo cambia la ecuación. Resuelve ejercicios y revisa cada paso.|从数与运算学到函数和微积分。拖动图像，观察它与算式的联系。完成练习，逐步核对解题过程。',
    physics:'Predict how an object will move. Adjust a model and compare the result with your prediction. Use graphs and units to explain what happened.|물체가 어떻게 움직일지 먼저 예상해요. 모형의 조건을 바꾸고 예상과 결과를 비교해 보세요. 그래프와 단위를 사용해 그 이유를 설명해요.|Predice cómo se moverá un objeto. Ajusta el modelo y compara el resultado con tu predicción. Explica lo ocurrido con gráficas y unidades.|先预测物体如何运动。调整模型条件，对照预测和结果。用图表和单位解释原因。',
    economy:'Follow economic choices from ancient grain stores to public policy. Read historical records and compare real data. Explain who benefits and what they give up.|고대의 곡물 분배부터 오늘날의 경제 정책까지 살펴봐요. 역사 기록과 실제 통계를 읽고 비교해 보세요. 선택에 따라 누가 무엇을 얻고 포기하는지 설명해요.|Explora desde el reparto de granos hasta las políticas económicas actuales. Compara documentos históricos y datos reales. Explica quién gana y a qué renuncia.|从古代粮食分配谈到现代经济政策。阅读史料并比较真实数据。解释不同选择下谁得到什么，又放弃什么。',
    philosophy:'Is an equal share always fair? Give reasons for your view and consider a different one. Change one fact and test your rule again.|똑같이 나누면 언제나 공평할까요? 내 생각의 이유를 말하고 다른 사람의 입장도 살펴보세요. 상황이 달라져도 같은 기준이 맞는지 다시 생각해요.|¿Siempre es justo repartir por igual? Explica tus razones y considera otra perspectiva. Cambia un dato y vuelve a probar tu criterio.|平均分就一定公平吗？说出自己的理由，也想想别人的立场。改变一个条件，再检验自己的标准。',
    communication:'Listen for what the speaker means. Write the same news for a friend and a new visitor. Compare drafts and revise confusing words.|상대의 말을 듣고 뜻을 정확히 파악해요. 같은 소식을 친구와 처음 온 사람에게 각각 전해 보세요. 처음 쓴 글과 비교하며 오해하기 쉬운 표현을 다듬어요.|Escucha para entender la intención de la otra persona. Comunica la misma noticia a una amistad y a una visita. Compara borradores y aclara las frases confusas.|倾听并理解对方的意思。把同一消息分别告诉朋友和初次来访的人。对照初稿，修改容易误解的表达。',
    music:'Keep the beat through a rest. Listen to two phrases or follow the symbols silently. Change the rhythm and try your own variation.|소리가 쉬는 동안에도 박을 짚어 봐요. 두 가락을 듣거나 기호를 보며 차이를 찾아보세요. 리듬을 바꿔 나만의 변주를 만들어요.|Mantén el pulso durante un silencio. Compara dos frases de oído o sigue los símbolos sin sonido. Cambia el ritmo y crea tu variación.|休止时也要保持节拍。听两段旋律，或静静地看符号找不同。改变节奏，创作自己的变奏。',
    biology:'Observe how living things change. Compare simulated measurements in pairs. Separate what you saw from what might explain it.|생물이 자라고 변하는 모습을 관찰해요. 수업용 모의 자료에서 두 조건의 측정값을 비교해 보세요. 직접 관찰한 사실과 원인에 대한 추측을 구분해요.|Observa cómo cambian los seres vivos. Compara mediciones simuladas en dos condiciones. Distingue lo observado de las posibles explicaciones.|观察生物的生长和变化。比较两种条件下的模拟测量值。区分观察到的事实与对原因的推测。'
  };
  const guide=[
    ['At your own pace|내 속도로 공부해요|A tu ritmo|按自己的节奏学习','Choose a course and level. Start anywhere and return to your work in the same browser.|과목과 수준을 고르고 원하는 단원부터 시작하세요. 같은 브라우저에서 이어서 공부할 수 있어요.|Elige materia y nivel. Empieza donde quieras y continúa en el mismo navegador.|选择科目和级别，从感兴趣的单元开始。在同一浏览器中接着学。'],
    ['Learning resources|다양한 자료로 익혀요|Recursos para aprender|多种学习资源','Explore models and check your reasoning with worked examples.|그래프와 모형을 움직여 보세요. 예제와 풀이로 내 생각을 확인해요.|Explora gráficas y modelos y revisa ejemplos resueltos.|操作图表和模型，再用例题解析检验思路。'],
    ['Learn offline|인터넷 없이도 배워요|Sin conexión|离线学习','Select Save offline before leaving coverage. Reopen the saved link in remote areas.|인터넷이 될 때 수업에서 ‘오프라인 저장’을 누르고 저장본을 즐겨찾기에 추가하세요. 산간이나 외딴 지역에서도 열 수 있어요.|Pulsa Guardar sin conexión y añade la copia a favoritos antes de viajar. Podrás abrirla incluso en zonas remotas.|联网时点击“离线保存”，把保存的课程加入书签。在偏远山区也能打开。'],
    ['Five languages|다섯 언어로 만나요|Cinco idiomas|五种语言','Use the top menu to study in English, Korean, Spanish, Simplified Chinese or Swahili.|화면 위에서 영어, 한국어, 스페인어, 중국어 간체, 스와힐리어 중 편한 언어를 고르세요. 언어를 바꿔도 같은 단원에서 계속 배워요.|Elige inglés, coreano, español, chino simplificado o suajili arriba. Cambia de idioma sin perder tu lugar.|在顶部选择英语、韩语、西班牙语、简体中文或斯瓦希里语。切换语言后仍可留在当前单元。']
  ];
  function render(){
    const t=v=>FormaI18n.text(v,picker.selectedIndex);
    document.documentElement.lang=picker.value;
    document.querySelector('#curriculum-entry').hidden=picker.value!=='ko'||!publishedCourses.some(key=>['math','physics','biology','economy'].includes(key));
    document.title='Forma Academy — '+t('Courses|학습 과정|Cursos|课程');
    picker.setAttribute('aria-label',t('Language|언어|Idioma|语言'));
    localizeCourses(t);
    document.querySelector('#courses-title').textContent=t('Courses|학습 과정|Cursos|课程');
    document.querySelector('.learn-guide').replaceChildren(...guide.map(([label,body])=>{
      const card=document.createElement('div'),title=document.createElement('h2'),p=document.createElement('p');
      title.textContent=t(label);p.textContent=t(body);card.append(title,p);return card;
    }));
    for(const [course,name] of Object.entries(courseNames)){
      if(!publishedCourses.includes(course))continue;
      const link=document.querySelector('.course-heading[data-course="'+course+'"]');
      link.querySelector('h3').textContent=t(name);
      link.querySelector('p').textContent=t(descriptions[course]);
    }
    for(const [selector,value] of Object.entries(labels)){
      document.querySelectorAll(selector).forEach(node=>node.textContent=t(value));
    }
    const h=document.getElementById('hero-title');
    h.firstChild.textContent=t('Explore ideas.|다양한 과목을|Explora ideas.|动手探索，');
    h.querySelector('em').textContent=t('See how they work.|눈으로 이해해요.|Ponlas a prueba.|看懂原理。');
    document.querySelector('.hero-actions a').firstChild.textContent=t('Explore courses|과목 둘러보기|Ver las materias|浏览课程')+' ';
    const levels=['Elementary|초등|Primaria|小学','Middle|중등|Secundaria|初中','High|고등|Preparatoria|高中','Advanced|고등 심화|Avanzado|高中进阶'];
    const counts=['156 lessons|156개 단원|156 lecciones|156课','38 lessons|38개 단원|38 lecciones|38课','18 weeks · 36 sessions|18주 · 36차시|18 semanas · 36 clases|18周 · 36课时'];
    document.querySelectorAll('.course-levels').forEach(row=>{
      const key=row.closest('section').querySelector('.course-heading').dataset.course;
      const i=Object.keys(courseNames).indexOf(key);
      row.setAttribute('aria-label',row.closest('section').querySelector('h3').textContent);
      if(i>=3){
        row.querySelectorAll('a').forEach((a,j)=>{
          const range=['4–6','7–9','10–12'][j];
          a.textContent=t('Grades '+range+'|'+range+'학년|Grados '+range+'|'+range+'年级');
        });
        row.querySelector('small').textContent=t('108 units · draft|108개 단원 · 검토본|108 unidades · borrador|108课草稿').replace('108',108-publication[key].hiddenLessons.length);
        return;
      }
      if(i!==2)row.querySelectorAll('a').forEach((a,j)=>a.textContent=t(levels[j]));
      else row.querySelectorAll('a').forEach((a,j)=>a.textContent=t('Weeks ||Semanas |第')+[1,7,13][j]+'–'+[6,12,18][j]+t('|주||周'));
      row.querySelector('small').textContent=t(counts[i]).replace(/\d+/g,n=>Number(n)-publication[key].hiddenLessons.length*(n==='36'?2:1));
    });
    document.querySelector('#coordinate').setAttribute('aria-label',t('Vertex|꼭짓점 좌표|Vértice|顶点坐标'));
    const korean=picker.value==='ko';
    document.querySelector('#how').hidden=document.querySelector('#help-link').hidden=!korean;
    document.querySelector('.eyebrow').textContent=korean?'5개 언어　·　과목별 오프라인 학습':'FORMA　/　OPEN CLASSROOM';
    if(korean){
      h.firstChild.textContent='내 속도로 배우는';
      h.querySelector('em').textContent='나만의 교실';
      document.querySelector('.hero-copy > p').textContent='관심 있는 과목을 골라 직접 실험하고 문제를 풀어 보세요. 가입 없이 바로 시작할 수 있어요.';
      document.querySelector('.graph-caption h2').textContent='슬라이더를 옮기면 꼭짓점은 어디로 갈까요?';
      document.querySelector('#courses-title').textContent='무엇을 배워 볼까요?';
      const intro=[
        ['내 수준에서 시작','학년별 첫 질문으로 준비된 내용을 확인하세요. 낯선 개념은 앞 단원에서 다시 만날 수 있어요.'],
        ['직접 해 보는 수업','수식과 그래프를 연결하고 실험 자료에서 예상과 다른 결과가 나온 이유를 탐구해요.'],
        ['풀이와 내 답 비교','먼저 혼자 풀고 해설을 열어 보세요. 첫 답과 다시 푼 답을 구분해 성장 과정을 돌아봐요.'],
        ['배움을 남기는 방법','한국어 학년별 과정의 퀴즈와 중간·기말 과제, 자기점검을 마치면 수료증을 인쇄할 수 있어요.']
      ];
      document.querySelectorAll('.learn-guide div').forEach((el,j)=>{
        el.querySelector('h2').textContent=intro[j][0];el.querySelector('p').textContent=intro[j][1];
      });
    }
    if(graph)drawParabola();
  }
  picker.onchange=render;
  render();
})();
