// Build only the current lesson, using plain text for all authored content.
function readingBox(t, heading, explanation, steps, prompt, solution) {
  const box=document.createElement('section');
  box.className='worked-reading';
  function add(parent,tag,text){
    const el=document.createElement(tag);
    el.textContent=text;
    parent.append(el);
    return el;
  }
  add(box,'h3',heading);
  add(box,'p',explanation);
  const path=add(box,'ol','');
  steps.forEach(step=>add(path,'li',step));
  add(box,'strong',prompt);
  const details=add(box,'details','');
  add(details,'summary',t('Check your reasoning|풀이와 근거 확인|Comprueba tu razonamiento|核对推理'));
  add(details,'p',solution);
  return box;
}
