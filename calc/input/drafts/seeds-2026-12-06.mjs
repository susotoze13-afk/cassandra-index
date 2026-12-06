// Редакционные сиды недели 2026-12-06 (окно 2026-11-30…2026-12-06).
// Источники берутся строго из calc/input/2026-12-06.json по id:
// иначе linkcheck не увидит эти URL как источники недели.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = 'C:/Users/1/Projects/Cassandra Index';
const WEEK = '2026-12-06';
const input = JSON.parse(readFileSync(root + '/calc/input/' + WEEK + '.json', 'utf8'));
const byId = new Map(input.sources.map((s) => [s.id, s]));

const src = (id) => {
  const s = byId.get(id);
  if (!s) throw new Error('нет источника на входе: ' + id);
  return { ...s, title: { ...s.title } };
};

const header = `window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };\n(function () {\n  var s = window.CI_DATA.snapshots["${WEEK}"] = window.CI_DATA.snapshots["${WEEK}"] || {};\n`;
const footer = '})();\n';
const j = (o) => JSON.stringify(o, null, 2);

const drivers = [
  {
    label: { ru: 'Ормуз: пять танкеров горят, Иран угрожает «сетевым» ответом желающим присоединиться к блокаде', en: 'Hormuz: five tankers ablaze as Iran threatens a "networked" response to those joining the blockade' },
    observation: {
      ru: 'ВМС КСИР заявили, что пять нефтяных танкеров загорелись в Ормузском проливе на «несанкционированном» маршруте после подрыва на минах; Тегеран предупредил страны, помогающие морской блокаде США, что будет считать их противниками, а иранский чиновник пообещал «сетевой» ответ всем, кто присоединится к ней. Шафаг оценивает, что блокада сводит нефтяные доходы Ирана к нулю.',
      en: 'The IRGC Navy said five oil tankers caught fire on an "unauthorized" route in the Strait of Hormuz after hitting mines; Tehran warned countries assisting the US naval blockade that it will treat them as adversaries, and an Iranian officer promised a "networked" response to everyone who joins it. Shafaq estimates the blockade is driving Iran\u2019s oil income to zero.',
    },
    why: { ru: 'Военное давление и торговый шантаж в ключевой нефтяной точке (D4.4, D9.3, D7.2, D1.4).', en: 'Military pressure and trade blackmail at a key oil chokepoint (D4.4, D9.3, D7.2, D1.4).' },
    contribution: 'high',
    confidence: 'high',
    sources: ['thedefensepost-12-06-3', 'aljazeera-12-06-5', 'report-12-06-16', 'tbsnews-12-06-1', 'iranwire-12-06-1'].map(src),
  },
  {
    label: { ru: 'Путин отверг призыв к переговорам и ударил по электростанции; Польша подняла истребители', en: 'Putin spurned a call for talks and struck a power plant; Poland scrambled jets' },
    observation: {
      ru: 'Пока Европа настаивала на мирных переговорах по Украине, Путин проигнорировал призыв Запада и его войска ударили по ключевой электростанции в ходе массированного ракетного обстрела; в Запорожье погибли шесть человек, в том числе ранены дети, а закрытое воздушное пространство заставило Польшу и НАТО поднимать истребители. Евросоюз при этом готовит 22-й пакет санкций против финансовой инфраструктуры России.',
      en: 'As Europe pushed for Ukraine peace talks, Putin ignored the West\u2019s call and his forces hit a key power plant in a massive missile strike; six people were killed in Zaporizhzhia, children among the wounded, and closed airspace forced Poland and NATO to scramble jets. The EU is meanwhile preparing a 22nd sanctions package against Russia\u2019s financial infrastructure.',
    },
    why: { ru: 'Война, отказ от переговоров и санкционное давление недели (D1.2, D1.4, D3.4, D3.3).', en: 'War, refusal to negotiate and the week\u2019s sanctions pressure (D1.2, D1.4, D3.4, D3.3).' },
    contribution: 'high',
    confidence: 'high',
    sources: ['wionews-12-06-1', 'thesun-12-06-1', 'report-12-06-3', 'theguardian-12-06-1', 'ukranews-12-06-3'].map(src),
  },
  {
    label: { ru: 'Стратегические системы: атомная подлодка КНДР и выход России из регистрации военных спутников в ООН', en: 'Strategic systems: North Korea\u2019s nuclear submarine and Russia quitting UN military-satellite registration' },
    observation: {
      ru: 'Первая атомная подводная лодка Северной Кореи водоизмещением около 8700 тонн с баллистическими ракетами близка к развёртыванию; Россия спустя 60 лет перестала передавать ООН данные о своих военных спутниках на фоне сообщений о возможном запуске спутника с ядерной полезной нагрузкой; Япония обсуждает собственные атомные подлодки.',
      en: 'North Korea\u2019s first nuclear-powered strategic submarine, about 8,700 tonnes with ballistic missiles, is nearing deployment; Russia, after 60 years, stopped giving the UN data on its military satellites amid reports of a possible nuclear-armed satellite launch; Japan is debating its own nuclear submarines.',
    },
    why: { ru: 'Стратегические системы и прозрачность ядерных программ (D2.3, D1.5).', en: 'Strategic systems and nuclear-programme transparency (D2.3, D1.5).' },
    contribution: 'high',
    confidence: 'medium',
    sources: ['yahoo-12-06-1', 'armyrecognition-12-06-1', 'heise-12-06-1', 'ukranews-12-06-1', 'europesays-12-06-1'].map(src),
  },
];

