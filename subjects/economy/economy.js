'use strict';

const query = selector => document.querySelector(selector);
const languages = FormaI18n.codes;
const storageKey = 'forma-economy-classroom-edition';
const library = 'economy-materials/';
const sections = {
  lesson: 'Lesson|수업|Clase|课程',
  reader: 'Reader|읽기|Lectura|阅读',
  practice: 'Practice|연습|Práctica|练习',
  assessment: 'Assessment|이해 확인|Evaluación|自测',
  teacher: 'Teacher|교사용|Docentes|教师用'
};
const branches = {
  Foundations: 'Foundations|경제 기초|Fundamentos|经济基础',
  'Work and opportunity': 'Work and opportunity|노동과 기회|Trabajo y oportunidades|劳动与机会',
  'Money and policy': 'Money and policy|화폐와 정책|Dinero y política|货币与政策',
  'Business and markets': 'Business and markets|기업과 시장|Empresas y mercados|企业与市场',
  Capstone: 'Capstone|종합 프로젝트|Proyecto final|综合项目'
};
const courseCheckpoints = {
  4: ['흉년으로 곡물 운송비가 오릅니다. 가격과 수량의 변화를 그래프로 보이세요. 비축과 도로 보수에 각각 8단위가 든다면 하나를 고르고 기회비용을 설명하세요.|Sube el costo de transportar grano tras una mala cosecha. Dibuja los cambios de precio y cantidad. Elige entre almacenamiento o reparación de caminos, ambos de costo 8, y explica el costo de oportunidad.|歉收后粮运成本上升。画图表示价格和数量的变化。储粮和修路都需 8 单位，选一项并解释机会成本。','공급이 왼쪽으로 이동해 균형가격은 오르고 수량은 감소합니다. 선택하지 않은 예산 용도가 기회비용입니다.|La oferta se desplaza a la izquierda: sube el precio y baja la cantidad. La alternativa presupuestaria sacrificada es el costo de oportunidad.|供给左移，均衡价格上升、数量下降。放弃的预算用途构成机会成本。'],
  10: ['한 기업이 식사 80끼를 10달러에 팝니다. 단위 변동비가 6달러, 고정비가 240달러일 때 이익과 손익분기점을 구하세요. 독점 배달 계약이 경쟁에 미칠 영향도 설명하세요.|Una empresa vende 80 comidas a $10. Si el costo variable unitario es $6 y el fijo es $240, calcula el beneficio y el punto de equilibrio. Explica el efecto de un contrato exclusivo de reparto.|企业以单价 10 美元售出 80 份餐食。单位变动成本 6 美元，固定成本 240 美元。计算利润与盈亏平衡点，并说明独家送餐合同对竞争的影响。','이익 80달러, 손익분기 60끼입니다. 독점 배달 계약은 생산효율과 별개로 경쟁사의 진입에 영향을 줄 수 있습니다.|Beneficio de $80 y equilibrio en 60 comidas. La exclusividad puede afectar la entrada aunque los rivales sean eficientes.|利润 80 美元，盈亏平衡销量为 60 份。独家配送即使与生产效率无关，也会影响竞争者进入。'],
  17: ['취업자가 94→96명, 실업자가 6→7명으로 변합니다. 두 실업률을 구하고, 연료 가격과 금리의 변화가 서로 다른 두 집단에 미치는 영향을 설명하세요.|La ocupación pasa de 94 a 96 y el desempleo de 6 a 7 personas. Calcula ambas tasas y explica efectos de cambios en combustibles y tasas de interés sobre dos grupos.|就业人数由 94 增至 96，失业人数由 6 增至 7。求两个失业率，并解释燃料价格和利率变化对两个不同群体的影响。','6 ÷ 100 = 6%, 7 ÷ 103 ≈ 6.8%입니다. 비용 충격과 자금 조달의 영향을 구분해 각 집단을 설명하세요.|6 ÷ 100 = 6 % y 7 ÷ 103 ≈ 6,8 %. Distingue el choque de costos del efecto sobre la financiación de cada grupo.|6 ÷ 100 = 6%，7 ÷ 103 ≈ 6.8%。分别说明成本冲击与融资变化对各群体的影响。']
};

function readProgress() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || {}; }
  catch { return {}; }
}

const saved = readProgress();
let selectedLanguage = Number.isInteger(saved.language) && languages[saved.language] ? saved.language : 1;
let large = typeof saved.large === 'boolean' ? saved.large : Number(saved.font) > 20;
const marks = saved.marks && typeof saved.marks === 'object' ? saved.marks : {};
const drafts = saved.drafts && typeof saved.drafts === 'object' ? saved.drafts : {};
const choices = {};
const checked = {};

