/* ===== Tampilan: Daftar Pantau, Jelajah, dan chart layar penuh ===== */
const symFor = s => { if (/^pyth:/.test(s)) return s; const k = norm(s).replace(/^FRX|^CRY/, ''); if (cfg.provider === 'deriv') return s; if (cfg.provider === 'relay') return { OTCNDX: 'US100', OTCSPC: 'US500', OTCDJI: 'US30', OTCGDAXI: 'GER40', OTCFTSE: 'UK100' }[k] || k; return /^[A-Z]{6}$/.test(k) ? tdName(k) : k; };
function setView(v) {
  document.body.dataset.view = v; Sheet.close(); if (typeof drwTool === 'function' && v !== 'market') drwTool('cursor');
  $$('.bnav [data-view]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.view === (v === 'news' ? 'news' : 'watch'))));
  if (v === 'news') { wlOpen(); newsOpen(); paOpen(); exCardsBuild(); } else { newsClose(); clearInterval(PA.tmr); }
  if (v === 'watch') wlOpen(); else if (v === 'market') wlClose();
  if (v === 'market') { renderChartBar(); requestAnimationFrame(() => { resize(); S.dirty = true; }); } else window.scrollTo(0, 0);
  renderMini();
}
function openSymbol(s) { cfg.symbol = symFor(s); save(); renderPicker(); load(); setView('market'); }
function renderChartBar() { bind('symbol.short', baseKey(cfg.symbol).replace(/^OTC_/, '')); const L = { '1m': '1m', '5m': '5m', '15m': '15m', '1h': '1H', '4h': '4H', '1d': '1D' }; $$('[data-tf-label]').forEach(e => { e.textContent = L[cfg.tf] || cfg.tf; }); }
function renderBrief(A, sg, d, r) {
  bind('brief.bias', `${A.label} ${d > 0 ? '+' : ''}${(d * 100).toFixed(0)}`); setDir('brief.bias', d);
  bind('brief.state', `${PILL[sg.state] || sg.state}${sg.side === 'buy' ? ' BUY' : sg.side === 'sell' ? ' SELL' : ''}`);
  bind('brief.plan', r ? `Entry ${r.mode === 'estimasi' ? '≈ ' : ''}${fmt(r.entry)}, SL ${r.slPips.toFixed(0)} pips, TP1 ${fmt(r.tp1.p)}, R:R 1:${r.rr.toFixed(1)}` : (sg.short || ''));
}
function renderMini() {
  const el = $('#mini'); if (!el) return; const v = document.body.dataset.view, k = norm(cfg.symbol || '').replace(/^FRX|^CRY/, ''), d = [...WL.data.values()].find(x => norm(baseKey(x.s)) === k);
  el.hidden = v === 'market' || !k; if (el.hidden) return; const last = d && d.last > 0 ? d.last : liveP(), ch = d && d.ref > 0 ? (last / d.ref - 1) * 100 : NaN, dir = ch > 0 ? 'up' : ch < 0 ? 'down' : 'flat';
  el.innerHTML = `${symIcon(d ? d.s : cfg.symbol)}<span class="mini__n"><b>${esc(k)}</b><small data-dir="${dir}">${last > 0 ? fmt(last, digitsOf(last)) : '-'}${Number.isFinite(ch) ? `  ${ch >= 0 ? '+' : ''}${ch.toFixed(2)}% hari ini` : ''}</small></span><i aria-hidden="true">⌃</i>`;
}
function initChartUi() {
  initSheets();
  $('#btn-back').onclick = () => setView('watch'); $('#mini').onclick = () => setView('market'); $('#btn-draw').onclick = () => { Sheet.open('sheet-draw'); drawSheetRender(); };
  $('#btn-layers').onclick = () => Sheet.open('sheet-layers'); $('#btn-cmp').onclick = () => { Sheet.open('sheet-compare'); cmpSheetRender(); }; $('#btn-pred').onclick = () => Sheet.open('sheet-predict'); $('#btn-interval').onclick = () => Sheet.open('sheet-interval');
  $('#btn-change-sym').onclick = () => { Sheet.close(); $('#symbol-btn').click(); };
  $('#btn-analysis').onclick = $('#cv-brief').onclick = () => Sheet.open('sheet-analysis'); $('#settings-open').onclick = () => { Sheet.close(); $('#btn-settings').click(); };
  $('#btn-undo').onclick = () => { drwUndo(); S.dirty = true; drwSync(); }; $('#btn-trash').onclick = () => { if (DRW.shapes.length && window.confirm('Hapus semua gambar pada simbol ini?')) { drwClear(); S.dirty = true; drwSync(); } };
  $('#cv-hint [data-act="cancel"]').onclick = () => drwTool('cursor');
  $('#cv-sel').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; if (b.dataset.act === 'del') drwDel(); else if (b.dataset.act === 'color') drwColor(); else DRW.sel = -1; S.dirty = true; drwSync(); });
  $('#tf').addEventListener('click', e => { if (e.target.closest('[data-tf]')) setTimeout(() => { renderChartBar(); Sheet.close(); cmpReload(); }, 60); });
  $('#cmp-chips').addEventListener('click', e => { const v = e.target.closest('[data-cv]'), x = e.target.closest('[data-cx]'); if (v) { const it = CMP.list.find(i => i.s === v.dataset.cv); if (it) { it.vis = !it.vis; cmpChips(); S.dirty = true; } } else if (x) cmpRemove(x.dataset.cx); });
  const ch = $('#chart'); ['down', 'move', 'up'].forEach(ph => ch.addEventListener(`pointer${ph}`, e => { if (drwPointer(e, ph)) { e.stopImmediatePropagation(); e.preventDefault(); if (ph === 'down') try { ch.setPointerCapture(e.pointerId); } catch { /* pointer sintetis */ } S.hud = true; } }, true));
  document.addEventListener('keydown', e => { if (document.body.dataset.view !== 'market' || !$('#symbol-list').hidden) return; if (e.key === 'Escape' && !Sheet.cur) { if (DRW.cur) DRW.cur = null; else if (DRW.tool !== 'cursor') drwTool('cursor'); else setView('watch'); } else if ((e.key === 'Delete' || e.key === 'Backspace') && DRW.sel >= 0 && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { drwDel(); drwSync(); } else if ((e.ctrlKey || e.metaKey) && e.key === 'z') { drwUndo(); drwSync(); } }, true);
  $('#symbol-list').addEventListener('click', () => setTimeout(renderChartBar, 300)); initHorizon(); initChartGestures(); renderChartBar(); drwSync();
}
/* Jarak proyeksi: slider, tombol +/-, dan pilihan cepat; setiap perubahan langsung memperbarui proyeksi lewat event input bawaan */
function horizonText() {
  const r = $('#cfg-horizon'); if (!r) return; const H = +r.value, m = Math.round((H * (TF[cfg.tf] || 6e4)) / 6e4), t = m >= 1440 ? `${(m / 1440).toFixed(1)} hari` : m >= 60 ? `${Math.floor(m / 60)} jam${m % 60 ? ` ${m % 60} mnt` : ''}` : `${m} mnt`;
  bind('cfg.horizonTime', `(sekitar ${t})`); bind('cfg.horizonNote', `Garis median dan rentang probabilitas dihitung untuk ${H} candle ${TFN[cfg.tf]} ke depan, dan langsung diperbarui saat Anda mengubahnya.`);
}
function initHorizon() {
  const r = $('#cfg-horizon'); if (!r) return; const set = v => { r.value = clamp(Math.round(v), +r.min, +r.max); r.dispatchEvent(new Event('input', { bubbles: true })); horizonText(); };
  $$('[data-hz]').forEach(b => b.addEventListener('click', () => set(+r.value + +b.dataset.hz))); $$('[data-hzp]').forEach(b => b.addEventListener('click', () => set(+b.dataset.hzp)));
  r.addEventListener('input', horizonText); $('#tf').addEventListener('click', () => setTimeout(horizonText, 80)); horizonText();
}
/* Gestur chart: geser bebas ke segala arah, cubit untuk zoom, seret sumbu harga untuk skala vertikal, momentum, ketuk dua kali untuk reset */
function initChartGestures() {
  const ch = $('#chart'), P = new Map(); let g0 = null, vel = 0, raf = 0, lastMv = null;
  const maxOff = () => Math.max(0, S.candles.length - 20), stop = () => { cancelAnimationFrame(raf); vel = 0; };
  ch.addEventListener('pointerdown', e => {
    if (e.target.closest('button, .chart__notice, .chart__error')) return; stop(); P.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { ch.setPointerCapture(e.pointerId); } catch { /* pointer sintetis */ }
    const gm = geom(), rx = e.clientX - ch.getBoundingClientRect().left;
    if (P.size === 1) { g0 = { x: e.clientX, y: e.clientY, off: S.view.off, vy: S.view.vy, vs: S.view.vs, axis: rx > box.w - PAD.r, ph: gm.ph, bw: gm.bw }; lastMv = { x: e.clientX, t: performance.now() }; }
    else if (P.size === 2) { const [a, b] = [...P.values()]; g0 = { pinch: true, d: Math.hypot(a.x - b.x, a.y - b.y) || 1, bars: S.view.bars }; }
    e.stopImmediatePropagation();
  }, true);
  ch.addEventListener('pointermove', e => {
    const p = P.get(e.pointerId); if (!p || !g0) return; p.x = e.clientX; p.y = e.clientY;
    if (g0.pinch) { if (P.size >= 2) { const [a, b] = [...P.values()]; S.view.bars = clamp(g0.bars * (g0.d / (Math.hypot(a.x - b.x, a.y - b.y) || 1)), 15, Math.max(30, S.candles.length)); } }
    else if (g0.axis) S.view.vs = clamp(g0.vs * Math.exp((g0.y - e.clientY) / 160), 0.15, 8);
    else {
      const dx = e.clientX - g0.x, dy = e.clientY - g0.y; S.view.off = clamp(g0.off + dx / g0.bw, 0, maxOff()); if (Math.abs(dy) > 6) S.view.vy = g0.vy + (dy - Math.sign(dy) * 6) / g0.ph;
      const now = performance.now(), dt = Math.max(1, now - lastMv.t); vel = 0.8 * vel + 0.2 * (((e.clientX - lastMv.x) / g0.bw) / dt); lastMv = { x: e.clientX, t: now };
    }
    S.dirty = true; S.hud = true; e.stopImmediatePropagation();
  }, true);
  const end = e => {
    if (!P.has(e.pointerId)) return; P.delete(e.pointerId); const pan = g0 && !g0.pinch && !g0.axis; if (!P.size) g0 = null;
    if (pan && Math.abs(vel) > 0.01) { let t0 = performance.now(); const step = t => { const dt = t - t0; t0 = t; S.view.off = clamp(S.view.off + vel * dt, 0, maxOff()); vel *= Math.pow(0.9, dt / 16); S.dirty = true; if (Math.abs(vel) > 0.004 && S.view.off > 0 && S.view.off < maxOff()) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
    e.stopImmediatePropagation();
  };
  ch.addEventListener('pointerup', end, true); ch.addEventListener('pointercancel', end, true);
  ch.addEventListener('dblclick', () => { S.view.vy = 0; S.view.vs = 1; S.view.off = 0; S.dirty = true; });
  $$('[data-zoom="fit"], [data-zoom="reset"]').forEach(b => b.addEventListener('click', () => { S.view.vy = 0; S.view.vs = 1; S.dirty = true; }));
}

/* ===== Jelajah: sub-halaman, kartu pasar, kalender, dan aliran berita ===== */
const DAYN = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], MONN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const EX = { cat: 'fx' };
function exSub(name) {
  $('#news').dataset.sub = name; $$('.ex-tabs [data-sub]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.sub === name)));
  if (name === 'globe') requestAnimationFrame(() => window.dispatchEvent(new Event('resize'))); if (name === 'analisa') paOpen();
}
function exCardsBuild() {
  const box = $('#ex-cards'); if (!box) return;
  box.innerHTML = wlList().filter(i => i.c === EX.cat).map(i => `<article class="xc" data-s="${esc(i.s)}" tabindex="0" role="button" aria-label="Buka chart ${esc(baseKey(i.s))}"><header>${symIcon(i.s)}<b>${esc(baseKey(i.s))}</b></header><output class="xc-p">-</output><span class="xc-c" data-dir="flat">-</span><svg class="xc-s" viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true"><path class="xa" d=""/><path class="xl" d=""/></svg></article>`).join('');
  for (const d of WL.data.values()) wlPaint(d);
}
function exCardPaint(d, ch, dir, sp) {
  const c = document.querySelector(`.xc[data-s="${CSS.escape(d.s)}"]`); if (!c) return; const dg = digitsOf(d.last);
  c.querySelector('.xc-p').textContent = d.last > 0 ? fmt(d.last, dg) : '-'; const e = c.querySelector('.xc-c'); e.textContent = Number.isFinite(ch) ? `${ch >= 0 ? '+' : ''}${ch.toFixed(2)}% hari ini` : '-'; e.dataset.dir = dir; c.dataset.dir = dir;
  if (sp.length > 2) { const mn = Math.min(...sp), mx = Math.max(...sp), rg = mx - mn || 1, pts = sp.map((v, i) => `${((i * 120) / (sp.length - 1)).toFixed(1)} ${(40 - ((v - mn) / rg) * 34).toFixed(1)}`), l = `M${pts.join(' L')}`; c.querySelector('.xl').setAttribute('d', l); c.querySelector('.xa').setAttribute('d', `${l} L120 44 L0 44 Z`); }
}
function newsRow(a) {
  const c = a.cl || classify(a.title), d = new Date(a.t), chips = [c.imp === 'High' ? '<span class="chip chip--hi">High Impact</span>' : c.imp === 'Med' ? '<span class="chip chip--md">Dampak sedang</span>' : '', c.top ? `<span class="chip chip--${c.top.v > 0 ? 'up' : 'dn'}">${ASSET[c.top.k]} ${c.top.v > 0 ? '▲ Bullish' : '▼ Bearish'}</span>` : ''].join('');
  return `<li><small class="nmeta">${hh(a.t)} · ${d.getDate()} ${MON3[d.getMonth()]} · ${esc(a.dom)} · ${ago(a.t)}</small><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.title)}</a><span class="nchips">${a.cs.map(x => `<span class="badge badge--usd">${flag(x)} ${x}</span>`).join('')}${chips}</span></li>`;
}
const dayHead = t => { const d = new Date(t); return `${DAYN[d.getDay()]}, ${d.getDate()} ${MONN[d.getMonth()]}`; };
function renderCal() {
  const ul = $('#cal'); if (!ul) return; const now = Date.now(), list = NEWS.cal.filter(e => e.t >= now - 36e5).slice(0, 80); let day = '';
  ul.innerHTML = list.length ? list.map(e => {
    const dh = dayHead(e.t), head = dh !== day ? (day = dh, `<li class="ev-day">${dh}</li>`) : '', soon = e.t - now < 36e5 && e.t - now > -18e5;
    return `${head}<li class="ev" data-imp="${e.imp}"><div class="ev__l"><span class="tbadge${soon ? ' soon' : ''}">${hh(e.t)}</span><span class="flag" title="${esc(e.cur)}">${CUR_FLAG[e.cur] || esc(e.cur)}</span><i class="bars" data-n="${e.imp === 'High' ? 3 : 2}" aria-label="Dampak ${e.imp === 'High' ? 'tinggi' : 'sedang'}"></i></div><div class="ev__r"><b>${esc(e.title)}</b><dl><div><dt>Aktual</dt><dd class="${soon ? 'soon' : ''}">${e.act ? esc(e.act) : soon ? (e.t > now ? 'Segera' : 'Dirilis') : ''}</dd></div><div><dt>Proyeksi</dt><dd>${e.fc ? esc(e.fc) : ''}</dd></div><div><dt>Sebelumnya</dt><dd>${e.pv ? esc(e.pv) : ''}</dd></div></dl></div></li>`;
  }).join('') : `<li class="ev-empty">${NEWS.err2 ? `Kalender tidak bisa dimuat: ${esc(NEWS.err2)}` : NEWS.t2 ? 'Tidak ada event berdampak sedang atau tinggi dalam 8 hari ke depan.' : 'Memuat kalender...'}</li>`;
}
function initExplore() {
  $('.ex-tabs').addEventListener('click', e => { const b = e.target.closest('[data-sub]'); if (b) exSub(b.dataset.sub); });
  $('#ex-chips').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; EX.cat = b.dataset.cat; $$('#ex-chips [data-cat]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); exCardsBuild(); });
  const open = e => { const c = e.target.closest('.xc'); if (c && (e.type === 'click' || e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openSymbol(c.dataset.s); } }; $('#ex-cards').addEventListener('click', open); $('#ex-cards').addEventListener('keydown', open);
  exSub('berita');
}
