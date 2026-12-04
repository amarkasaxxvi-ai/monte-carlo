/* ===== NEWS: kalender ekonomi, berita geopolitik, globe 3D, skenario pasangan USD. Tanpa data usang: berita lebih dari 24 jam dibuang, sumber gagal ditampilkan apa adanya. ===== */
const CTRY = `US|United States|39.8|-98.6|america,american,washington,white house,trump
CA|Canada|56.1|-106.3|canadian,ottawa
MX|Mexico|23.6|-102.5|mexican
CU|Cuba|21.5|-77.8|cuban,havana
BR|Brazil|-14.2|-51.9|brazilian,brasilia
AR|Argentina|-38.4|-63.6|argentine,milei
CL|Chile|-35.7|-71.5|chilean
CO|Colombia|4.6|-74.1|colombian,bogota
PE|Peru|-9.2|-75|peruvian,lima
VE|Venezuela|6.4|-66.6|venezuelan,maduro,caracas
EC|Ecuador|-1.8|-78.2|ecuadorian
GB|United Kingdom|54|-2|britain,british,england,london,starmer,bank of england
IE|Ireland|53.4|-8.2|irish,dublin
FR|France|46.2|2.2|french,paris,macron
DE|Germany|51.2|10.5|german,berlin,bundesbank
IT|Italy|41.9|12.6|italian,rome,meloni
ES|Spain|40.5|-3.7|spanish,madrid
PT|Portugal|39.4|-8.2|portuguese,lisbon
NL|Netherlands|52.1|5.3|dutch,amsterdam
BE|Belgium|50.5|4.5|belgian
CH|Switzerland|46.8|8.2|swiss
AT|Austria|47.5|14.5|austrian,vienna
PL|Poland|51.9|19.1|polish,warsaw
UA|Ukraine|48.4|31.2|ukrainian,kyiv,kiev,zelensky
RU|Russia|61.5|105.3|russian,moscow,putin,kremlin
BY|Belarus|53.7|27.9|belarusian,minsk
TR|Turkey|38.9|35.2|turkish,ankara,erdogan,istanbul
GR|Greece|39.1|21.8|greek,athens
SE|Sweden|60.1|18.6|swedish,stockholm
NO|Norway|60.5|8.5|norwegian,oslo
FI|Finland|61.9|25.7|finnish,helsinki
DK|Denmark|56.3|9.5|danish,copenhagen
IS|Iceland|64.9|-19|icelandic
HU|Hungary|47.2|19.5|hungarian,budapest
RO|Romania|45.9|25|romanian
RS|Serbia|44|21|serbian,belgrade
CZ|Czech Republic|49.8|15.5|czech,prague
SK|Slovakia|48.7|19.7|slovak
BG|Bulgaria|42.7|25.5|bulgarian
HR|Croatia|45.1|15.2|croatian
GE|Georgia|42.3|43.4|georgian,tbilisi
AM|Armenia|40.1|45|armenian,yerevan
AZ|Azerbaijan|40.1|47.6|azerbaijani,baku
IL|Israel|31|34.9|israeli,tel aviv,jerusalem,netanyahu
PS|Palestine|31.9|35.2|palestinian,gaza,west bank,hamas
LB|Lebanon|33.9|35.9|lebanese,hezbollah,beirut
SY|Syria|34.8|39|syrian,damascus
IQ|Iraq|33.2|43.7|iraqi,baghdad
IR|Iran|32.4|53.7|iranian,tehran
SA|Saudi Arabia|23.9|45.1|saudi,riyadh,aramco
AE|United Arab Emirates|23.4|53.8|emirati,dubai,abu dhabi
QA|Qatar|25.4|51.2|qatari,doha
KW|Kuwait|29.3|47.5|kuwaiti
OM|Oman|21.5|55.9|omani
BH|Bahrain|26|50.5|bahraini
YE|Yemen|15.6|48.5|yemeni,houthi,houthis
JO|Jordan|30.6|36.2|jordanian,amman
EG|Egypt|26.8|30.8|egyptian,cairo
LY|Libya|26.3|17.2|libyan,tripoli
DZ|Algeria|28|1.7|algerian,algiers
MA|Morocco|31.8|-7.1|moroccan,rabat
TN|Tunisia|33.9|9.5|tunisian,tunis
SD|Sudan|12.9|30.2|sudanese,khartoum
SS|South Sudan|6.9|31.3|south sudanese,juba
ET|Ethiopia|9.1|40.5|ethiopian,addis ababa
SO|Somalia|5.2|46.2|somali,mogadishu
KE|Kenya|-0|37.9|kenyan,nairobi
NG|Nigeria|9.1|8.7|nigerian,abuja,lagos
GH|Ghana|7.9|-1|ghanaian,accra
SN|Senegal|14.5|-14.5|senegalese,dakar
ML|Mali|17.6|-4|malian,bamako
NE|Niger|17.6|8.1|nigerien,niamey
BF|Burkina Faso|12.2|-1.6|burkinabe
CD|DR Congo|-4|21.8|congolese,kinshasa
ZA|South Africa|-30.6|22.9|south african,pretoria,johannesburg
AO|Angola|-11.2|17.9|angolan,luanda
TZ|Tanzania|-6.4|34.9|tanzanian
UG|Uganda|1.4|32.3|ugandan,kampala
ZW|Zimbabwe|-19|29.2|zimbabwean,harare
CN|China|35.9|104.2|chinese,beijing,xi jinping,pboc,yuan,shanghai
HK|Hong Kong|22.3|114.2|hong kong
TW|Taiwan|23.7|121|taiwanese,taipei
JP|Japan|36.2|138.3|japanese,tokyo,bank of japan,yen
KR|South Korea|35.9|127.8|south korean,seoul
KP|North Korea|40.3|127.5|north korean,pyongyang,kim jong
IN|India|20.6|79|indian,new delhi,modi,mumbai,rupee
PK|Pakistan|30.4|69.3|pakistani,islamabad
BD|Bangladesh|23.7|90.4|bangladeshi,dhaka
AF|Afghanistan|33.9|67.7|afghan,taliban,kabul
LK|Sri Lanka|7.9|80.8|sri lankan,colombo
NP|Nepal|28.4|84.1|nepali,kathmandu
MM|Myanmar|21.9|96|burmese,burma
TH|Thailand|15.9|101|thai,bangkok
VN|Vietnam|14.1|108.3|vietnamese,hanoi
KH|Cambodia|12.6|105|cambodian
MY|Malaysia|4.2|102|malaysian,kuala lumpur
SG|Singapore|1.35|103.8|singaporean
ID|Indonesia|-0.8|113.9|indonesian,jakarta,prabowo,bank indonesia,rupiah
PH|Philippines|12.9|121.8|philippine,filipino,manila
KZ|Kazakhstan|48|66.9|kazakh,astana
UZ|Uzbekistan|41.4|64.6|uzbek
MN|Mongolia|46.9|103.8|mongolian
AU|Australia|-25.3|133.8|australian,canberra,sydney,reserve bank of australia
NZ|New Zealand|-40.9|174.9|kiwi,wellington,rbnz
PG|Papua New Guinea|-6.3|144|papua new guinean
CR|Costa Rica|9.7|-83.8|costa rican
PA|Panama|8.5|-80.8|panamanian,panama canal
GT|Guatemala|15.8|-90.2|guatemalan
HN|Honduras|15.2|-86.2|honduran
SV|El Salvador|13.8|-88.9|salvadoran,bukele
BO|Bolivia|-16.3|-63.6|bolivian
PY|Paraguay|-23.4|-58.4|paraguayan
UY|Uruguay|-32.5|-55.8|uruguayan
HT|Haiti|18.9|-72.3|haitian`.split('\n').map(l => { const p = l.split('|'); return { c: p[0], n: p[1], lat: +p[2], lon: +p[3], al: (p[4] || '').split(',').filter(Boolean) }; });
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const CMATCH = CTRY.map(x => ({ c: x.c, re: new RegExp(`\\b(${[x.n, ...x.al].filter(s => s.length >= 4).map(s => reEsc(s.toLowerCase())).join('|')})\\b`) }));
const CCAPS = { US: /\bUSA?\b|\bU\.S\./, GB: /\bUK\b|\bU\.K\./, AE: /\bUAE\b/ };
const detect = title => { const lo = title.toLowerCase(), out = []; for (const m of CMATCH) { if (m.re.test(lo) || (CCAPS[m.c] && CCAPS[m.c].test(title))) out.push(m.c); if (out.length >= 3) break; } return out; };
const heat = t => (/\b(war|strike|strikes|missile|missiles|attack|attacks|killed|invasion|troops|bomb|bombing|clashes|shelling|drone|drones|ceasefire|hostage|hostages|coup)\b/i.test(t) ? 'war' : /\b(sanction|sanctions|tariff|tariffs|inflation|rate|rates|central bank|oil|opec|economy|recession|trade|gdp|jobs|fed|ecb|dollar|yuan|yen|gold)\b/i.test(t) ? 'econ' : 'pol');
const NEWS = { items: [], cal: [], t1: 0, t2: 0, err1: '', err2: '', sel: null, byC: new Map() };
const G = { S: 260, lon: 80, lat: 18, vlon: 0.006, drag: null, tgt: null, run: false, last: 0, w: 0, h: 0, land: [], cv: null, cx: null, nodes: [] };
const ago = ms => { const s = Math.max(0, Math.floor((Date.now() - ms) / 1000)); return s < 90 ? `${s} dtk lalu` : s < 5400 ? `${Math.round(s / 60)} mnt lalu` : `${Math.round(s / 3600)} jam lalu`; };
const fmtDur = ms => { const s = Math.abs(Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60); return d ? `${d} hari ${h} jam` : h ? `${h} jam ${m} mnt` : `${m} mnt ${String(s % 60).padStart(2, '0')} dtk`; };
const flag = c => String.fromCodePoint(...[...c].map(ch => 127397 + ch.charCodeAt(0)));
const dayLabel = t => new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(t)).replace(':', '.');
async function getOne(url) {
  const ac = new AbortController(), to = setTimeout(() => ac.abort(), 9000);
  try { const r = await fetch(url, { signal: ac.signal, cache: 'no-store' }); if (!r.ok) throw new Error(`HTTP ${r.status}`); const tx = await r.text(); try { return JSON.parse(tx); } catch { throw new Error('bukan JSON'); } } finally { clearTimeout(to); }
}
async function firstOk(list, diag) {
  for (const [n, u] of list) { try { const j = await getOne(u); diag.push({ n, ok: true }); return j; } catch (e) { diag.push({ n, ok: false, e: e.name === 'AbortError' ? 'timeout' : e.message === 'Failed to fetch' ? 'diblokir CORS atau jaringan' : e.message }); } }
  return null;
}
const nyToUtc = (y, mo, d, h, m) => { let t = Date.UTC(y, mo - 1, d, 12, m); const nn = nyp(t); return t - (nn.h * 60 + nn.mi - (h * 60 + m)) * 6e4; };
function fallbackCal() {
  const now = Date.now(), out = [], b = nyp(now);
  for (let k = 0; k < 4; k++) { const mo = ((b.mo - 1 + k) % 12) + 1, y = b.y + Math.floor((b.mo - 1 + k) / 12); let d = 1; while (new Date(Date.UTC(y, mo - 1, d)).getUTCDay() !== 5) d++; out.push({ title: 'Non-Farm Employment Change', cur: 'USD', t: nyToUtc(y, mo, d, 8, 30), imp: 'High', fc: '', pv: '', fb: true }); }
  out.push({ title: 'FOMC Statement', cur: 'USD', t: nyToUtc(2026, 12, 9, 14, 0), imp: 'High', fc: '', pv: '', fb: true });
  return out.filter(e => e.t >= now - 36e5 * 2 && e.t <= now + 40 * 864e5);
}
/* ===== Sentimen dan dampak: klasifikasi kata kunci deterministik untuk USD, emas, indeks, kripto, minyak ===== */
const KW = [
  [/\b(rate hikes?|hike[sd]?|hawkish|higher for longer|inflation (?:rises|accelerates|surges|hotter|sticky|persists)|hot(?:ter)? (?:cpi|inflation)|strong (?:jobs|payrolls|nfp)|payrolls (?:beat|top|surge)|yields? (?:surge|jump|climb|rise)|dollar (?:rallies|jumps|surges|gains|firms|climbs)|strong dollar|stay higher)\b/i, { USD: 1, XAU: -0.6, IDX: -0.5, BTC: -0.4 }],
  [/\b(rate cuts?|cuts? rates?|dovish|easing|inflation (?:cools|slows|eases|falls|softens)|cool(?:er|ing) (?:cpi|inflation)|weak (?:jobs|payrolls|nfp)|payrolls (?:miss|fall|slump)|unemployment (?:rises|jumps)|yields? (?:fall|drop|slide|tumble)|dollar (?:slides|falls|drops|weakens|slumps)|weak dollar|recession fears?)\b/i, { USD: -1, XAU: 0.6, IDX: 0.5, BTC: 0.4 }],
  [/\b(war|missile|strikes?|attacks?|invasion|escalat\w+|tensions?|conflict|sanctions?|crisis|default|bank run|turmoil|panic|sell-?off|plunge[sd]?|tumble[sd]?|crash(?:es)?|drone)\b/i, { USD: 0.4, XAU: 0.8, IDX: -0.8, BTC: -0.5, OIL: 0.4 }],
  [/\b(ceasefire|peace deal|truce|rally|rallies|record high|surge[sd]?|soar[sd]?|beat[s]? expectations|upgrade[sd]?|stimulus|deal reached|optimis\w+|rebound[sd]?)\b/i, { USD: -0.2, XAU: -0.4, IDX: 0.7, BTC: 0.5 }],
  [/\bgold (?:rallies|jumps|surges|hits record|climbs|rises|record)|safe[- ]haven|central banks? (?:buy|buying) gold\b/i, { XAU: 1 }],
  [/\bgold (?:falls|drops|slides|slumps|tumbles|retreats)\b/i, { XAU: -1 }],
  [/\b(bitcoin|crypto|ether(?:eum)?) (?:surges|jumps|rallies|hits record|climbs|rises)|etf inflows?\b/i, { BTC: 1 }],
  [/\b(bitcoin|crypto|ether(?:eum)?) (?:falls|drops|plunges|slides|tumbles|crash\w*)|exchange hack|etf outflows?|crypto ban\b/i, { BTC: -1 }],
  [/\boil (?:jumps|surges|climbs|rallies|rises)|opec (?:cuts?|output cut)|supply disruption|hormuz|pipeline attack\b/i, { OIL: 1 }],
  [/\boil (?:falls|drops|slides|tumbles|slumps)|opec raises?|demand fears?|oil glut\b/i, { OIL: -1 }],
];
const HI = /\b(fomc|federal reserve|fed\b|powell|non-?farm|payrolls|nfp|\bcpi\b|\bppi\b|inflation|rate (?:decision|hike|cut)|central bank|ecb|boj|boe|tariffs?|sanctions?|war|missile|invasion|ceasefire|opec|default|bank run|crisis)\b/i, MED = /\b(gdp|jobs|unemployment|retail sales|pmi|earnings|treasury|yields?|oil|gold|bitcoin|crypto|dollar|euro|yen|stocks?|markets?|economy|trade|election)\b/i;
const ASSET = { USD: 'USD', XAU: 'Emas', IDX: 'Indeks', BTC: 'Kripto', OIL: 'Minyak' };
function classify(title) {
  const sent = { USD: 0, XAU: 0, IDX: 0, BTC: 0, OIL: 0 }; for (const [re, eff] of KW) if (re.test(title)) for (const k in eff) sent[k] += eff[k];
  for (const k in sent) sent[k] = clamp(sent[k], -1, 1);
  const imp = HI.test(title) ? 'High' : MED.test(title) ? 'Med' : 'Low', top = Object.entries(sent).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0];
  return { sent, imp, top: Math.abs(top[1]) >= 0.35 ? { k: top[0], v: top[1] } : null, rel: imp !== 'Low' || !!top && Math.abs(top[1]) >= 0.35 };
}
const NEWS_CACHE = 'lumen.news.v2', CAL_CACHE = 'lumen.cal.v2';
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } }, lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* penyimpanan penuh */ } };
const tzAbbr = () => { try { return new Intl.DateTimeFormat('id-ID', { timeZoneName: 'short' }).formatToParts(new Date()).find(p => p.type === 'timeZoneName').value; } catch { return 'waktu setempat'; } };
async function fetchHeadlines() {
  const diag = [], now = Date.now(), raw = [], seenU = new Set(), fresh = () => raw.filter(a => now - a.t <= 864e5).length;
  const push = (arr, src) => { let n = 0; for (const a of arr) if (a.title && a.url && Number.isFinite(a.t) && !seenU.has(a.url)) { seenU.add(a.url); raw.push({ title: a.title, url: a.url, dom: a.dom || src, t: a.t }); n++; } return n; };
  const srv = await firstOk([['Server Athanora', `/api/feed?k=news&_=${Math.floor(now / 60000)}`]], diag);
  if (srv && srv.ok && Array.isArray(srv.items)) { const n = push(srv.items, 'server'), bad = (srv.tried || []).filter(x => !x.ok).length; diag[diag.length - 1].e = `${n} artikel${srv.cache && srv.cache !== 'live' ? `, cache ${srv.cache}` : ''}${bad ? `, ${bad} sumber server gagal` : ''}`; }
  else if (srv && srv.ok === false) { diag[diag.length - 1].ok = false; diag[diag.length - 1].e = srv.error || 'server tanpa data'; }
  if (fresh() < 25) {
    const qs = `query=${encodeURIComponent('(war OR conflict OR sanctions OR tariff OR "central bank" OR inflation OR oil OR OPEC OR ceasefire OR missile OR recession OR "interest rate" OR gold OR bitcoin OR economy) sourcelang:english')}&mode=artlist&maxrecords=200&format=json&sort=datedesc&timespan=24h&_=${Math.floor(now / 60000)}`;
    const g = await firstOk([['GDELT via Vercel', `/api/gdelt/api/v2/doc/doc?${qs}`], ['GDELT langsung', `https://api.gdeltproject.org/api/v2/doc/doc?${qs}`]], diag);
    if (g) push((g.articles || []).map(a => { const m = /^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/.exec(a.seendate || ''); return m ? { title: a.title, url: a.url, dom: a.domain, t: Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) } : {}; }), 'gdelt');
  }
  if (fresh() < 25) {
    const feeds = [['CNBC', 'https://www.cnbc.com/id/100003114/device/rss/rss.html'], ['CNBC Finance', 'https://www.cnbc.com/id/10000664/device/rss/rss.html'], ['Reuters', 'https://news.google.com/rss/search?q=site:reuters.com+when:1d&hl=en-US&gl=US&ceid=US:en'], ['BBC', 'https://feeds.bbci.co.uk/news/world/rss.xml']];
    const rs = await Promise.all(feeds.map(([n, u]) => firstOk([[`${n} via rss2json`, `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(u)}`]], diag)));
    rs.forEach((j, i) => { if (j && j.status === 'ok') push((j.items || []).map(a => ({ title: dcode(a.title), url: a.link, dom: feeds[i][0].toLowerCase(), t: Date.parse(`${String(a.pubDate).replace(' ', 'T')}Z`) })), feeds[i][0]); });
  }
  if (fresh() < 25) { const rd = await firstOk([['Reddit r/worldnews', 'https://www.reddit.com/r/worldnews+geopolitics+economics/new.json?limit=100&raw_json=1']], diag); if (rd && rd.data) push((rd.data.children || []).map(x => x.data || {}).filter(d => !d.over_18 && !d.stickied).map(d => ({ title: d.title, url: d.url_overridden_by_dest || d.url, dom: d.domain, t: d.created_utc * 1000 })), 'reddit'); }
  let fromCache = false; if (fresh() < 5) { const c = lsGet(NEWS_CACHE); if (c && Array.isArray(c.items)) { push(c.items, 'cache'); fromCache = true; diag.push({ n: 'Cache perangkat', ok: true, e: 'dipakai karena sumber online gagal' }); } }
  NEWS.diag1 = diag; const seen = new Set();
  let items = raw.map(a => ({ ...a, title: String(a.title || '').trim() })).filter(a => a.title && /^https?:\/\//.test(a.url || '') && now - a.t <= 864e5 && a.t <= now + 3e5 && !seen.has(a.title.toLowerCase()) && seen.add(a.title.toLowerCase())).map(a => ({ ...a, cs: detect(a.title), hot: heat(a.title), cl: classify(a.title) })).sort((x, y) => y.t - x.t);
  const rel = items.filter(a => a.cl.rel || a.cs.length || a.hot); items = rel.length >= 20 ? rel : items;
  if (!items.length) throw new Error(diag.map(d => `${d.n}: ${d.ok ? 'kosong' : d.e}`).join('; '));
  if (!fromCache) lsSet(NEWS_CACHE, { t: now, items: items.slice(0, 150).map(({ title, url, dom, t }) => ({ title, url, dom, t })) });
  NEWS.items = items; NEWS.t1 = now; NEWS.err1 = ''; NEWS.cached = fromCache; indexNews();
}
const dcode = s => { const e = document.createElement('textarea'); e.innerHTML = String(s || ''); return e.value; };
async function fetchCal() {
  const diag = [], ts = Math.floor(Date.now() / 60000), now = Date.now(); let res = [], src = '';
  const sv = await firstOk([['Kalender server Athanora', `/api/feed?k=cal&_=${ts}`]], diag);
  if (sv && sv.ok && Array.isArray(sv.events) && sv.events.length) { res = sv.events; src = `server${sv.cache && sv.cache !== 'live' ? ` (cache ${sv.cache})` : ''}`; diag[diag.length - 1].e = `${res.length} rilis${src.includes('cache') ? `, ${src}` : ''}`; }
  else { if (sv && sv.ok === false) { diag[diag.length - 1].ok = false; diag[diag.length - 1].e = sv.error || 'server tanpa data'; } for (const wk of ['thisweek', 'nextweek']) { const a = await firstOk([[`Kalender ${wk} via Vercel`, `/api/cal/ff_calendar_${wk}.json?_=${ts}`], [`Kalender ${wk} langsung`, `https://nfs.faireconomy.media/ff_calendar_${wk}.json?_=${ts}`], [`Kalender ${wk} cadangan`, `https://cdn-nfs.faireconomy.media/ff_calendar_${wk}.json?_=${ts}`]], diag); if (Array.isArray(a)) res.push(...a); } }
  if (res.length) lsSet(CAL_CACHE, { t: now, events: res }); else { const c = lsGet(CAL_CACHE); if (c && Array.isArray(c.events) && now - c.t < 7 * 864e5) { res = c.events; diag.push({ n: 'Cache perangkat', ok: true, e: 'kalender tersimpan dipakai' }); } }
  NEWS.diag2 = diag;
  let cal = res.map(e => ({ title: String(e.title || ''), cur: String(e.country || ''), t: Date.parse(e.date), imp: e.impact, fc: e.forecast, pv: e.previous, act: e.actual })).filter(e => Number.isFinite(e.t) && e.t >= now - 36e5 * 2 && e.t <= now + 8 * 864e5 && /High|Medium/.test(e.imp));
  NEWS.fb = !res.length; if (NEWS.fb) cal = fallbackCal();
  NEWS.cal = cal.sort((x, y) => x.t - y.t); NEWS.t2 = now; NEWS.err2 = NEWS.fb ? `semua sumber kalender gagal (${diag.filter(d => !d.ok).map(d => `${d.n}: ${d.e}`).join('; ')}), memakai jadwal tetap NFP dan FOMC tanpa konsensus` : '';
}
function indexNews() { const m = new Map(); for (const it of NEWS.items) for (const c of it.cs) { const e = m.get(c) || { n: 0, newest: 0, war: 0, items: [] }; e.n++; e.newest = Math.max(e.newest, it.t); if (it.hot === 'war') e.war++; e.items.push(it); m.set(c, e); } NEWS.byC = m; }
const selItems = () => (NEWS.selHub ? HUBS.find(h => h.id === NEWS.selHub) && hubItems(HUBS.find(h => h.id === NEWS.selHub)) : NEWS.sel ? (NEWS.byC.get(NEWS.sel) || { items: [] }).items : NEWS.items) || [];
function renderHeads() { const ul = $('#heads'), list = selItems().slice(0, 40); ul.innerHTML = list.length ? list.map(newsRow).join('') : `<li>${NEWS.err1 ? `Berita tidak bisa dimuat: ${esc(NEWS.err1)}` : NEWS.t1 ? 'Tidak ada berita dalam 24 jam terakhir untuk filter ini.' : 'Memuat berita...'}</li>`; }
function renderStatus() {
  const d = a => (a || []).map(x => `${x.n}: ${x.ok ? (x.e || 'ok') : x.e}`).join('; ');
  bind('news.status', `Berita: ${NEWS.t1 ? `diperbarui ${ago(NEWS.t1)}, ${NEWS.items.length} artikel dalam 24 jam terakhir${NEWS.cached ? ' (dari cache perangkat)' : ''}` : NEWS.err1 ? `gagal (${NEWS.err1})` : 'memuat'}. Kalender: ${NEWS.t2 ? `diperbarui ${ago(NEWS.t2)}${NEWS.fb ? ', jadwal tetap (semua sumber gagal)' : ''}` : NEWS.err2 ? `gagal (${NEWS.err2})` : 'memuat'}. Semua jam memakai zona waktu perangkat (${tzAbbr()}).${NEWS.diag1 ? ` Sumber berita: ${d(NEWS.diag1)}.` : ''}${NEWS.diag2 && NEWS.fb ? ` Sumber kalender: ${d(NEWS.diag2)}.` : ''}`);
}
/* Skenario pasangan USD. Peluang USD menguat = Phi(beta * polaritas * z), z = (aktual - konsensus) / sigma tipikal. beta adalah prior model (belum dikalibrasi), peluang pra-rilis dianggap 50/50. */
const EVT = [[/non-?farm|\bnfp\b/i, 'NFP', 1, 75, 'K'], [/core cpi|\bcpi\b/i, 'CPI', 1, 0.1, '%'], [/\bppi\b/i, 'PPI', 1, 0.2, '%'], [/fomc|federal funds|interest rate decision|rate statement/i, 'FOMC', 1, 0, ''], [/unemployment rate|jobless claims|unemployment claims/i, 'Pengangguran', -1, 0.1, ''], [/retail sales/i, 'Penjualan ritel', 1, 0.5, '%'], [/\bgdp\b/i, 'GDP', 1, 0.4, '%'], [/\bpce\b/i, 'PCE', 1, 0.1, '%'], [/\bism\b|\bpmi\b/i, 'PMI', 1, 1.5, ''], [/jolts|\badp\b|employment change/i, 'Tenaga kerja', 1, 60, 'K'], [/powell|fed chair|speaks/i, 'Pidato Fed', 1, 0, '']];
const numOf = s => { const m = /(-?\d+(?:\.\d+)?)/.exec(String(s || '')); return m ? +m[1] : NaN; };
const USD_BETA = 0.55;
/* Momentum USD 24 jam dari instrumen aktif (candle H4), dinormalkan terhadap sebaran historisnya */
function usdMomentum() {
  const h4 = getH4(); if (h4.length < 60) return null; const s = String(cfg.symbol).replace(/^frx|^cry/, '').replace(/[^A-Za-z]/g, '').toUpperCase(), base = /^USD[A-Z]{3}$/.test(s), quote = /^[A-Z]{3}USD$/.test(s) || /^XAU|^XAG|^BTC|^ETH/.test(s);
  if (!base && !quote) return null; const r = []; for (let i = 6; i < h4.length; i++) r.push(Math.log(h4[i].c / h4[i - 6].c));
  return (base ? 1 : -1) * clamp(Math.log(h4[h4.length - 1].c / h4[h4.length - 7].c) / (std(r) || 1e-6), -3, 3);
}
/* Peluang USD menguat sebelum rilis = logistik dari faktor terukur: momentum USD, posisi COT mata uang pasangan, dan tilt konsensus terhadap sebelumnya. Bobot adalah prior model, belum dikalibrasi. */
function preUsd(e) {
  const t = EVT.find(x => x[0].test(e.title)) || [0, 'Rilis', 1, 0, ''], pol = t[2], sg = t[3], f = numOf(e.fc), pv = numOf(e.pv), fac = []; let lg = 0;
  const mom = usdMomentum(); if (mom !== null) { const x = mom * 0.3; lg += x; fac.push(`momentum USD 24 jam z ${mom.toFixed(2)} (${mom >= 0 ? 'USD menguat' : 'USD melemah'}) ${x >= 0 ? '+' : ''}${x.toFixed(2)}`); }
  const key = symKey(); if (S.cot && ['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD', 'USDCHF', 'NZDUSD'].includes(key)) { const usd = /^USD/.test(key) ? S.cot.dir : -S.cot.dir, x = usd * Math.min(1.5, Math.abs(S.cot.z) / 1.5 + 0.3) * 0.25; lg += x; fac.push(`posisi COT ${key} (${S.cot.date}) ${x >= 0 ? '+' : ''}${x.toFixed(2)}`); }
  if (sg && Number.isFinite(f) && Number.isFinite(pv)) { const x = pol * clamp((f - pv) / sg, -1.5, 1.5) * 0.2; lg += x; fac.push(`tilt konsensus ${f} vs sebelumnya ${pv} ${x >= 0 ? '+' : ''}${x.toFixed(2)}`); }
  const p = 1 / (1 + Math.exp(-lg)), c = Math.abs(p - 0.5); return { p, fac, conf: c < 0.04 ? 'rendah' : c < 0.09 ? 'sedang' : 'tinggi' };
}
function scnRows(e) {
  const t = EVT.find(x => x[0].test(e.title)) || [0, 'Rilis', 1, 0, ''], pol = t[2], sg = t[3], u = t[4], f = numOf(e.fc), hawk = t[1] === 'FOMC' || t[1] === 'Pidato Fed';
  const labs = hawk ? ['Dovish kuat', 'Dovish', 'Sesuai ekspektasi', 'Hawkish', 'Hawkish kuat'] : ['Jauh di bawah konsensus', 'Di bawah konsensus', 'Sesuai konsensus', 'Di atas konsensus', 'Jauh di atas konsensus'];
  return [-2, -1, 0, 1, 2].map((z, i) => { const p = cdf(USD_BETA * pol * z), th = sg && Number.isFinite(f) ? ` (${(f + z * sg).toFixed(u === 'K' ? 0 : 1)}${u})` : ''; return `<tr><td>${labs[i]}${th}</td><td>${(p * 100).toFixed(0)}%</td><td>${(p * 100).toFixed(0)}% / ${((1 - p) * 100).toFixed(0)}%</td><td>${((1 - p) * 100).toFixed(0)}% / ${(p * 100).toFixed(0)}%</td></tr>`; }).join('');
}
function scnLive(e, val) {
  const t = EVT.find(x => x[0].test(e.title)), f = numOf(e.fc), a = numOf(val); if (!t || !t[3] || !Number.isFinite(f) || !Number.isFinite(a)) return 'Isi nilai aktual untuk melihat skenario terdekat (butuh konsensus numerik).';
  const z = clamp((a - f) / t[3], -4, 4), p = cdf(USD_BETA * t[2] * z); return `z = ${z >= 0 ? '+' : ''}${z.toFixed(2)}: USD menguat ${(p * 100).toFixed(0)}%. Berawalan USD: BUY ${(p * 100).toFixed(0)}% / SELL ${((1 - p) * 100).toFixed(0)}%. Berakhiran USD: BUY ${((1 - p) * 100).toFixed(0)}% / SELL ${(p * 100).toFixed(0)}%.`;
}
function renderScn() {
  const box2 = $('#usd-scn'); if (!box2) return; const now = Date.now(), list = NEWS.cal.filter(e => e.cur === 'USD' && e.imp === 'High' && e.t >= now - 36e5).slice(0, 4);
  box2.innerHTML = list.length ? list.map((e, i) => {
    const pr = preUsd(e), pu = (pr.p * 100).toFixed(0), pd = (100 - pr.p * 100).toFixed(0), k = S.candles.find(c => c.t <= e.t && c.t + TF[cfg.tf] > e.t), rx = e.t < now && k && TF[cfg.tf] <= 9e5 ? `Reaksi harga ${esc(dispName(cfg.symbol))} sejak rilis: ${((liveP() - k.o) / pipOf(cfg.symbol, k.o)).toFixed(0)} pips.` : '';
    return `<div class="scn-card" data-i="${i}"><h3>${esc(e.title)}${e.fb ? ' <span class="badge badge--med">jadwal tetap</span>' : ''}</h3><p class="note">${dayLabel(e.t)}, ${e.t > now ? `dalam ${fmtDur(e.t - now)}` : `rilis ${fmtDur(now - e.t)} lalu`}${e.fc ? `. Konsensus ${esc(e.fc)}, sebelumnya ${esc(e.pv || '-')}` : ''}</p>
    <div class="pre"><div class="meter"><span style="width:${pu}%"></span></div><div class="meter-lab"><b>USD menguat ${pu}%</b><b>USD melemah ${pd}%</b></div>
    <div class="pairs"><div><strong>Berawalan USD</strong><small>USDJPY, USDCHF, USDCAD</small><i class="buy">BUY ${pu}%</i><i class="sell">SELL ${pd}%</i></div><div><strong>Berakhiran USD</strong><small>EURUSD, GBPUSD, AUDUSD, XAUUSD</small><i class="buy">BUY ${pd}%</i><i class="sell">SELL ${pu}%</i></div></div>
    <p class="note">Keyakinan pra-rilis ${pr.conf}. Faktor: ${pr.fac.length ? pr.fac.join('; ') : 'momentum dan COT belum tersedia untuk instrumen ini, hasilnya 50/50'}. Bobot model adalah prior, belum dikalibrasi.</p></div>
    <details><summary>Skenario setelah angka aktual keluar</summary><div class="table-wrap"><table class="scn"><thead><tr><th>Hasil</th><th>USD kuat</th><th>Berawalan USD<br>BUY / SELL</th><th>Berakhiran USD<br>BUY / SELL</th></tr></thead><tbody>${scnRows(e)}</tbody></table></div>
    <label class="field"><span>Nilai aktual setelah rilis</span><input type="text" class="act" inputmode="decimal" placeholder="contoh 180"></label><p class="note act-out">${scnLive(e, '')}</p></details><p class="note">${rx}</p></div>`; }).join('') : `<p class="note">${NEWS.t2 ? 'Tidak ada rilis USD berdampak tinggi dalam jangkauan kalender.' : 'Memuat kalender...'}</p>`;
}
/* ===== Pusat finansial dan hotspot ===== */
const HUBS = [
  { id: 'US', n: 'Amerika Serikat', city: 'New York', lat: 40.7, lon: -74, cs: ['US'], cur: 'USD', pairs: ['EURUSD', 'XAUUSD', 'USDJPY'] },
  { id: 'EU', n: 'Zona Euro', city: 'Frankfurt', lat: 50.1, lon: 8.7, cs: ['DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'IE', 'PT', 'GR', 'FI', 'EU'], cur: 'EUR', pairs: ['EURUSD', 'EURGBP', 'EURJPY'] },
  { id: 'GB', n: 'Inggris', city: 'London', lat: 51.5, lon: -0.1, cs: ['GB'], cur: 'GBP', pairs: ['GBPUSD', 'EURGBP', 'GBPJPY'] },
  { id: 'JP', n: 'Jepang', city: 'Tokyo', lat: 35.7, lon: 139.7, cs: ['JP'], cur: 'JPY', pairs: ['USDJPY', 'EURJPY', 'GBPJPY'] },
  { id: 'ME', n: 'Timur Tengah', city: 'Riyadh', lat: 24.7, lon: 46.7, cs: ['IL', 'IR', 'SA', 'AE', 'IQ', 'SY', 'LB', 'YE', 'PS', 'JO', 'QA', 'KW', 'OM', 'TR', 'EG'], cur: 'OIL', pairs: ['XAUUSD', 'USOIL', 'USDJPY'] },
  { id: 'CN', n: 'Tiongkok', city: 'Shanghai', lat: 31.2, lon: 121.5, cs: ['CN', 'TW', 'HK'], cur: 'CNY', pairs: ['AUDUSD', 'USDCNH', 'XAUUSD'] },
  { id: 'CH', n: 'Swiss', city: 'Zurich', lat: 47.4, lon: 8.5, cs: ['CH'], cur: 'CHF', pairs: ['USDCHF', 'XAUUSD', 'EURCHF'] },
  { id: 'AU', n: 'Australia dan Selandia Baru', city: 'Sydney', lat: -33.9, lon: 151.2, cs: ['AU', 'NZ'], cur: 'AUD', pairs: ['AUDUSD', 'NZDUSD', 'AUDJPY'] },
  { id: 'CA', n: 'Kanada', city: 'Toronto', lat: 43.7, lon: -79.4, cs: ['CA'], cur: 'CAD', pairs: ['USDCAD', 'USOIL', 'CADJPY'] },
];
const HUBCODES = new Set(HUBS.flatMap(h => h.cs));
const hubItems = h => { const seen = new Set(), out = []; for (const c of h.cs) for (const a of (NEWS.byC.get(c) || { items: [] }).items) if (!seen.has(a.url)) { seen.add(a.url); out.push(a); } return out.sort((x, y) => y.t - x.t); };
const hubEvents = h => NEWS.cal.filter(e => e.cur === h.cur && e.imp === 'High' && e.t > Date.now() - 72e5 && e.t < Date.now() + 864e5);
function hubStat(h) {
  const items = hubItems(h), war = items.filter(a => a.hot === 'war').length, ev = hubEvents(h), hi = items.filter(a => (a.cl || classify(a.title)).imp === 'High').length;
  const score = items.length + 3 * war + 4 * ev.length + hi, level = ev.length || war >= 2 || hi >= 3 ? 'high' : items.length >= 3 || hi ? 'mid' : 'low';
  const rank = a => ((a.cl || classify(a.title)).imp === 'High' ? 3 : 0) + (a.hot === 'war' ? 2 : 0) + (a.t > Date.now() - 36e5 ? 1 : 0), top = items.slice().sort((x, y) => rank(y) - rank(x) || y.t - x.t)[0] || null;
  const e = { USD: 0, XAU: 0, IDX: 0, BTC: 0, OIL: 0 }; items.slice(0, 10).forEach(a => { const s = (a.cl || classify(a.title)).sent; for (const k in e) e[k] += s[k]; });
  const cand = { XAUUSD: e.XAU, EURUSD: -e.USD, GBPUSD: -e.USD, USDJPY: e.USD, USDCHF: e.USD, USDCAD: e.USD, AUDUSD: -e.USD, NZDUSD: -e.USD, USDCNH: e.USD, NAS100: e.IDX, BTCUSD: e.BTC, USOIL: e.OIL, EURGBP: 0, EURJPY: -e.USD * 0, GBPJPY: 0, AUDJPY: e.IDX, CADJPY: e.OIL * 0.5, EURCHF: 0 };
  const pairs = [...new Set([...h.pairs, ...Object.keys(cand).sort((a, b) => Math.abs(cand[b]) - Math.abs(cand[a])).slice(0, 2)])].map(p => ({ p, v: cand[p] || 0 })).sort((a, b) => Math.abs(b.v) - Math.abs(a.v)).slice(0, 3);
  return { items, war, ev, hi, score, level, top, pairs };
}
function renderGlobeCard() {
  const el = $('#globe-card'); if (!el) return; const id = NEWS.selHub || NEWS.sel; if (!id) { el.hidden = true; return; }
  const h = HUBS.find(x => x.id === id) || (() => { const cn = CTRY.find(x => x.c === id); return cn ? { id, n: cn.n, cs: [id], cur: '', pairs: ['XAUUSD', 'EURUSD', 'USDJPY'], flag: id } : null; })(); if (!h) { el.hidden = true; return; }
  const s = hubStat(h), lv = { high: 'Dampak tinggi', mid: 'Dampak sedang', low: 'Dampak rendah' }[s.level], fl = h.flag ? flag(h.flag) : flag(h.cs[0].length === 2 && h.cs[0] !== 'EU' ? h.cs[0] : 'EU');
  const nextEv = s.ev.sort((a, b) => a.t - b.t)[0], tc = s.top ? (s.top.cl || classify(s.top.title)) : null;
  el.innerHTML = `<button type="button" class="gcard__x" aria-label="Tutup kartu">×</button><h4>${fl} ${esc(h.n)}${h.city ? `<small>${esc(h.city)}</small>` : ''}<span class="lvl" data-l="${s.level}">${lv}</span></h4>${s.top ? `<p class="gcard__head"><a href="${esc(s.top.url)}" target="_blank" rel="noopener noreferrer">${esc(s.top.title)}</a></p><p class="gcard__meta">${esc(s.top.dom)}, ${ago(s.top.t)}${tc && tc.imp === 'High' ? ' · High Impact' : ''}</p>` : '<p class="gcard__head">Belum ada berita 24 jam terakhir untuk wilayah ini.</p>'}<p class="gcard__meta">${s.items.length} berita${s.war ? `, ${s.war} bernuansa konflik` : ''}${s.ev.length ? ` · ${s.ev.length} rilis High Impact${nextEv ? `: ${esc(nextEv.title)} ${hh(nextEv.t)}` : ''}` : ''}</p><div class="gcard__pairs">${s.pairs.map(x => `<span data-d="${x.v > 0.25 ? 'up' : x.v < -0.25 ? 'dn' : 'flat'}">${x.p} ${x.v > 0.25 ? '▲ Bullish' : x.v < -0.25 ? '▼ Bearish' : '● Sensitif'}</span>`).join('')}</div>`;
  el.hidden = false; el.classList.remove('gcard--in'); void el.offsetWidth; el.classList.add('gcard--in');
}
function renderGlobeInfo() {
  const el = $('#globe-info'), sel = NEWS.selHub ? HUBS.find(h => h.id === NEWS.selHub) : null, sc = NEWS.sel && NEWS.byC.get(NEWS.sel), cn = CTRY.find(x => x.c === NEWS.sel);
  if (sel) { const s = hubStat(sel); el.innerHTML = `<h3>${esc(sel.n)}</h3><p class="note">${s.items.length} berita dalam 24 jam terakhir${s.ev.length ? `, ${s.ev.length} rilis High Impact` : ''}. <button type="button" class="btn" data-c="">Tampilkan semua</button></p>`; }
  else if (sc && cn) el.innerHTML = `<h3>${flag(cn.c)} ${esc(cn.n)}</h3><p class="note">${sc.n} berita dalam 24 jam terakhir, terbaru ${ago(sc.newest)}. <button type="button" class="btn" data-c="">Tampilkan semua</button></p>`;
  else { const top = [...NEWS.byC.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 10); el.innerHTML = `<p class="note">Geser untuk memutar globe, ketuk titik hotspot untuk melihat berita utama, dampak, dan pair terpengaruh.</p><div class="chips">${HUBS.map(h => `<button type="button" class="btn" data-h="${h.id}">${esc(h.n)}</button>`).join('')}${top.filter(([c]) => !HUBCODES.has(c)).slice(0, 4).map(([c, e]) => `<button type="button" class="btn" data-c="${c}">${flag(c)} ${esc((CTRY.find(x => x.c === c) || { n: c }).n)} (${e.n})</button>`).join('')}</div>`; }
}
function renderNews() { renderStatus(); renderCal(); renderScn(); renderHeads(); renderGlobeInfo(); renderGlobeCard(); if (PA.d.size && document.body.dataset.view === 'news') paRender(); }
function selectHub(id) { NEWS.selHub = id || null; NEWS.sel = null; const h = HUBS.find(x => x.id === id); if (h) G.tgt = { lon: h.lon, lat: clamp(h.lat, -50, 50) }; renderGlobeInfo(); renderHeads(); renderGlobeCard(); }
function selectCountry(c) { if (c && HUBCODES.has(c) && HUBS.some(h => h.id === c)) return selectHub(c); NEWS.selHub = null; NEWS.sel = c || null; const cn = CTRY.find(x => x.c === c); if (cn) G.tgt = { lon: cn.lon, lat: clamp(cn.lat, -50, 50) }; renderGlobeInfo(); renderHeads(); renderGlobeCard(); }
let newsTimer = 0, cdTimer = 0;
async function refreshNews() {
  const now = Date.now(), jobs = [];
  if (now - NEWS.t1 > 110000) jobs.push(fetchHeadlines().catch(e => { NEWS.err1 = e.message; }));
  if (now - NEWS.t2 > 290000) jobs.push(fetchCal().catch(e => { NEWS.err2 = e.message; }));
  await Promise.all(jobs);
  if (NEWS.t1 && Date.now() - NEWS.t1 > 12 * 60000) { NEWS.items = []; indexNews(); }
  renderNews();
}
/* Globe 3D: bumi diproyeksikan per piksel dari tekstur satelit (siang dan malam, terminator mengikuti jam UTC sekarang). Tanpa tekstur: palet bioma dari garis pantai. */
const gproj = (la, lo, R, x0, y0) => { const p = (la * Math.PI) / 180, l = ((lo - G.lon) * Math.PI) / 180, p0 = (G.lat * Math.PI) / 180, cc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l); return { x: x0 + R * Math.cos(p) * Math.sin(l), y: y0 - R * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l)), z: cc }; };
const limbPt = (q, R, x0, y0) => { const dx = q.x - x0, dy = q.y - y0, h = Math.hypot(dx, dy) || 1; return [x0 + (dx / h) * R, y0 + (dy / h) * R]; };
const gfill = (c, ring, R, x0, y0) => {
  const pts = []; let any = false;
  for (const [la, lo] of ring) { const q = gproj(la, lo, R, x0, y0); if (q.z > 0) { pts.push([q.x, q.y]); any = true; } else pts.push(limbPt(q, R, x0, y0)); }
  if (!any) return; c0.beginPath(); pts.forEach((p, i) => (i ? c0.lineTo(p[0], p[1]) : c0.moveTo(p[0], p[1]))); c0.closePath(); c0.fill();
};
let c0 = null;
function topoRings(topo, name) {
  const [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate, arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; }); });
  const ring = idx => { const pts = []; for (const i of idx) { const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; for (let k = pts.length ? 1 : 0; k < a.length; k++) pts.push([a[k][1], a[k][0]]); } return pts; };
  const out = [], obj = topo.objects[name], geoms = obj.geometries || [obj];
  for (const g of geoms) { if (g.type === 'Polygon') g.arcs.forEach(r => out.push(ring(r))); else if (g.type === 'MultiPolygon') g.arcs.forEach(p => p.forEach(r => out.push(ring(r)))); }
  return out;
}
function decodeArcs(topo) { const [sx, sy] = topo.transform.scale, [tx, ty] = topo.transform.translate; return topo.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [y * sy + ty, x * sx + tx]; }); }); }
function arcLines(topo, arcs) {
  const use = new Array(arcs.length).fill(0), bump = r => r.forEach(i => { use[i < 0 ? ~i : i]++; });
  for (const g of topo.objects.countries.geometries) { if (g.type === 'Polygon') g.arcs.forEach(bump); else if (g.type === 'MultiPolygon') g.arcs.forEach(p => p.forEach(bump)); }
  return { coast: arcs.filter((_, i) => use[i] === 1), border: arcs.filter((_, i) => use[i] >= 2) };
}
async function loadWorld() {
  try { const r = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json'), topo = await r.json(); G.land = topoRings(topo, topo.objects.land ? 'land' : 'countries'); G.lines = topo.objects.countries ? arcLines(topo, decodeArcs(topo)) : null; } catch { G.land = []; G.lines = null; }
}
function strokeArcs(c, list, R, x0, y0) {
  c.beginPath();
  for (const a of list) { let pen = false, pl = 0; for (let i = 0; i < a.length; i++) { const q = gproj(a[i][0], a[i][1], R, x0, y0); if (q.z <= 0.01 || (pen && Math.abs(a[i][1] - pl) > 180)) { pen = false; pl = a[i][1]; continue; } if (pen) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); pen = true; pl = a[i][1]; } }
  c.stroke();
}
const TEX = { day: null, night: null };
const TEXU = { day: ['https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg', 'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-blue-marble.jpg'], night: ['https://unpkg.com/three-globe/example/img/earth-night.jpg', 'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg'] };
function loadTex(urls) {
  return new Promise(res => { let i = 0; const next = () => { if (i >= urls.length) return res(null); const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => { try { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 1024, 512); res(x.getImageData(0, 0, 1024, 512).data); } catch { i++; next(); } }; im.onerror = () => { i++; next(); }; im.src = urls[i]; }; next(); });
}
async function loadTextures() { TEX.day = await loadTex(TEXU.day); if (TEX.day) TEX.night = await loadTex(TEXU.night); }
function sunPos(now) { const d = new Date(now), doy = (Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5, hrs = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600; return { lat: -23.44 * Math.cos(((2 * Math.PI) / 365) * (doy + 10)), lon: -15 * (hrs - 12) }; }
function renderSphere() {
  const N = G.S, d = G.img.data, W = 1024, H = 512, td = TEX.day, tn = TEX.night, p0 = (G.lat * Math.PI) / 180, l0 = (G.lon * Math.PI) / 180, sp = sunPos(Date.now()), sd = (sp.lat * Math.PI) / 180, sl = (sp.lon * Math.PI) / 180;
  const ex = Math.cos(l0), ez = -Math.sin(l0), nx = -Math.sin(p0) * Math.sin(l0), ny = Math.cos(p0), nz = -Math.sin(p0) * Math.cos(l0), fx = Math.cos(p0) * Math.sin(l0), fy = Math.sin(p0), fz = Math.cos(p0) * Math.cos(l0);
  const sx = Math.cos(sd) * Math.sin(sl), sy = Math.sin(sd), sz = Math.cos(sd) * Math.cos(sl); let o = 0;
  for (let py = 0; py < N; py++) {
    const y = 1 - (2 * (py + 0.5)) / N;
    for (let px = 0; px < N; px++, o += 4) {
      const x = (2 * (px + 0.5)) / N - 1, r2 = x * x + y * y; if (r2 >= 1) { d[o + 3] = 0; continue; }
      const z = Math.sqrt(1 - r2), wx = x * ex + y * nx + z * fx, wy = y * ny + z * fy, wz = x * ez + y * nz + z * fz;
      const u = Math.min(W - 1, (((Math.atan2(wx, wz) + Math.PI) / (2 * Math.PI)) * W) | 0), v = Math.min(H - 1, (((Math.PI / 2 - Math.asin(wy)) / Math.PI) * H) | 0), ti = (v * W + u) * 4;
      const dif = wx * sx + wy * sy + wz * sz, day = clamp(dif * 5 + 0.5, 0, 1), limb = 0.78 + 0.22 * z, rk = Math.pow(1 - z, 2.4), gold = rk * Math.max(0, dif) * 200, blue = rk * (1 - Math.max(0, dif) * 0.8) * 150, sh = (0.62 + 0.5 * day) * limb;
      let r = td[ti] * sh, g = td[ti + 1] * sh, b = td[ti + 2] * sh;
      if (tn) { const k = (1 - day) * 1.15; r += tn[ti] * k; g += tn[ti + 1] * k; b += tn[ti + 2] * k; } else { r += 6 * (1 - day); g += 10 * (1 - day); b += 26 * (1 - day); }
      if (td[ti + 2] > td[ti] + 12 && td[ti + 2] >= td[ti + 1]) { const spc = Math.pow(Math.max(0, dif) * z, 22) * 110; r += spc; g += spc; b += spc; }
      d[o] = r + gold + blue * 0.1; d[o + 1] = g + gold * 0.72 + blue * 0.38; d[o + 2] = b + gold * 0.3 + blue; d[o + 3] = Math.min(255, (1 - r2) * 255 * 14);
    }
  }
  G.scx.putImageData(G.img, 0, 0);
}
function drawFallback(c, R, x0, y0) {
  const og = c.createRadialGradient(x0 - R * 0.3, y0 - R * 0.35, R * 0.05, x0, y0, R); og.addColorStop(0, '#5aa9ef'); og.addColorStop(0.55, '#2a6fc0'); og.addColorStop(1, '#123f86'); c.fillStyle = og; c.beginPath(); c.arc(x0, y0, R, 0, 7); c.fill();
  const np = gproj(90, 0, R, x0, y0), sp = gproj(-90, 0, R, x0, y0), lg = c.createLinearGradient(sp.x, sp.y, np.x, np.y);
  [[0, '#f4f8fa'], [0.07, '#dbe7ea'], [0.2, '#8fb77a'], [0.32, '#d8c88c'], [0.43, '#6fae6b'], [0.5, '#5aa263'], [0.57, '#6fae6b'], [0.68, '#d8c88c'], [0.8, '#8fb77a'], [0.93, '#dbe7ea'], [1, '#f6fafb']].forEach(([o, col]) => lg.addColorStop(o, col));
  c.save(); c.beginPath(); c.arc(x0, y0, R, 0, 7); c.clip(); c.fillStyle = lg; c0 = c; for (const r of G.land) gfill(c, r, R, x0, y0);
  const sh = c.createRadialGradient(x0 - R * 0.35, y0 - R * 0.4, R * 0.2, x0, y0, R * 1.05); sh.addColorStop(0, 'rgba(255,255,255,.22)'); sh.addColorStop(0.6, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,20,70,.3)'); c.fillStyle = sh; c.fillRect(x0 - R, y0 - R, 2 * R, 2 * R); c.restore();
}
function globeFrame(ts) {
  if (!G.run) return; requestAnimationFrame(globeFrame);
  if (ts - G.last < 30 || !G.cx || !G.w) return; const dt = G.last ? ts - G.last : 30; G.last = ts;
  if (G.tgt) { const dl = ((G.tgt.lon - G.lon + 540) % 360) - 180, k = 1 - Math.exp(-dt / 170); G.lon += dl * k; G.lat += (G.tgt.lat - G.lat) * k; if (Math.abs(dl) < 0.25 && Math.abs(G.tgt.lat - G.lat) < 0.25) G.tgt = null; }
  else if (!G.drag && !(NEWS.selHub || NEWS.sel)) { G.lon += G.vlon * dt; G.vlon += (0.006 - G.vlon) * Math.min(1, dt / 900); }
  const c = G.cx, R = Math.min(G.w, G.h) * 0.4, x0 = G.w / 2, y0 = G.h / 2, t = ts / 1000, now = Date.now(); c.clearRect(0, 0, G.w, G.h);
  const p0 = (G.lat * Math.PI) / 180, l0 = (G.lon * Math.PI) / 180, sp = sunPos(now), sd = (sp.lat * Math.PI) / 180, sl = (sp.lon * Math.PI) / 180, sx = Math.cos(sd) * Math.sin(sl), sy = Math.sin(sd), sz = Math.cos(sd) * Math.cos(sl);
  const svx = sx * Math.cos(l0) + sz * -Math.sin(l0), svy = sx * (-Math.sin(p0) * Math.sin(l0)) + sy * Math.cos(p0) + sz * (-Math.sin(p0) * Math.cos(l0)), svz = sx * (Math.cos(p0) * Math.sin(l0)) + sy * Math.sin(p0) + sz * (Math.cos(p0) * Math.cos(l0));
  const hl = Math.hypot(svx, svy) || 1, ux = svx / hl, uy = -svy / hl, lit = clamp(svz * 0.5 + 0.55, 0.3, 1);
  const ab = c.createRadialGradient(x0, y0, R * 0.97, x0, y0, R * 1.34); ab.addColorStop(0, 'rgba(46,120,240,.55)'); ab.addColorStop(0.4, 'rgba(26,76,180,.24)'); ab.addColorStop(1, 'rgba(8,26,90,0)'); c.fillStyle = ab; c.beginPath(); c.arc(x0, y0, R * 1.34, 0, 7); c.fill();
  const gx = x0 + ux * R * 0.2, gy = y0 + uy * R * 0.2, ag = c.createRadialGradient(gx, gy, R * 0.78, gx, gy, R * 1.3); ag.addColorStop(0, 'rgba(255,196,110,0)'); ag.addColorStop(0.7, `rgba(255,190,100,${0.42 * lit})`); ag.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = ag; c.beginPath(); c.arc(x0, y0, R * 1.3, 0, 7); c.fill();
  if (TEX.day) { renderSphere(); c.imageSmoothingQuality = 'high'; c.drawImage(G.sc, x0 - R, y0 - R, 2 * R, 2 * R); } else drawFallback(c, R, x0, y0);
  if (G.lines) { c.save(); c.beginPath(); c.arc(x0, y0, R, 0, 7); c.clip(); c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 0.7; strokeArcs(c, G.lines.border, R, x0, y0); c.strokeStyle = 'rgba(255,236,200,.95)'; c.lineWidth = 1.15; strokeArcs(c, G.lines.coast, R, x0, y0); c.restore(); }
  const rg = c.createLinearGradient(x0 + ux * R, y0 + uy * R, x0 - ux * R, y0 - uy * R); rg.addColorStop(0, `rgba(255,205,125,${0.95 * lit})`); rg.addColorStop(0.5, 'rgba(120,170,255,.35)'); rg.addColorStop(1, 'rgba(40,90,210,.75)'); c.strokeStyle = rg; c.lineWidth = 1.6; c.beginPath(); c.arc(x0, y0, R, 0, 7); c.stroke();
  if (!G.hsT || now - G.hsT > 4000) { G.hs = {}; for (const h of HUBS) G.hs[h.id] = hubStat(h); G.hsT = now; }
  G.nodes = []; const sel = NEWS.selHub || NEWS.sel;
  const spot = (id, la, lo, r, col, spd, label, strong) => {
    const q = gproj(la, lo, R, x0, y0); if (q.z <= 0.02) return; G.nodes.push({ c: id, x: q.x, y: q.y, r: r + 10 });
    const gr = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, r * 2.8); gr.addColorStop(0, `rgba(${col},.9)`); gr.addColorStop(1, `rgba(${col},0)`); c.fillStyle = gr; c.beginPath(); c.arc(q.x, q.y, r * 2.8, 0, 7); c.fill();
    for (let k = 0; k < 2; k++) { const ph = (t * spd + k * 0.5 + lo * 0.011) % 1; c.strokeStyle = `rgba(${col},${(1 - ph) * 0.75})`; c.lineWidth = 1.5; c.beginPath(); c.arc(q.x, q.y, r * (0.7 + ph * 2.6), 0, 7); c.stroke(); }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(q.x, q.y, r * 0.42, 0, 7); c.fill();
    if (sel === id) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(q.x, q.y, r + 5, 0, 7); c.stroke(); }
    if (q.z > 0.4 && (strong || sel === id)) { c.fillStyle = 'rgba(255,255,255,.96)'; c.strokeStyle = 'rgba(4,16,50,.8)'; c.lineWidth = 3; c.font = '600 11px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.strokeText(label, q.x, q.y - r - 8); c.fillText(label, q.x, q.y - r - 8); }
  };
  for (const h of HUBS) { const s = G.hs[h.id] || hubStat(h); spot(h.id, h.lat, h.lon, clamp(5 + 1.7 * Math.sqrt(s.score), 5, 15), s.war ? '255,96,76' : s.ev.length ? '255,190,84' : '255,218,140', { high: 0.95, mid: 0.65, low: 0.4 }[s.level], h.city, true); }
  for (const cn of CTRY) { if (HUBCODES.has(cn.c)) continue; const e = NEWS.byC.get(cn.c); if (!e || e.n < 2) continue; spot(cn.c, cn.lat, cn.lon, 3.5 + 2 * Math.sqrt(e.n), e.war ? '255,96,76' : '255,224,150', 0.5, cn.n, e.n >= 4); }
}
function initGlobe() {
  const cv = $('#globe'), wrap = $('#globe-wrap'); if (!cv) return; G.cv = cv; G.cx = cv.getContext('2d'); G.S = 260; G.sc = document.createElement('canvas'); G.sc.width = G.sc.height = G.S; G.scx = G.sc.getContext('2d'); G.img = new ImageData(G.S, G.S);
  new ResizeObserver(() => { const r = wrap.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); G.w = r.width; G.h = r.height; cv.width = r.width * d; cv.height = r.height * d; G.cx.setTransform(d, 0, 0, d, 0, 0); }).observe(wrap);
  wrap.addEventListener('pointerdown', e => { G.drag = { x: e.clientX, y: e.clientY, lon: G.lon, lat: G.lat, moved: false, t: performance.now() }; G.tgt = null; wrap.setPointerCapture(e.pointerId); });
  wrap.addEventListener('pointermove', e => { const d = G.drag; if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y, k = 90 / (Math.min(G.w, G.h) * 0.42); if (Math.abs(dx) + Math.abs(dy) > 6) d.moved = true; G.lon = d.lon - dx * k; G.lat = clamp(d.lat + dy * k, -80, 80); });
  wrap.addEventListener('pointerup', e => { const d = G.drag; G.drag = null; if (!d || d.moved || e.target.closest('.gcard')) return; const r = wrap.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top; let best = null, bd = 1e9; for (const n of G.nodes) { const dd = Math.hypot(n.x - px, n.y - py); if (dd < Math.max(22, n.r) && dd < bd) { bd = dd; best = n; } } selectCountry(best ? best.c : null); });
  { let before = ''; wrap.addEventListener('pointerdown', e => { if (e.target.closest('.gcard')) { e.stopImmediatePropagation(); return; } before = `${NEWS.selHub}|${NEWS.sel}`; }, true);
    wrap.addEventListener('click', e => {
      if (e.target.closest('.gcard') || before !== `${NEWS.selHub}|${NEWS.sel}`) return; const r = wrap.getBoundingClientRect(), R = Math.min(G.w, G.h) * 0.4, x = (e.clientX - r.left - G.w / 2) / R, y = (G.h / 2 - (e.clientY - r.top)) / R, rho = Math.hypot(x, y); if (rho > 1) return;
      const c = Math.asin(rho), p0 = (G.lat * Math.PI) / 180, lat = (Math.asin(Math.cos(c) * Math.sin(p0) + (y * Math.sin(c) * Math.cos(p0)) / Math.max(rho, 1e-6)) * 180) / Math.PI, lon = G.lon + (Math.atan2(x * Math.sin(c), rho * Math.cos(p0) * Math.cos(c) - y * Math.sin(p0) * Math.sin(c)) * 180) / Math.PI;
      const d = cn => { const a = (lat * Math.PI) / 180, b = (cn.lat * Math.PI) / 180, dl = ((cn.lon - lon) * Math.PI) / 180; return Math.acos(clamp(Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(dl), -1, 1)) * 57.3; };
      const near = CTRY.map(cn => [d(cn), cn]).sort((u, v) => u[0] - v[0])[0]; if (near && near[0] < 16) selectCountry(near[1].c);
    }); }
    if (!$('#globe-card')) wrap.insertAdjacentHTML('beforeend', '<div class="gcard" id="globe-card" hidden></div>'); $('#globe-card').addEventListener('click', e => { if (e.target.closest('.gcard__x')) selectCountry(''); }); $('#globe-info').addEventListener('click', e => { const b = e.target.closest('button[data-c], button[data-h]'); if (b) { if (b.dataset.h) selectHub(b.dataset.h); else selectCountry(b.dataset.c); } });
  $('#usd-scn').addEventListener('input', e => { if (!e.target.classList.contains('act')) return; const card = e.target.closest('.scn-card'), ev = NEWS.cal.filter(x => x.cur === 'USD' && x.imp === 'High' && x.t >= Date.now() - 36e5 * 2).slice(0, 3)[+card.dataset.i]; if (ev) card.querySelector('.act-out').textContent = scnLive(ev, e.target.value); });
  loadWorld(); loadTextures();
}
function newsOpen() { refreshNews(); clearInterval(newsTimer); newsTimer = setInterval(refreshNews, 60000); clearInterval(cdTimer); cdTimer = setInterval(() => { renderCal(); renderStatus(); }, 1000); G.run = true; G.last = 0; requestAnimationFrame(globeFrame); }
function newsClose() { clearInterval(newsTimer); clearInterval(cdTimer); G.run = false; }
function initNews() {
  $$('.bnav [data-view]').forEach(b => { b.onclick = () => setView(b.dataset.view); });
  initGlobe(); renderNews();
  setInterval(() => { if (S.ctx.ready) ctxPull(false); }, 600000); setInterval(() => { if (S.ctx.ready) extPull(); }, 300000);
}