const availableWeek=n=>lessonVisible('economy','week-'+n);
const firstWeek=n=>visibleNumber('economy','week-',n,Math.ceil(n/6)*6);
const previousWeek=()=>visibleNumber('economy','week-',number-1,1,-1);
const nextWeek=()=>visibleNumber('economy','week-',number+1,economyWeeks.length);
function route() {
  const match = location.hash.match(/^#week-(\d{1,2})(?:-(reader|practice|assessment|teacher))?$/i);
  if (match && economyWeeks[Number(match[1]) - 1]) {
    return { number: Number(match[1]), tab: match[2]?.toLowerCase() || 'lesson' };
  }
  return null;
}

const savedTab = typeof saved.tab === 'string' ? saved.tab.toLowerCase() : '';
let { number, tab } = route() || {
  number: Number.isInteger(saved.week) && economyWeeks[saved.week - 1] ? saved.week : 1,
  tab: Object.hasOwn(sections, savedTab) ? savedTab : 'lesson'
};

if(!availableWeek(number))number=firstWeek(number)||visibleNumber('economy','week-',1,18);
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ week: number, tab, language:selectedLanguage, large, marks, drafts }));
    return true;
  } catch { return false; }
}

const translate = value => FormaI18n.text(value,selectedLanguage);
const local = value => value.split('|')[language - 1];
const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);
const paragraph = value => '<p>' + escape(value) + '</p>';
const heading = value => '<h2>' + escape(translate(value)) + '</h2>';
const weekLabel = value => translate('Week {n}|{n}주차|Semana {n}|第 {n} 周').replace('{n}', value);
// The Swahili glossary uses the English source, including its exercises.
const contentLanguage=()=>languages[selectedLanguage]==='sw-UG'?0:selectedLanguage;
let language=contentLanguage();
const localData=data=>selectedLanguage===language?data:FormaI18n.translateData(data);
const readingTitle = value => language ? local(economyTranslations[value - 1].title) : localData(economyWeeks[value - 1].title);

function lessonContent(week) {
  const copy = economyTranslations[week.number - 1];
  const data = week.data;
  const supplement = [undefined,copy.korean,copy.spanish,copy.chinese][language];
  return {
    question: language ? local(copy.question) : week.inquiry,
    caseName: language ? local(copy.case) : week.case,
    reading: language ? local(copy.reading) : week.people,
    economics: supplement?.economics,
    goals: language ? supplement?.goals : week.goals,
    lab: language ? local(copy.lab) : week.lab,
    solution: language ? local(copy.solution) : week.key,
    marginalCheck: language ? supplement?.marginalCheck : week.marginalCheck,
    activity: supplement?.activity,
    activityKey: supplement?.activityKey,
    sourceWorkshop: supplement?.sourceWorkshop,
    dataContext: supplement?.dataContext,
    quiz: language ? local(copy.quiz) : week.quiz.prompt,
    options: language ? copy.choices.map(local) : week.quiz.choices,
    write: language ? local(copy.write) : week.write,
    data: language ? copy.data.map((x,i)=>supplement?.analysis?.[i-2] ?? local(x)) : [data.title, data.unit, data.prompt, data.answer],
    rows: data.values.map(([label, value], i) => [language && copy.rows ? local(copy.rows[i]) : label, value]),
    checkpoint: language ? courseCheckpoints[week.number]?.map(local) : localData(economyCheckpoints[week.number])
  };
}

function action(label, actionName, primary = false) {
  return '<button type="button" data-action="' + actionName + '"' + (primary ? ' class="primary"' : '') + '>' + escape(label) + '</button>';
}

function nextTab(next, label) {
  return '<div class="tail6"><button type="button" class="primary" data-tab="' + next + '">' +
    escape(translate(label)) + ' <span aria-hidden="true">→</span></button></div>';
}

function sourceButton(note) {
  const label = translate('Source {n}|출처 {n}|Fuente {n}|来源 {n}').replace('{n}', note);
  return '<button class="source-note" type="button" data-note="' + note + '" aria-label="' + escape(label) + '">[' + note + ']</button>';
}

function solution(label, content) {
  return '<details><summary>' + escape(translate(label)) + '</summary>' + paragraph(content) + '</details>';
}

function original(label, content) {
  return '<details><summary>' + escape(translate(label)) + '</summary><div lang="en">' + content + '</div></details>';
}

