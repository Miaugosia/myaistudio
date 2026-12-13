/* Silnik kropek: tysiące punktów, które układają się w kształty (emoji albo tekst),
   jak pokaz dronów na niebie. Użycie:
   const show = Czasteczki(canvas, { shapes: [{emoji:'🧠'}, {text:'my.ai'}], glow: true });
   show.goto(1)  // przejdź do kształtu nr 1
*/
window.Czasteczki = function (canvas, opt) {
  const o = Object.assign({
    count: 1600, gap: 5, size: 0.62, hold: 3600, auto: true, glow: true,
    dot: 1.7, colors: ['#ffffff'], bg: null, trail: 0, start: 'bottom',
    spring: 0.018, damping: 0.86, mouse: true, twinkle: true, onShape: null,
  }, opt || {});
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0, P = [], targets = [], cur = 0, timer = null, mx = -1e4, my = -1e4, visible = true, raf = 0;
  const sprites = {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function sprite(color) {
    if (sprites[color]) return sprites[color];
    const s = document.createElement('canvas'), r = 12; s.width = s.height = r * 2;
    const g = s.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.18, color); gr.addColorStop(0.45, color + '55'); gr.addColorStop(1, color + '00');
    g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2);
    return (sprites[color] = s);
  }

  function sample(s) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d', { willReadFrequently: true });
    const S = Math.min(W, H) * o.size * (s.scale || 1);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000';
    const cx = W * (s.x ?? 0.5), cy = H * (s.y ?? 0.5);
    if (s.path || s.strokes) {
      // własny kształt rysowany wektorowo w polu 100×100 (path = wypełnienie, strokes = grube linie, cut/cutStroke = dziurki: oko, uśmiech)
      x.save(); x.translate(cx - S / 2, cy - S / 2); x.scale(S / 100, S / 100);
      x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#000';
      if (s.path) x.fill(new Path2D(s.path));
      (s.strokes || []).forEach(t => { x.lineWidth = t.w || 6; x.stroke(new Path2D(t.d)); });
      x.globalCompositeOperation = 'destination-out';
      (s.cut || []).forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); });
      (s.cutStroke || []).forEach(t => { x.lineWidth = t.w || 3; x.stroke(new Path2D(t.d)); });
      x.restore();
    } else if (s.emoji) {
      x.font = `${S}px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif`;
      x.fillText(s.emoji, cx, cy);
    } else {
      let fs = S * 0.55;
      x.font = `800 ${fs}px ${s.font || 'system-ui, sans-serif'}`;
      const w = x.measureText(s.text).width, max = W * (s.maxW || 0.86);
      if (w > max) { fs *= max / w; x.font = `800 ${fs}px ${s.font || 'system-ui, sans-serif'}`; }
      x.fillText(s.text, cx, cy);
    }
    const d = x.getImageData(0, 0, W, H).data, pts = [], g = Math.max(3, Math.round(o.gap * (W < 700 ? 0.8 : 1)));
    for (let y = 0; y < H; y += g) for (let xx = 0; xx < W; xx += g) if (d[(y * W + xx) * 4 + 3] > 140) pts.push([xx, y]);
    for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
    return { pts, colors: s.colors || (s.color ? [s.color] : o.colors) };
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(o.count * (W < 700 ? 0.55 : 1));
    while (P.length < n) P.push({
      x: Math.random() * W, y: o.start === 'bottom' ? H + Math.random() * 200 : Math.random() * H,
      vx: 0, vy: 0, tx: Math.random() * W, ty: Math.random() * H, c: o.colors[0], a: 1, delay: 0, ph: Math.random() * 6.28,
    });
    P.length = n;
    targets = o.shapes.map(sample);
    goto(cur, true);
  }

  function goto(i, quiet) {
    if (!targets.length) return;
    cur = (i + targets.length) % targets.length;
    const t = targets[cur], L = t.pts.length || 1, now = performance.now();
    P.forEach((p, k) => {
      const pt = t.pts[k % L] || [W / 2, H / 2];
      p.tx = pt[0] + (k >= L ? (Math.random() - 0.5) * 3 : 0);
      p.ty = pt[1] + (k >= L ? (Math.random() - 0.5) * 3 : 0);
      p.c = t.colors[k % t.colors.length];
      p.delay = now + (o.glow ? Math.random() * 700 : Math.random() * 250);
    });
    if (!quiet && o.onShape) o.onShape(cur);
    else if (quiet && o.onShape) o.onShape(cur);
  }

  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    if (o.trail && o.bg) { ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = o.bg; ctx.globalAlpha = 1 - o.trail; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    else ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = o.glow && !o.crisp ? 'lighter' : 'source-over';
    const r = o.dot;
    for (const p of P) {
      if (t > p.delay) {
        p.vx = (p.vx + (p.tx - p.x) * o.spring) * o.damping;
        p.vy = (p.vy + (p.ty - p.y) * o.spring) * o.damping;
      }
      if (o.mouse) {
        const dx = p.x - mx, dy = p.y - my, dd = dx * dx + dy * dy;
        if (dd < 8000) { const f = (8000 - dd) / 8000 * 3; p.vx += dx * f * 0.02; p.vy += dy * f * 0.02; }
      }
      p.x += p.vx; p.y += p.vy;
      const a = o.twinkle ? 0.65 + 0.35 * Math.sin(t * 0.004 + p.ph) : 1;
      ctx.globalAlpha = a;
      if (o.glow && o.crisp) {
        // ostry punkt: mała poświata + wyraźny rdzeń (napis czytelny, nie rozmyty)
        const s = sprite(p.c); ctx.globalAlpha = a * 0.35; ctx.drawImage(s, p.x - r * 2.2, p.y - r * 2.2, r * 4.4, r * 4.4);
        ctx.globalAlpha = a; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.75, 0, 6.29); ctx.fill();
      }
      else if (o.glow) { const s = sprite(p.c); ctx.drawImage(s, p.x - r * 4, p.y - r * 4, r * 8, r * 8); }
      else { ctx.fillStyle = p.c; ctx.fillRect(p.x - r / 2, p.y - r / 2, r, r); }
    }
    ctx.globalAlpha = 1;
  }

  addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 200); });
  if (o.mouse) {
    canvas.addEventListener('pointermove', e => { const b = canvas.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; });
    canvas.addEventListener('pointerleave', () => { mx = my = -1e4; });
  }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(canvas);
  const go = () => { resize(); if (o.auto && !reduce) timer = setInterval(() => goto(cur + 1), o.hold); raf = requestAnimationFrame(frame); };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go);

  return { goto: i => goto(i), next: () => goto(cur + 1), get index() { return cur; }, stopAuto: () => clearInterval(timer) };
};
