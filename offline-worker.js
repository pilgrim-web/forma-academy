// Only explicitly saved course documents in this deployment are available offline.
const scope = new URL(self.registration.scope);
const shelf = 'forma-courses-v1-' + scope.pathname;
importScripts('./publication.js');
const courses=Object.keys(publication).filter(key=>publication[key].status==='published');
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if (request.method!=='GET' || request.mode!=='navigate' || url.origin!==scope.origin) return;
  const course=courses.find(name=>new URL(name+'.html',scope).pathname===url.pathname.replace(/(\.html)?$/,'.html'));
  const home=[scope.pathname,new URL('index.html',scope).pathname].includes(url.pathname);
  if (!course && !home) return;
  event.respondWith((async()=>{
    const cache=await caches.open(shelf);
    const address=course && new URL(course+'.html',scope);
    if (course && url.searchParams.has('offline')) {
      const snapshot=await cache.match(address);
      if (snapshot) return snapshot;
    }
    try { return await fetch(request,{cache:'no-store'}); }
    catch {
      if (course) {
        const saved=await cache.match(address);
        if (saved) return saved;
      }
      const available=[];
      for (const name of courses) {
        if (await cache.match(new URL(name+'.html',scope))) {
          available.push('<li><a href="./'+name+'.html">'+(name==='economy'?'Money &amp; Economics':name==='communication'?'Art of Communication':name[0].toUpperCase()+name.slice(1))+'</a></li>');
        }
      }
      return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Forma Academy</title><style>body{font:18px/2 system-ui;background:#f8f7f4;color:#1b1b2d;margin:7%}a{color:#4d3db8}</style><h1>Forma Academy</h1><p>Offline · 오프라인 · Sin conexión · 离线</p><ul>'+available.join('')+'</ul><p>Save courses online first. · 먼저 온라인에서 과목을 저장하세요.<br>Guarda los cursos con conexión. · 请先联网保存课程。</p></html>',{headers:{'Content-Type':'text/html;charset=utf-8'}});
    }
  })());
});
