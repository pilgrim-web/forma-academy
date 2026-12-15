function localizeStudy(translate) {
  const labels = {
    '.subject-nav': 'Subjects|과목|Materias|学科',
    '[data-subject="math"]': 'Math|수학|Matemáticas|数学',
    '[data-subject="physics"]': 'Physics|물리|Física|物理',
    '[data-subject="economy"]': 'Economics|경제|Economía|经济',
    '[data-footer="donate"]': 'Give with Zelle|Zelle 후원|Donar con Zelle|通过 Zelle 捐赠',
    '[data-footer="feedback"]': 'Feedback|피드백|Comentarios|反馈',
    '#skip-content': 'Skip to lesson|학습 내용으로 건너뛰기|Ir a la lección|跳到课程',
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
    button.addEventListener('click', async () => {
      button.disabled = true;
      status.textContent = '';
      try {
        const page = await load(location.pathname);
        const offline = new DOMParser().parseFromString(page, 'text/html');
        const policy = offline.querySelector('meta[http-equiv="Content-Security-Policy"]');
        policy.content = policy.content.replace("script-src 'self'", "script-src 'unsafe-inline'");
        offline.querySelector('.brand').removeAttribute('href');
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
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = url;
        link.download = button.dataset.filename;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
      } catch {
        const messages = {
          en: 'Could not download HTML.',
          ko: 'HTML을 다운로드하지 못했습니다.',
          es: 'No se pudo descargar el HTML.',
          zh: '无法下载 HTML。'
        };
        status.textContent = messages[document.documentElement.lang.split('-')[0]] || messages.en;
      } finally {
        button.disabled = false;
      }
    });
  }

  async function load(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(path);
    return response.text();
  }
}
