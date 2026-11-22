// Поиск кандидатов по ключевым словам для build-input-2026-11-22.mjs
import { readFileSync } from 'node:fs';
const root = 'C:/Users/1/Projects/Cassandra Index';
const cand = JSON.parse(readFileSync(root + '/calc/input/drafts/candidates-2026-11-22.json', 'utf8'));
const clean = (s) => (s || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&apos;|&#0?39;/g, "'")
  .replace(/&#8217;/g, "'").replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

const queries = [
  ['APEC/peace', /peace declaration|APEC.*summit|Xi.*APEC|Trump.*Xi|Putin.*Xi|trilateral/i],
  ['Myanmar/Rohingya', /Myanmar|Rohingya|genocide|ICJ/i],
  ['Nasdaq/Anthropic', /Nasdaq|Anthropic|Nvidia|stock.*crash|market.*selloff|worst.*week/i],
  ['Embassy/Kyiv', /embass|Kyiv.*strike|Crimean.*bridge|Crimea.*bridge|Russian.*strike/i],
  ['Bahrain/Hormuz/Iran', /Bahrain|Hormuz|Iran.*attack|Houthi.*strike|tanker.*mine|Iran.*target/i],
  ['Poland/NATO', /Poland.*missile|missile.*Poland|NATO.*Poland|Polish.*territory|Polish.*president/i],
  ['Cyber/FBI', /cyber.*attack|FBI.*cyber|USDA.*hack|NCIC.*breach|hacker.*US|cyber.*chief|offensive.*cyber/i],
  ['KillerRobots', /killer robot|autonomous weapon|ban.*weapons.*talks|lethal.*autonomous/i],
  ['Zelensky/Evac', /Zelensky.*evacuat|evacuat.*cities|evacuat.*Ukraine|Zelensky.*G-20/i],
  ['IranNuclear', /Iran.*nuclear.*deadlock|nuclear.*talks.*deadlock|Iran.*nuclear/i],
  ['Protests', /France.*protest|protest.*France|Lisbon.*protest|Belgium.*farmer|Germany.*rail/i],
  ['COP31/Climate', /COP31|climate.*talks|climate.*change/i],
  ['Sanctions', /sanctions.*Russian.*oil|Russian.*oil.*sanctions|EU.*sanctions|sanctions.*EU|tariff.*truce/i],
  ['Haiti', /Haiti.*gang|gang.*Haiti/i],
  ['Somalia', /Somalia.*attack|Al-Shabaab/i],
  ['Mexico', /gunmen.*Mexico|Mexico.*gunmen|Mexico.*kill/i],
  ['Tbilisi/Georgia', /Georgia.*plane crash|plane.*crash|Tbilisi/i],
  ['Lebanon/Gaza', /Israel.*Lebanon.*ceasefire|Lebanon.*ceasefire|Gaza.*ceasefire|ceasefire.*Gaza/i],
  ['NorthKorea', /Kim.*Jong.*Un|North Korea/i],
  ['Fed/Markets', /Fed.*rate|rate.*cut|rate.*signal/i],
  ['Oil/Gas', /oil.*prices|prices.*oil|gas.*storage|EU.*gas/i],
  ['Sudan/DRC', /Sudan|Congo.*M23|M23.*Congo/i],
  ['Venezuela', /Venezuela|Maduro/i],
  ['Poland2', /Polish|Poland/i],
  ['Crimea', /Crimea|Crimean/i],
  ['Myanmar2', /Myanmar|Rohingya/i],
  ['Bahrain2', /Bahrain/i],
  ['Hormuz2', /Hormuz|tanker/i],
  ['Ukraine', /Ukraine.*strike|strike.*Ukraine|Russian.*attack/i],
  ['EU/Sanctions2', /EU.*sanction|European.*sanction/i],
  ['Tariff', /tariff|trade.*war/i],
  ['Dollar/Currency', /dollar|currency|yuan|ruble/i],
  ['Defense', /defense.*spend|weapons.*deal|military.*aid/i],
  ['Migration/Refugee', /refugee|migrant|displaced/i],
  ['Earthquake/Flood', /earthquake|flood|storm|extreme.*weather/i],
  ['Food/Water', /food.*crisis|hunger|famine|water.*scarcity/i],
  ['Epidemic', /epidemic|outbreak|pandemic/i],
  ['Oil spill', /oil.*spill|environmental.*disaster/i],
  ['Energy', /energy.*crisis|energy.*security|power.*grid/i],
  ['Diplomacy', /diplomatic|summit|talks.*meet/i],
  ['UN/ICC', /UN.*rights|ICC|International.*Court/i],
  ['Military', /military.*operation|army.*strike|drone.*strike/i],
  ['Cyber2', /cyber|hack|breach/i],
  ['Protest2', /protest|riot|unrest/i],
  ['Nuclear', /nuclear/i],
  ['Israel', /Israel|Israeli/i],
  ['Russia', /Russia|Russian/i],
  ['China', /China|Chinese|Beijing/i],
  ['Trump', /Trump/i],
  ['EU', /European Union|EU\b/i],
  ['Iran2', /Iran|Iranian/i],
  ['Ukraine2', /Ukraine|Ukrainian|Kyiv/i],
];

for (const [label, re] of queries) {
  const hits = cand.items.filter((i) => re.test(clean(i.title)));
  console.log(`\n=== ${label} (${hits.length}) ===`);
  hits.slice(0, 6).forEach((i) => {
    const d = new Date(i.date);
    const ds = Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
    console.log(`  ${hostOf(i.link)} | ${ds} | ${clean(i.title).slice(0, 85)}`);
  });
}
