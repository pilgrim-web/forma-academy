'use strict';
const courseNames={
  math:'Math|수학|Matemáticas|数学',
  physics:'Physics|물리|Física|物理',
  economy:'Money & Economics|돈과 경제|Dinero y economía|货币与经济',
  philosophy:'Philosophy|철학|Filosofía|哲学',
  communication:'Art of Communication|소통의 기술|Arte de la comunicación|沟通的艺术',
  music:'Music|음악|Música|音乐',
  biology:'Biology|생물학|Biología|生物学'
};
function localizeCourses(t){
  const nav=document.querySelector('.course-switch');
  if(!nav)return;
  if(!nav.firstChild){
    const menu=document.createElement('details'),toggle=document.createElement('summary'),list=document.createElement('div');
    menu.append(toggle,list);nav.append(menu);
    for(const key of Object.keys(courseNames)){
      const link=document.createElement('a');
      link.href=key+'.html';
      link.dataset.course=key;
      if(link.pathname===location.pathname || link.pathname===location.pathname+'.html')link.setAttribute('aria-current','page');
      list.append(link);
    }
    document.addEventListener('click',e=>{if(!nav.contains(e.target))menu.open=false;});
    nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))menu.open=false;});
    nav.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&menu.open){menu.open=false;toggle.focus();}
    });
  }
  const label=t('Courses|학습 과정|Cursos|课程');
  nav.setAttribute('aria-label',label);
  nav.querySelector('summary').textContent=label;
  nav.querySelectorAll('a').forEach(a=>a.textContent=t(courseNames[a.dataset.course]));
}
