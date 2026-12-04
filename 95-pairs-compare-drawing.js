/* ===== Analisa News pair USD: BUY atau SELL dengan alasan terukur ===== */
const PA_PAIRS = [['USDJPY', 'frxUSDJPY', 1], ['USDCAD', 'frxUSDCAD', 1], ['USDCHF', 'frxUSDCHF', 1], ['EURUSD', 'frxEURUSD', -1], ['GBPUSD', 'frxGBPUSD', -1], ['AUDUSD', 'frxAUDUSD', -1], ['XAUUSD', 'frxXAUUSD', -1]];
const PA = { d: new Map(), tmr: 0, busy: false, t: 0 };
async function paLoad(p) {
  const d = PA.d.get(p[0]) || { id: p[0], s: p[1], side: p[2] }; PA.d.set(p[0], d);
  try { const [h1, h4] = await Promise.all([dvCandles(p[1], 3600, 1500), dvCandles(p[1], 14400, 260)]); d.h1 = h1; d.h4 = h4; d.err = ''; d.M = fit(h1); if (!d.cb || Date.now() - d.cbT > 36e5) { d.cb = compBacktest(d.M, h1, 12); d.cbT = Date.now(); } } catch (e) { d.err = e.message; }
}
function paCompute() {
  const now = Date.now(), res = [], mom = []; for (const d of PA.d.values()) if (d.h4 && d.h4.length > 30) { const h = d.h4, r = []; for (let i = 6; i < h.length; i++) r.push(Math.log(h[i].c / h[i - 6].c)); mom.push(d.side * -1 * -1 * clamp(Math.log(h[h.length - 1].c / h[h.length - 7].c) / (std(r) || 1e-6), -3, 3)); }
  const usdIdx = mom.length ? mean(mom) : 0, wsum = f => { let s = 0, w = 0; for (const a of NEWS.items) { const ww = Math.exp(-(now - a.t) / 216e5); s += ww * f(a); w += ww; } return w ? s / w : 0; };
  const sU = wsum(a => (a.cl || classify(a.title)).sent.USD), sG = wsum(a => (a.cl || classify(a.title)).sent.XAU);
  const ev = NEWS.cal.filter(e => e.cur === 'USD' && e.imp === 'High' && e.t > now - 36e5 && e.t < now + 2 * 864e5).sort((a, b) => a.t - b.t)[0], te = ev && EVT.find(x => x[0].test(ev.title)), f = ev ? numOf(ev.fc) : NaN, pv = ev ? numOf(ev.pv) : NaN, relTilt = te && te[3] && Number.isFinite(f) && Number.isFinite(pv) ? te[2] * clamp((f - pv) / te[3], -1.5, 1.5) * 0.2 : 0;
  for (const p of PA_PAIRS) {
    const d = PA.d.get(p[0]); if (!d || !d.h1 || d.h1.length < 210 || !d.h4 || d.h4.length < 60) { res.push({ id: p[0], s: p[1], err: d && d.err ? d.err : 'memuat data' }); continue; }
    const M = d.M || fit(d.h1), rows = causalVotes(M, d.h1, M.n - 1, rsiArr(d.h1)), act = rows.filter(r => r.w > 0), sub = compOf(rows), pr = d.cb && d.cb.n >= 40 ? calProb(sub, d.cb) : null, B = h4Bias(d.h4, now), cl = d.h4.map(k => k.c), px = d.h1[d.h1.length - 1].c, pip = pipOf(p[1], px), ma19 = ema(cl.slice(-200), 19), ma200 = cl.length >= 200 ? sma(cl, 200) : null;
    const side = p[2], fU = 0.35 * clamp(usdIdx, -3, 3) * side, fS = 0.9 * (p[0] === 'XAUUSD' ? sG : sU * side), fR = relTilt * side, fT = 0.5 * clamp(B.s / 4, -1, 1), fM = pr ? (pr.up - 0.5) * 2.4 : 1.2 * sub, logit = fU + fS + fR + fT + fM, raw = clamp(1 / (1 + Math.exp(-logit)), 0.08, 0.92);
    const fac = [['makro USD', fU, 0.12], ['berita', fS, 0.1], ['rilis', fR, 0.03], ['struktur H4', fT, 0.1], ['matriks H1', fM, 0.25]], sg0 = Math.sign(logit) || 1, aligned = fac.filter(f => Math.abs(f[1]) >= f[2] && Math.sign(f[1]) === sg0);
    const strong = aligned.length >= 4 && pr && pr.lb >= 0.55 && pr.n >= 100, cap = strong ? 0.92 : aligned.length >= 3 ? 0.78 : 0.68, pBuy = 0.5 + Math.sign(raw - 0.5) * Math.min(Math.abs(raw - 0.5), cap - 0.5), conf = strong ? 'Tinggi' : aligned.length >= 3 ? 'Sedang' : 'Rendah';
    const agree = act.filter(r => r.v && Math.sign(r.v) === Math.sign(sub)).length, hr = rows.find(r => /Hurst/.test(r.k)), dirTxt = conf !== 'Rendah' && pBuy >= 0.58 ? 'BUY' : conf !== 'Rendah' && pBuy <= 0.42 ? 'SELL' : 'TUNGGU', usdTxt = usdIdx >= 0 ? 'menguat' : 'melemah';
    const why = [
      `Makro: indeks USD sintetis 24 jam ${usdTxt} (z ${usdIdx.toFixed(2)} dari ${mom.length} pair), ${side > 0 ? `USD berada di sisi dasar sehingga ${p[0]} ${usdIdx >= 0 ? 'condong naik (BUY)' : 'condong turun (SELL)'}` : `USD berada di sisi kutip sehingga ${p[0]} ${usdIdx >= 0 ? 'condong turun (SELL)' : 'condong naik (BUY)'}`}.${ev ? ` Rilis terdekat ${ev.title} ${hh(ev.t)}${Number.isFinite(f) && Number.isFinite(pv) ? `, konsensus ${f} vs sebelumnya ${pv} (${relTilt === 0 ? 'netral' : relTilt * side > 0 ? 'mendukung' : 'melawan'} arah ${dirTxt === 'TUNGGU' ? 'pair' : dirTxt})` : ', konsensus numerik belum tersedia'}.` : ' Tidak ada rilis USD berdampak tinggi dalam 48 jam.'}`,
      `Sentimen berita 24 jam: skor ${p[0] === 'XAUUSD' ? 'emas' : 'USD'} ${((p[0] === 'XAUUSD' ? sG : sU) * 100).toFixed(0)} dari ${NEWS.items.length} artikel (bobot lebih besar untuk berita terbaru).`,
      `Struktur: bias H4 ${B.s > 0 ? '+' : ''}${B.s} dari 4 (${B.b > 0 ? 'naik' : B.b < 0 ? 'turun' : 'netral'}), harga ${Math.abs((px - ma19) / pip).toFixed(0)} pips ${px >= ma19 ? 'di atas' : 'di bawah'} MA 19 H4${ma200 ? ` dan ${Math.abs((px - ma200) / pip).toFixed(0)} pips ${px >= ma200 ? 'di atas' : 'di bawah'} MA 200 H4` : ''}.`,
      `Konfluensi H1: ${agree} dari ${act.length} model searah ${sub > 0 ? 'naik' : sub < 0 ? 'turun' : 'netral'} (Kalman, regresi lokal, momentum, GARCH, Hurst ${hr ? hr.note : ''}, profil harga, zona diskon/premium, RSI, mean reversion)${pr ? `; uji kausal ${pr.n} sampel: ${(pr.hit * 100).toFixed(0)}% arah benar, batas bawah ${(pr.lb * 100).toFixed(0)}%` : ''}.`,
      `Bobot gabungan: makro ${fU >= 0 ? '+' : ''}${fU.toFixed(2)}, berita ${fS >= 0 ? '+' : ''}${fS.toFixed(2)}, rilis ${fR >= 0 ? '+' : ''}${fR.toFixed(2)}, struktur ${fT >= 0 ? '+' : ''}${fT.toFixed(2)}, matriks ${fM >= 0 ? '+' : ''}${fM.toFixed(2)}; bobot adalah prior model, hanya komponen matriks yang dikalibrasi dari riwayat.`];
    why.push(`Keyakinan ${conf}: ${aligned.length} dari 5 faktor searah (${fac.map(f => `${aligned.includes(f) ? '✓' : '✗'} ${f[0]}`).join(', ')}). Probabilitas di atas 80% hanya muncul bila minimal 4 faktor searah dan uji kausal matriks teruji (minimal 100 sampel, batas bawah akurasi 55%); selain itu dibatasi ${(cap * 100).toFixed(0)}%.`);
    res.push({ id: p[0], s: p[1], pBuy, dir: dirTxt, why, px, pip, conf });
  }
  return res;
}
function paRender() {
  const box = $('#pa-grid'); if (!box) return; const res = paCompute();
  box.innerHTML = res.map(r => r.err ? `<article class="pa-card"><header><b>${r.id}</b><span class="pa-dir" data-d="flat">${esc(r.err)}</span></header></article>` : `<article class="pa-card" data-d="${r.dir === 'BUY' ? 'up' : r.dir === 'SELL' ? 'down' : 'flat'}"><header><b>${r.id}</b><span class="pa-dir" data-d="${r.dir === 'BUY' ? 'up' : r.dir === 'SELL' ? 'down' : 'flat'}">${r.dir}</span></header><p class="pa-conf" data-c="${r.conf}">Keyakinan ${r.conf}</p><div class="pa-bar" aria-label="Peluang BUY ${(r.pBuy * 100).toFixed(0)} persen"><i style="width:${(r.pBuy * 100).toFixed(0)}%"></i></div><p class="pa-prob"><span>BUY ${(r.pBuy * 100).toFixed(0)}%</span><span>SELL ${((1 - r.pBuy) * 100).toFixed(0)}%</span></p><ul>${r.why.map(w => `<li>${esc(w)}</li>`).join('')}</ul><button type="button" class="btn" data-open="${esc(r.s)}">Buka chart ${r.id}</button></article>`).join('');
  bind('pa.status', `Diperbarui ${hh(Date.now())}. Arah BUY atau SELL hanya diberikan bila minimal 3 dari 5 faktor searah dan peluang di atas 58% atau di bawah 42%; selain itu TUNGGU.`);
}
async function paOpen() {
  const box = $('#pa-grid'); if (!box || PA.busy) return; PA.busy = true; if (!box.dataset.b) { box.dataset.b = 1; box.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openSymbol(b.dataset.open); }); } dvConnect();
  try { await Promise.all(PA_PAIRS.map(paLoad)); } finally { PA.busy = false; } paRender(); clearInterval(PA.tmr); PA.tmr = setInterval(() => { if (document.body.dataset.view === 'news') { PA_PAIRS.forEach(paLoad); setTimeout(paRender, 8000); } }, 90000);
}

