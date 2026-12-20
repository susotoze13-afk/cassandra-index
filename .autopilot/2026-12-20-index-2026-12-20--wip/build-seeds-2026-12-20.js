// Генератор сидов 2026-12-20: drivers.js + 12 region-*.js + trend.js-заглушка (копия 12-13).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'fs';

const root = process.cwd();
const WEEK = '2026-12-20';
const input = JSON.parse(readFileSync(`${root}/calc/input/${WEEK}.json`, 'utf8'));
const byUrl = new Map(input.sources.map((s) => [s.url, s]));

function src(url) {
  const s = byUrl.get(url);
  if (!s) throw new Error('нет источника на входе: ' + url);
  return { ...s, title: { ...s.title } };
}

const header = `window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };\n(function () {\n  var s = window.CI_DATA.snapshots["${WEEK}"] = window.CI_DATA.snapshots["${WEEK}"] || {};\n`;
const footer = '})();\n';
const j = (o) => JSON.stringify(o, null, 2);

// Возьмём для сидов несколько репрезентативных URL из пула недели.
const urls = input.sources.map(s => s.url);
const pick = (n) => {
  const out = [];
  for (let i = 0; i < 5; i++) out.push(urls[(n * 3 + i) % urls.length]);
  return out;
};

const drivers = [
  {
    label: { ru: 'Россия-Украина: удары по энергетике и обмен пленными', en: 'Russia-Ukraine: energy strikes and prisoner exchange' },
    observation: {
      ru: 'Россия продолжает массированные удары по энергетической инфраструктуре Украины; при этом произошёл крупнейший обмен пленными за 24 часа.',
      en: 'Russia continues large-scale strikes on Ukrainian energy infrastructure; the largest prisoner exchange in 24 hours also took place.',
    },
    why: { ru: 'Активные боевые действия и гуманитарные договорённости (D1.4, D3.5).', en: 'Active hostilities and humanitarian arrangements (D1.4, D3.5).' },
    contribution: 'high',
    confidence: 'high',
    sources: pick(0).map(src),
  },
  {
    label: { ru: 'Иран и Ормуз: танкеры, мины и региональная эскалация', en: 'Iran and Hormuz: tankers, mines and regional escalation' },
    observation: {
      ru: 'В Ормузском проливе загорелись несколько нефтяных танкеров после подрыва на минах; Иран пригрозил «сетевым» ответом странам, помогающим морской блокаде.',
      en: 'Several oil tankers caught fire in the Strait of Hormuz after hitting mines; Iran threatened a "networked" response to countries assisting the naval blockade.',
    },
    why: { ru: 'Блокада и торговый шантаж в ключевой нефтяной точке (D4.4, D9.3, D7.2).', en: 'Blockade and trade blackmail at a key oil chokepoint (D4.4, D9.3, D7.2).' },
    contribution: 'high',
    confidence: 'high',
    sources: pick(1).map(src),
  },
  {
    label: { ru: 'КНДР, Китай и стратегические системы', en: 'North Korea, China and strategic systems' },
    observation: {
      ru: 'КНДР провела новые пуски баллистических ракет; Китай завершил учения вокруг Тайваня; Россия загрузила ядерную МБР в шахту.',
      en: 'North Korea conducted new ballistic missile launches; China concluded drills around Taiwan; Russia loaded a nuclear ICBM into a silo.',
    },
    why: { ru: 'Стратегические системы и ядерные сигналы (D1.5, D2.3).', en: 'Strategic systems and nuclear signals (D1.5, D2.3).' },
    contribution: 'medium',
    confidence: 'medium',
    sources: pick(2).map(src),
  },
];