const regions = {
  'russia-belarus': [
    { observation: { ru: 'Россия перестала передавать ООН данные о военных спутниках после сообщений о возможном запуске спутника с ядерной полезной нагрузкой; спустя 60 лет регистрация прекращена.', en: 'Russia stopped giving the UN data on its military satellites after reports of a possible nuclear-armed satellite launch; registration ended after 60 years.' },
      why: { ru: 'Стратегическая прозрачность и ядерный сигнал (D1.5, D2.3).', en: 'Strategic transparency and a nuclear signal (D1.5, D2.3).' },
      contribution: 'high', confidence: 'medium', sources: ['ukranews-12-06-1', 'heise-12-06-1'].map(src) },
    { observation: { ru: 'Путин проигнорировал призыв к мирным переговорам и ударил по ключевой электростанции Украины; в Запорожье погибли шесть человек.', en: 'Putin ignored the call for peace talks and struck a key Ukrainian power plant; six people died in Zaporizhzhia.' },
      why: { ru: 'Отказ от переговоров и удары по инфраструктуре (D3.4, D1.4).', en: 'Refusal to negotiate and infrastructure strikes (D3.4, D1.4).' },
      contribution: 'high', confidence: 'high', sources: ['thesun-12-06-1', 'report-12-06-3'].map(src) },
  ],
  'ukraine-moldova': [
    { observation: { ru: 'Массированный ракетный удар вынудил Украину срочно перебазировать боевую авиацию; внешнее питание Запорожской АЭС восстановлено.', en: 'A massive missile strike forced Ukraine to urgently redeploy combat aircraft; external power to the Zaporizhzhia nuclear plant was restored.' },
      why: { ru: 'Удары по авиации и ядерная безопасность станции (D1.3, D6.4).', en: 'Strikes on aviation and the plant\u2019s nuclear safety (D1.3, D6.4).' },
      contribution: 'high', confidence: 'high', sources: ['voennoedelo-12-06-1', 'report-12-06-6'].map(src) },
    { observation: { ru: 'Гросси сообщил о вступлении в силу локального прекращения огня на Запорожской АЭС, пока Европа настаивает на мирных переговорах по Украине.', en: 'Grossi reported a local ceasefire taking effect at the Zaporizhzhia plant, as Europe insists on Ukraine peace talks.' },
      why: { ru: 'Локальное прекращение огня и переговорный трек (D8.1, D8.2).', en: 'A local ceasefire and the negotiating track (D8.1, D8.2).' },
      contribution: 'medium', confidence: 'medium', sources: ['report-12-06-5', 'france24-12-06-2'].map(src) },
  ],
  'baltic': [
    { observation: { ru: 'Литва приостановила дополнительное развёртывание войск на границе с Калининградом после предупреждения Москвы.', en: 'Lithuania suspended additional troop deployment on the Kaliningrad border after Moscow\u2019s warning.' },
      why: { ru: 'Демонстрация силы и ответное развёртывание на фланге (D1.6, D7.4).', en: 'A show of force and counter-deployment on the flank (D1.6, D7.4).' },
      contribution: 'high', confidence: 'medium', sources: ['thedefensepost-12-06-1', 'voennoedelo-12-06-2', 'kyivpost-12-06-1'].map(src) },
    { observation: { ru: 'Будущий военный глава НАТО предупредил о риске распространения войны в Европе; удар по Украине заставил Польшу закрыть воздушное пространство и поднять истребители.', en: 'NATO\u2019s incoming military chief warned of the risk of war spreading in Europe; the strike on Ukraine made Poland close its airspace and scramble jets.' },
      why: { ru: 'Оценка расширения театра и реакция НАТО (D3.2, D1.2).', en: 'Assessment of theatre expansion and NATO\u2019s reaction (D3.2, D1.2).' },
      contribution: 'medium', confidence: 'medium', sources: ['report-12-06-10', 'wionews-12-06-1'].map(src) },
  ],
  'balkans': [
    { observation: { ru: 'Косово объявило двух сотрудников МООНК «персонами нон грата», ООН выразила протест; Дэниел Сервер считает политическую нормализацию Белграда и Приштины далёкой.', en: 'Kosovo declared two UNMIK staff personae non gratae and the UN protested; Daniel Serwer sees political normalization between Belgrade and Pristina as distant.' },
      why: { ru: 'Дипломатический конфликт и замороженная нормализация (D3.1, D8.2).', en: 'A diplomatic clash and frozen normalization (D3.1, D8.2).' },
      contribution: 'medium', confidence: 'medium', sources: ['balkaninsight-12-06-1', 'albeu-12-06-1'].map(src) },
    { observation: { ru: 'Европа настаивает на мирных переговорах по Украине, пока Россия разжигает новый скандал; в регионе следят за переговорным треком.', en: 'Europe insists on Ukraine peace talks as Russia fuels a new controversy; the region is watching the negotiating track.' },
      why: { ru: 'Переговорный контур и его пределы (D8.2).', en: 'The negotiating circuit and its limits (D8.2).' },
      contribution: 'low', confidence: 'medium', sources: ['france24-12-06-2', 'thesun-12-06-1'].map(src) },
  ],
  'eu-north-europe': [
    { observation: { ru: 'Кибератаки с участием ИИ затронули Manulife, 300 организаций запросили проверку; иранские хакеры встроили ИИ в атаки на критическую инфраструктуру; Британия запретит выплату выкупа и ужесточит отчётность.', en: 'AI-assisted cyberattacks hit Manulife and 300 institutions sought scans; Iranian hackers embedded AI in attacks on critical infrastructure; Britain will ban ransom payments and tighten reporting.' },
      why: { ru: 'Кибероперации против инфраструктуры и ответная политика (D5.2).', en: 'Cyber operations against infrastructure and the policy response (D5.2).' },
      contribution: 'high', confidence: 'high', sources: ['scmp-12-06-7', 'ynetnews-12-06-1', 'channelnewsasia-12-06-1'].map(src) },
    { observation: { ru: 'Франция вдвое сократит туристические визы для россиян из-за опасений вмешательства; будущий военный глава НАТО предупредил о риске распространения войны в Европе.', en: 'France will halve tourist visas for Russians over interference fears; NATO\u2019s incoming military chief warned of the risk of war spreading in Europe.' },
      why: { ru: 'Контрмеры против вмешательства и оценка военного риска (D5.3, D3.2).', en: 'Countermeasures against interference and a military-risk assessment (D5.3, D3.2).' },
      contribution: 'medium', confidence: 'medium', sources: ['france24-12-06-4', 'report-12-06-10'].map(src) },
  ],
  'south-caucasus': [
    { observation: { ru: 'Хаджиев и Симонян осмотрели Гянджу после переговоров по мирной повестке; мандат мониторинговой миссии ЕС в Грузии продлён на два года.', en: 'Hajiyev and Simonyan toured Ganja after peace-agenda talks; the EU monitoring mission in Georgia had its mandate extended by two years.' },
      why: { ru: 'Мирная повестка и мониторинг (D3.4, D8.3).', en: 'The peace agenda and monitoring (D3.4, D8.3).' },
      contribution: 'medium', confidence: 'medium', sources: ['report-12-06-12', 'civil-12-06-3'].map(src) },
    { observation: { ru: 'Ещё одна группа проевропейских протестующих вышла из тюрьмы в Грузии, пока украинцев отправили в изолятор.', en: 'Another group of pro-European protesters left prison in Georgia, while Ukrainians were sent to a detention facility.' },
      why: { ru: 'Политические задержания и освобождения (D6.4).', en: 'Political detentions and releases (D6.4).' },
      contribution: 'medium', confidence: 'medium', sources: ['civil-12-06-2', 'oc-media-12-06-1'].map(src) },
  ],
  'central-asia': [
    { observation: { ru: 'Узбекистан предложил разработать соглашение о правовой помощи по коммерческим вопросам между странами ОТГ; Казахстан призвал ускорить формирование портфеля проектов Тюркского инвестиционного фонда.', en: 'Uzbekistan proposed drafting a commercial legal-assistance agreement among OTS states; Kazakhstan urged speeding up the Turkic Investment Fund\u2019s project pipeline.' },
      why: { ru: 'Региональная интеграция и институты (D6.1, D3.4).', en: 'Regional integration and institutions (D6.1, D3.4).' },
      contribution: 'medium', confidence: 'medium', sources: ['report-12-06-22', 'report-12-06-38'].map(src) },
    { observation: { ru: 'Центробанк Казахстана сохранил базовую ставку; нефть Azeri Light подешевела ниже 106 долларов за баррель на фоне решений мировых центробанков.', en: 'Kazakhstan\u2019s central bank held its base rate; Azeri Light crude fell below $106 a barrel ahead of global central-bank decisions.' },
      why: { ru: 'Экономический фон региона (D9.2, D4.6).', en: 'The region\u2019s economic backdrop (D9.2, D4.6).' },
      contribution: 'low', confidence: 'medium', sources: ['kz-12-06-1', 'report-12-06-17', 'kucoin-12-06-1'].map(src) },
  ],
  'east-asia': [
    { observation: { ru: 'Первая атомная подводная лодка Северной Кореи с баллистическими ракетами близка к развёртыванию; Япония обсуждает собственные атомные подлодки.', en: 'North Korea\u2019s first ballistic-missile nuclear submarine nears deployment; Japan is debating its own nuclear submarines.' },
      why: { ru: 'Стратегические системы региона (D2.3, D1.5).', en: 'The region\u2019s strategic systems (D2.3, D1.5).' },
      contribution: 'high', confidence: 'medium', sources: ['yahoo-12-06-1', 'armyrecognition-12-06-1'].map(src) },
    { observation: { ru: 'Высокопоставленный дипломат в Тайбэе заявил, что отношения Германии с Тайванем решает не Китай.', en: 'A senior diplomat in Taipei said Germany\u2019s ties with Taiwan are not for China to decide.' },
      why: { ru: 'Дипломатическое давление и суверенитет (D3.1).', en: 'Diplomatic pressure and sovereignty (D3.1).' },
      contribution: 'medium', confidence: 'medium', sources: ['straitstimes-12-06-1', 'taipeitimes-12-06-1'].map(src) },
  ],
  'middle-east': [
    { observation: { ru: 'Пять нефтяных танкеров загорелись в Ормузском проливе после подрыва на минах, заявили ВМС КСИР; Тегеран угрожает «сетевым» ответом странам, помогающим блокаде США.', en: 'Five oil tankers caught fire in the Strait of Hormuz after hitting mines, the IRGC Navy said; Tehran threatens a "networked" response to countries assisting the US blockade.' },
      why: { ru: 'Блокада, мины и торговый шантаж (D4.4, D9.3, D7.2).', en: 'Blockade, mines and trade blackmail (D4.4, D9.3, D7.2).' },
      contribution: 'high', confidence: 'high', sources: ['thedefensepost-12-06-3', 'aljazeera-12-06-5', 'report-12-06-16'].map(src) },
    { observation: { ru: 'Израиль заявил об убийстве военного главы ХАМАС Нафеза Сабиха в ударе по Газе.', en: 'Israel said it killed Hamas military chief Nafeh Sabih in a strike on Gaza.' },
      why: { ru: 'Продолжающиеся боевые действия (D1.4).', en: 'Ongoing hostilities (D1.4).' },
      contribution: 'high', confidence: 'high', sources: ['france24-12-06-1', 'aljazeera-12-06-1'].map(src) },
  ],
  'north-america': [
    { observation: { ru: 'Хегсет просит «как минимум» 1,5 трлн долларов на наращивание арсенала; аналитики фиксируют, что все стороны войны с Ираном находят стимулы к эскалации.', en: 'Hegseth seeks "at bare minimum" $1.5 trillion to expand the arsenal; analysts note all parties in the Iran war find incentives to escalate.' },
      why: { ru: 'Наращивание арсенала и эскалационные стимулы (D1.3, D5.1).', en: 'Arsenal expansion and escalation incentives (D1.3, D5.1).' },
      contribution: 'medium', confidence: 'medium', sources: ['scmp-12-06-2', 'thehill-12-06-1'].map(src) },
    { observation: { ru: 'Хегсет заявил, что операции США не позволят Тегерану получить ядерное оружие, а Саудовская Аравия, Иран, Катар, Турция, Пакистан и Египет призвали к дипломатии.', en: 'Hegseth said US operations will keep Tehran from getting nuclear weapons, while Saudi Arabia, Iran, Qatar, Turkey, Pakistan and Egypt called for diplomacy.' },
      why: { ru: 'Ядерная риторика и дипломатический контур (D5.1).', en: 'Nuclear rhetoric and the diplomatic circuit (D5.1).' },
      contribution: 'medium', confidence: 'medium', sources: ['republicworld-12-06-1', 'aljazeera-12-06-2'].map(src) },
  ],
  'south-asia': [
    { observation: { ru: 'При нападении на шахтёрский лагерь в Белуджистане погибли не менее пяти человек, десятки захвачены в заложники; Пакистан заявил, что все террористы убиты после гибели восьми заложников.', en: 'At least five were killed and dozens taken hostage in an attack on a mining camp in Balochistan; Pakistan said all terrorists were killed after eight hostages died.' },
      why: { ru: 'Вооружённое насилие и захват заложников (D3.5).', en: 'Armed violence and hostage-taking (D3.5).' },
      contribution: 'high', confidence: 'medium', sources: ['france24-12-06-3', 'npr-12-06-1', 'scmp-12-06-5'].map(src) },
    { observation: { ru: 'Индийские правила в сфере ИТ открывают дорогу алгоритмической цензуре; GTRI предостерегает от поспешной торговой сделки с США, где пошлина в 17 % может ударить по экспортёрам.', en: 'India\u2019s IT rules open the way to algorithmic censorship; GTRI warns against rushing a US trade deal where a 17% tariff could hurt exporters.' },
      why: { ru: 'Информационный контроль и торговый риск (D5.4, D3.3).', en: 'Information control and trade risk (D5.4, D3.3).' },
      contribution: 'medium', confidence: 'medium', sources: ['thediplomat-12-06-2', 'cnbctv18-12-06-1'].map(src) },
  ],
  'africa': [
    { observation: { ru: 'Удары дронов убили 35 мирных жителей в Западном Кордофане; в Голубом Ниле погибли семь перемещённых лиц, повреждён дом гуманитарных сотрудников ООН в Южном Дарфуре.', en: 'Drone strikes killed 35 civilians in West Kordofan; seven displaced people died in Blue Nile and a UN humanitarian staff house in South Darfur was damaged.' },
      why: { ru: 'Удары по гражданским объектам (D1.4).', en: 'Strikes on civilian objects (D1.4).' },
      contribution: 'high', confidence: 'medium', sources: ['radiotamazuj-12-06-1', 'allafrica-12-06-1'].map(src) },
    { observation: { ru: 'Генсек ООН осудил удар дрона по гуманитарному объекту в Судане; Южный Судан отправит 750 военных в ДР Конго для борьбы с повстанцами.', en: 'The UN chief condemned a drone strike on a humanitarian site in Sudan; South Sudan will send 750 troops to DR Congo to fight insurgents.' },
      why: { ru: 'Нарушения гуманитарного права и вход третьей стороны (D8.3, D7.1).', en: 'Violations of humanitarian law and third-party entry (D8.3, D7.1).' },
      contribution: 'high', confidence: 'medium', sources: ['aljazeera-12-06-6', 'english-12-06-2'].map(src) },
  ],
};

mkdirSync(root + '/data/' + WEEK, { recursive: true });

writeFileSync(root + `/data/${WEEK}/drivers.js`, header + `  s.drivers = ${j(drivers)};\n` + footer, 'utf8');

for (const [id, list] of Object.entries(regions)) {
  if (list.length !== 2) throw new Error('Нужно ровно 2 драйвера: ' + id);
  for (const d of list) if (d.sources.length < 2) throw new Error('Мало источников: ' + id);
  const body = { index: 0, delta: 0, status: 'very', background: false, confidence: list[0].confidence, drivers: list };
  writeFileSync(root + `/data/${WEEK}/region-${id}.js`, header + `  s.regions[${JSON.stringify(id)}] = ${j(body)};\n` + footer, 'utf8');
}
console.log('Сиды записаны: drivers.js +', Object.keys(regions).length, 'регионов');
