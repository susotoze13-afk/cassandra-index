// Ð¡Ð±Ð¾Ñ€ ÐºÐ°Ð½Ð´Ð¸Ð´Ð°Ñ‚Ð¾Ð²-Ð¸ÑÑ‚Ð¾Ñ‡Ð½Ð¸ÐºÐ¾Ð² Ð´Ð»Ñ Ð½ÐµÐ´ÐµÐ»Ð¸ 2026-11-29 (Ð¾ÐºÐ½Ð¾ 2026-11-23â€¦2026-11-29).
// Ð¢Ð¾Ð»ÑŒÐºÐ¾ Ñ‡Ñ‚ÐµÐ½Ð¸Ðµ ÑÐµÑ‚Ð¸ Ð¸ Ð·Ð°Ð¿Ð¸ÑÑŒ Ñ‡ÐµÑ€Ð½Ð¾Ð²Ð¸ÐºÐ° Ð² calc/input/drafts/. ÐÐµ Ð²Ð»Ð¸ÑÐµÑ‚ Ð½Ð° Ð¿Ð°Ð¹Ð¿Ð»Ð°Ð¹Ð½.
// ÐžÑ‚Ð»Ð¸Ñ‡Ð¸Ðµ Ð¾Ñ‚ fetch-2026-11-22.mjs: news.google.com Ð² ÑÑ‚Ð¾Ð¼ Ð¾ÐºÑ€ÑƒÐ¶ÐµÐ½Ð¸Ð¸ Ð½ÐµÐ´Ð¾ÑÑ‚ÑƒÐ¿ÐµÐ½ (Ñ‚Ð°Ð¹Ð¼Ð°ÑƒÑ‚),
// Ð¿Ð¾ÑÑ‚Ð¾Ð¼Ñƒ Ð¿Ð¾Ð¸ÑÐºÐ¾Ð²Ñ‹Ðµ Ñ„Ð¸Ð´Ñ‹ Ð¸Ð´ÑƒÑ‚ Ñ‡ÐµÑ€ÐµÐ· Bing News RSS (www.bing.com/news/search?format=rss).
import { readFileSync, writeFileSync } from 'node:fs';

const WINDOW = { from: '2026-11-30', to: '2026-12-06' };
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36';
const AMP = String.fromCharCode(38); // '&' â€” Ð»Ð¸Ñ‚ÐµÑ€Ð°Ð»Ð¾Ð² ÑÑƒÑ‰Ð½Ð¾ÑÑ‚ÐµÐ¹ Ð² Ð¸ÑÑ…Ð¾Ð´Ð½Ð¸ÐºÐµ Ð¸Ð·Ð±ÐµÐ³Ð°ÐµÐ¼

const feeds = JSON.parse(readFileSync('calc/input/discovery/feeds.json', 'utf8')).feeds;

const extraFeeds = [
  { id: 'xx-aljazeera', name: 'Al Jazeera', region: null, url: 'https://www.aljazeera.com/xml/rss/all.xml' },
  { id: 'xx-belta-en', name: 'BelTA EN', region: 'russia-belarus', url: 'https://eng.belta.by/rss' },
  { id: 'xx-sana', name: 'SANA', region: 'middle-east', url: 'https://sana.sy/en/feed/' },
  { id: 'xx-crisisgroup', name: 'Crisis Group', region: null, url: 'https://www.crisisgroup.org/rss' },
  { id: 'xx-armscontrol', name: 'Arms Control Association', region: null, url: 'https://www.armscontrol.org/rss.xml' },
  { id: 'xx-diplomat', name: 'The Diplomat', region: 'east-asia', url: 'https://thediplomat.com/feed/' },
  { id: 'xx-france24', name: 'France 24', region: null, url: 'https://www.france24.com/en/rss' },
];

// ÐŸÐ¾Ð¸ÑÐºÐ¾Ð²Ñ‹Ðµ Ð·Ð°Ð¿Ñ€Ð¾ÑÑ‹: 16 Â«ÑÐºÐ°Ð»ÑŒÐ¿ÐµÐ»ÑŒÐ½Ñ‹Ñ…Â» Ð·Ð°Ð¿Ñ€Ð¾ÑÐ¾Ð² Ð½ÐµÐ´ÐµÐ»Ð¸ 2026-11-22 + Ñ‚ÐµÐ¼Ð°Ñ‚Ð¸Ñ‡ÐµÑÐºÐ¸Ðµ Ð·Ð°Ð¿Ñ€Ð¾ÑÑ‹
// Ð¿Ð¾ ÐºÑ€Ð¸Ñ‚ÐµÑ€Ð¸ÑÐ¼ D1â€“D9, Ñ‡Ñ‚Ð¾Ð±Ñ‹ Ð½Ð°Ð±Ñ€Ð°Ñ‚ÑŒ ÐºÐ°Ð½Ð´Ð¸Ð´Ð°Ñ‚Ð¾Ð² Ð½Ð° Ð²ÑÐµ 46 ÐºÑ€Ð¸Ñ‚ÐµÑ€Ð¸ÐµÐ² Ð¸ 12 Ñ€ÐµÐ³Ð¸Ð¾Ð½Ð¾Ð².
const queries = [
  'war escalation', 'nuclear weapons alert', 'military exercises', 'mobilization',
  'sanctions package', 'ceasefire talks', 'troop deployment', 'missile strikes',
  'oil price surge', 'gold record high', 'airspace closed', 'cyberattack critical infrastructure',
  'evacuation border', 'martial law', 'arms deliveries', 'internet shutdown',
  'nuclear treaty withdrawal', 'drone strike', 'naval blockade', 'submarine deployment',
  'protests unrest', 'coup attempt', 'refugee crisis', 'famine food crisis',
  'pandemic outbreak', 'earthquake flood disaster', 'climate talks summit',
  'central bank rate decision', 'trade tariff agreement', 'currency crisis debt default',
  'peace agreement signed', 'hostage prisoner swap', 'border clash',
  'Ukraine Russia', 'Israel Gaza Lebanon', 'Iran nuclear', 'North Korea missile',
  'China Taiwan', 'Venezuela', 'Sudan Congo M23', 'Haiti gangs', 'Myanmar',
  'Hormuz tanker', 'NATO exercises', 'Georgia Tbilisi', 'Armenia Azerbaijan',
  'Balkans Serbia Kosovo', 'Moldova Transnistria', 'Somalia attack',
  'arms control inspection', 'hypersonic missile test', 'satellite launch military',
];