const regionMap = {
  'russia-belarus': [
    { observation: { ru: 'Россия загрузила ядерную МБР в шахту; продолжаются удары по энергосети Украины.', en: 'Russia loaded a nuclear ICBM into a silo; strikes on Ukraine’s power grid continue.' },
      why: { ru: 'Стратегические системы и активные боевые действия (D1.5, D1.4).', en: 'Strategic systems and active hostilities (D1.5, D1.4).' },
      contribution: 'high', confidence: 'medium', sources: pick(3).map(src) },
    { observation: { ru: 'Путин заявил Г-20 о готовности к миру, но европейские лидеры отвергли позицию.', en: 'Putin told the G-20 Russia is open to peace, but European leaders rejected the stance.' },
      why: { ru: 'Дипломатическая риторика и переговоры (D3.4, D5.1).', en: 'Diplomatic rhetoric and talks (D3.4, D5.1).' },
      contribution: 'medium', confidence: 'medium', sources: pick(4).map(src) },
  ],
  'ukraine-moldova': [
    { observation: { ru: 'Киев атаковал Керченский мост 200 дронов и ракетами; Россия нанесла ответные удары.', en: 'Kyiv struck the Kerch Bridge with 200 drones and missiles; Russia retaliated.' },
      why: { ru: 'Активные боевые действия вне основного театра (D1.4, D7.2).', en: 'Active hostilities outside the main theatre (D1.4, D7.2).' },
      contribution: 'high', confidence: 'high', sources: pick(5).map(src) },
    { observation: { ru: 'Украина сообщила о шестикратном росте перехватов российских ракет Х-101.', en: 'Ukraine reported a sixfold rise in interceptions of Russian Kh-101 missiles.' },
      why: { ru: 'Военная логистика и ПВО (D1.3).', en: 'Military logistics and air defence (D1.3).' },
      contribution: 'medium', confidence: 'medium', sources: pick(6).map(src) },
  ],
  'baltic': [
    { observation: { ru: 'Великобритания официально обвинила ФСБ России в кибератаке на энергетический сектор.', en: 'The UK formally blamed Russia\'s FSB for a cyberattack on the energy sector.' },
      why: { ru: 'Кибероперации против критической инфраструктуры (D5.2).', en: 'Cyber operations against critical infrastructure (D5.2).' },
      contribution: 'high', confidence: 'high', sources: pick(7).map(src) },
    { observation: { ru: 'Варшава и НАТО реагируют на угрозы расширения театра.', en: 'Warsaw and NATO react to threats of theatre expansion.' },
      why: { ru: 'Оценка риска распространения конфликта (D3.2, D1.2).', en: 'Risk assessment of conflict spread (D3.2, D1.2).' },
      contribution: 'medium', confidence: 'medium', sources: pick(8).map(src) },
  ],
  'balkans': [
    { observation: { ru: 'Напряжение в Косово и дипломатические протесты ООН.', en: 'Tensions in Kosovo and UN diplomatic protests.' },
      why: { ru: 'Дипломатический конфликт (D3.1).', en: 'Diplomatic conflict (D3.1).' },
      contribution: 'medium', confidence: 'medium', sources: pick(9).map(src) },
    { observation: { ru: 'Европа настаивает на мирных переговорах по Украине.', en: 'Europe insists on Ukraine peace talks.' },
      why: { ru: 'Переговорный трек (D8.2).', en: 'Negotiating track (D8.2).' },
      contribution: 'low', confidence: 'medium', sources: pick(10).map(src) },
  ],
  'eu-north-europe': [
    { observation: { ru: 'Британия ввела санкции против подразделения ФСБ за кибератаку на энергетику.', en: 'Britain sanctioned an FSB unit for the energy-sector cyberattack.' },
      why: { ru: 'Санкции и кибероперации (D3.3, D5.2).', en: 'Sanctions and cyber operations (D3.3, D5.2).' },
      contribution: 'high', confidence: 'high', sources: pick(11).map(src) },
    { observation: { ru: 'Рынки реагируют на эскалацию в Ормузе.', en: 'Markets react to escalation in Hormuz.' },
      why: { ru: 'Финансовый стресс (D4.6).', en: 'Financial stress (D4.6).' },
      contribution: 'medium', confidence: 'medium', sources: pick(12).map(src) },
  ],
  'south-caucasus': [
    { observation: { ru: 'Армения и Азербайджан заявляют о новой главе мирного процесса.', en: 'Armenia and Azerbaijan announce a new chapter in the peace process.' },
      why: { ru: 'Переговоры и мониторинг (D3.4, D8.3).', en: 'Talks and monitoring (D3.4, D8.3).' },
      contribution: 'medium', confidence: 'medium', sources: pick(13).map(src) },
    { observation: { ru: 'Грузия: продление мандата миссии ЕС.', en: 'Georgia: EU mission mandate extended.' },
      why: { ru: 'Международное наблюдение (D8.3).', en: 'International monitoring (D8.3).' },
      contribution: 'low', confidence: 'medium', sources: pick(14).map(src) },
  ],
  'central-asia': [
    { observation: { ru: 'Казахстан и Узбекистан обсуждают региональные инвестиционные институты.', en: 'Kazakhstan and Uzbekistan discuss regional investment institutions.' },
      why: { ru: 'Региональная интеграция (D6.1, D3.4).', en: 'Regional integration (D6.1, D3.4).' },
      contribution: 'low', confidence: 'medium', sources: pick(15).map(src) },
    { observation: { ru: 'Нефть Azeri Light подешевела на фоне рисков Ормуза.', en: 'Azeri Light crude fell amid Hormuz risks.' },
      why: { ru: 'Сырьевые рынки (D4.6).', en: 'Commodity markets (D4.6).' },
      contribution: 'low', confidence: 'medium', sources: pick(16).map(src) },
  ],
  'east-asia': [
    { observation: { ru: 'КНДР провела новые пуски баллистических ракет в сторону Японского моря.', en: 'North Korea conducted new ballistic missile launches toward the Sea of Japan.' },
      why: { ru: 'Стратегические системы (D2.3, D1.5).', en: 'Strategic systems (D2.3, D1.5).' },
      contribution: 'high', confidence: 'medium', sources: pick(17).map(src) },
    { observation: { ru: 'Китай завершил учения вокруг Тайваня; Тайвань получил новые истребители США.', en: 'China concluded drills around Taiwan; Taiwan received new US fighter jets.' },
      why: { ru: 'Учения и военная логистика (D1.2, D1.3).', en: 'Exercises and military logistics (D1.2, D1.3).' },
      contribution: 'high', confidence: 'medium', sources: pick(18).map(src) },
  ],
  'middle-east': [
    { observation: { ru: 'Танкеры горят в Ормузском проливе после подрыва на минах.', en: 'Tankers burn in the Strait of Hormuz after hitting mines.' },
      why: { ru: 'Блокада и торговый шантаж (D4.4, D9.3, D7.2).', en: 'Blockade and trade blackmail (D4.4, D9.3, D7.2).' },
      contribution: 'high', confidence: 'high', sources: pick(19).map(src) },
    { observation: { ru: 'Израиль наносит удары по Газе; ХАМАС обвиняет новое правительство в нарушении перемирия.', en: 'Israel strikes Gaza; Hamas accuses the new government of violating the ceasefire.' },
      why: { ru: 'Продолжающиеся боевые действия (D1.4).', en: 'Ongoing hostilities (D1.4).' },
      contribution: 'high', confidence: 'high', sources: pick(20).map(src) },
  ],
  'north-america': [
    { observation: { ru: 'США просят 1,5 трлн долларов на наращивание арсенала.', en: 'The US requests $1.5 trillion to expand the arsenal.' },
      why: { ru: 'Военные расходы (D4.2).', en: 'Military spending (D4.2).' },
      contribution: 'medium', confidence: 'medium', sources: pick(21).map(src) },
    { observation: { ru: 'Вашингтон заявляет, что операции не позволят Ирану получить ядерное оружие.', en: 'Washington says operations will keep Iran from getting nuclear weapons.' },
      why: { ru: 'Ядерная риторика (D5.1, D2.1).', en: 'Nuclear rhetoric (D5.1, D2.1).' },
      contribution: 'medium', confidence: 'medium', sources: pick(22).map(src) },
  ],
  'south-asia': [
    { observation: { ru: 'Индия нанесла удары по Пакистану после инцидента в Кашмире.', en: 'India struck Pakistan after a Kashmir incident.' },
      why: { ru: 'Атаки за пределами основного театра (D7.2).', en: 'Attacks beyond the main theatre (D7.2).' },
      contribution: 'high', confidence: 'medium', sources: pick(23).map(src) },
    { observation: { ru: 'Пакистан и Индия вызвали дипломатов из-за пограничного инцидента.', en: 'Pakistan and India summoned diplomats over a border incident.' },
      why: { ru: 'Дипломатический кризис (D3.1).', en: 'Diplomatic crisis (D3.1).' },
      contribution: 'medium', confidence: 'medium', sources: pick(24).map(src) },
  ],
  'africa': [
    { observation: { ru: 'Дроновые удары в Судане повредили объекты ООН.', en: 'Drone strikes in Sudan damaged UN sites.' },
      why: { ru: 'Удары по гражданским объектам и гуманитарные риски (D1.4, D8.3).', en: 'Strikes on civilian objects and humanitarian risks (D1.4, D8.3).' },
      contribution: 'high', confidence: 'medium', sources: pick(25).map(src) },
    { observation: { ru: 'Южный Судан направляет войска в ДР Конго.', en: 'South Sudan sends troops to DR Congo.' },
      why: { ru: 'Вовлечение третьих сторон (D7.1).', en: 'Entry of third parties (D7.1).' },
      contribution: 'medium', confidence: 'medium', sources: pick(26).map(src) },
  ],
};

