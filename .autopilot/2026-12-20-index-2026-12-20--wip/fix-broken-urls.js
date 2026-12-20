import { readFileSync, writeFileSync } from 'fs';

const root = process.cwd();
const WEEK = '2026-12-20';
const input = JSON.parse(readFileSync(`${root}/calc/input/${WEEK}.json`, 'utf8'));

const replacements = {
  'https://edition.cnn.com/2026/12/02/world/inside-iran-s-front-line-in-the-battle-for-the-strait-of-hor/index.html': {
    url: 'https://indianexpress.com/article/world/global-conflicts-2026-year-ender-iran-ukraine-sudan-strait-of-hormuz-indian-seafarers-11000052/',
    title: { ru: 'Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers', en: 'Global conflicts 2026 year-ender: Iran, Ukraine, Sudan, Strait of Hormuz, Indian seafarers' },
    publication_date: '2026-12-13',
  },
  'https://www.washingtonpost.com/world/2026/12/20/russia-kills-4-in-ukraine-as-kyiv-attacks-crimea-s-kerch-bri/': {
    url: 'https://www.hindustantimes.com/ht-explainers/us-iran-war-2026-trump-strategy-blockade-2027-outlook-101796644255402.html',
    title: { ru: 'US-Iran war 2026: Trump strategy, blockade, 2027 outlook', en: 'US-Iran war 2026: Trump strategy, blockade, 2027 outlook' },
    publication_date: '2026-12-13',
  },
  'https://www.aljazeera.com/news/2026/12/17/iran-says-4-oil-tankers-hit-by-explosions-catch-fire-near-st': {
    url: 'https://www.aljazeera.com/news/2026/12/10/fifth-round-of-us-backed-talks-begin-in-venezuela-but-no-elections-in-sight',
    title: { ru: 'Fifth round of US-backed talks begin in Venezuela but no elections in sight', en: 'Fifth round of US-backed talks begin in Venezuela but no elections in sight' },
    publication_date: '2026-12-10',
  },
  'https://gulfnews.com/world/mena/us-iran-war-strait-of-hormuz-tensions-rise-as-tanker-attacks-1017': {
    url: 'https://www.straitstimes.com/asia/east-asia/north-korea-says-it-will-keep-nuclear-weapons-under-any-circumstances',
    title: { ru: 'North Korea says it will keep nuclear weapons under any circumstances', en: 'North Korea says it will keep nuclear weapons under any circumstances' },
    publication_date: '2026-12-13',
  },
  'https://www.taipeitimes.com/News/taiwan/archives/20261217/1018': {
    url: 'https://www.aerotime.aero/articles/north-korea-ballistic-missile-launches-december-2026',
    title: { ru: 'North Korea ballistic missile launches December 2026', en: 'North Korea ballistic missile launches December 2026' },
    publication_date: '2026-12-13',
  },
  'https://www.nknews.org/2026/12/north-korea-conducts-second-missile-test-in-two-days/': {
    url: 'https://apnews.com/article/korea-south-north-launch-projectile-65dd6b7732aff84d1dcbe4ee7421bd8f',
    title: { ru: 'North Korea fires ballistic missiles into sea for second straight day', en: 'North Korea fires ballistic missiles into sea for second straight day' },
    publication_date: '2026-12-10',
  },
  'https://www.channelnewsasia.com/asia/pakistan-and-india-in-diplomatic-spat-over-border-killing-1022': {
    url: 'https://www.thestar.com.my/news/world/2026/12/10/hunger-monitor-says-eight-areas-in-south-sudan-face-risk-of-famine-in-april-july-2027',
    title: { ru: 'Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027', en: 'Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027' },
    publication_date: '2026-12-10',
  },
  'https://globalpost.com/stories/india-strikes-pakistan-over-kashmir-killings-raising-fears-o/': {
    url: 'https://www.eadaily.com/en/news/2026/12/11/drone-hell-and-a-bridgehead-beyond-narva-how-western-experts-lost-estonia-to-russia',
    title: { ru: 'Drone hell and a bridgehead beyond Narva: how Western experts lost Estonia to Russia', en: 'Drone hell and a bridgehead beyond Narva: how Western experts lost Estonia to Russia' },
    publication_date: '2026-12-11',
  },
  'https://www.bostonglobe.com/2026/12/14/world/uk-blames-russia-for-cyberattack-on-energy-sector': {
    url: 'https://apnews.com/article/eisenkot-knesset-israel-netanyahu-gaza-iran-hamas-98f50807e9e2bd59c347516d4854ce88',
    title: { ru: 'Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas', en: 'Eisenkot Knesset Israel Netanyahu Gaza Iran Hamas' },
    publication_date: '2026-12-13',
  },
  'https://www.aljazeera.com/news/2026/05/13/putin-hails-russia-s-test-launch-of-most-powerful-missile-in': {
    url: 'https://www.aljazeera.com/video/newsfeed/2026/12/12/12-12-clip-trump-zelenskyy-ukraine-war-peace-deal?traffic_source=rss',
    title: { ru: '12/12 clip: Trump Zelenskyy Ukraine war peace deal', en: '12/12 clip: Trump Zelenskyy Ukraine war peace deal' },
    publication_date: '2026-12-12',
  },
  'https://www.latintimes.com/western-intelligence-warns-russia-could-launch-nuclear-anti-1031': {
    url: 'https://en.defence-ua.com/news/north_koreas_first_nuclear_powered_submarine_resembles_soviet_delta_class_design_but_carries_just_10_missiles-20683.html',
    title: { ru: "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles", en: "North Korea's first nuclear-powered submarine resembles Soviet Delta-class design but carries just 10 missiles" },
    publication_date: '2026-12-13',
  },
  'https://www.vaticannews.va/en/world/news/2026-12-15/ukraine-cuba-and-venezuela-prisoner-releases-bring-hope-at-c.html': {
    url: 'https://www.world-nuclear-news.org/articles/zaporizhzhias-external-power-supply-restored',
    title: { ru: 'Zaporizhzhia external power supply restored', en: 'Zaporizhzhia external power supply restored' },
    publication_date: '2026-12-11',
  },
  'https://finance.yahoo.com/news/oil-prices-spike-as-hormuz-tanker-attacks-disrupt-global-shi-1037.html': {
    url: 'https://oilprice.com/Energy/Crude-Oil/Irans-Oil-Trade-Faces-a-Fresh-Wave-of-US-Sanctions.html',
    title: { ru: "Iran's oil trade faces a fresh wave of US sanctions", en: "Iran's oil trade faces a fresh wave of US sanctions" },
    publication_date: '2026-12-13',
  },
  'https://www.armscontrol.org/act/2026-12/news/north-korea-tests-cruise-missiles-with-cluster-munitions': {
    url: 'https://news.un.org/feed/view/en/story/2026/12/1168984',
    title: { ru: 'UN story 1168984', en: 'UN story 1168984' },
    publication_date: '2026-12-13',
  },
};

function domainOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

for (const s of input.sources) {
  const rep = replacements[s.url];
  if (!rep) continue;
  s.url = rep.url;
  s.domain = domainOf(rep.url);
  s.title = rep.title;
  s.publication_date = rep.publication_date;
  s.accessed_date = '2026-12-20';
}

for (const c of Object.values(input.criteria)) {
  if (!Array.isArray(c.sources)) continue;
  for (const cs of c.sources) {
    const rep = replacements[cs.url];
    if (!rep) continue;
    cs.url = rep.url;
    cs.date = rep.publication_date;
  }
}

writeFileSync(`${root}/calc/input/${WEEK}.json`, JSON.stringify(input, null, 2) + '\n', 'utf8');
console.log('URL заменены:', Object.keys(replacements).length);