/* ===== Compare simbol ===== */
const CMP = { list: [], cols: ['#FFFFFF', '#FF9A3D', '#7DD3FC'] };
async function cmpAdd(s, n) {
  if (CMP.list.length >= 2 || CMP.list.some(x => x.s === s)) return; const it = { s, n, vis: true, cs: [], col: CMP.cols[CMP.list.length], off: null }; CMP.list.push(it); cmpChips();
  try { it.cs = await dvCandles(s, GRAN[cfg.tf] || 3600, 500); it.gran = cfg.tf; it.off = dvTicks(s, tk => { const l = it.cs[it.cs.length - 1]; if (!l) return; const per = TF[cfg.tf], t = Math.floor((tk.epoch * 1000) / per) * per; if (t > l.t) it.cs.push({ t, o: +tk.quote, h: +tk.quote, l: +tk.quote, c: +tk.quote, v: 0 }); else { l.c = +tk.quote; l.h = Math.max(l.h, l.c); l.l = Math.min(l.l, l.c); } S.dirty = true; }); } catch (e) { it.err = e.message; }
  cmpChips(); S.dirty = true;
}
function cmpRemove(s) { const i = CMP.list.findIndex(x => x.s === s); if (i < 0) return; CMP.list[i].off && CMP.list[i].off(); CMP.list.splice(i, 1); CMP.list.forEach((x, k) => { x.col = CMP.cols[k]; }); cmpChips(); S.dirty = true; }
async function cmpReload() { for (const it of CMP.list) { try { it.cs = await dvCandles(it.s, GRAN[cfg.tf] || 3600, 500); it.gran = cfg.tf; it.err = ''; } catch (e) { it.err = e.message; } } cmpChips(); S.dirty = true; }
function cmpVal(it, i) { const c = S.candles[i]; if (!c || !it.cs.length) return NaN; const k = cmpAt(it, c.t); return k ? k.c : NaN; }
function cmpAt(it, t) { const a = it.cs; let lo = 0, hi = a.length - 1, r = null; while (lo <= hi) { const m = (lo + hi) >> 1; if (a[m].t <= t) { r = a[m]; lo = m + 1; } else hi = m - 1; } return r && t - r.t < 3 * (TF[cfg.tf] || 36e5) ? r : null; }
function cmpChips() {
  const el = $('#cmp-chips'); if (!el) return; el.innerHTML = CMP.list.map(it => `<span class="cmp-chip${it.vis ? '' : ' off'}" style="--c:${it.col}"><i></i><b>${esc(baseKey(it.s))}</b>${it.err ? '<small>gagal</small>' : ''}<button type="button" data-cv="${esc(it.s)}" aria-label="${it.vis ? 'Sembunyikan' : 'Tampilkan'} ${esc(it.s)}">${it.vis ? '◉' : '○'}</button><button type="button" data-cx="${esc(it.s)}" aria-label="Hapus ${esc(it.s)}">✕</button></span>`).join('');
}
const PAD0 = { b: PAD.b };
const cmpVis = () => CMP.list.filter(i => i.vis && i.cs.length);
const cmpPaneH = n => Math.round(clamp(box.h * (n > 1 ? 0.15 : 0.2), 60, 120));
const cmpReserve = () => { const n = cmpVis().length; return n ? n * (cmpPaneH(n) + 6) : 0; };
/* Aset pembanding digambar sebagai candlestick di panel sendiri dengan skala harga sendiri, sejajar waktu dengan chart utama */
function drawCompare(g) {
  const c = cx.dr, vis = cmpVis(), ph = vis.length ? cmpPaneH(vis.length) : 0, R = box.w - PAD.r;
  vis.forEach((it, k) => {
    const top = box.h - cmpReserve() + k * (ph + 6) + 2, rows = []; let hi = -Infinity, lo = Infinity;
    for (let i = g.start; i <= g.last; i++) { const kc = cmpAt(it, S.candles[i].t); rows.push(kc); if (kc) { if (kc.h > hi) hi = kc.h; if (kc.l < lo) lo = kc.l; } }
    if (!(hi > lo)) return; const pad = (hi - lo) * 0.08; hi += pad; lo -= pad; const y = p => top + 4 + ((hi - p) / (hi - lo)) * (ph - 8);
    c.fillStyle = 'rgba(255,255,255,.035)'; c.fillRect(PAD.l, top, g.pw, ph); c.strokeStyle = C.grid2; c.lineWidth = 1; c.strokeRect(PAD.l + .5, top + .5, g.pw - 1, ph - 1);
    c.save(); c.beginPath(); c.rect(PAD.l, top, g.pw, ph); c.clip();
    rows.forEach((kc, j) => { if (!kc) return; const x = g.x(g.start + j), col = kc.c >= kc.o ? C.up : C.down, w = Math.max(1, g.bw * 0.6), yo = y(kc.o), yc = y(kc.c); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y(kc.h)); c.lineTo(x, y(kc.l)); c.stroke(); c.fillRect(x - w / 2, Math.min(yo, yc), w, Math.max(1, Math.abs(yc - yo))); });
    c.restore();
    const first = rows.find(Boolean), last = it.cs[it.cs.length - 1], ch = first && last ? (last.c / first.c - 1) * 100 : NaN, name = baseKey(it.s);
    c.font = '600 11px Inter, system-ui'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = it.col; c.fillText(`${name}  ${last ? fmt(last.c, digitsOf(last.c)) : ''}  ${Number.isFinite(ch) ? `${ch >= 0 ? '+' : ''}${ch.toFixed(2)}%` : ''}`, PAD.l + 8, top + 12);
    c.font = '10.5px Inter, system-ui'; c.fillStyle = 'rgba(255,255,255,.55)'; c.textAlign = 'left'; [hi - pad, (hi + lo) / 2, lo + pad].forEach(v => c.fillText(fmt(v, digitsOf(v)), R + 6, clamp(y(v), top + 8, top + ph - 8)));
  });
}
/* ===== Alat gambar: garis tren, horizontal, vertikal, kanal, Fibonacci, posisi beli dan jual, rentang, kotak, label ===== */
const DRW = { tool: 'cursor', shapes: [], sel: -1, cur: null, hist: [], key: '', drag: null };
const NPT = { trend: 2, hline: 1, vline: 1, channel: 3, fib: 2, fibx: 3, long: 2, short: 2, range: 2, rect: 2, pricenote: 1, label: 1, note: 1 };
const PALETTE = ['#FFFFFF', '#C6F432', '#FF9A3D', '#FF5A5F', '#7DD3FC'], ANNOT = new Set(['pricenote', 'label', 'note']);
const FIBR = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1], FIBX = [0, 0.618, 1, 1.272, 1.618, 2.618], PERIODMS = () => TF[cfg.tf] || 36e5;
const tAt = x => { const g = geom(), n = S.candles.length, per = PERIODMS(), i = Math.round((x - PAD.l) / g.bw + g.start - 0.5); return i >= 0 && i < n ? S.candles[i].t : i < 0 ? S.candles[0].t + i * per : S.candles[n - 1].t + (i - (n - 1)) * per; };
const xAt = t => { const g = geom(), n = S.candles.length, per = PERIODMS(); if (!n) return 0; if (t >= S.candles[n - 1].t) return g.x(n - 1 + (t - S.candles[n - 1].t) / per); if (t <= S.candles[0].t) return g.x((t - S.candles[0].t) / per); const j = idxOf(t); return g.x(j - (S.candles[j].t > t ? (S.candles[j].t - t) / per : 0)); };
const pAt = y => { const g = geom(); return g.hi - ((y - PAD.t) / g.ph) * (g.hi - g.lo); }, yAt = p => geom().y(p);
function drwKey() { return `lumen.draw.${cfg.symbol}`; }
function drwLoad() { DRW.key = cfg.symbol; try { DRW.shapes = JSON.parse(localStorage.getItem(drwKey()) || '[]'); } catch { DRW.shapes = []; } DRW.sel = -1; DRW.cur = null; DRW.hist = []; }
function drwSave() { try { localStorage.setItem(drwKey(), JSON.stringify(DRW.shapes)); } catch { /* penyimpanan penuh */ } }
function drwPush() { DRW.hist.push(JSON.stringify(DRW.shapes)); if (DRW.hist.length > 40) DRW.hist.shift(); }
function drwColor() { const s = DRW.shapes[DRW.sel]; if (!s) return; drwPush(); s.col = PALETTE[(PALETTE.indexOf(s.col || '#FFFFFF') + 1) % PALETTE.length]; drwSave(); }
function drwUndo() { if (DRW.cur) { DRW.cur = null; S.hud = true; return; } const s = DRW.hist.pop(); if (s !== undefined) { DRW.shapes = JSON.parse(s); DRW.sel = -1; drwSave(); } }
function drwDel() { if (DRW.sel >= 0) { drwPush(); DRW.shapes.splice(DRW.sel, 1); DRW.sel = -1; drwSave(); } }
function drwClear() { if (DRW.shapes.length) { drwPush(); DRW.shapes = []; DRW.sel = -1; drwSave(); } }
function drwTool(t) { DRW.tool = t; DRW.cur = null; $('#chart').classList.toggle('drawing', t !== 'cursor'); drwSync(); }
function snap(x, y) { const g = geom(), i = clamp(Math.round((x - PAD.l) / g.bw + g.start - 0.5), 0, S.candles.length - 1), c = S.candles[i]; let p = pAt(y), best = 10; if (c && i >= g.start && i <= g.last) for (const v of [c.h, c.l, c.c, c.o]) { const d = Math.abs(yAt(v) - y); if (d < best) { best = d; p = v; } } return { t: tAt(x), p }; }
function drwPts(s) { return s.p.map(q => ({ x: xAt(q.t), y: yAt(q.p) })); }
const segD = (px, py, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy || 1, t = clamp(((px - a.x) * dx + (py - a.y) * dy) / l2, 0, 1); return Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy)); };
function posGeo(s) { const [e, t] = s.p, sl = s.sl; return { x0: xAt(e.t), x1: xAt(t.t), ye: yAt(e.p), yt: yAt(t.p), ys: yAt(sl) }; }
function hitShape(x, y) {
  for (let i = DRW.shapes.length - 1; i >= 0; i--) { const s = DRW.shapes[i], P = drwPts(s); let d = 1e9;
    if (s.type === 'hline') d = Math.abs(P[0].y - y); else if (s.type === 'vline') d = Math.abs(P[0].x - x); else if (s.type === 'trend') d = segD(x, y, P[0], P[1]);
    else if (s.type === 'channel') { const off = yAt(s.p[2].p) - yAt(s.p[0].p + 0); d = Math.min(segD(x, y, P[0], P[1]), segD(x, y, { x: P[0].x, y: P[0].y + (P[2].y - (P[0].y + (P[1].y - P[0].y) * ((P[2].x - P[0].x) / ((P[1].x - P[0].x) || 1)))) }, { x: P[1].x, y: P[1].y + (P[2].y - (P[0].y + (P[1].y - P[0].y) * ((P[2].x - P[0].x) / ((P[1].x - P[0].x) || 1)))) })); void off; }
    else if (s.type === 'rect' || s.type === 'range' || s.type === 'fib' || s.type === 'fibx') { const xs = [P[0].x, P[1].x].sort((a, b) => a - b), ys = [P[0].y, P[1].y].sort((a, b) => a - b); d = x >= xs[0] - 6 && x <= xs[1] + 6 && y >= ys[0] - 6 && y <= ys[1] + 6 ? 0 : 1e9; if (s.type === 'fib') d = x >= xs[0] - 6 && x <= xs[1] + 40 && y >= ys[0] - 6 && y <= ys[1] + 6 ? 0 : 1e9; }
    else if (s.type === 'long' || s.type === 'short') { const q = posGeo(s), xs = [q.x0, q.x1].sort((a, b) => a - b), ys = [q.yt, q.ys].sort((a, b) => a - b); d = x >= xs[0] - 6 && x <= xs[1] + 6 && y >= ys[0] - 6 && y <= ys[1] + 6 ? 0 : 1e9; }
    else if (ANNOT.has(s.type)) d = Math.hypot(P[0].x - x, P[0].y - y) < 24 ? 0 : 1e9;
    if (d < 9) return i; } return -1;
}
function hitHandle(x, y) { const s = DRW.shapes[DRW.sel]; if (!s) return -1; if (s.type === 'long' || s.type === 'short') { const q = posGeo(s), H = [{ x: q.x0, y: q.ye }, { x: q.x1, y: q.yt }, { x: q.x1, y: q.ys }]; for (let i = 0; i < H.length; i++) if (Math.hypot(H[i].x - x, H[i].y - y) < 14) return i; return -1; } const P = drwPts(s); for (let i = 0; i < P.length; i++) if (Math.hypot(P[i].x - x, P[i].y - y) < 14) return i; return -1; }
function drwCommit(s) { drwPush(); if (s.type === 'long' || s.type === 'short') { const [e, t] = s.p; s.sl = e.p - (t.p - e.p) / 2; } if (s.type === 'label' || s.type === 'note') { const tx = window.prompt(s.type === 'note' ? 'Isi catatan' : 'Teks label', ''); if (tx === null) { DRW.cur = null; drwTool('cursor'); return; } s.text = tx.slice(0, 80); } DRW.shapes.push(s); DRW.sel = DRW.shapes.length - 1; DRW.cur = null; drwSave(); drwTool('cursor'); }
function drwPointer(e, ph) {
  const r = $('#chart').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (ph === 'down') {
    if (e.target.closest('button, .chart__notice, .chart__error, .cmp-pop')) return false; if (x > box.w - PAD.r) return false;
    if (DRW.tool === 'cursor') { const hh = hitHandle(x, y); if (hh >= 0) { drwPush(); DRW.drag = { mode: 'pt', i: hh }; return true; } const hs = hitShape(x, y); if (hs >= 0) { DRW.sel = hs; drwPush(); DRW.drag = { mode: 'move', x, y, orig: JSON.stringify(DRW.shapes[hs]) }; return true; } DRW.sel = -1; return false; }
    const pt = snap(x, y), n = NPT[DRW.tool]; if (!DRW.cur) { DRW.cur = { type: DRW.tool, p: [pt], mv: false, x0: x, y0: y }; if (n === 1) { drwCommit(DRW.cur); return true; } DRW.cur.p.push({ ...pt }); } else { DRW.cur.p[DRW.cur.p.length - 1] = pt; if (DRW.cur.p.length >= n) { drwCommit(DRW.cur); return true; } DRW.cur.p.push({ ...pt }); } DRW.cur.x0 = x; DRW.cur.y0 = y; DRW.cur.mv = false; return true;
  }
  if (ph === 'move') {
    if (DRW.cur) { DRW.cur.p[DRW.cur.p.length - 1] = snap(x, y); if (Math.hypot(x - DRW.cur.x0, y - DRW.cur.y0) > 6) DRW.cur.mv = true; return true; }
    const d = DRW.drag; if (d) { const s = DRW.shapes[DRW.sel]; if (!s) return true; if (d.mode === 'pt') { const pt = snap(x, y); if (s.type === 'long' || s.type === 'short') { if (d.i === 0) s.p[0] = { t: pt.t, p: pt.p }; else if (d.i === 1) s.p[1] = { t: pt.t, p: pt.p }; else s.sl = pt.p; } else s.p[d.i] = pt; } else { const o = JSON.parse(d.orig), dt = tAt(x) - tAt(d.x), dp = pAt(y) - pAt(d.y); s.p = o.p.map(q => ({ t: q.t + dt, p: q.p + dp })); if (o.sl !== undefined) s.sl = o.sl + dp; } return true; } return false;
  }
  if (ph === 'up') { if (DRW.drag) { DRW.drag = null; drwSave(); return true; } if (DRW.cur) { if (DRW.cur.mv) { const n = NPT[DRW.tool]; if (DRW.cur.p.length >= n) { drwCommit(DRW.cur); } else DRW.cur.p.push({ ...DRW.cur.p[DRW.cur.p.length - 1] }), DRW.cur.mv = false; } return true; } }
  return false;
}
function drawShapes(g) {
  const c = cx.dr; c.save(); c.beginPath(); c.rect(PAD.l, PAD.t - 8, g.pw + 2, box.h - PAD.b - PAD.t + 8); c.clip(); c.lineJoin = 'round'; c.font = '600 10.5px Inter, system-ui'; c.textBaseline = 'middle';
  const all = DRW.cur ? [...DRW.shapes, DRW.cur] : DRW.shapes, R = box.w - PAD.r;
  all.forEach((s, idx) => {
    const sel = idx === DRW.sel && !DRW.cur, P = s.type === 'long' || s.type === 'short' ? null : drwPts(s), col = s.col || (s.type === 'long' ? '#C6F432' : s.type === 'short' ? '#FF5A5F' : '#FFFFFF'); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = sel ? 2.2 : 1.5; c.setLineDash([]); c.globalAlpha = s === DRW.cur ? 0.8 : 1;
    const tag = (txt, x, y, bg = 'rgba(11,11,12,.85)', fg = '#fff') => { const w = c.measureText(txt).width + 12; c.fillStyle = bg; c.beginPath(); c.roundRect(x, y - 9, w, 18, 6); c.fill(); c.fillStyle = fg; c.textAlign = 'left'; c.fillText(txt, x + 6, y); };
    if (s.type === 'hline') { c.beginPath(); c.moveTo(PAD.l, P[0].y); c.lineTo(R, P[0].y); c.stroke(); tag(fmt(s.p[0].p), PAD.l + 6, P[0].y - 12, '#C6F432', '#0B0B0C'); }
    else if (s.type === 'vline') { c.beginPath(); c.moveTo(P[0].x, PAD.t); c.lineTo(P[0].x, box.h - PAD.b); c.stroke(); }
    else if (s.type === 'trend') { c.beginPath(); c.moveTo(P[0].x, P[0].y); c.lineTo(P[1].x, P[1].y); c.stroke(); const dp = s.p[1].p - s.p[0].p; tag(`${dp >= 0 ? '+' : ''}${fmt(dp)} (${((dp / s.p[0].p) * 100).toFixed(2)}%)`, P[1].x + 8, P[1].y); }
    else if (s.type === 'channel') { const dy = P[2].y - (P[0].y + (P[1].y - P[0].y) * ((P[2].x - P[0].x) / ((P[1].x - P[0].x) || 1))); c.beginPath(); c.moveTo(P[0].x, P[0].y); c.lineTo(P[1].x, P[1].y); c.moveTo(P[0].x, P[0].y + dy); c.lineTo(P[1].x, P[1].y + dy); c.stroke(); c.globalAlpha *= 0.12; c.beginPath(); c.moveTo(P[0].x, P[0].y); c.lineTo(P[1].x, P[1].y); c.lineTo(P[1].x, P[1].y + dy); c.lineTo(P[0].x, P[0].y + dy); c.closePath(); c.fill(); }
    else if (s.type === 'rect') { const x = Math.min(P[0].x, P[1].x), y = Math.min(P[0].y, P[1].y), w = Math.abs(P[1].x - P[0].x), h = Math.abs(P[1].y - P[0].y); c.globalAlpha *= 0.14; c.fillRect(x, y, w, h); c.globalAlpha = 1; c.strokeRect(x, y, w, h); }
    else if (s.type === 'range') { const x = Math.min(P[0].x, P[1].x), w = Math.abs(P[1].x - P[0].x), y1 = P[0].y, y2 = P[1].y, up = s.p[1].p >= s.p[0].p; c.fillStyle = up ? '#C6F432' : '#FF5A5F'; c.strokeStyle = c.fillStyle; c.globalAlpha *= 0.16; c.fillRect(x, Math.min(y1, y2), w, Math.abs(y2 - y1)); c.globalAlpha = 1; c.beginPath(); c.moveTo(P[1].x, y1); c.lineTo(P[1].x, y2); c.stroke(); const dp = s.p[1].p - s.p[0].p, bars = Math.round((s.p[1].t - s.p[0].t) / PERIODMS()); tag(`${dp >= 0 ? '+' : ''}${fmt(dp)} (${((dp / s.p[0].p) * 100).toFixed(2)}%), ${bars} bar`, x + w / 2 - 50, (y1 + y2) / 2, 'rgba(11,11,12,.88)', '#fff'); }
    else if (s.type === 'fib' || s.type === 'fibx') {
      const lv = s.type === 'fib' ? FIBR : FIBX, a = s.p[0].p, b = s.p[1].p, base = s.type === 'fib' ? b : s.p[2] ? s.p[2].p : b, rng = s.type === 'fib' ? a - b : b - a, x0 = Math.min(P[0].x, P[1].x), x1 = Math.max(P[0].x, P[1].x, s.type === 'fibx' && P[2] ? P[2].x : 0) + 60;
      c.setLineDash([]); c.globalAlpha = 0.5; c.beginPath(); c.moveTo(P[0].x, P[0].y); c.lineTo(P[1].x, P[1].y); c.stroke(); c.setLineDash([4, 4]); c.globalAlpha = 1;
      lv.forEach((l, k) => { const pr = s.type === 'fib' ? b + rng * l : base + rng * l * (s.p[2] ? Math.sign(1) : 1), y = yAt(pr); c.strokeStyle = k % 2 ? '#C6F432' : '#FFFFFF'; c.globalAlpha = l === 0.5 || l === 0.618 ? 0.95 : 0.55; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.globalAlpha = 1; c.fillStyle = '#FFFFFF'; c.textAlign = 'left'; c.fillText(`${l} (${fmt(pr)})`, x0 + 4, y - 7); }); c.setLineDash([]);
    } else if (s.type === 'long' || s.type === 'short') {
      const e = s.p[0], t = s.p[1], q = posGeo({ ...s, sl: s.sl === undefined ? e.p - (t.p - e.p) / 2 : s.sl }), x = Math.min(q.x0, q.x1), w = Math.max(24, Math.abs(q.x1 - q.x0)), slp = s.sl === undefined ? e.p - (t.p - e.p) / 2 : s.sl, rw = Math.abs(t.p - e.p), rk = Math.abs(e.p - slp) || 1e-9;
      c.globalAlpha = 0.2; c.fillStyle = '#C6F432'; c.fillRect(x, Math.min(q.ye, q.yt), w, Math.abs(q.yt - q.ye)); c.fillStyle = '#FF5A5F'; c.fillRect(x, Math.min(q.ye, q.ys), w, Math.abs(q.ys - q.ye)); c.globalAlpha = 1; c.strokeStyle = '#FFFFFF'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, q.ye); c.lineTo(x + w, q.ye); c.stroke();
      tag(`${s.type === 'long' ? 'BUY' : 'SELL'} R:R 1:${(rw / rk).toFixed(2)}`, x + 6, q.ye, s.type === 'long' ? '#C6F432' : '#FF5A5F', '#0B0B0C'); tag(`TP ${fmt(t.p)}`, x + 6, q.yt + (q.yt < q.ye ? -12 : 12)); tag(`SL ${fmt(slp)}`, x + 6, q.ys + (q.ys > q.ye ? 12 : -12), 'rgba(11,11,12,.85)', '#FF9A9A');
    } else if (s.type === 'pricenote') { c.beginPath(); c.arc(P[0].x, P[0].y, 4, 0, 7); c.fill(); tag(fmt(s.p[0].p), P[0].x + 8, P[0].y - 12, col, '#0B0B0C'); }
    else if (s.type === 'label') { c.beginPath(); c.arc(P[0].x, P[0].y, 4, 0, 7); c.fill(); tag(s.text || 'Label', P[0].x + 8, P[0].y - 12, col, '#0B0B0C'); }
    else if (s.type === 'note') { const w = Math.min(190, Math.max(80, c.measureText(s.text || '').width + 20)); c.globalAlpha *= 0.92; c.fillStyle = 'rgba(11,11,12,.9)'; c.beginPath(); c.roundRect(P[0].x, P[0].y, w, 30, 8); c.fill(); c.globalAlpha = 1; c.lineWidth = 1.2; c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'left'; c.fillText(s.text || 'Catatan', P[0].x + 10, P[0].y + 15); }
    if (sel) { c.globalAlpha = 1; c.fillStyle = '#0B0B0C'; c.strokeStyle = '#C6F432'; c.lineWidth = 2; const H = s.type === 'long' || s.type === 'short' ? (() => { const q = posGeo({ ...s, sl: s.sl === undefined ? s.p[0].p - (s.p[1].p - s.p[0].p) / 2 : s.sl }); return [{ x: q.x0, y: q.ye }, { x: q.x1, y: q.yt }, { x: q.x1, y: q.ys }]; })() : P; for (const h of H) { c.beginPath(); c.arc(h.x, h.y, 5.5, 0, 7); c.fill(); c.stroke(); } }
  });
  c.restore(); c.globalAlpha = 1;
}
function drwFrame(g) { const c = cx.dr; c.clearRect(0, 0, box.w, box.h); if (DRW.key !== cfg.symbol) drwLoad(); drawCompare(g); drawShapes(g); if (DRW.sel !== DRW.ls || DRW.shapes.length !== DRW.ln || DRW.tool !== DRW.lt) { DRW.ls = DRW.sel; DRW.ln = DRW.shapes.length; DRW.lt = DRW.tool; drwSync(); } }
