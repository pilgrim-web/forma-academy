'use strict';
const FormaI18n=(()=>{
  const labels={en:'English',ko:'한국어',es:'Español','zh-Hans':'中文','sw-UG':'Kiswahili (Uganda)'};
  const codes=Object.freeze(Object.keys(labels));
  const control=document.querySelector('#home-language,#language,#lang');
  const key='forma-language';
  if(control){
    control.replaceChildren(...codes.map((code,i)=>{
      const option=new Option(labels[code],control.id==='home-language'?code:String(i),i===1,i===1);
      option.lang=code;
      return option;
    }));
    const notice=document.createElement('small');
    notice.lang='sw-UG';
    notice.className='shell';
    notice.textContent='Tafsiri ya Kiswahili imesaidiwa na teknolojia ya kutafsiri. Baadhi ya vyanzo na nyenzo za kupakua ziko katika lugha ya awali.';
    function updateNotice(){
      if(codes[control.selectedIndex]==='sw-UG')document.querySelector('header').after(notice);
      else notice.remove();
    }
    control.addEventListener('change',updateNotice);
    function select(code){
      const index=codes.indexOf(code);
      if(index<0||index===control.selectedIndex)return;
      control.selectedIndex=index;
      control.dispatchEvent(new Event('change',{bubbles:true}));
    }
    function restore(){try{select(localStorage.getItem(key));}catch{}}
    document.addEventListener('DOMContentLoaded',()=>{
      restore();
      updateNotice();
      control.addEventListener('change',()=>{
        try{localStorage.setItem(key,codes[control.selectedIndex]);}catch{}
      });
    });
    window.addEventListener('pageshow',e=>{if(e.persisted)restore();});
    window.addEventListener('storage',e=>{if(e.key===key)select(e.newValue);});
  }
  function sw(s){
    const k=s.trim();
    if(Object.hasOwn(formaSwahili,k))return s.replace(k,()=>formaSwahili[k]);
    if(/^Grades? \d/.test(s))return s.replace(/^Grades?/,word=>formaSwahili[word]);
    for(const separator of [' · ',' / ']){
      if(s.includes(separator))return s.split(separator).map(sw).join(separator);
    }
    if(/<br>|　/.test(s))return s.split(/(<br>|　)/).map(x=>x==='<br>'||x==='　'?x:sw(x)).join('');
    return s;
  }
  function text(value,index){
    const parts=value.split('|');
    return codes[index]==='sw-UG' ? parts[4]??sw(parts[0]) : parts[index]??parts[0];
  }
  function translateData(data){
    if(typeof data==='string')return sw(data);
    if(Array.isArray(data))return data.map(translateData);
    if(data&&typeof data==='object')return Object.fromEntries(Object.entries(data).map(([k,v])=>
      [k,['branch','sources','id','url'].includes(k)?v:translateData(v)]));
    return data;
  }
  return {codes,text,translateData};
})();
