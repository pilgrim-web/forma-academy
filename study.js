const moneyCourseLabel = 'Money & Economics|돈과 경제|Dinero y economía|货币与经济';

function localizeStudy(translate) {
  localizeCourses(translate);
  queueMicrotask(refreshRoomPractice);
  const room=document.body.dataset.subject;
  const featured={math:['math-8','lesson-69','그래프와 요금'],physics:['physics-8','lesson-force','수레 실험'],economy:['economy-12','week-1','기회비용']}[room];
  const entry=document.querySelector('#pilot');
  if(featured&&entry){
    const [key,anchor,title]=featured;
    entry.hidden=document.documentElement.lang!=='ko'||!lessonVisible(room,anchor);
    entry.href='pilot.html?lesson='+key;
    entry.textContent='대표 수업 · '+title+' ↗';
  }
  document.querySelector(".room-title").textContent = translate(courseNames[document.body.dataset.subject]);
  const labels = {
    '[data-footer="donate"]': 'Give with Zelle|Zelle 후원|Donar con Zelle|通过 Zelle 捐赠',
    '[data-footer="feedback"]': 'Feedback|피드백|Comentarios|反馈',
    '#skip-content': 'Skip to lesson|학습 내용으로 건너뛰기|Ir a la lección|跳到课程',
    '#progress-export': 'Export progress|진도 요약 저장|Exportar avance|导出进度',
    '#pin-course': 'Save offline|오프라인 저장|Guardar sin conexión|离线保存',
    '#download': 'Download HTML|HTML 다운로드|Descargar HTML|下载 HTML'
  };
  for (const [selector, label] of Object.entries(labels)) {
    const element = document.querySelector(selector);
    if (!element) continue;
    if (element.matches('nav')) element.setAttribute('aria-label', translate(label));
    else element.textContent = translate(label);
  }
}

{
  const button = document.querySelector('#download');
  const status = document.querySelector('#download-status');
  if (button) {
    button.hidden = location.protocol === 'file:';
    const pin = document.createElement('button');
    pin.id='pin-course';
    pin.type='button';
    pin.dataset.onlineOnly='';
    button.before(pin);
    pin.hidden=button.hidden;
    const message = labels => FormaI18n.text(labels,FormaI18n.codes.indexOf(document.documentElement.lang));
    const describe = () => {
      status.textContent=message('On iPhone or iPad, save offline in Safari and bookmark this page.|iPhone·iPad는 Safari에서 오프라인 저장 후 이 페이지를 즐겨찾기에 추가하세요.|En iPhone o iPad, guarda sin conexión en Safari y agrega esta página a favoritos.|在 iPhone 或 iPad 上，请用 Safari 离线保存并收藏本页。');
    };
    if (!button.hidden && (/iPhone|iPad/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1))) {
      describe();
      document.querySelector('header select').addEventListener('change',()=>setTimeout(describe,0));
    }
    button.addEventListener('click',()=>prepare(false));
    pin.addEventListener('click',()=>prepare(true));
    async function prepare(saveHere) {
      pin.disabled=true;
      button.disabled = true;
      status.textContent = '';
      try {
        const path = new URL(location.pathname, location.origin);
        if (!path.pathname.endsWith('.html')) path.pathname+='.html';
        const page = await load(path);
        const offline = new DOMParser().parseFromString(page, 'text/html');
        const policy = offline.querySelector('meta[http-equiv="Content-Security-Policy"]');
        policy.content = policy.content.replace("script-src 'self'", "script-src 'unsafe-inline'");
        offline.documentElement.dataset.standalone='true';
        if (!saveHere) offline.querySelector('.brand').removeAttribute('href');
        if(saveHere)offline.querySelector('.course-switch')?.removeAttribute('data-online-only');
        offline.querySelectorAll('[data-online-only], #download, #download-status').forEach(node => node.remove());

        const styles = [...offline.querySelectorAll('link[rel="stylesheet"]')];
        const scripts = [...offline.querySelectorAll('script[src]')];
        await Promise.all(styles.map(async link => {
          const style = offline.createElement('style');
          style.textContent = await load(link.getAttribute('href'));
          link.replaceWith(style);
        }));
        const sources = await Promise.all(scripts.map(script => load(script.getAttribute('src'))));
        for (const [i, script] of scripts.entries()) {
          script.remove();
          const inline = offline.createElement('script');
          inline.textContent = sources[i].replace(/<\/script/gi, '<\\/script');
          offline.body.append(inline);
        }

        const file = new Blob(['<!doctype html>\n', offline.documentElement.outerHTML], { type: 'text/html;charset=utf-8' });
        if (saveHere) {
          if (!isSecureContext || !navigator.serviceWorker || !window.caches) throw new Error('Offline API');
          const registration=await navigator.serviceWorker.register('./offline-worker.js');
          const ready=await navigator.serviceWorker.ready;
          if (ready.scope!==registration.scope) throw new Error('Offline scope');
          const cache=await caches.open('forma-courses-v1-'+new URL(ready.scope).pathname);
          await cache.put(path,new Response(file,{headers:{'Content-Type':'text/html;charset=utf-8'}}));
          status.textContent=message('Saved in this browser. Bookmark this page.|이 브라우저에 저장했어요. 이 페이지를 즐겨찾기에 추가하세요.|Guardado en este navegador. Agrega esta página a favoritos.|已保存在此浏览器中，请收藏本页。')+' · '+Math.ceil(file.size/1024)+' KB';
          const open=document.createElement('a');
          open.href=path.href+'?offline=1'+location.hash;
          open.className='text-link';
          open.textContent=message('Open saved lesson|저장본 열기|Abrir copia guardada|打开已保存课程');
          status.append(' · ',open);
          return;
        }
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = url;
        link.download = button.dataset.filename;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
      } catch {
        if (saveHere) {
          status.textContent=message('Could not save. Check HTTPS, connection and storage.|저장 실패. HTTPS 연결과 저장 공간을 확인하세요.|No se guardó. Revisa HTTPS, la conexión y el espacio.|保存失败，请检查 HTTPS、网络和存储空间。');
          return;
        }
        const messages = {
          en: 'Could not download HTML.',
          ko: 'HTML을 다운로드하지 못했습니다.',
          es: 'No se pudo descargar el HTML.',
          zh: '无法下载 HTML。',
          sw: 'Imeshindikana kupakua HTML.'
        };
        status.textContent = messages[document.documentElement.lang.split('-')[0]] || messages.en;
      } finally {
        button.disabled = pin.disabled = false;
      }
    }
  }

  async function load(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(path);
    return response.text();
  }
}