function lesson(week, copy) {
  const goals = copy.goals ?
    heading('Learning goals|학습 목표|Objetivos|学习目标') + '<ul>' + copy.goals.map(goal => '<li>' + escape(goal) + '</li>').join('') + '</ul>' :
    heading('Learning goals|학습 목표|Objetivos|学习目标') +
    paragraph(translate('Use evidence from the case to answer the inquiry.|사례의 사실을 근거로 핵심 질문에 답하세요.|Responde la pregunta con evidencia del caso.|用案例中的事实回答探究问题。')) +
    paragraph(copy.data[2]) + paragraph(copy.reading);
  const first = translate('Open with the weekly question (5 min). Read the case and sources (15 min), discuss the economic choices (20 min), and use the figure to write a conclusion (20 min).|핵심 질문(5분), 사례와 출처 읽기(15분), 경제적 선택 토론(20분), 그림을 활용한 결론 쓰기(20분).|Pregunta inicial (5 min), lectura del caso y las fuentes (15 min), debate de las decisiones (20 min) y conclusión apoyada en la figura (20 min).|提出每周问题（5 分钟），阅读案例和来源（15 分钟），讨论经济选择（20 分钟），用图表写结论（20 分钟）。');
  const second = translate('Review the model (8 min), examine a source (12 min), complete the group activity (12 min), analyze the data (18 min), and check understanding (10 min).|모형 복습(8분), 출처 검토(12분), 모둠 활동(12분), 자료 분석(18분), 이해 확인(10분).|Repaso del modelo (8 min), análisis de una fuente (12 min), actividad en grupo (12 min), análisis de datos (18 min) y evaluación breve (10 min).|复习模型（8 分钟），分析一项来源（12 分钟），小组活动（12 分钟），分析数据（18 分钟），理解检查（10 分钟）。');
  return '<section>' + heading('Inquiry question|핵심 질문|Pregunta de investigación|探究问题') + '<p class="eq6 inquiry">' + escape(copy.question) + '</p>' +
    goals + '</section><section class="session-plan">' + heading('Two class sessions|두 차시 수업|Dos sesiones|两课时安排') +
    '<ol><li>' + escape(first) + '</li><li>' + escape(second) + '</li></ol></section>' +
    '<div class="row">' + action(marks[number] ? translate('Remove bookmark|북마크 해제|Quitar marcador|取消书签') : translate('Bookmark week|이번 주 북마크|Marcar semana|收藏本周'), 'bookmark') +
    nextTab('reader', 'Open the reading|읽기 시작|Abrir lectura|开始阅读') + '</div>';
}

function dataFigure(rows, unit, note) {
  const values = rows.map(([, value]) => Number(value));
  const low = Math.min(0, ...values);
  const high = Math.max(0, ...values);
  const span = high - low || 1;
  const zero = -low / span * 100;
  const body = rows.map(([label, value], i) => {
    const width = Math.abs(values[i]) / span * 100;
    const left = Math.min(zero, (values[i] - low) / span * 100);
    return '<tr><th scope="row">' + escape(label) + '</th>' +
      '<td class="chart-cell" aria-hidden="true"><div class="bar-track"><span class="bar-origin" style="--zero:' + zero +
      '%"></span><i class="' + (values[i] < 0 ? 'negative' : '') + '" style="--left:' + left + '%;--width:' + width +
      '%"></i></div></td><td>' + escape(value) + '</td></tr>';
  }).join('');
  return '<figure><table class="data-table"><caption>' + escape(unit) + '</caption><tbody>' + body +
    '</tbody></table><figcaption>' + escape(translate('Zero-based bars|막대의 기준은 0입니다|Barras con origen en cero|柱形以零为基准')) +
    ' · ' + sourceButton(note) + '</figcaption></figure>';
}

function harvestTable(data) {
  const labels = language===2 ? ['Año','Superficie cosechada (miles de acres)','Rendimiento (bu/acre)','Producción (miles de bu)'] :
    language===3 ? ['年份','收获面积（千英亩）','单产（蒲式耳/英亩）','总产量（千蒲式耳）'] : language ?
    ['연도', '수확 면적 (천 에이커)', '단수 (부셸/에이커)', '총생산량 (천 부셸)'] :
    localData(['Year', 'Harvested area (1,000 acres)', 'Yield (bu/acre)', 'Output (1,000 bu)']);
  const rows = data.values.map(([year, yieldPerAcre], i) => {
    const [area, output] = data.areaAndOutput[i];
    return '<tr><th scope="row">' + escape(year) + '</th><td>' + area.toLocaleString('en-US') +
      '</td><td>' + escape(yieldPerAcre) + '</td><td>' + output.toLocaleString('en-US') + '</td></tr>';
  }).join('');
  return '<table class="data-table harvest-table"><caption>' +
    escape(translate('U.S. corn for grain · USDA January 2025|곡물용 옥수수 미국 합계 · USDA 2025년 1월|Maíz para grano en EE. UU. · USDA enero de 2025|美国籽粒玉米 · USDA 2025年1月')) +
    '</caption><thead><tr>' + labels.map(label => '<th scope="col">' + escape(label) + '</th>').join('') +
    '</tr></thead><tbody>' + rows + '</tbody></table>';
}

const supplySchedules = [
  ['Demand|수요|Demanda|需求', '#24203e', [10, 8, 6]],
  ['Initial supply|기존 공급|Oferta inicial|初始供给', '#4d3db8', [4, 8, 10]],
  ['Supply after freight rises|운임 상승 후 공급|Oferta tras subir el flete|运费上涨后的供给', '#9c4a20', [2, 4, 6]]
];

