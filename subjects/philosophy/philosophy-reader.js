'use strict';
function showReading(unit,lang,t,mark) {
  document.getElementById('reading-open')?.remove();
  document.getElementById('reading-book')?.close();
  const item=activity.readers[unit];
  if(!item) return;
  const reading=lang==='sw-UG'?FormaI18n.translateData(item.en):item[lang];
  if(!reading) return;
  const grade=4+Math.floor((unit-1)/12);
  const no=String((unit-1)%12+1).padStart(2,'0');
  const label=t('Topic reading|주제 읽기|Lectura temática|主题阅读');
  function add(parent,tag,value) {
    const node=document.createElement(tag);
    if(value) node.textContent=value;
    parent.append(node);
    return node;
  }
  const open=document.createElement('button');
  open.id='reading-open';
  open.textContent=label+'  ·  '+reading.title+'  ↗';
  open.setAttribute('aria-haspopup','dialog');
  document.getElementById('scene').after(open);
  open.onclick=()=>{
    const dialog=add(document.body,'dialog');
    dialog.id='reading-book';
    dialog.setAttribute('aria-label',reading.title);
    const nav=add(dialog,'nav');
    const close=add(nav,'button',t('Close|닫기|Cerrar|关闭'));
    close.onclick=()=>dialog.close();
    const prev=add(nav,'button',t('Previous|이전|Anterior|上一页'));
    const counter=add(nav,'output');
    const next=add(nav,'button',t('Next|다음|Siguiente|下一页'));
    const print=add(nav,'button',t('Print|인쇄|Imprimir|打印'));
    print.onclick=()=>window.print();
    const pages=reading.pages.map(([heading,...paragraphs],index)=>{
      const page=add(dialog,'section');
      page.lang=lang;
      add(page,'header','FORMA   /   '+grade+'  ·  '+no+'     /     '+reading.title);
      add(page,'h2',heading);
      paragraphs.forEach(p=>add(page,'p',p));
      if(index===reading.pages.length-1){
        const refs=add(page,'aside');
        for(const [name,url] of item.sources){
          const link=add(refs,'a',name);
          link.href=url;
          link.target='_blank';
          link.rel='noopener noreferrer';
        }
      }
      add(page,'footer',String(index+1).padStart(2,'0')+'   /   '+String(reading.pages.length).padStart(2,'0'));
      return page;
    });
    let n=0;
    function turn(index){
      n=index;
      mark(1<<n);
      pages.forEach((page,i)=>page.hidden=i!==n);
      counter.value=(n+1)+' / '+pages.length;
      prev.disabled=!n;
      next.disabled=n===pages.length-1;
      dialog.scrollTop=0;
    }
    prev.onclick=()=>turn(n-1);
    next.onclick=()=>turn(n+1);
    dialog.onkeydown=e=>{
      if(e.key==='ArrowRight')next.click();
      if(e.key==='ArrowLeft')prev.click();
    };
    const style=add(dialog,'style','@page { size:A5 portrait; margin:12mm 13mm }');
    // Match the printable A5 body on screen before Chromium switches media.
    function fitPrint(){
      if(!dialog.open)return;
      dialog.classList.add('measure-book');
      for(const page of pages){
        let size=14;
        do{
          page.style.setProperty('--page-type',size+'pt');
          if(page.getBoundingClientRect().height<=684)break;
          size-=0.25;
        }while(size>=9);
      }
      dialog.classList.remove('measure-book');
    }
    window.addEventListener('beforeprint',fitPrint);
    dialog.onclose=()=>{window.removeEventListener('beforeprint',fitPrint);style.remove();dialog.remove();open.focus();};
    turn(0);
    dialog.showModal();
  };
}