// A second explanation is available after the learner has made a prediction.
function addChallenge(container, translate, question, followUp) {
  const section=document.createElement('section');
  section.className='inquiry-check';
  const title=document.createElement('strong'), prompt=document.createElement('p');
  title.textContent=translate('Try a new case|다른 상황에 적용하기|Prueba otro caso|换个情境试一试');
  prompt.textContent=translate(question);
  const details=document.createElement('details'), summary=document.createElement('summary');
  summary.textContent=translate('Compare your reasoning|내 생각과 비교하기|Compara tu razonamiento|对照思路');
  details.append(summary,translate(followUp));
  section.append(title,prompt,details);
  container.append(section);
}



// Reports contain only the explicitly selected progress fields. No profile,
// free text or underlying browser storage is copied to the teacher's file.
function exportProgress(course, fields) {
  const language=document.documentElement.lang.replace(/^zh$/, 'zh-Hans');
  const data={course,version:'2.1',reportId:Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(16).padStart(8,'0')).join(''),language,...fields};
  const file=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const link=document.createElement('a');
  link.href=URL.createObjectURL(file);
  link.download=course+'-progress.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}

// Only the full Korean classroom has the separate topic course available.
document.addEventListener('DOMContentLoaded',()=>{
  const id=location.pathname.split('/').pop().replace(/\.html$/,'');
  const topics=new Map([['math','일차함수'],['physics','힘과 운동'],['biology','자연선택'],['economy','생산성']]);
  if(['math','physics'].includes(id)&&new URLSearchParams(location.search).get('read')==='1'){
    document.querySelector('.menu6 [data-tab="1"]')?.click();
  }
  const main=document.querySelector('main.study-layout');
  if(!topics.has(id)||!main||document.documentElement.dataset.standalone)return;
  const panel=document.createElement('div');
  panel.className='shell progress-tools';
  const link=document.createElement('a');
  link.href='pathways.html#'+id;
  link.textContent=topics.get(id)+' · 주제 학습과 평가, 수료증 ↗';
  link.target='_blank';link.rel='noopener';
  const full=document.createElement('a');
  full.textContent='학년별 과정 · 퀴즈와 중간·기말평가 ↗';
  full.target='_blank';full.rel='noopener';
  const destination=()=>{
    let hash=location.hash.slice(1);
    if(id==='economy')hash=hash.replace(/^(week-\d+)(.*)$/,(_,week,tab)=>week+(['-practice','-assessment'].includes(tab)?'-practice':'-reader'));
    full.href='curriculum.html#'+id+'-unit-'+hash;
  };
  destination();
  full.addEventListener('focus',destination);
  full.addEventListener('pointerdown',destination);
  full.addEventListener('click',destination);
  panel.append(full,document.createTextNode('　'),link);main.after(panel);
  const update=()=>{panel.hidden=document.documentElement.lang!=='ko'};
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  update();
});

// The Korean edition is assembled with text nodes, including in standalone HTML.
function authoredLesson(subject,key){
  const row=koreanTextbook[key];
  const box=document.createElement('section');
  box.className='authored-lesson';
  box.dataset.unit=key;
  const put=(parent,tag,content)=>{
    const node=document.createElement(tag);
    node.textContent=content;
    parent.append(node);
    return node;
  };
  const [read,activity,explain,review]=row.minutes;
  const grade=row.grade==='K'?'K':row.grade+'학년';
  const heading=subject==='economy'?(key.endsWith('A')?'사료로 읽는 경제':'자료로 판단하기'):row.title;
  put(box,'small',grade+' 권장　·　'+(read+activity+explain)+'분 계획');
  put(box,'h3',heading);
  const plan=put(box,'details','');
  put(plan,'summary','준비할 내용과 시간 배분');
  put(plan,'p',row.ready);
  put(plan,'p','읽기 '+read+'분 · 활동 '+activity+'분 · 혼자 설명하기 '+explain+'분'+(review?' · 선택 복습 '+review+'분 별도':''));
  put(plan,'p','이 과정을 마칠 때　'+row.goal);
  if(row.prev)put(plan,'p','앞에서 다룬 주제　'+koreanTextbook[row.prev].title);
  if(subject==='economy')put(box,'small','본문의 가상 수치는 계산 연습용입니다. 실제 자료의 출처와 단위는 읽기에서 확인하세요.');
  for(const text of row.body)put(box,'p',text);
  const question=put(box,'div','');
  question.className='authored-check';
  put(question,'strong',({math:'직접 풀어 보기',physics:'모형 확인하기',biology:'증거로 설명하기',economy:'판단의 근거 쓰기'})[subject]);
  put(question,'p',row.question);
  const answer=put(question,'details','');
  put(answer,'summary','내 생각을 먼저 말한 뒤 비교하기');
  put(answer,'p',row.answer);
  if(row.next)put(box,'small','다음 주제　'+koreanTextbook[row.next].title);
  return box;
}
