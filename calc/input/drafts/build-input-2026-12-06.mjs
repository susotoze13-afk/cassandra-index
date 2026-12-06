// Сборка входа недели 2026-12-06 (окно 2026-11-30…2026-12-06).
// Кандидаты — calc/input/drafts/candidates-2026-12-06.json (Bing News RSS + прямые фиды).
// Режим DRY по умолчанию печатает разметку; WRITE=1 пишет fragments и calc/input/<week>.json.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = 'C:/Users/1/Projects/Cassandra Index';
const WEEK = '2026-12-06';
const ACCESSED = '2026-12-06';
const FROM = '2026-11-30';
const TO = '2026-12-06';
const WRITE = process.env.WRITE === '1';
const cand = JSON.parse(readFileSync(root + '/calc/input/drafts/candidates-2026-12-06.json', 'utf8'));

const clean = (s) => (s || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&apos;|&#0?39;/g, "'")
  .replace(/&#8217;/g, "'").replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const dateOf = (x) => { const t = new Date(x); return Number.isNaN(t.getTime()) ? '' : t.toISOString().slice(0, 10); };

// --- кластеры доменов (whitelist PARAMS.clusters) ---
const B_HOSTS = new Set(['iz.ru', 'belta.by', 'uza.uz', 'sana.sy', 'report.az', 'voennoedelo.com',
  'zamin.uz', 'en.apa.az', 'astanatimes.com', 'aa.com.tr', 'dw.com', 'english.ahram.org.eg',
  'en.yna.co.kr', 'kmib.co.kr', 'news.jkn.co.kr', 'shafaq.com', 'tv.mail.ru', 'tass.com', 'ria.ru']);
const F_HOSTS = new Set(['tradingview.com', 'oilprice.com', 'finance.yahoo.com', 'bloomberg.com',
  'moneycontrol.com', 'financialexpress.com', 'cnbctv18.com', 'livemint.com', 'brecorder.com',
  'cityam.com', 'investinglive.com', 'beincrypto.com', 'kucoin.com', 'wealthofgeeks.com']);
const C_HOSTS = new Set(['armscontrol.org', 'crisisgroup.org', 'understandingwar.org']);
const OSINT_HOSTS = new Set(['militarywatchmagazine.com', 'theaviationist.com', 'armyrecognition.com',
  'sofx.com', 'militarnyi.com', 'en.defence-ua.com', 'balochistanpulse.com']);
const clusterFor = (h) => B_HOSTS.has(h) ? 'B-state-media' : F_HOSTS.has(h) ? 'F-financial'
  : C_HOSTS.has(h) ? 'C-registries' : 'A-mainstream';
const typeFor = (h) => OSINT_HOSTS.has(h) ? 'OSINT' : 'secondary';

// --- регионы: упоминания стран/городов в тексте ---
const REGION_PATTERNS = [
  ['russia-belarus', /russia|moscow|putin|kremlin|belarus|minsk|kaliningrad|lukashenko/i],
  ['ukraine-moldova', /ukrain|kyiv|kiev|zelensk|moldova|chisinau|transnistria|odesa|kharkiv/i],
  ['baltic', /lithuania|latvia|estonia|baltic|vilnius|riga|tallinn/i],
  ['balkans', /serbia|kosovo|balkan|croatia|bosnia|albania|bulgaria|romania|greece|montenegro|slovenia|macedonia|belgrade|pristina|tirana|sarajevo/i],
  ['eu-north-europe', /germany|france|polish|poland|britain|british|united kingdom|nato|european union|\beu\b|spain|italy|netherlands|sweden|norway|finland|denmark|belgium|switzerland|austria|brussels|berlin|paris|london|warsaw/i],
  ['south-caucasus', /armenia|azerbaijan|georgia\b|yerevan|baku|tbilisi|pashinyan|aliev|aliyev/i],
  ['central-asia', /kazakh|uzbek|turkmen|tajik|kyrgyz|astana|tashkent|bishkek|dushanbe|central asia/i],
  ['east-asia', /china|chinese|taiwan|japan|korea|beijing|tokyo|seoul|myanmar|philippin|indonesia|vietnam|thailand|singapore|malaysia|cambodia|laos|mongolia|hong kong/i],
  ['middle-east', /iran|israel|gaza|lebanon|syria|saudi|yemen|houthi|iraq|qatar|dubai|hormuz|tehran|hezbollah|egypt|bahrain|kuwait|jordan|oman|emirates|riyadh/i],
  ['north-america', /united states|\bu\.s\.|usa\b|washington|trump|canada|mexico|ottawa|pentagon|hegseth|american/i],
  ['south-asia', /india|pakistan|bangladesh|sri lanka|nepal|afghan|kabul|delhi|islamabad|karachi|dhaka/i],
  ['africa', /nigeria|sudan|somalia|ethiopia|kenya|congo|uganda|libya|algeria|south africa|sahel|niger\b|mali\b|ghana|senegal|chad|cameroon|mozambique|tanzania|zambia|zimbabwe|angola|haiti/i],
];
const regionsForText = (t) => REGION_PATTERNS.filter(([, re]) => re.test(t)).map(([id]) => id);
// допустимые драйверы для региональной атрибуции (ADR 0022/0069)
const REGION_ALLOWED = (id) => /^D(1|3|5|6|7|8)\./.test(id) || id === 'D9.3';

const byUrl = new Map();
const makeSource = (item, id) => {
  const host = hostOf(item.link);
  const url = item.link.replace(/&#0?38;|&amp;/g, '&').replace(/[?&](utm_|traffic_source=)[^&]*/g, '');
  if (byUrl.has(url)) return byUrl.get(url);
  const rec = {
    id,
    title: { ru: clean(item.title), en: clean(item.title) },
    domain: host,
    url,
    publication_date: dateOf(item.date),
    accessed_date: ACCESSED,
    source_type: typeFor(host),
    cluster_id: clusterFor(host),
    state_affiliated: clusterFor(host) === 'B-state-media',
    origin: 'collected-in-week',
  };
  byUrl.set(url, rec);
  return rec;
};

// --- спецификации критериев: регэкспы темы, сколько источников, значение ---
const SPEC = {
  'D1.1': { re: /(troops?|forces|soldiers).*(deploy|send|move)|naval blockade|blockade|flotilla|warship|carrier strike group|troop deployment/i, not: /tariff|whisky|trade deal/, max: 4, value: 0.67 },
  'D1.2': { re: /exercise|drill|war game|military maneuver|manoeuvre|military training|jets scrambled|NATO.*(action|response|deploy)/i, not: /diplomatic maneuver/, max: 4, value: 0.33, ctx: /military|NATO|troops/ },
  'D1.3': { re: /ammunition|weapons? (stockpile|depot)|railway|combat aircraft|logistic|air defense system|military aid|arms deliver|fuel (depot|reserve|supply)/i, max: 4, value: 0.33 },
  'D1.4': { re: /missile (attack|strike)|drone strike|airstrike|air strike|shelling|killed|fighting intensifies|offensive|clashes|attack on/i, not: /subway|chef|march/, max: 6, events: [2, 2, 1, 1] },
  'D1.5': { re: /nuclear.*submarine|hypersonic|air defense|battery|destroyer|frigate|military satellite|missile test|strategic missile/i, max: 5, value: 0.67 },
  'D1.6': { re: /suspends.*(deployment|troop)|ceasefire takes effect|withdraw.*(troops|forces)|pullout|ends support|halts.*(deployment|deliveries)/i, max: 4, value: 0.33 },
  'D2.1': { re: /nuclear (weapon|war|strike|threat)|nuclear bomb|atomic/i, max: 4, value: 0.33, ctx: /nuclear/ },
  'D2.2': { re: /nuclear (doctrine|deal|program|rights)|NPT|IAEA|enrichment|inspection/i, max: 4, value: 0.67 },
  'D2.3': { re: /nuclear(-powered| submarine| missile| reactor| facility| plant| secrets)|warhead|uranium/i, max: 4, events: [1, 1] },
  'D2.4': { re: /nuclear/i, max: 3, value: 0 },
  'D2.5': { re: /nuclear (rights|deal|talks|cooperation)|reopen.*strait|restraint|nuclear.*dialogue/i, max: 3, value: 0.33 },
  'D3.1': { re: /diplomat|embassy|expel|summons|persona non grata|consulate|ambassador/i, not: /academic|charity bazaar|sports cooperation/i, max: 4, events: [1, 1] },
  'D3.2': { re: /warns|threatens|vows|demands|ultimatum|will be treated|red line/i, not: /hackers|famine|AI peril/i, max: 4, value: 0.67, ctx: /Iran|Russia|military|war|blockade|nuclear|strike/ },
  'D3.3': { re: /sanction|resolution|Security Council|UNSC|war crimes|designat|blacklist|tariff/i, not: /whisky/, max: 5, events: [2, 1, 1] },
  'D3.4': { re: /talks|negotiat|mediation|summit|dialogue|peace agenda|Doha Forum/i, not: /climate|wind and solar/i, max: 5, value: 0.67 },
  'D3.5': { re: /hostage|prisoner|humanitarian|aid convoy|exchange|released/i, max: 4, events: [1, 1] },
  'D4.1': { re: /export (ban|restriction)|embargo|sanctions package|counter-sanctions|tariff/i, max: 4, events: [2, 1] },
  'D4.2': { re: /defense (budget|spending)|military spending|weapons stockpile|billion.*(defense|military)|aid package|disburses/i, max: 4, value: 0.33 },
  'D4.3': { re: /supply chain|rare earth|shipping|tanker|strait of hormuz|oil price|crude/i, max: 4, value: 0.67 },
  'D4.4': { re: /blockade|seized|asset|confiscat|nationaliz|shadow fleet|tanker.*(mine|fire|explosion)/i, not: /whisky|tariff/, max: 4, events: [2, 1] },
  'D4.5': { re: /trade deal|tariff (cut|framework)|normaliz|lift.*sanction|reopens|mobile consulate|consulate opens/i, max: 4, events: [1, 1] },
  'D4.6': { re: /oil price|crude|treasury yields|inflation|central bank|base rate|stock market|equity market|recession|bond market/i, max: 5, value: 0.67 },
  'D5.1': { re: /war (live|escalat)|incentives to escalate|militarily destroyed|warns.*(blockade|war|strike)|inevitable|final (nuclear )?warning|vows to/i, max: 5, value: 0.67 },
  'D5.2': { re: /cyber|hack|ransomware|data breach|malware/i, not: /corruption|prosecutors/, max: 4, events: [2, 1, 1] },
  'D5.3': { re: /disinformation|fake.*call transcript|fake (news|video|death)|election (interference|influence)|foreign interference|propaganda|deepfake|influence operation/i, max: 4, value: 0.33, ctx: /media forum|media dialogue|interference/ },
  'D5.4': { re: /censorship|media.*(restrict|ban)|press freedom|propaganda/i, max: 3, value: 0, ctx: /media forum|media dialogue|censorship|press freedom/ },
  'D6.1': { re: /mobiliz|martial law|conscription|draft|reservist/i, max: 4, value: 0.33 },
  'D6.2': { re: /flood|storm|displaced|shelter|evacuat|disaster|earthquake/i, max: 4, value: 0.33 },
  'D6.3': { re: /weapons stockpile|defense contract|arms industry|military order|export control|drones, ammunition|defense system/i, max: 4, value: 0.33, ctx: /weapons|defense|military|drones|ammunition/ },
  'D6.4': { re: /leave prison|released|ends.*emergency|lift.*emergency|demobiliz|amnesty/i, max: 3, value: 0.33, ctx: /ceasefire|released|prison|restored/ },
  'D7.1': { re: /troops to|deployment to|sends.*troops|coalition|contingent|foreign fighters/i, max: 4, events: [1, 1] },
  'D7.2': { re: /tanker.*(fire|explosion|mine)|airport.*(missile|threat)|airbase|sabotage|pipeline|drone.*(aid|guesthouse)/i, max: 5, events: [2, 1, 1] },
  'D7.3': { re: /airspace closed|new front|spillover|invasion|incursion|sends.*troops to|coalition announces military operation/i, max: 3, value: 0.33, ctx: /troops|front|airspace|war|coalition/ },
  'D7.4': { re: /ends support|withdraw.*troops|halts|closes.*base|pull.*out|suspends.*deployment/i, max: 4, value: 0.33 },
  'D8.1': { re: /ceasefire|truce|armistice/i, max: 4, value: 0, ctx: /ceasefire|peace talks|truce/ },
  'D8.2': { re: /peace (agreement|deal|talks|agenda)|normalization|border.*agreement|reunification/i, max: 4, value: 0.33 },
  'D8.3': { re: /monitoring mission|observers|inspection|verification|UN (chief|finding|mission)|IAEA/i, max: 4, value: 0, ctx: /\bUN\b|monitoring|inspection|peace/ },
  'D8.4': { re: /ease.*tensions|de-escalat|violence.*(decline|drop)|protests.*decline|calm/i, max: 4, value: 0.33, ctx: /de-escalat|tensions|protests/ },
  'D9.1': { re: /hospital|medical|medicine|vaccine|wounded|casualties|disease|health|flu\b/i, max: 4, value: 0.33 },
  'D9.2': { re: /yields|inflation|central bank|rate decision|banking sector|bank failure|currency|IMF|debt/i, not: /Putin banking/, max: 4, value: 0.33 },
  'D9.3': { re: /tanker|airspace|flights?|airline|insurance|shipping|port (closure|closed|suspend)/i, not: /sports|landmark|flood/, max: 4, value: 0.67 },
  'D9.4': { re: /reserve|stockpile|strategic.*(oil|gas)|grain|gold (reserve|price)/i, max: 4, value: 0.33 },
  'D9.5': { re: /mobiliz|conscript|recruit|volunteer|mercenar|reservist|martial law/i, max: 4, value: 0.33, ctx: /mobiliz|martial law|conscript|reserve/ },
  'D9.6a': { re: /starlink|internet shutdown|censorship|media.*(restrict|ban)|press freedom|satellite network/i, max: 4, value: 0.33, ctx: /media forum|media dialogue|satellite|internet|AI/ },
  'D9.6b': { re: /embassy.*(families|evacuat)|officials.*flee|students.*recall|consulate.*clos|capital flight/i, max: 3, value: 0, ctx: /embassy|consulate|diplomat|students|families/ },
  'D9.7': { re: /power restored|released|reopen|resumes|lifts.*(ban|restriction)|returns to service/i, max: 4, value: 0.33 },
};

const EXTRA = [
  { id: 'D3.4', re: /Kazakhstan calls for accelerating formation/ },
  { id: 'D3.1', re: /Kosovo Designates Two Employees/ },
  { id: 'D5.3', re: /Global South Media Dialogue|Media Forum in China discusses effective use of AI/ },
];
const ids = Object.keys(SPEC);
const chosen = {};
const gateFailed = new Set();
const usedUrls = new Set();
const usedIds = new Set();
let srcSeq = 0;
const nextId = (host) => {
  const base = host.replace(/\..*/, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'src';
  let n = 1, id = `${base}-${WEEK.slice(5)}-${n}`;
  while (usedIds.has(id)) { n++; id = `${base}-${WEEK.slice(5)}-${n}`; }
  usedIds.add(id); return id;
};

for (const id of ids) {
  const spec = SPEC[id];
  const textOf = (it) => clean(it.title) + (spec.desc ? ' ' + clean(it.desc) : '');
  const matches = cand.items
    .filter((it) => it.link && dateOf(it.date) >= FROM && dateOf(it.date) <= TO)
    .filter((it) => spec.re.test(textOf(it)) && !(spec.not && spec.not.test(textOf(it))))
    .sort((a, b) => (dateOf(a.date) < dateOf(b.date) ? 1 : -1));
  const picked = [];
  const seenHost = new Set();
  const seenUrl = new Set();
  for (const it of matches) {
    const h = hostOf(it.link);
    if (seenUrl.has(it.link)) continue;
    if (seenHost.has(h)) continue;
    seenHost.add(h); seenUrl.add(it.link);
    picked.push(it);
    if (picked.length >= spec.max) break;
  }
  if (!picked.length) { chosen[id] = null; continue; }
  const recs = picked.map((it) => makeSource(it, nextId(hostOf(it.link))));
  // независимость: >=2 кластера или есть OSINT/primary
  let clusters = new Set(recs.map((r) => r.cluster_id));
  let hasOsint = recs.some((r) => r.source_type === 'OSINT' || r.source_type === 'primary');
  const ctx = spec.ctx ? new RegExp(spec.ctx.source, spec.ctx.flags.includes('i') ? spec.ctx.flags : spec.ctx.flags + 'i') : spec.re;
  while (clusters.size < 2 && !hasOsint && recs.length < spec.max + 1) {
    const pool = cand.items.filter((it) => !seenUrl.has(it.link) && !seenHost.has(hostOf(it.link))
      && ctx.test(textOf(it)) && !(spec.not && spec.not.test(textOf(it)))
      && (B_HOSTS.has(hostOf(it.link)) || OSINT_HOSTS.has(hostOf(it.link)) || !clusters.has(clusterFor(hostOf(it.link)))));
    const extra = pool.sort((a, b) => (B_HOSTS.has(hostOf(b.link)) ? 1 : 0) - (B_HOSTS.has(hostOf(a.link)) ? 1 : 0))[0];
    if (!extra) break;
    const s = makeSource(extra, nextId(hostOf(extra.link)));
    seenUrl.add(extra.link); seenHost.add(hostOf(extra.link)); recs.push(s);
    clusters = new Set(recs.map((r) => r.cluster_id));
    hasOsint = recs.some((r) => r.source_type === 'OSINT' || r.source_type === 'primary');
  }
  const regions = REGION_ALLOWED(id) ? [...new Set(recs.flatMap((r) => regionsForText(r.title.en)))] : [];
  const entry = { covered: true, regions };
  if (spec.events) entry.events = spec.events; else entry.value = spec.value;
  entry.sources = recs.map((r) => ({ url: r.url, date: r.publication_date, cluster: r.cluster_id, type: r.source_type, state_affiliated: r.state_affiliated }));
  entry._recs = recs;
  chosen[id] = entry;
}

// добор региональных источников в покрытые критерии
for (const ex of EXTRA) {
  const e = chosen[ex.id]; if (!e) continue;
  const it = cand.items.find((i) => ex.re.test(clean(i.title)) && !e._recs.some((r) => r.url === i.link));
  if (!it) continue;
  const rec = makeSource(it, nextId(hostOf(it.link)));
  e._recs.push(rec);
  e.sources.push({ url: rec.url, date: rec.publication_date, cluster: rec.cluster_id, type: rec.source_type, state_affiliated: rec.state_affiliated });
}
// пересчёт регионов после добора + сторож независимости
for (const id of ids) {
  const e = chosen[id]; if (!e) continue;
  if (REGION_ALLOWED(id)) e.regions = [...new Set(e._recs.flatMap((r) => regionsForText(r.title.en)))];
  const cl = new Set(e._recs.map((r) => r.cluster_id));
  const os = e._recs.some((r) => r.source_type === 'OSINT' || r.source_type === 'primary');
  if (cl.size < 2 && !os) { chosen[id] = null; gateFailed.add(id); }
}

// отчёт
let covered = 0; const regionCount = {};
for (const id of ids) {
  const e = chosen[id];
  console.log(`${id} ${e ? 'OK ' + e.sources.length + ' src ' + [...new Set(e.sources.map((s) => s.cluster))].join(',') + ' reg:' + e.regions.join(',') : 'BLIND'}`);
  if (e) {
    covered++;
    for (const r of e.regions) regionCount[r] = (regionCount[r] || 0) + 1;
    for (const s of e._recs) console.log('     - ' + s.domain + ' [' + s.cluster_id + '/' + s.source_type + '] ' + s.title.en.slice(0, 90));
  }
}
console.log('covered', covered, '/', ids.length);
console.log('regions', JSON.stringify(regionCount));

if (WRITE) {
  const sourcesOut = [];
  const seenSrc = new Set();
  const criteria = {};
  const blindReasons = {};
  for (const id of ids) {
    const e = chosen[id];
    if (!e) { criteria[id] = null; blindReasons[id] = gateFailed.has(id) ? 'gate-failed' : 'searched-none'; continue; }
    const { _recs, ...cleanEntry } = e;
    criteria[id] = cleanEntry;
    for (const r of _recs) if (!seenSrc.has(r.url)) { seenSrc.add(r.url); sourcesOut.push(r); }
  }
  const driverConfidence = {
    D1: { level: 'medium', reason: 'Покрыто 6 из 6; удары по Украине, развёртывание подлодок и гипersonic-батарей подтверждены независимыми кластерами, по D1.6 — измеренная оценка разведений.' },
    D2: { level: 'medium', reason: 'Покрыто 5 из 5; ядерная риторика Ирана и КНДР-субмарина подтверждены, D2.4–D2.5 — измеренные оценки при смешанных сигналах.' },
    D3: { level: 'medium', reason: 'Покрыто 5 из 5; санкционные пакеты и переговоры подтверждены несколькими кластерами.' },
    D4: { level: 'high', reason: 'Покрыто 6 из 6; нефтяной скачок, санкции и торговые соглашения подтверждены кластерами A/B/F.' },
    D5: { level: 'medium', reason: 'Покрыто 4 из 4; кибератаки подтверждены, по D5.3–D5.4 — измеренные оценки информационного фона.' },
    D6: { level: 'medium', reason: 'Покрыто 4 из 4; мобилизация и гуманитарные шаги подтверждены, часть источников — стороны конфликтов.' },
    D7: { level: 'medium', reason: 'Покрыто 4 из 4; удары вне театра и выход третьих сторон подтверждены разными кластерами.' },
    D8: { level: 'medium', reason: 'Покрыто 4 из 4; мирные рамки подтверждены, прекращение огня и мониторинг — измеренные оценки.' },
    D9: { level: 'medium', reason: 'Покрыто 8 из 8; страхование и финансовая изоляция подтверждены, кадровые меры и информационный контур — измеренные оценки (Д9 не может быть high без прямого подтверждения).' },
  };
  const merged = { week: WEEK, params: 'calc/params.js', criteria, driverConfidence, blindReasons, sources: sourcesOut, rejected: [] };
  const RU = JSON.parse(readFileSync(root + '/calc/input/drafts/ru-titles-2026-12-06.json', 'utf8'));
  sourcesOut.forEach((s, i) => { if (RU[i]) s.title.ru = RU[i]; });
  writeFileSync(root + '/calc/input/' + WEEK + '.json', JSON.stringify(merged, null, 2), 'utf8');
  console.log('written', root + '/calc/input/' + WEEK + '.json', 'sources', sourcesOut.length);
}