function supplyFigure() {
  const explanation = translate('The classroom equilibrium moves from price 4 and quantity 8 to price 6 and quantity 6.|수업 모형의 균형이 가격 4·수량 8에서 가격 6·수량 6으로 이동합니다.|En el modelo, el equilibrio pasa de precio 4 y cantidad 8 a precio 6 y cantidad 6.|课堂模型的均衡从价格 4、数量 8 变为价格 6、数量 6。');
  return '<figure><canvas id="supply-chart" width="520" height="240" role="img" aria-label="' + escape(explanation) + '"></canvas><figcaption>' +
    escape(explanation) + '<ul class="chart-legend">' + supplySchedules.map(([label, color]) =>
      '<li><span style="--curve:' + color + '" aria-hidden="true"></span>' + escape(translate(label)) + '</li>').join('') + '</ul></figcaption></figure>';
}

function drawSupply() {
  const chart = query('#supply-chart');
  if (!chart) return;
  const ctx = chart.getContext('2d');
  if (!ctx) return;
  const x = quantity => 65 + quantity * 39;
  const y = price => 194 - price * 25;
  ctx.fillStyle = '#f8f7f4';
  ctx.fillRect(0, 0, chart.width, chart.height);
  ctx.font = '15px system-ui, sans-serif';
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#8b8899';
  ctx.fillStyle = '#24203e';
  ctx.beginPath();
  ctx.moveTo(x(0), 30);
  ctx.lineTo(x(0), y(0));
  ctx.lineTo(x(10.6), y(0));
  ctx.stroke();
  ctx.fillText(translate('Price|가격|Precio|价格'), 18, 21);
  ctx.textAlign = 'right';
  ctx.fillText(translate('Quantity|수량|Cantidad|数量'), 513, 230);
  for (const value of [2, 4, 6]) ctx.fillText(value, x(0) - 8, y(value) + 5);
  ctx.textAlign = 'center';
  for (const value of [0, 2, 4, 6, 8, 10]) ctx.fillText(value, x(value), 212);
  for (const [, color, quantities] of supplySchedules) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    quantities.forEach((quantity, i) => {
      const position = [x(quantity), y(2 + i * 2)];
      if (i === 0) ctx.moveTo(...position);
      else ctx.lineTo(...position);
    });
    ctx.stroke();
  }
  ctx.fillStyle = '#24203e';
  ctx.textAlign = 'left';
  for (const [quantity, price, label] of [[8, 4, 'E₁'], [6, 6, 'E₂']]) {
    ctx.beginPath();
    ctx.arc(x(quantity), y(price), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(label, x(quantity) + 8, y(price) - 7);
  }
}

function sourceList(week) {
  return '<ol class="references-list">' + week.sources.map(([title, url, note]) =>
    '<li><a lang="en" href="' + escape(url) + '">' + escape(title) + '</a><br><small lang="' + (selectedLanguage===language ? 'en' : languages[selectedLanguage]) + '">' +
    escape(localData(note)) + '</small></li>').join('') + '</ol>';
}

function fullReading(week, showWorkshop = true) {
  const text = week.read.map(([value, notes]) => '<p>' + escape(value) + notes.map(sourceButton).join('') + '</p>').join('');
  const e = week.exp;
  return text + paragraph(week.people) + '<h3>' + escape(e.title) + '</h3>' + paragraph(e.reading1) +
    paragraph(e.reading2) + (showWorkshop ? '<h3>' + escape(localData('Source workshop')) + '</h3>' + paragraph(e.source_task) +
      (e.source_prompts ? workshopPrompts(e.source_prompts) : '') : '') +
    '<h3>' + escape(localData('Classroom model')) + '</h3>' + '<table class="data-table"><caption>' + escape(e.fig_title) + '</caption><tbody>' +
    e.series.map(([label, value]) => '<tr><th scope="row">' + escape(label) + '</th><td>' + escape(value) + '</td></tr>').join('') +
    '</tbody></table>' + paragraph(e.takeaway);
}

function workshopPrompts(prompts) {
  return '<ol>' + prompts.map(prompt => '<li>' + escape(prompt) + '</li>').join('') + '</ol>';
}

