// @file: mod_brand_in10.js
window.addEventListener('load', () => {
  const SVG_NS = ['http:', '', 'www.w3.org', '2000', 'svg'].join('/');
  const el = (tag, attrs = {}, text = '') => {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (text) node.textContent = text;
    return node;
  };

  const svg = el('svg', { viewBox: '0 0 300 96', width: '300', height: '96' });
  const defs = el('defs');

  const g1 = el('linearGradient', { id: 'in10g1', x1: '0%', y1: '0%', x2: '100%', y2: '100%' });
  g1.append(
    el('stop', { offset: '0%', 'stop-color': '#38bdf8' }),
    el('stop', { offset: '100%', 'stop-color': '#0284c7' })
  );

  const g2 = el('linearGradient', { id: 'in10g2', x1: '0%', y1: '100%', x2: '0%', y2: '0%' });
  g2.append(
    el('stop', { offset: '0%', 'stop-color': '#0ea5e9' }),
    el('stop', { offset: '100%', 'stop-color': '#7dd3fc' })
  );

  defs.append(g1, g2);
  svg.append(
    defs,
    el('rect', { width: '300', height: '96', rx: '18', fill: '#0f172a', stroke: '#1e293b', 'stroke-width': '2' }),
    el('text', { x: '26', y: '67', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '56', 'font-weight': '800', 'letter-spacing': '-2', fill: '#f8fafc' }, 'In'),
    el('path', { d: 'M98 76 L98 28 L89 34 L89 24 L102 16 L110 16 L110 76 Z', fill: 'url(#in10g2)' }),
    el('rect', { x: '122', y: '16', width: '44', height: '60', rx: '14', fill: 'none', stroke: 'url(#in10g1)', 'stroke-width': '9' }),
    el('line', { x1: '132', y1: '34', x2: '156', y2: '34', stroke: '#38bdf8', 'stroke-width': '2.5', 'stroke-linecap': 'round', opacity: '0.8' }),
    el('line', { x1: '130', y1: '46', x2: '158', y2: '46', stroke: '#38bdf8', 'stroke-width': '2.5', 'stroke-linecap': 'round' }),
    el('line', { x1: '132', y1: '58', x2: '156', y2: '58', stroke: '#38bdf8', 'stroke-width': '2.5', 'stroke-linecap': 'round', opacity: '0.8' }),
    el('text', { x: '182', y: '42', 'font-family': 'monospace', 'font-size': '11', 'font-weight': '700', 'letter-spacing': '1', fill: '#38bdf8' }, 'UNIFYING'),
    el('text', { x: '182', y: '56', 'font-family': 'monospace', 'font-size': '11', 'font-weight': '700', 'letter-spacing': '1', fill: '#94a3b8' }, 'DIGIT 0-9'),
    el('text', { x: '182', y: '72', 'font-family': 'monospace', 'font-size': '9', fill: '#64748b' }, 'RU•AZ•TR•EN•ES')
  );

  // Сериализуем готовый SVG и сохраняем рабочий logo.svg на диск для GitHub
  const xmlStr = new XMLSerializer().serializeToString(svg);
  fetch('/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename: 'logo.svg', content: xmlStr })
  });

  // Обновляем заголовок и иконку вкладки браузера
  document.title = 'In10 — International Unifying Digit';
  let fav = document.querySelector('link[rel="icon"]');
  if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
  fav.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xmlStr);

  // Заменяем все упоминания INTOS в заголовках на In10
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue.includes('INTOS')) {
      node.nodeValue = node.nodeValue.replace(/INTOS/g, 'In10');
    }
  }

  // Вставляем живой векторный логотип прямо в шапку слева
  const top = document.querySelector('.top');
  if (top) {
    top.querySelectorAll('img, svg.in10-logo').forEach(x => x.remove());
    svg.classList.add('in10-logo');
    svg.style.height = '58px';
    svg.style.width = 'auto';
    svg.style.borderRadius = '10px';
    svg.style.flexShrink = '0';
    top.insertBefore(svg, top.firstChild);
  }
});
