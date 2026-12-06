// Разворачивает bing apiclick.aspx-ссылки в кандидатах недели 2026-12-06.
import { readFileSync, writeFileSync } from 'node:fs';
const root = 'C:/Users/1/Projects/Cassandra Index';
const file = root + '/calc/input/drafts/candidates-2026-12-06.json';
const cand = JSON.parse(readFileSync(file, 'utf8'));
const AMP = String.fromCharCode(38) + 'amp;';
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
let fixed = 0, failed = 0;
for (const item of cand.items) {
  if (!/bing\.com/i.test(hostOf(item.link))) continue;
  const decoded = item.link.replaceAll(AMP, String.fromCharCode(38));
  try {
    const u = new URL(decoded);
    const real = u.searchParams.get('url') || u.searchParams.get('u');
    if (real && /^https?:/i.test(real)) { item.link = real; fixed++; } else { failed++; }
  } catch { failed++; }
}
writeFileSync(file, JSON.stringify(cand, null, 2), 'utf8');
const left = cand.items.filter((i) => /bing\.com/i.test(hostOf(i.link))).length;
console.log('fixed:', fixed, 'failed:', failed, 'bing-left:', left, 'total:', cand.items.length);
