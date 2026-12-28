// Existing course templates include forms, equations and diagrams. Sanitize
// before insertion, retaining SVG namespaces even when only paths are supplied.
function renderLesson(target, source, placement = 'replace') {
  const svg = target instanceof SVGElement;
  const fragment = DOMPurify.sanitize(svg ? '<svg>'+source+'</svg>' : source, {
    RETURN_DOM_FRAGMENT: true,
    ADD_ATTR: ['target', 'download'],
    FORBID_TAGS: ['style', 'iframe', 'object', 'embed', 'foreignObject'],
    FORBID_ATTR: ['formaction', 'action']
  });
  for (const link of fragment.querySelectorAll('a[target="_blank"]')) {
    link.rel='noopener noreferrer';
  }
  const nodes = svg ? [...fragment.querySelector('svg').childNodes] : [fragment];
  switch (placement) {
    case 'beforebegin': target.before(...nodes); break;
    case 'afterbegin': target.prepend(...nodes); break;
    case 'beforeend': target.append(...nodes); break;
    case 'replace': target.replaceChildren(...nodes); break;
    default: throw new Error('Invalid lesson placement');
  }
}