function reader(week, copy) {
  const [title, unit, prompt, answer] = copy.data;
  const notes = [...new Set(week.read.flatMap(([, sources]) => sources))];
  const historical = language ? '<p>' + escape(copy.reading) + notes.map(sourceButton).join('') + '</p>' +
    (copy.economics ? paragraph(copy.economics) : '') + original(
    'Full reading in English|영어 원문 전체 읽기|Lectura completa en inglés|英语全文', fullReading(week, !copy.sourceWorkshop)) : fullReading(week);
  const dataContext = language ? copy.dataContext : week.data.reading;
  return '<section>' + heading('Historical case and economic explanation|역사 사례와 경제 원리|Caso histórico y explicación económica|历史案例与经济解释') +
    historical + '</section>' +
    (copy.sourceWorkshop ? '<section>' + heading('Source workshop|점토판 자료 활동|Análisis de fuentes|史料研习') +
      '<p>' + escape(copy.sourceWorkshop.intro) + ' ' + sourceButton(1) + '</p>' +
      workshopPrompts(copy.sourceWorkshop.prompts) + '</section>' : '') +
    (week.number === 3 ? '<section>' + heading('Classroom model|수업 모형|Modelo de clase|课堂模型') + supplyFigure() + '</section>' : '') +
    '<section><p class="lesson-path">' + escape(translate('Observed data|관측 자료|Datos observados|观测数据')) + '</p><h2>' + escape(title) + '</h2>' +
    (dataContext ? paragraph(dataContext) : '') +
    (week.data.areaAndOutput && (!language || copy.dataContext) ? harvestTable(week.data) : '') +
    dataFigure(copy.rows, unit, week.data.note) +
    heading('Check the data|자료 분석|Analiza los datos|分析数据') + paragraph(prompt) +
    solution('Check the calculation|계산 확인|Revisa el cálculo|核对计算', answer) + '</section>' +
    '<details><summary>' + escape(translate('References and source notes|참고문헌과 출처|Referencias y notas|参考资料和说明')) +
    '</summary>' + sourceList(week) + '</details>' + nextTab('practice', 'Continue to practice|연습하기|Ir a la práctica|开始练习');
}

function practice(week, copy) {
  const extension = (copy.activity ? '' : '<h3>' + escape(localData('Class activity')) + '</h3>' + paragraph(week.exp.activity)) +
    '<h3>' + escape(localData('Apply it to a new problem')) + '</h3>' + paragraph(week.exp.problem) +
    '<details><summary>' + escape(localData('Check the second solution')) + '</summary>' + paragraph(week.exp.answer) + '</details>' +
    '<h3>' + escape(localData('University extension')) + '</h3>' + paragraph(week.ext);
  return '<section>' + heading('Economic exercise|경제 문제|Ejercicio económico|经济练习') + paragraph(copy.lab) +
    (week.number === 3 ? supplyFigure() : '') +
    solution('Check the worked solution|풀이 확인|Revisa la solución|核对解答', copy.solution) + '</section>' +
    (copy.activity ? '<section>' + heading('Class activity|모둠 활동|Actividad en grupo|小组活动') + paragraph(copy.activity) + '</section>' : '') +
    (language ? original('Supplementary activities in English|추가 활동 영어 원문|Actividades adicionales en inglés|补充活动英语原文', extension) : extension) +
    nextTab('assessment', 'Check understanding|이해 확인|Comprobar comprensión|检查理解');
}

function assessment(week, copy) {
  return '<section><form id="quiz-form"><fieldset><legend>' + heading('Concept check|개념 확인|Comprueba el concepto|概念自测') +
    '</legend>' + paragraph(copy.quiz) + copy.options.map((value, i) => '<label class="quiz-option"><input type="radio" name="answer" value="' +
      i + '"' + (choices[number] === i ? ' checked' : '') + '>' + escape(value) + '</label>').join('') +
    '</fieldset><div class="tail6"><button class="primary" type="submit">' + escape(translate('Check answer|정답 확인|Revisar respuesta|核对答案')) +
    '</button></div><p id="quiz-feedback" class="feedback" role="status">' + escape(checked[number] ? quizFeedback(week, choices[number]) : '') + '</p></form></section>' +
    (copy.marginalCheck ? '<section>' + heading('Marginal cost check|한계비용 확인|Comprueba el costo marginal|边际成本小测') +
    paragraph(copy.marginalCheck.prompt) + solution('Check answer|정답 확인|Revisar respuesta|核对答案', copy.marginalCheck.answer) + '</section>' : '') +
    '<section>' + heading('Written response|서술 답안|Respuesta escrita|书面回答') + '<p id="writing-prompt">' + escape(copy.write) +
    '</p><p>' + escape(translate('Cite one detail from the case or graph. Explain how it supports your claim and what it leaves uncertain.|사례나 그래프에서 근거 하나를 인용하세요. 주장과 어떻게 연결되는지, 무엇은 아직 알 수 없는지 쓰세요.|Cita un detalle del caso o la gráfica. Explica cómo apoya tu idea y qué queda por saber.|引用案例或图表中的一个细节，说明它如何支持论点，以及哪些问题仍不确定。')) + '</p><textarea id="draft"  aria-label="' + escape(translate('Written response|서술 답안|Respuesta escrita|书面回答')) +
    '" aria-describedby="writing-prompt">' + escape(drafts[number] || '') + '</textarea><p class="feedback" id="draft-status" role="status"></p></section>' +
    (copy.checkpoint ? '<section>' + heading('Course checkpoint|중간 점검|Control de progreso|阶段检查') + paragraph(copy.checkpoint[0]) + '</section>' : '');
}