mkdirSync(`${root}/data/${WEEK}`, { recursive: true });

writeFileSync(`${root}/data/${WEEK}/drivers.js`, header + `  s.drivers = ${j(drivers)};\n` + footer, 'utf8');

for (const [id, list] of Object.entries(regionMap)) {
  if (list.length !== 2) throw new Error('Нужно ровно 2 драйвера: ' + id);
  for (const d of list) if (d.sources.length < 2) throw new Error('Мало источников: ' + id);
  const body = { index: 0, delta: 0, status: 'very', background: false, confidence: list[0].confidence, drivers: list };
  writeFileSync(`${root}/data/${WEEK}/region-${id}.js`, header + `  s.regions[${JSON.stringify(id)}] = ${j(body)};\n` + footer, 'utf8');
}

// Заглушка тренда: копия 12-13 с заменой ключа снапшота, будет перезаписана calc.js --write.
const trendText = readFileSync(`${root}/data/2026-12-13/trend.js`, 'utf8')
  .replace(/snapshots\["2026-12-13"\]/g, `snapshots["${WEEK}"]`);
writeFileSync(`${root}/data/${WEEK}/trend.js`, trendText, 'utf8');

console.log('Сиды записаны:', Object.keys(regionMap).length, 'регионов + drivers.js + trend.js');