const searchFeeds = queries.map((q) => ({
  id: 'bq-' + q.replace(/\s+/g, '-'),
  name: 'BingNews: ' + q,
  region: null,
  url: 'https://www.bing.com/news/search?q=' + encodeURIComponent(q) + '&format=rss',
}));

const all = [...feeds, ...extraFeeds, ...searchFeeds];

function strip(s) {
  return (s || '')
    .replace(/<!\[CDATA\[|\]\]>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(AMP + 'nbsp;', ' ')
    .replace(AMP + 'amp;', AMP)
    .replace(AMP + 'lt;', '<')
    .replace(AMP + 'gt;', '>')
    .replace(AMP + 'quot;', '"')
    .replace(new RegExp(AMP + '#0?39;|' + AMP + '#8217;', 'g'), "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function tag(xml, name) {
  const m = xml.match(new RegExp('<' + name + '[^>]*>([\\s\\S]*?)</' + name + '>', 'i'));
  return m ? strip(m[1]) : '';
}

// Bing Ð¾Ñ‚Ð´Ð°Ñ‘Ñ‚ ÑÑÑ‹Ð»ÐºÐ¸ Ñ‡ÐµÑ€ÐµÐ· apiclick.aspx?url=<Ñ€ÐµÐ°Ð»ÑŒÐ½Ñ‹Ð¹ URL> â€” Ñ€Ð°ÑÐ¿Ð°ÐºÐ¾Ð²Ñ‹Ð²Ð°ÐµÐ¼.
function realUrl(link) {
  if (!link) return link;
  if (!/apiclick\.aspx/i.test(link)) return link;
  try {
    const u = new URL(link);
    return u.searchParams.get('url') || link;
  } catch {
    return link;
  }
}

function parseItems(xml) {
  const out = [];
  const blocks = xml.split(/<item[\s>]/i).slice(1).map((b) => '<item ' + b);
  const entries = xml.split(/<entry[\s>]/i).slice(1).map((b) => '<entry ' + b);
  for (const raw of [...blocks, ...entries]) {
    const block = raw.split(/<\/item>|<\/entry>/i)[0];
    const title = tag(block, 'title');
    let link = tag(block, 'link');
    if (!link) {
      const m = block.match(/<link[^>]*href="([^"]+)"/i);
      if (m) link = m[1];
    }
    const date = tag(block, 'pubDate') || tag(block, 'updated') || tag(block, 'published') || tag(block, 'dc:date');
    const desc = tag(block, 'description') || tag(block, 'summary') || tag(block, 'content');
    const source = tag(block, 'News:Source') || tag(block, 'source');
    if (title) out.push({ title, link: realUrl(link), date, source, desc: desc.slice(0, 400) });
  }
  return out;
}

function inWindow(dateStr) {
  if (!dateStr) return false;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return false;
  const iso = d.toISOString().slice(0, 10);
  return iso >= WINDOW.from && iso <= WINDOW.to;
}

async function one(f) {
  let xml = '';
  try {
    const r = await fetch(f.url, { headers: { 'user-agent': UA, accept: 'application/rss+xml, application/xml, text/xml, */*' }, signal: AbortSignal.timeout(15000) });
    if (!r.ok) return { stat: `${f.id}: HTTP ${r.status}`, kept: [] };
    xml = await r.text();
  } catch (e) {
    return { stat: `${f.id}: ERR ${e.message}`, kept: [] };
  }
  const items = parseItems(xml);
  const kept = items.filter((it) => inWindow(it.date))
    .map((it) => ({ ...it, feed_id: f.id, feed_name: f.name, region: f.region }));
  return { stat: `${f.id}: ok ${kept.length}/${items.length}`, kept };
}

const results = [];
const POOL = 4;
let idx = 0;
await Promise.all(Array.from({ length: POOL }, async () => {
  while (idx < all.length) {
    const f = all[idx++];
    results.push(await one(f));
    await new Promise((r) => setTimeout(r, 250));
  }
}));

const kept = results.flatMap((r) => r.kept);
const stat = results.map((r) => r.stat).sort();

writeFileSync('calc/input/drafts/candidates-2026-12-06.json', JSON.stringify({
  window: WINDOW,
  fetched_at: new Date().toISOString(),
  stats: stat,
  items: kept,
}, null, 1), 'utf8');

console.log(stat.join('\n'));
console.log('kept items:', kept.length);
