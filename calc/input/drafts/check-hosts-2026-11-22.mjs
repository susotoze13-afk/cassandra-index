import { readFileSync } from 'node:fs';
const root = 'C:/Users/1/Projects/Cassandra Index';
const cand = JSON.parse(readFileSync(root + '/calc/input/drafts/candidates-2026-11-22.json', 'utf8'));
const clean = (s) => (s || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&apos;|&#0?39;/g, "'")
  .replace(/&#8217;/g, "'").replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

// Check all hosts used in build script
const hosts = ['news.un.org','aa.com.tr','scmp.com','tass.com','japantimes.co.jp','theguardian.com','africanews.com','aljazeera.com','al-monitor.com','washingtonpost.com','straitstimes.com','hindustantimes.com','npr.org','iranintl.com','balkaninsight.com','n1info.rs','civil.ge','oc-media.org','oilprice.com'];
for (const h of hosts) {
  const hits = cand.items.filter(i => hostOf(i.link) === h);
  console.log(`${h}: ${hits.length} items`);
}
console.log('\n--- news.un.org titles ---');
cand.items.filter(i => hostOf(i.link) === 'news.un.org').forEach(i => console.log(' ', clean(i.title).slice(0,100)));
console.log('\n--- africanews titles (Haiti/Gaza/Ethiopia) ---');
cand.items.filter(i => hostOf(i.link) === 'africanews.com' && /Haiti|Gaza|Ethiopia|displaced|Canary|Senegal|Tunis/i.test(clean(i.title))).forEach(i => console.log(' ', clean(i.title).slice(0,100)));
console.log('\n--- aljazeera titles ---');
cand.items.filter(i => hostOf(i.link) === 'aljazeera.com').forEach(i => console.log(' ', clean(i.title).slice(0,100)));
console.log('\n--- al-monitor titles ---');
cand.items.filter(i => hostOf(i.link) === 'al-monitor.com').forEach(i => console.log(' ', clean(i.title).slice(0,100)));
