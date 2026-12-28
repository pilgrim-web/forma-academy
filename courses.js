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
const publishedCourses = Object.keys(courseNames).filter(key=>publication[key]?.status==='published');
function lessonVisible(key,id) {
  return !publication[key].hiddenLessons.includes(id);
}
function visibleNumber(key,prefix,start,end,step=1) {
  for(let n=start; step>0?n<=end:n>=end; n+=step)
    if(lessonVisible(key,prefix+n)) return n;
  return null;
}
const currentCourse=location.pathname.split('/').pop().replace(/\.html$/,'');
if(Object.hasOwn(courseNames,currentCourse) && !publishedCourses.includes(currentCourse)
   && location.protocol!=='file:' && !['localhost','127.0.0.1','[::1]'].includes(location.hostname)){
  document.documentElement.hidden=true;
  location.replace('./');
}
function localizeCourses(t){
  const nav=document.querySelector('.course-switch');
  if(!nav)return;
  if(!nav.firstChild){
    const menu=document.createElement('details'),toggle=document.createElement('summary'),list=document.createElement('div');
    menu.append(toggle,list);nav.append(menu);
    for(const key of publishedCourses){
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