function teacher(week, copy) {
  const guidance = '<h3>' + escape(localData('Workshop and discussion notes')) + '</h3>' + (copy.sourceWorkshop ? '' : paragraph(week.exp.source_key)) +
    (copy.activityKey ? '' : paragraph(week.exp.activity_key)) +
    '<h3>' + escape(localData('Written response scoring')) + '</h3>' + paragraph(week.rubric) + '<h3>' + escape(localData('University extension')) + '</h3>' + paragraph(week.ext);
  return '<section>' + heading('Worked solution and answer key|풀이와 정답|Solución y claves|解答与答案') +
    paragraph(copy.solution) + paragraph(copy.options[week.quiz.answer]) +
    (copy.marginalCheck ? paragraph(copy.marginalCheck.answer) : '') + '</section>' +
    (copy.activityKey ? '<section>' + heading('Class activity solution|모둠 활동 풀이|Solución de la actividad|小组活动答案') + paragraph(copy.activityKey) + '</section>' : '') + '<section>' +
    heading('Data exercise solution|자료 분석 정답|Solución del análisis de datos|数据分析答案') + paragraph(copy.data[3]) +
    '</section>' + (copy.sourceWorkshop ? '<section>' + heading('Source workshop solution|점토판 자료 활동 풀이|Solución del análisis|史料研习答案') +
    paragraph(copy.sourceWorkshop.answer) + '</section>' : '') +
    (copy.checkpoint ? '<section>' + heading('Checkpoint key|중간 점검 정답|Clave del control|阶段检查答案') +
    paragraph(copy.checkpoint[1]) + '</section>' : '') +
    (language ? original('Teaching notes and rubric in English|수업 안내와 채점 기준 영어 원문|Notas y rúbrica en inglés|教学说明与评分标准英语原文', guidance) : guidance) +
    '<p class="progress-note">' + escape(translate('California Economics standard reference|캘리포니아 경제 교육과정 참고 기준|Referencia curricular de economía de California|加州经济课程参考标准')) +
    ' · ' + escape(week.standard) + '</p>';
}

const views = { lesson, reader, practice, assessment, teacher };

function relatedLessons() {
  const paths = economyConnections.map(([path]) => path.split(' → ').map(Number));
  const related = new Set(paths.filter(path => path.includes(number)).flat().filter(value => value !== number && availableWeek(value)));
  if (!related.size) return '';
  return '<div class="source-links"><span>' + escape(translate('Related lessons|관련 주차|Clases relacionadas|相关课程')) + '</span>' +
    [...related].map(value => '<a href="#week-' + value + '" title="' + escape(readingTitle(value)) + '">' +
      escape(weekLabel(value)) + '</a>').join('') + '</div>';
}

