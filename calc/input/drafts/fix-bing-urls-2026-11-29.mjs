// Разворачивает bing apiclick.aspx-ссылки в кандидатах недели 2026-11-29.
// Сырой link содержит HTML-экранированный '&amp;url=', поэтому searchParams
// в fetch-скрипте не видел параметр. Здесь декодируем сначала, потом unwrap.
import { readFileSync, writeFileSync } from 'node:fs';

const root = 'C:/Users/1/Projects/Cassandra Index';
const file = root + '/calc/input/drafts/candidates-2026-11-29.json';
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
    if (real && /^https?:/i.test(real)) {
      item.link = real;
      fixed++;
    } else {
      failed++;
    }
  } catch {
    failed++;
  }
}

writeFileSync(file, JSON.stringify(cand, null, 2), 'utf8');

// пересобираем TSV
const rows = cand.items
  .map((i) => {
    let host = '';
    try { host = new URL(i.link).hostname.replace(/^www\./, ''); } catch {}
    const d = new Date(i.date);
    const day = Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
    return [day, host, i.source || '', (i.title || '').replace(/\t/g, ' '), i.link].join('\t');
  })
  .sort();
writeFileSync(root + '/calc/input/drafts/candidates-2026-11-29.tsv', rows.join('\n'), 'utf8');

const left = cand.items.filter((i) => /bing\.com/i.test(hostOf(i.link))).length;
console.log('fixed:', fixed, 'failed:', failed, 'bing-left:', left, 'total:', cand.items.length);
