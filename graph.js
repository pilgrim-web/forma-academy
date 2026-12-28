const canvas = document.querySelector('#parabola');
const slider = document.querySelector('#vertex');
const formula = document.querySelector('#formula');
const coordinate = document.querySelector('#coordinate');
const graph = canvas.getContext('2d');

function drawParabola() {
  const { width, height } = canvas.getBoundingClientRect();
  const density = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * density);
  canvas.height = Math.round(height * density);
  graph.scale(density, density);

  const vertex = Number(slider.value);
  const xTerm = vertex === 0 ? 'x' : `(x ${vertex < 0 ? '+' : '−'} ${Math.abs(vertex)})`;
  const point = `(${String(vertex).replace('-', '−')}, −2)`;
  formula.textContent = `y = ${xTerm}² − 2`;
  coordinate.value = point;
  canvas.setAttribute('aria-label', `${formula.textContent} · ${({en:'Vertex',ko:'꼭짓점',es:'Vértice','zh-Hans':'顶点','sw-UG':'Kilele'})[document.documentElement.lang]} ${point}`);

  const unit = Math.min(width / 10, height / 7);
  const origin = { x: width / 2, y: height - 2.8 * unit };
  const px = x => origin.x + x * unit;
  const py = y => origin.y - y * unit;
  const minX = Math.floor(-origin.x / unit);
  const maxX = Math.ceil((width - origin.x) / unit);
  const minY = Math.floor((origin.y - height) / unit);
  const maxY = Math.ceil(origin.y / unit);

  function line(x1, y1, x2, y2) {
    graph.beginPath();
    graph.moveTo(x1, y1);
    graph.lineTo(x2, y2);
    graph.stroke();
  }

  graph.strokeStyle = '#37314f';
  for (let x = minX; x <= maxX; x++) line(px(x), 0, px(x), height);
  for (let y = minY; y <= maxY; y++) line(0, py(y), width, py(y));
  graph.strokeStyle = '#7d74a0';
  line(0, py(0), width, py(0));
  line(px(0), 0, px(0), height);

  graph.font = '11px ui-monospace, monospace';
  graph.fillStyle = '#c4bddc';
  graph.textAlign = 'center';
  for (let x = minX; x <= maxX; x++) {
    if (x !== 0 && px(x) > 15 && px(x) < width - 25) graph.fillText(x, px(x), py(0) + 15);
  }
  graph.textAlign = 'right';
  for (let y = minY; y <= maxY; y++) {
    if (y !== 0 && py(y) > 28 && py(y) < height - 8) graph.fillText(y, px(0) - 8, py(y) + 4);
  }
  graph.fillText('x', width - 9, py(0) - 7);
  graph.fillText('y', px(0) - 6, 15);

  graph.strokeStyle = '#b09bea';
  graph.setLineDash([4, 5]);
  line(px(vertex), 0, px(vertex), height);
  graph.setLineDash([]);

  graph.beginPath();
  for (let pixel = 0; pixel <= width; pixel += 2) {
    const x = (pixel - origin.x) / unit;
    const y = py((x - vertex) ** 2 - 2);
    if (pixel === 0) graph.moveTo(pixel, y);
    else graph.lineTo(pixel, y);
  }
  graph.strokeStyle = '#baa7ff';
  graph.lineWidth = 3;
  graph.stroke();

  graph.beginPath();
  graph.arc(px(vertex), py(-2), 5, 0, 2 * Math.PI);
  graph.fillStyle = '#c9efad';
  graph.fill();
  graph.strokeStyle = '#24203e';
  graph.lineWidth = 2;
  graph.stroke();
  graph.textAlign = 'left';
  graph.fillText(point, px(vertex) + 11, py(-2) + 10);
}

if (graph) {
  slider.addEventListener('input', drawParabola);
  new ResizeObserver(drawParabola).observe(canvas);
} else {
  slider.disabled = true;
}