function navigate(next, nextTab, updateHistory = true) {
  if(!availableWeek(next)){
    history.replaceState(null,'',hash());
    return;
  }
  if (next === number && nextTab === tab) return;
  number = next;
  tab = nextTab;
  if (updateHistory) history.pushState(null, '', hash());
  persist();
  render();
  if (updateHistory) query('#lesson-content h1').focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function hash() {
  return '#week-' + number + (tab === 'lesson' ? '' : '-' + tab);
}

function renderSidebar() {
  const first = Math.floor((number - 1) / 6) * 6 + 1;
  renderLesson(query('#economy-levels'), [1, 7, 13].filter(firstWeek).map(start => {
    const label = translate('Weeks {a}–{b}|{a}–{b}주|Semanas {a}–{b}|第 {a}–{b} 周').replace('{a}', start).replace('{b}', start + 5);
    return '<button type="button" data-week="' + firstWeek(start) + '"' + (first === start ? ' class="on" aria-current="true"' : '') + '>' + escape(label) + '</button>';
  }).join(''));
  const lessons = query('#lessons');
  renderLesson(lessons, economyWeeks.slice(first - 1, first + 5).filter(w=>availableWeek(w.number)).map(week =>
    '<button type="button" data-week="' + week.number + '"' + (week.number === number ? ' class="on" aria-current="true"' : '') +
    '><span>' + String(week.number).padStart(2, '0') + '</span>' + escape(readingTitle(week.number)) +
    (marks[week.number] ? ' ✓' : '') + '</button>').join(''));
  if (lessons.scrollWidth > lessons.clientWidth) {
    const active = lessons.querySelector('.on');
    lessons.scrollLeft += active.getBoundingClientRect().left - lessons.getBoundingClientRect().left;
  }
}

function render() {
  const week = localData(economyWeeks[number - 1]);
  const copy = lessonContent(week);
  document.documentElement.lang = languages[selectedLanguage];
  document.title = readingTitle(number) + ' · ' + translate(moneyCourseLabel) + ' · Forma Academy';
  localizeStudy(translate);
  query('#language').value = selectedLanguage;
  query('#language').setAttribute('aria-label', translate('Language|언어|Idioma|语言'));
  query('#outline').textContent = translate('Course outline|학습 목차|Temario|课程目录');
  query('#course-size').textContent = translate('18 weeks · 36 sessions|18주 · 36차시|18 semanas · 36 sesiones|18 周 · 36 课时');
  query('#economy-levels').setAttribute('aria-label', translate('Course weeks|돈과 경제 수업 주차|Semanas del curso|课程周次'));
  query('#materials').textContent = translate('Materials · PDF|자료 · PDF|Materiales · PDF|资料 · PDF');
  renderSidebar();
  const article = query('#lesson-content');
  article.classList.toggle('big6', large);
  renderLesson(article, '<p class="lesson-path">' + escape(weekLabel(number)) + ' / ' + escape(translate(branches[week.branch])) + '</p>' +
    '<h1 tabindex="-1">' + escape(readingTitle(number)) + '</h1><p class="case-name">' + escape(copy.caseName) + '</p>' +
    '<div class="menu6" role="group" aria-label="' + escape(translate('Lesson sections|수업 메뉴|Secciones de la clase|课程栏目')) + '">' +
    Object.entries(sections).map(([key, label]) => '<button type="button" data-tab="' + key + '" aria-pressed="' +
      (key === tab) + '">' + escape(translate(label)) + '</button>').join('') +
    '<button type="button" class="reader-size" data-action="large" aria-pressed="' + large + '" aria-label="' +
      escape(translate('Larger type|큰 글씨|Texto grande|大字')) + '">' + (large ? 'A−' : 'A+') + '</button></div>' +
    '<div class="pane6" id="lesson-panel">' + views[tab](week, copy) + '</div>' + relatedLessons() +
    '<div class="row lesson-pager"><div>' + (previousWeek() ? weekButton(previousWeek(), translate('← Previous week|← 이전 주|← Semana anterior|← 上一周')) : '') +
    '</div><div>' + (nextWeek() ? weekButton(nextWeek(), translate('Next week →|다음 주 →|Siguiente semana →|下一周 →')) : '') + '</div></div>');
  if(document.documentElement.lang==='ko' && ['reader','practice'].includes(tab)){
    const chapter=authoredLesson('economy',number+(tab==='reader'?'A':'B'));
    query('#lesson-panel').prepend(chapter);
  }
  if(number===1 && tab==='lesson')addChallenge(query('#lesson-panel'),translate,
    'A school has room for one garden. Students prefer vegetables, then flowers, then grass. What is the opportunity cost of choosing vegetables?|학교에 텃밭 한 곳을 만들 수 있어요. 학생들은 채소, 꽃, 잔디 순으로 선호해요. 채소를 선택할 때의 기회비용은 무엇인가요?|Solo cabe un jardín. Se prefieren verduras, luego flores y por último césped. ¿Cuál es el costo de oportunidad de elegir verduras?|学校只有一块地，大家依次喜欢蔬菜、花和草坪。选择蔬菜的机会成本是什么？',
    'It is the value of the best alternative forgone, the flowers. Do not add all the options. What if flowers cannot grow here?|포기한 대안 중 가장 좋은 꽃밭의 가치예요. 모든 대안을 더하지 않아요. 꽃을 기를 수 없다면 어떻게 달라질까요?|Es el valor de la mejor opción descartada, las flores. No sumes todas las opciones. ¿Y si no pudieran crecer flores?|是放弃的最佳选择，也就是种花的价值，不是所有选项之和。如果花种不活呢？');
  drawSupply();
}

function weekButton(value, label) {
  return '<button type="button" data-week="' + value + '">' + escape(label) + '</button>';
}

function closeButton() {
  return '<button type="button" data-action="close" aria-label="' + escape(translate('Close|닫기|Cerrar|关闭')) + '">×</button>';
}

function openReference(note) {
  const [title, url, description] = economyWeeks[number - 1].sources[note - 1];
  const dialog = query('#references-dialog');
  renderLesson(dialog, '<div class="dialog-top"><h2 id="references-title">' +
    escape(translate('Source|출처|Fuente|来源')) + ' ' + note + '</h2>' + closeButton() +
    '</div><div lang="' + (selectedLanguage===language ? 'en' : languages[selectedLanguage]) + '">' + paragraph(localData(description)) + '<a lang="en" href="' + escape(url) + '">' + escape(title) + '</a></div>');
  dialog.showModal();
}

function materialLink(path, label) {
  return '<a href="' + library + path + '">' + escape(label) + '</a>';
}

function pdfPath(week) {
  return 'Weekly-Print-Packets/Forma-Economy-Week-' + String(week).padStart(2, '0') + '.pdf';
}

function openMaterials() {
  const dialog = query('#materials-dialog');
  const courseFiles = [
    ['Forma-Economy-Student-Reader.pdf', 'Student Reader (PDF)|학생용 교재 (PDF)|Lecturas del estudiante (PDF)|学生读本（PDF）'],
    ['Forma-Economy-Reader.epub', 'Student Reader (EPUB)|학생용 전자책 (EPUB)|Lecturas del estudiante (EPUB)|学生电子读本（EPUB）'],
    ['Forma-Economy-Teacher-Edition.pdf', 'Teacher Edition · answer keys (PDF)|교사용 판본 · 정답 포함 (PDF)|Edición docente · incluye respuestas (PDF)|教师版 · 含答案（PDF）'],
    ['Forma-Economy-Source-and-Statistics-Review.md', 'Source and statistics review (Markdown)|출처·통계 검토 요약 (Markdown)|Revisión de fuentes y estadísticas (Markdown)|来源与统计审查（Markdown）'],
    ['Source-Register.csv', 'Source register (CSV)|전체 출처 목록 (CSV)|Registro de fuentes (CSV)|来源清单（CSV）']
  ];
  renderLesson(dialog, '<div class="dialog-top"><h2 id="materials-title">' + escape(translate('Course materials|수업 자료|Materiales del curso|课程资料')) +
    '</h2>' + closeButton() + '</div>' + (document.documentElement.dataset.standalone || location.protocol === 'file:' ? '' :
    paragraph(translate('English editions|영어 원본 자료|Ediciones en inglés|英语原版资料')) + '<p>' +
    materialLink(pdfPath(number), weekLabel(number) + ' · ' + translate('Print packet (PDF)|인쇄용 자료 (PDF)|Material imprimible (PDF)|打印资料（PDF）')) +
    '</p><ul class="materials-list">' + courseFiles.map(([path, label]) => '<li>' + materialLink(path, translate(label)) + '</li>').join('') +
    '</ul><details><summary>' + escape(translate('All 18 weekly PDFs|18주 PDF 전체 목록|Los 18 PDF semanales|全部 18 周 PDF')) +
    '</summary><ul class="chapter-files">' + economyWeeks.filter(w=>availableWeek(w.number)).map(week => '<li>' + materialLink(pdfPath(week.number), weekLabel(week.number)) + '</li>').join('') +
    '</ul></details>') + '<div class="tail6">' + action(translate('Print this screen|현재 화면 인쇄|Imprimir esta pantalla|打印当前页面'), 'print', true) + '</div>');
  dialog.showModal();
}

function quizFeedback(week, choice) {
  return choice === week.quiz.answer ? translate('Correct.|맞았어요.|Correcto.|正确。') :
    translate('Try again after reviewing the reading.|읽기에서 개념을 확인하고 다시 풀어 보세요.|Revisa la lectura e inténtalo otra vez.|复习阅读内容后再试。');
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.week) return navigate(Number(data.week), 'lesson');
  if (data.tab) return navigate(number, data.tab);
  if (data.note) return openReference(Number(data.note));
  if (data.action === 'close') button.closest('dialog').close();
  if (data.action === 'print') {
    button.closest('dialog').close();
    window.print();
  }
  if (data.action === 'bookmark') {
    marks[number] = !marks[number];
    button.textContent = marks[number] ? translate('Remove bookmark|북마크 해제|Quitar marcador|取消书签') :
      translate('Bookmark week|이번 주 북마크|Marcar semana|收藏本周');
    if (!persist()) button.title = translate('Available during this session|이 세션에서만 보관돼요|Disponible en esta sesión|仅在本次会话保留');
    renderSidebar();
  }
  if (data.action === 'large') {
    large = !large;
    query('#lesson-content').classList.toggle('big6', large);
    button.setAttribute('aria-pressed', large);
    button.textContent = large ? 'A−' : 'A+';
    persist();
  }
});

