/* Renderer canvas */
const cv = { grid: $('#cv-grid'), cs: $('#cv-candles'), fc: $('#cv-forecast'), dr: $('#cv-draw'), hud: $('#cv-hud') };
const cx = Object.fromEntries(Object.entries(cv).map(([k, c]) => [k, c.getContext('2d')]));
const box = { w: 0, h: 0 }, PAD = { l: 8, r: 72, t: 48, b: 26 };
const css = (n, d) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d;
let C = {};
function resize() {
  const r = $('#chart').getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); box.w = r.width; box.h = r.height; if (!S.zoomed) S.view.bars = r.width < 520 ? 60 : 90;
  for (const k in cv) { cv[k].width = r.width * d; cv[k].height = r.height * d; cx[k].setTransform(d, 0, 0, d, 0, 0); }
  S.off = S.off || document.createElement('canvas'); S.off.width = r.width * d; S.off.height = r.height * d; S.offCtx = S.off.getContext('2d'); S.offCtx.setTransform(d, 0, 0, d, 0, 0); S.fcKey = ''; S.tmp = S.tmp || document.createElement('canvas'); S.tmp.width = r.width * d; S.tmp.height = r.height * d; S.tmpCtx = S.tmp.getContext('2d'); S.tmpCtx.setTransform(d, 0, 0, d, 0, 0);
  S.dirty = true;
}
function geom() {
  { const rs = cmpReserve(); PAD.b = PAD0.b + rs; if (rs !== S.cmpRs) { S.cmpRs = rs; document.documentElement.style.setProperty('--cmp-reserve', `${rs}px`); } }
  const n = S.candles.length, v = clamp(Math.round(S.view.bars), 20, Math.min(400, n)), off = clamp(Math.round(S.view.off), 0, Math.max(0, n - v));
  S.view.off = off;
  const last = n - 1 - off, start = last - v + 1, showF = cfg.layers.forecast && !!S.an && off === 0, fut = showF ? S.an.H : 3;
  const pw = box.w - PAD.l - PAD.r, ph = box.h - PAD.t - PAD.b, bw = pw / (v + fut);
  let hi = -Infinity, lo = Infinity;
  for (let i = start; i <= last; i++) { const c = S.candles[i]; if (c.h > hi) hi = c.h; if (c.l < lo) lo = c.l; }
  if (showF) { hi = Math.max(hi, S.an.fc.Q(0.975, S.an.H)); lo = Math.min(lo, S.an.fc.Q(0.025, S.an.H)); }
  const pad = (hi - lo) * 0.06 || hi * 0.001; hi += pad; lo -= pad; { const v = S.view, r = hi - lo, ctr = (hi + lo) / 2 + v.vy * r, h2 = (r * v.vs) / 2; hi = ctr + h2; lo = ctr - h2; }
  return { n, v, off, last, start, showF, pw, ph, bw, hi, lo, x: i => PAD.l + (i - start + 0.5) * bw, y: p => PAD.t + ((hi - p) / (hi - lo)) * ph };
}
const idxOf = t => { let a = 0, b = S.candles.length; while (a < b) { const m = (a + b) >> 1; if (S.candles[m].t < t) a = m + 1; else b = m; } return a; };
const clip = (c, g) => { c.save(); c.beginPath(); c.rect(PAD.l, PAD.t - 8, g.pw + 2, box.h - PAD.b - PAD.t + 8); c.clip(); };
function orb(c, x, y, r, rgb) {
  if (![x, y, r].every(Number.isFinite)) return;
  const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r * 1.8);
  g.addColorStop(0, '#fff'); g.addColorStop(0.35, `rgba(${rgb},.95)`); g.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 1.8, 0, 7); c.fill();
}
function drawGrid(g) {
  const c = cx.grid; c.clearRect(0, 0, box.w, box.h);
  const raw = (g.hi - g.lo) / 6, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map(m => m * mag).find(s => s >= raw);
  c.font = '11px Inter, system-ui, sans-serif'; c.fillStyle = C.ink3; c.strokeStyle = C.grid; c.lineWidth = 1; c.textAlign = 'left'; c.textBaseline = 'middle';
  for (let p = Math.ceil(g.lo / step) * step; p < g.hi; p += step) { const y = Math.round(g.y(p)) + 0.5; c.beginPath(); c.moveTo(PAD.l, y); c.lineTo(box.w - PAD.r, y); c.stroke(); c.fillText(fmt(p, step < 1 ? 4 : step < 10 ? 2 : 0), box.w - PAD.r + 8, y); }
  c.textAlign = 'center'; c.textBaseline = 'top';
  const every = Math.max(1, Math.ceil(90 / g.bw));
  for (let i = g.start; i <= g.last; i++) if ((g.last - i) % every === 0) { const d = new Date(S.candles[i].t).toISOString(); c.fillText(TF[cfg.tf] >= 864e5 ? d.slice(5, 10) : d.slice(11, 16), g.x(i), box.h - PAD.b + 8); }
}
function drawCandles(g) {
  const c = cx.cs, L = cfg.layers, A = S.an; c.clearRect(0, 0, box.w, box.h); clip(c, g);
  c.font = '11px Inter, system-ui, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'bottom';
  if (L.sessions && TF[cfg.tf] <= 36e5) {
    for (let i = g.start; i <= g.last; i++) {
      const d = new Date(S.candles[i].t), nm = { 0: 'Asia', 7: 'London', 13: 'New York' }[d.getUTCHours()];
      if (nm && d.getUTCMinutes() === 0) { c.strokeStyle = C.grid2; c.setLineDash([2, 4]); c.beginPath(); c.moveTo(g.x(i), PAD.t); c.lineTo(g.x(i), box.h - PAD.b); c.stroke(); c.setLineDash([]); c.fillStyle = C.ink3; c.fillText(nm, g.x(i) + 4, box.h - PAD.b - 4); }
    }
  }
  if (L.htf && A) A.t.htfc.forEach((h, j) => {
    const x1 = g.x(idxOf(h.t)) - g.bw / 2, x2 = g.x(idxOf(h.end)) + g.bw / 2;
    c.fillStyle = 'rgba(198,244,50,.05)'; c.strokeStyle = 'rgba(198,244,50,.4)'; c.beginPath(); c.roundRect(x1, g.y(h.h), x2 - x1, g.y(h.l) - g.y(h.h), 8); c.fill(); c.stroke();
    c.fillStyle = C.iris; c.textBaseline = 'top'; c.fillText(`C${j + 1}`, x1 + 6, g.y(h.h) + 5);
  });
  if (L.fvg && A) A.fv.forEach(f => { c.fillStyle = f.dir > 0 ? 'rgba(15,159,122,.11)' : 'rgba(229,72,77,.11)'; const x1 = g.x(f.i) - g.bw / 2; c.fillRect(x1, g.y(f.hi), PAD.l + g.pw - x1, g.y(f.lo) - g.y(f.hi)); });
  if (L.fvg && A) A.g.obs.forEach(o => { const x1 = g.x(o.i) - g.bw / 2; c.fillStyle = o.dir > 0 ? 'rgba(198,244,50,.13)' : 'rgba(247,169,53,.15)'; c.fillRect(x1, g.y(o.hi), PAD.l + g.pw - x1, g.y(o.lo) - g.y(o.hi)); c.fillStyle = o.dir > 0 ? C.cyan : C.amber; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText('OB', x1 + 3, g.y(o.hi) + 2); });
  const w = Math.max(1, g.bw * 0.68);
  for (let i = Math.max(0, g.start); i <= g.last; i++) {
    const k = S.candles[i], x = g.x(i), yo = g.y(k.o), yc = g.y(k.c);
    c.fillStyle = c.strokeStyle = k.c >= k.o ? C.up : C.down; c.lineWidth = 1;
    c.beginPath(); c.moveTo(x, g.y(k.h)); c.lineTo(x, g.y(k.l)); c.stroke();
    c.beginPath(); c.roundRect(x - w / 2, Math.min(yo, yc), w, Math.max(1, Math.abs(yo - yc)), Math.min(2, w / 3)); c.fill();
  }
  if (L.liquidity && A) {
    c.textBaseline = 'bottom';
    [[A.g.erl, 'ERL', C.iris], [A.g.irl, 'IRL', C.amber], [A.t.tspot, 'T-spot', C.cyan], [A.tg && A.tg.price, 'Target', '#f7b733']].forEach(([p, nm, col]) => {
      if (!p || p > g.hi || p < g.lo) return; const y = Math.round(g.y(p)) + 0.5;
      c.strokeStyle = col; c.fillStyle = col; c.setLineDash([5, 5]); c.lineWidth = 1; c.beginPath(); c.moveTo(PAD.l, y); c.lineTo(PAD.l + g.pw, y); c.stroke(); c.setLineDash([]); c.fillText(nm, PAD.l + 6, y - 3);
    });
  }
  c.restore();
}
const ease = x => (x < 0.5 ? 4 * x ** 3 : 1 - ((-2 * x + 2) ** 3) / 2);
function revealP() { return S.rv.x; }
const relOf = f => f.rel || ((p, k) => f.Q(p, k) / f.P0);
/* Catmull-Rom ke Bezier kubik: kurva kontinu tanpa ruas lurus */
const bez = (c, pts) => { for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); } };
function prep(pts, per = 8) {
  const d = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (let s = 1; s <= per; s++) { const u = s / per, v = 1 - u; d.push([v * v * v * p1[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u * u * u * p2[0], v * v * v * p1[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u * u * u * p2[1]]); }
  }
  const cum = [0]; for (let i = 1; i < d.length; i++) cum.push(cum[i - 1] + Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]));
  return { d, cum, tot: cum[cum.length - 1] };
}
function at(pp, u) { const tl = clamp(u, 0, 1) * pp.tot; let i = 1; while (i < pp.d.length - 1 && pp.cum[i] < tl) i++; const a = pp.cum[i - 1], b = pp.cum[i], w = b > a ? (tl - a) / (b - a) : 0; return [pp.d[i - 1][0] + (pp.d[i][0] - pp.d[i - 1][0]) * w, pp.d[i - 1][1] + (pp.d[i][1] - pp.d[i - 1][1]) * w]; }
function fanCurves(g, A, P0, infl = 1) {
  const rel = relOf(A.fc), x0 = g.x(g.last), y0 = g.y(P0);
  return p => { const r = [[x0, y0]]; for (let k = 1; k <= A.H; k++) { const m = Math.log(rel(0.5, k)), l = Math.log(rel(p, k)); r.push([g.x(g.last + k), g.y(P0 * Math.exp(m + infl * (l - m)))]); } return r; };
}
/* Lapisan kipas: pita gradien 50/80/95%, benang kuantil halus, median emas ke cyan dengan pendar berlapis. Faktor infl membuka pita dari median saat animasi muncul. */
function paintFan(c, g, A, P0, infl = 1) {
  const curve = fanCurves(g, A, P0, infl), x0 = g.x(g.last), xe = g.x(g.last + A.H), stroke = e => { c.beginPath(); c.moveTo(e[0][0], e[0][1]); bez(c, e); c.stroke(); };
  c.lineJoin = 'round'; c.lineCap = 'round';
  const band = (a, b, stops, edgeA) => {
    const up = curve(b), lo = curve(a).reverse(), gr = c.createLinearGradient(x0, 0, xe + 1, 0); stops.forEach(([o, col]) => gr.addColorStop(o, col));
    c.beginPath(); c.moveTo(up[0][0], up[0][1]); bez(c, up); c.lineTo(lo[0][0], lo[0][1]); bez(c, lo); c.closePath(); c.fillStyle = gr; c.fill();
    c.lineWidth = 1; c.strokeStyle = `rgba(198,244,50,${edgeA})`; stroke(up); stroke(lo);
  };
  if (cfg.b95) band(0.025, 0.975, [[0, 'rgba(198,244,50,.02)'], [1, 'rgba(198,244,50,.13)']], 0.16);
  if (cfg.b80) band(0.1, 0.9, [[0, 'rgba(198,244,50,.04)'], [0.6, 'rgba(90,150,240,.16)'], [1, 'rgba(198,244,50,.22)']], 0.3);
  if (cfg.b50) band(0.25, 0.75, [[0, 'rgba(247,183,51,.05)'], [1, 'rgba(247,183,51,.18)']], 0.35);
  const N = S.lite ? 9 : cfg.lines; c.lineWidth = 0.9;
  for (let i = 0; i < N; i++) { const p = (i + 0.5) / N; if (Math.abs(p - 0.5) < 0.5 / N) continue; c.strokeStyle = `rgba(198,244,50,${0.07 + 0.12 * (1 - Math.abs(2 * p - 1))})`; stroke(curve(p)); }
  const m = curve(0.5); c.setLineDash([]); c.globalAlpha = 1; c.strokeStyle = '#FFFFFF'; c.lineWidth = 2.2; stroke(m);
}
const durTxt = ms => { const m = Math.round(ms / 6e4); return m >= 1440 ? `${(m / 1440).toFixed(1)} hari` : m >= 60 ? `${Math.floor(m / 60)} jam${m % 60 ? ` ${m % 60} mnt` : ''}` : `${m} mnt`; };
/* Proyeksi: pita probabilitas, garis median putih, dan penanda target dengan waktu tiba */
function drawForecast(g) {
  const c = cx.fc; c.clearRect(0, 0, box.w, box.h); if (!g.showF || !S.an) return;
  const A = S.an, f = A.fc, H = A.H, P0 = S.visP || f.P0, rp = clamp(revealP(), 0, 1), x0 = g.x(g.last), curve = fanCurves(g, A, P0);
  const key = `${A.id}|${P0.toFixed(5)}|${x0.toFixed(1)}|${g.bw.toFixed(3)}|${g.hi.toFixed(5)}|${g.lo.toFixed(5)}|${g.ph.toFixed(1)}|${box.w}|${box.h}|${cfg.b50}${cfg.b80}${cfg.b95}${cfg.lines}`;
  if (key !== S.fcKey) { const o = S.offCtx; o.clearRect(0, 0, box.w, box.h); o.save(); o.beginPath(); o.rect(PAD.l, PAD.t - 8, g.pw + 2, box.h - PAD.b - PAD.t + 8); o.clip(); paintFan(o, g, A, P0); o.restore(); S.fcPrep = { dm: prep(curve(0.5)), du: prep(curve(0.9)), dl: prep(curve(0.1)) }; S.fcKey = key; }
  c.globalAlpha = rp; c.drawImage(S.off, 0, 0, box.w, box.h); c.globalAlpha = 1; drawTargetMark(c, g, A, x0);
}
function drawTargetMark(c, g, A, x0) {
  const f = A.fc, tg = A.tg, st = f.st, per = TF[cfg.tf], lastT = S.candles[S.candles.length - 1].t, plotB = box.h - PAD.b, R = box.w - PAD.r;
  const chip = (txt, sub, x, y, bg, fg) => { c.font = '600 11px Inter, system-ui'; const w = Math.max(c.measureText(txt).width, sub ? c.measureText(sub).width : 0) + 14, h = sub ? 34 : 20; x = clamp(x, PAD.l + 2, R - w - 2); y = clamp(y, PAD.t + 2, plotB - h - 2); c.fillStyle = bg; c.beginPath(); c.roundRect(x, y, w, h, 8); c.fill(); c.fillStyle = fg; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(txt, x + 7, y + (sub ? 11 : 10)); if (sub) { c.font = '500 10.5px Inter, system-ui'; c.fillText(sub, x + 7, y + 24); } };
  if (tg && st && st.K) {
    const K = st.K, xT = g.x(g.last + K), yT = g.y(tg.price), tT = lastT + K * per;
    c.save(); c.beginPath(); c.rect(PAD.l, PAD.t - 8, g.pw + 2, plotB - PAD.t + 8); c.clip(); c.setLineDash([5, 4]); c.lineWidth = 1; c.strokeStyle = 'rgba(198,244,50,.6)'; c.beginPath(); c.moveTo(x0, yT); c.lineTo(xT, yT); c.moveTo(xT, PAD.t); c.lineTo(xT, plotB); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#C6F432'; c.strokeStyle = '#0B0B0C'; c.lineWidth = 2; c.beginPath(); c.arc(xT, yT, 5, 0, 7); c.fill(); c.stroke(); c.restore();
    chip(`${tg.d > 0 ? 'Naik' : 'Turun'} ke ${fmt(tg.price)}`, `${K} candle, ${durTxt(K * per)}, peluang ${(tg.p * 100).toFixed(0)}%`, xT - 70, tg.d > 0 ? yT - 46 : yT + 12, '#C6F432', '#0B0B0C');
    c.font = '600 10.5px Inter, system-ui'; const tl = hh(tT), w = c.measureText(tl).width + 10, tx = clamp(xT - w / 2, PAD.l, R - w); c.fillStyle = '#C6F432'; c.beginPath(); c.roundRect(tx, plotB + 3, w, 17, 6); c.fill(); c.fillStyle = '#0B0B0C'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tl, tx + w / 2, plotB + 12);
  }
  c.font = '600 10.5px Inter, system-ui'; c.textBaseline = 'middle';
  [[0.9, 'rgba(255,255,255,.16)', '#fff'], [0.5, '#fff', '#0B0B0C'], [0.1, 'rgba(255,255,255,.16)', '#fff']].forEach(([p, bg, fg]) => { const v = f.Q(p, A.H), y = g.y(v); c.fillStyle = bg; c.beginPath(); c.roundRect(R + 4, y - 9, PAD.r - 8, 18, 6); c.fill(); c.fillStyle = fg; c.textAlign = 'center'; c.fillText(fmt(v), R + PAD.r / 2, y); });
}
function drawBeam(c, g) {
  if (!g.showF) return;
  const x = g.x(g.last), y = g.y(S.visP || S.an.fc.P0);
  c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(x, PAD.t); c.lineTo(x, box.h - PAD.b); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill();
  c.font = '11px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = C.chip; c.beginPath(); c.roundRect(x - 30, PAD.t - 2, 60, 18, 8); c.fill(); c.fillStyle = C.chipInk; c.fillText('Sekarang', x, PAD.t + 7);
}
function drawHud(g) {
  const c = cx.hud, tip = $('#chart-tip'), L = S.candles[g.n - 1]; c.clearRect(0, 0, box.w, box.h); drawBeam(c, g);
  c.font = '11.5px Inter, system-ui, sans-serif'; c.textBaseline = 'middle';
  const tag = (txt, y, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(box.w - PAD.r + 4, y - 10, PAD.r - 8, 20, 8); c.fill(); c.fillStyle = C.chipInk; c.textAlign = 'center'; c.fillText(txt, box.w - PAD.r / 2 + 0, y); };
  if (g.off === 0 && L.c < g.hi && L.c > g.lo) { const y = Math.round(g.y(L.c)) + 0.5, col = L.c >= L.o ? C.up : C.down; c.strokeStyle = col; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(PAD.l, y); c.lineTo(box.w - PAD.r, y); c.stroke(); c.setLineDash([]); tag(fmt(L.c), y, col); }
  const m = S.mouse;
  if (!m || m.x < PAD.l || m.x > PAD.l + g.pw || m.y < PAD.t - 30 || m.y > box.h - PAD.b) { tip.hidden = true; return; }
  c.strokeStyle = C.cross; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(m.x, 0); c.lineTo(m.x, box.h - PAD.b); c.moveTo(PAD.l, m.y); c.lineTo(box.w - PAD.r, m.y); c.stroke(); c.setLineDash([]);
  tag(fmt(g.hi - ((m.y - PAD.t) / g.ph) * (g.hi - g.lo)), m.y, '#FFFFFF');
  const i = g.start + Math.floor((m.x - PAD.l) / g.bw), k = i - g.last; let html = '';
  if (i >= g.start && i <= g.last) { const q = S.candles[i], ch = q.c / q.o - 1; html = `<b>${new Date(q.t).toISOString().slice(0, 16).replace('T', ' ')}</b><br>O ${fmt(q.o)}<br>H ${fmt(q.h)}<br>L ${fmt(q.l)}<br>C ${fmt(q.c)} <span data-dir="${dirOf(ch)}">${pct(ch)}</span>`; }
  else if (k > 0 && g.showF && k <= S.an.H) {
    const f = S.an.fc, A = S.an, P0 = S.visP || f.P0;
    html = `<b>Prediksi +${k} candle</b><br>P10 ${fmt(f.Q(0.1, k))}<br>Median ${fmt(f.Q(0.5, k))}<br>P90 ${fmt(f.Q(0.9, k))}<br>Peluang naik ${(f.up(k) * 100).toFixed(0)}%`;
    if (A.paths) {
      const pr = g.hi - ((m.y - PAD.t) / g.ph) * (g.hi - g.lo); let best = A.paths[0]; A.paths.forEach(p => { if (Math.abs(p[k] * P0 - pr) < Math.abs(best[k] * P0 - pr)) best = p; });
      const pts = best.map((v, j) => [g.x(g.last + j), g.y(v * P0)]);
      c.strokeStyle = best[A.H] >= 1 ? C.up : C.down; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); bez(c, pts); c.lineWidth = 7; c.globalAlpha = 0.18; c.stroke(); c.globalAlpha = 1; c.lineWidth = 2; c.stroke();
      html += `<br>Jalur analog ini berakhir di ${fmt(best[A.H] * P0)}`;
    }
  }
  if (!html) { tip.hidden = true; return; }
  tip.innerHTML = html; tip.hidden = false; tip.style.left = `${m.x > box.w - 220 ? m.x - 170 : m.x + 14}px`; tip.style.top = `${clamp(m.y + 14, 8, box.h - 130)}px`;
}
const STAGES = ['Tahap 1/4: baca candle tertutup', 'Tahap 2/4: cocokkan pola analog', 'Tahap 3/4: tilt bias TTFM dan GXT', 'Tahap 4/4: lengkungkan jalur dan baca spread'];
let frameErr = 0;
function frame(ts) {
  try {
    if (S.tF && ts - S.tF < 15.2) { requestAnimationFrame(frame); return; }
    const dtm = S.tF ? ts - S.tF : 16.7; if (S.tF) S.dt = S.dt * 0.92 + dtm * 0.08; S.tF = ts; S.lite = S.dt > 26;
    { const rv = S.rv, w = 5.5, ds = Math.min(dtm, 50) / 1000; if (rv.x < 1 || rv.v) { rv.v += (w * w * (1 - rv.x) - 2 * w * rv.v) * ds; rv.x += rv.v * ds; if (rv.x > 0.9995 && Math.abs(rv.v) < 0.002) { rv.x = 1; rv.v = 0; } } }
    if (S.candles.length > 20) {
      const lp = liveP(); S.visP = S.visP && Math.abs(S.visP - lp) < lp * 0.02 ? S.visP + (lp - S.visP) * (1 - Math.exp(-dtm / 90)) : lp;
      const g = geom(), p = revealP(), anim = g.showF && p < 1;
      if (S.qDirty) { S.qDirty = false; updateQuote(); S.lbDirty = true; }
      if (S.lbDirty && ts - S.lbT > 66) { S.lbDirty = false; S.lbT = ts; liveBinds(); }
      if (S.dirty) { drawGrid(g); drawCandles(g); S.dirty = false; }
      drawForecast(g); drwFrame(g);
      if (anim) bind('model.state', STAGES[Math.min(3, Math.floor(p * 4))]);
      else if (S.stage && S.an) { S.stage = false; bind('model.state', S.an.fc.state); }
      drawHud(g);
    }
  } catch (e) { if (frameErr++ < 3) { console.error(e); log(`Render gagal: ${e.message}`, 'error'); } S.view.off = 0; S.dirty = true; }
  requestAnimationFrame(frame);
}
let pickCat = 'cry', pickQ = '';
const pickCats = () => (cfg.provider === 'deriv' && S.dsyms && S.dsyms.length ? [['open', 'Buka sekarang'], ['cry', 'Kripto 24/7'], ['fx', 'Forex'], ['met', 'Logam dan energi'], ['idx', 'Indeks']] : [['cry', 'Kripto 24/7'], ...CATS]);
const pickItems = () => (cfg.provider === 'deriv' && S.dsyms && S.dsyms.length ? S.dsyms.map(x => ({ c: x.c, s: x.s, n: x.n, open: x.open })) : (PRESETS[cfg.provider] || []).map(([c, s, n]) => ({ c, s, n, open: null })));
function renderPicker() {
  const cats = pickCats(); if (!cats.some(c => c[0] === pickCat)) pickCat = cats[0][0];
  const q = pickQ.trim(), ql = q.toLowerCase(), all = pickItems(), items = all.filter(i => (ql ? `${i.s} ${i.n}`.toLowerCase().includes(ql) : pickCat === 'open' ? i.open : i.c === pickCat));
  let h = items.map(i => `<li role="option" tabindex="0" data-s="${esc(i.s)}" aria-selected="${norm(i.s) === norm(cfg.symbol)}">${esc(i.n)}<span>${esc(i.s)}${i.open === null ? '' : `<small data-open="${i.open ? 1 : 0}">${i.open ? 'Buka' : 'Tutup'}</small>`}</span></li>`).join('');
  if (q && /^[A-Za-z0-9/._-]{2,20}$/.test(q) && !all.some(i => norm(i.s) === norm(q))) { const cs = cfg.provider === 'deriv' ? q : q.toUpperCase(); h += `<li role="option" tabindex="0" data-s="${esc(cs)}">Pakai simbol ${esc(cs)}<span>kustom</span></li>`; }
  $('#sym-items').innerHTML = h || '<li>Instrumen tidak ditemukan</li>';
  $('#sym-cats').innerHTML = cats.map(([k, n]) => `<button type="button" data-cat="${k}" aria-pressed="${!ql && k === pickCat}">${n}</button>`).join('');
}
