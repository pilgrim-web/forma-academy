const biologyReading=(()=>{
const limits=[
'Keep lamp distance and brightness equal. Swap left and right. If the bend follows the light, the side of the room alone cannot explain it.|등의 거리와 밝기를 같게 하고 좌우를 바꿔요. 줄기가 빛을 따라 방향을 바꾼다면 방의 위치만으로는 설명하기 어려워요.|Iguala distancia e intensidad e intercambia los lados. Si el tallo sigue la luz, el lado de la habitación por sí solo no lo explica.|保持灯距和亮度相同，交换左右。若茎随光改变方向，单靠房间方位无法解释。',
'Water can also escape from soil. Compare pots with covered soil and similar leaf area before attributing the loss to leaves.|흙에서도 물이 날아갑니다. 흙을 덮고 잎의 넓이가 비슷한 화분끼리 비교해야 잎을 통한 손실을 더 잘 구별할 수 있어요.|También se evapora agua del suelo. Cubre la tierra y compara áreas foliares similares para aislar la pérdida por las hojas.|土壤也会失水。覆盖土壤并选择叶面积相近的盆栽，才能更好地区分叶片失水。',
'Ten small bubbles can contain less gas than five large ones. Compare gas volume per minute at the same water temperature.|작은 기포 열 개의 기체량이 큰 기포 다섯 개보다 적을 수 있습니다. 수온을 같게 하고 1분 동안 생기는 기체의 부피를 비교해요.|Diez burbujas pequeñas pueden contener menos gas que cinco grandes. Compara el volumen por minuto a igual temperatura del agua.|十个小气泡的气体可能少于五个大气泡。保持水温相同，比较每分钟气体体积。',
'A hedge can hide birds as well as attract them. Repeat counts at the same time and distance and record calls separately.|울타리 나무는 새를 불러들이기도 하지만 가리기도 해요. 같은 시간대와 거리에서 반복해서 세고 새소리는 따로 기록하세요.|Un seto puede atraer y ocultar aves. Repite el conteo a la misma hora y distancia y registra los cantos por separado.|树篱既可能吸引鸟也可能遮挡鸟。在相同时段、距离重复计数，另记鸟鸣。',
'Damage can reflect how many insects were there before birds arrived. Compare initial insect counts and new damage on equally old leaves.|새가 오기 전 곤충 수가 다를 수도 있어요. 처음 곤충 수를 확인하고 같은 나이의 잎에서 새로 생긴 피해를 비교하세요.|El daño puede depender de los insectos iniciales. Registra su cantidad y compara daños nuevos en hojas de la misma edad.|损伤可能与鸟来之前的昆虫数量有关。记录初始虫数，比较同龄叶片新增损伤。',
'A visit may move no pollen. Compare visits per flower and count pollen deposited per visit.|꽃에 들러도 꽃가루가 옮겨지지 않을 수 있어요. 꽃 한 송이당 방문 수와 방문 한 번에 옮겨진 꽃가루 수를 나눠 살펴보세요.|Una visita puede no transferir polen. Compara visitas por flor y polen depositado por visita.|访花不一定传粉。分别比较每朵花的访问次数和每次留下的花粉量。',
'Less remaining means more was lost. Subtract each reading from 100 g. Compare dry masses so that absorbed water does not mask the loss.|남은 질량이 작을수록 사라진 양이 큽니다. 100 g에서 각 측정값을 빼세요. 흡수한 물이 차이를 가리지 않도록 말린 뒤 비교하세요.|Menos masa restante indica mayor pérdida. Resta cada lectura de 100 g. Compara masas secas para evitar el efecto del agua absorbida.|剩得越少，损失越多。用100克减去每个读数。比较干重，以免吸收的水掩盖变化。',
'Leaves from one tree share growing conditions. Compare sunlit and shaded leaves on each of several trees before arguing for inheritance.|한 나무의 잎은 비슷한 환경에서 자랍니다. 유전 때문이라고 판단하기 전에 여러 나무에서 각각 햇빛과 그늘에서 자란 잎을 비교하세요.|Las hojas de un árbol comparten condiciones. Compara sol y sombra dentro de varios árboles antes de atribuir diferencias a la herencia.|同一棵树的叶片共享环境。判断遗传影响前，在多棵树上分别比较向阳和背阴的叶片。',
'Fewer finds can mean better concealment. Keep the search time fixed and change which background is searched first.|덜 발견됐다는 것은 더 잘 숨었다는 뜻일 수 있어요. 찾는 시간을 같게 하고 어느 배경을 먼저 살필지 번갈아 바꿔요.|Menos hallazgos pueden indicar mejor camuflaje. Mantén el tiempo y alterna el orden de los fondos.|找到的少可能是隐藏得好。固定寻找时间，轮换先看哪种背景。',
'Breaths per minute miss the size of each breath. Multiply by volume per breath to compare air moved, which still differs from oxygen absorbed.|호흡 횟수만으로는 한 번에 얼마나 깊게 숨 쉬는지 알 수 없어요. 한 번의 공기량을 곱하면 분당 공기량이 나옵니다. 산소 흡수량은 별개입니다.|La frecuencia no mide la profundidad. Multiplica por el volumen por respiración para estimar el aire movido, que difiere del oxígeno absorbido.|呼吸次数不能反映深浅。乘以每次气量得到每分钟通气量，它与吸收的氧气量不同。',
'A smaller day number means earlier flowering. Compare the same species at the same site over several years to separate timing from species differences.|날짜 번호가 작을수록 일찍 피었다는 뜻입니다. 종에 따른 차이를 줄이려면 같은 장소에서 같은 종을 여러 해 비교하세요.|Un número menor indica floración más temprana. Compara la misma especie en el mismo lugar durante varios años.|日期序号越小，开花越早。在相同地点连续多年比较同一物种，以减少物种差异的影响。',
'Ten plants of one species still count as one species. Compare equally sized plots with equal search time and note how common each species is.|같은 종의 식물이 열 포기여도 한 종입니다. 넓이와 조사 시간을 같게 하고 각 종이 몇 포기인지도 적어 보세요.|Diez plantas de una especie cuentan como una sola especie. Iguala área y tiempo y anota la abundancia de cada especie.|同一种植物十株仍算一种。统一样方面积和调查时间，再记录每种植物的数量。'
];
const tasks=[
'Which bar is longer? Compare the numbers to check.|어느 막대가 더 긴가요? 숫자로도 확인해요.|¿Qué barra es más larga? Comprueba con números.|哪根条形更长？用数字核对。',
'Do both pairs have the same order? What must stay fixed?|두 쌍의 대소 관계가 같나요? 무엇을 같게 해야 할까요?|¿Coincide el orden en ambos pares? ¿Qué debes mantener fijo?|两组大小关系一致吗？什么条件要保持不变？',
'Predict pair 3 before revealing it. Does it follow both earlier pairs?|3번을 열기 전에 예상해 보세요. 앞의 두 쌍과 같은 방향인가요?|Predice el tercer par antes de abrirlo. ¿Sigue el patrón de ambos pares?|先预测第3组再展开。它与前两组的方向一致吗？',
'Subtract A from B. What does the sign tell you in each pair?|B에서 A를 빼세요. 각 쌍에서 부호는 무엇을 뜻하나요?|Resta A de B. ¿Qué indica el signo en cada par?|用B减A。每组的正负号表示什么？',
'Is the mean difference typical? Compare it with the smallest and largest differences.|평균 차이가 각 쌍을 잘 대표하나요? 가장 작고 큰 차이와 비교하세요.|¿Representa bien la media los pares? Compárala con los extremos.|平均差能代表每组吗？与最小和最大差比较。',
'Even a consistent difference may have another cause. Which comparison could test it?|차이가 일정해도 다른 원인이 있을 수 있습니다. 어떤 비교로 확인할까요?|Incluso una diferencia constante puede tener otra causa. ¿Cómo la comprobarías?|即使差异一致也可能另有原因。怎样比较来检验？',
'How much do the differences vary? Could these three pairs represent every setting?|세 쌍에서 차이가 얼마나 달라지나요? 모든 환경에 적용할 수 있을까요?|¿Cuánto varían las diferencias? ¿Representan estos tres pares todos los contextos?|差值变化有多大？三组数据能代表所有环境吗？',
'Remove pair 1 as a sensitivity check. Does the mean change sign? Keep the full result too.|민감도를 확인하려고 1번 쌍을 빼 봅니다. 평균의 부호가 바뀌나요? 전체 결과도 함께 남기세요.|Omite el primer par para probar sensibilidad. ¿Cambia el signo de la media? Conserva ambos resultados.|暂去掉第1组检验敏感性。均值符号改变吗？同时保留完整结果。',
'Design a comparison that could contradict your explanation. Predict its outcome under two explanations.|자신의 설명이 틀렸음을 보여 줄 수도 있는 비교를 설계하세요. 두 설명에 따라 결과를 각각 예측하세요.|Diseña una comparación que pueda refutar tu explicación. Predice resultados para dos explicaciones.|设计一个可能推翻自己解释的比较。分别预测两种解释下的结果。'
];
return (theme,i,g,pairs,t)=>{
  const title=t('Reading the evidence|자료에서 근거 찾기|Interpreta los datos|解读证据');
  if(!pairs)return readingBox(t,title,t(theme.depth[1]),[t('Straight stem → bent tip|곧은 줄기 → 휘어진 끝|Tallo recto → punta curvada|直茎 → 弯曲的茎尖')],t(theme.depth[2]),t(theme.depth[5]));
  const delta=pairs.map(([a,b])=>b-a);
  const avg=ns=>+(ns.reduce((x,y)=>x+y,0)/ns.length).toFixed(2);
  const comparison=([a,b],j)=>`#${j+1} · B ${b>a?'>':b<a?'<':'='} A  (${b} ${b>a?'>':b<a?'<':'='} ${a})`;
  const diff=([a,b],j)=>`#${j+1} · B − A = ${b} − ${a} = ${b-a}`;
  const steps=pairs.slice(0,g===2?2:g===0?1:g===1?1:3).map(g<3?comparison:diff);
  const span=Math.max(...delta)-Math.min(...delta);
  const mean='Δ̄ = ('+delta.map(x=>'('+x+')').join(' + ')+') ÷ 3 ≈ '+avg(delta);
  let solution=t(limits[i]);
  if(g<=2)solution=pairs.map(comparison).join(' · ')+'  '+solution;
  if(g===3)solution='B > A ⇒ Δ > 0 · B < A ⇒ Δ < 0 · B = A ⇒ Δ = 0. '+solution;
  if(g>=4)steps.push(mean);
  if(g===4){
    const columns=[0,1].map(j=>avg(pairs.map(pair=>pair[j])));
    steps.unshift('Ā ≈ '+columns[0]+' · B̄ ≈ '+columns[1]);
  }
  if(g===4)solution='min Δ = '+Math.min(...delta)+' · max Δ = '+Math.max(...delta)+'. '+solution;
  if(g===6)solution='max Δ − min Δ = '+span+'. '+t('Three pairs only. Repeat in new settings.|세 쌍만 측정했으므로 다른 환경에서도 반복하세요.|Solo tres pares. Repite en otros entornos.|只有三组，请换环境重复。')+' '+solution;
  if(g===7)solution='Δ̄ (#2, #3) = '+avg(delta.slice(1))+' · '+(Math.sign(avg(delta))===Math.sign(avg(delta.slice(1)))?t('Same sign.|부호가 같습니다.|Mismo signo.|符号相同。'):t('Sign changed.|부호가 달라집니다.|Cambia el signo.|符号改变。'))+' '+solution;
  if(g===8)solution+=' '+t('If the extra factor alone explains the gap, controlling it should shrink the gap toward zero. If the original effect persists, predict its direction before measuring.|추가 요인만이 원인이라면 이를 통제할 때 차이가 0에 가까워질 것입니다. 원래 효과가 남는다면 어떤 방향일지 측정 전에 적으세요.|Si solo influye el factor adicional, controlarlo debe acercar la diferencia a cero. Si persiste el efecto original, predice su dirección antes de medir.|若仅由额外因素造成，控制它后差值应接近零。若原效应仍在，测量前预测差异方向。');
  const [measure,conditions]=t(theme.measure).split(/ *· */);
  const [a,b]=conditions.split(/ *\/ */);
  const intro=measure+' · A = '+a+' · B = '+b;
  const box=readingBox(t,title,intro,steps,t(tasks[g]),solution);
  if(g>=3){
    const chart=document.createElementNS('http://www.w3.org/2000/svg','svg');
    chart.setAttribute('viewBox','0 0 300 112');
    chart.setAttribute('aria-hidden','true');
    function mark(name,attrs,label=''){
      const node=document.createElementNS(chart.namespaceURI,name);
      for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
      node.textContent=label;chart.append(node);
    }
    const scale=96/Math.max(1,...delta.map(Math.abs));
    mark('text',{x:149,y:14,'text-anchor':'middle',fill:'#153e40'},'B − A');
    mark('rect',{x:149,y:19,width:2,height:90,fill:'#788c8a'});
    delta.forEach((v,j)=>{
      const y=25+30*j;
      mark('text',{x:2,y:y+12,fill:'#153e40'},'#'+(j+1));
      mark('rect',{x:150+Math.min(0,v*scale),y,width:Math.abs(v*scale),height:14,fill:v<0?'#6849a5':'#216e60'});
      mark('text',{x:150+v*scale+(v<0?-4:4),y:y+12,'text-anchor':v<0?'end':'start',fill:'#153e40'},(v>0?'+':'')+v);
    });
    box.querySelector('ol').before(chart);
  }
  return box;
};
})();