document.addEventListener('change', event => {
  if (event.target.id === 'language') {
    selectedLanguage = Number(event.target.value);
    language = contentLanguage();
    persist();
    render();
  }
  if (event.target.matches('#quiz-form input')) {
    choices[number] = Number(event.target.value);
    checked[number] = false;
    query('#quiz-feedback').textContent = '';
  }
});

document.addEventListener('input', event => {
  if (event.target.id !== 'draft') return;
  drafts[number] = event.target.value;
  query('#draft-status').textContent = persist() ?
    translate('Saved on this device.|이 기기에 저장했습니다.|Guardado en este dispositivo.|已保存在本设备。') :
    translate('Available during this session.|이 세션에서만 보관됩니다.|Disponible en esta sesión.|仅在本次会话保留。');
});

document.addEventListener('submit', event => {
  if (event.target.id !== 'quiz-form') return;
  event.preventDefault();
  if (choices[number] === undefined) {
    query('#quiz-feedback').textContent = translate('Select an answer first.|먼저 답을 선택하세요.|Selecciona una respuesta.|请先选择答案。');
    return;
  }
  checked[number] = true;
  query('#quiz-feedback').textContent = quizFeedback(economyWeeks[number - 1], choices[number]);
});

query('#materials').addEventListener('click', openMaterials);
window.addEventListener('hashchange', () => {
  const next = route();
  if (next) navigate(next.number, next.tab, false);
});

render();
if (!location.hash || !availableWeek(route()?.number)) history.replaceState(null, '', hash());

query('#progress-export').onclick=()=>exportProgress('economy',{
  week:number,
  drafts:economyWeeks.filter(w=>String(drafts[w.number]||'').trim()).length,
  checks:economyWeeks.filter(w=>checked[w.number]===true).length
});
