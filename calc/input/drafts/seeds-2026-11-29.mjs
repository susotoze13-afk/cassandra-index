// Редакционные сиды недели 2026-11-29 (окно 2026-11-23…2026-11-29).
// Источники берутся строго из calc/input/2026-11-29.json по id:
// иначе linkcheck не увидит эти URL как источники недели.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = 'C:/Users/1/Projects/Cassandra Index';
const WEEK = '2026-11-29';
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
    label: { ru: 'Морская блокада Ирана: США выводят суда из строя, Тегеран торгуется Ормузом', en: 'US naval blockade of Iran: ships disabled, Tehran bargains with Hormuz' },
    observation: {
      ru: 'Военные США сообщили о выводе из строя очередного судна, пытавшегося прорвать блокаду иранских портов; Тегеран пригрозил применить «все инструменты», параллельно предложив открыть Ормузский пролив за два дня в обмен на снятие блокады — и отверг инспекции ООН повреждённых ядерных объектов.',
      en: 'The US military said it disabled another ship trying to breach the blockade of Iranian ports; Tehran threatened to use "all tools" while offering to reopen the Strait of Hormuz in two days if the blockade is lifted — and rejected UN inspections of damaged nuclear sites.',
    },
    why: { ru: 'Активные боевые действия и блокада торговли в ключевой нефтяной точке (D1.4, D4.4, D3.2).', en: 'Active hostilities and trade blockage at a key oil chokepoint (D1.4, D4.4, D3.2).' },
    contribution: 'high',
    confidence: 'high',
    sources: ['ap-blockade-ship', 'almon-us-disables', 'yahoo-iran-alltools', 'marineinsight-hormuz-offer', 'aljazeera-iran-live'].map(src),
  },
  {
    label: { ru: '22-й пакет санкций ЕС: 60 банков из SWIFT, запрет на танкеры со страховкой РФ', en: 'EU 22nd sanctions package: 60 banks off SWIFT, ban on Russia-insured tankers' },
    observation: {
      ru: 'Еврокомиссия представила 22-й пакет санкций против России: ещё 60 банков отключаются от SWIFT, вводится запрет на танкеры, застрахованные в России, российские спортсмены и бывшие бойцы отстраняются от европейского спорта; Захарова потребовала назвать стоимость каждого пакета для европейцев.',
      en: 'The European Commission proposed a 22nd sanctions package against Russia: 60 more banks cut from SWIFT, a ban on tankers insured in Russia, and Russian athletes and ex-fighters barred from European sport; Zakharova demanded the EU spell out the cost of each package for Europeans.',
    },
    why: { ru: 'Санкционное и финансовое давление как главный экономический индикатор недели (D4.1, D9.2, D3.3).', en: 'Sanctions and financial pressure as the week’s main economic indicator (D4.1, D9.2, D3.3).' },
    contribution: 'high',
    confidence: 'high',
    sources: ['reuters-eu22', 'greekcitytimes-eu22', 'bairdmaritime-tanker-ban', 'iz-zakharova'].map(src),
  },
  {
    label: { ru: 'Война выходит за пределы театра: удар Украины по российским судам в Ливии', en: 'War spills beyond the theatre: Ukraine strikes Russian ships in Libya' },
    observation: {
      ru: 'Украинские дроны ударили по российским судам в Ливии — Мелони выразила обеспокоенность, Рим заявил, что его не уведомили; Алжир осудил «перекидывание» войны, а российская флотилия развернулась после потопления военного корабля в Бенгази.',
      en: 'Ukrainian drones struck Russian ships in Libya — Meloni voiced concern and Rome said it was not informed; Algeria condemned the war’s "spillover", and a Russian flotilla turned around after a warship was sunk in Benghazi.',
    },
    why: { ru: 'Открытие нового фронта и вход новых государств в театр (D7.3, D7.1, D7.2).', en: 'A new front and new state entries into the theatre (D7.3, D7.1, D7.2).' },
    contribution: 'high',
    confidence: 'medium',
    sources: ['africanews-meloni-libya', 'africanews-italy-libya', 'africanews-algeria-spillover', 'africanews-flotilla'].map(src),
  },
];

const regions = {
  'russia-belarus': [
    { observation: { ru: 'Россия ввела в строй атомную подлодку «Пермь» — первый штатный носитель «Цирконов»; западная разведка предупреждает о возможном запуске спутника с ядерным оружием к декабрю, а российский дипломат заявил, что мир «всё ближе к ядерной войне».', en: 'Russia commissioned the nuclear submarine Perm, the first standard carrier of Zircon missiles; Western intelligence warns of a possible nuclear-armed satellite launch by December, and a Russian diplomat said the world is "closer to nuclear war".' },
      why: { ru: 'Стратегические системы и ядерная риторика (D1.5, D2.1, D2.3).', en: 'Strategic systems and nuclear rhetoric (D1.5, D2.1, D2.3).' },
      contribution: 'high', confidence: 'medium', sources: ['ua-perm', 'militarnyi-perm', 'hromadske-satellite', 'danas-nuclear-war'].map(src) },
    { observation: { ru: 'ЕС представил 22-й пакет санкций: 60 банков отключаются от SWIFT, вводится запрет на танкеры со страховкой РФ; Захарова потребовала назвать цену каждого пакета для европейцев.', en: 'The EU proposed its 22nd sanctions package: 60 banks off SWIFT and a ban on Russia-insured tankers; Zakharova demanded the cost of each package be spelled out.' },
      why: { ru: 'Санкционное давление и ответная риторика (D4.1, D9.2).', en: 'Sanctions pressure and the rhetorical response (D4.1, D9.2).' },
      contribution: 'high', confidence: 'high', sources: ['reuters-eu22', 'greekcitytimes-eu22', 'iz-zakharova'].map(src) },
  ],
  'ukraine-moldova': [
    { observation: { ru: '«Нептуны» ударили по аэродрому с Су-34, дроны — по Новошахтинскому НПЗ и нефтехабу в Самаре; в ответ российские удары по энергетике и ж/д Украины убили как минимум девять мирных, Украина ограничила освещение последствий.', en: 'Neptune missiles hit an airfield housing Su-34s, drones struck the Novoshakhtinsk refinery and a Samara oil hub; in response, Russian strikes on Ukraine’s energy and rail infrastructure killed at least nine civilians, and Kyiv restricted reporting on the impact.' },
      why: { ru: 'Удары по инфраструктуре с обеих сторон и контроль информации (D1.4, D1.3, D9.6a).', en: 'Infrastructure strikes on both sides and information control (D1.4, D1.3, D9.6a).' },
      contribution: 'high', confidence: 'high', sources: ['nv-neptune-airfield', 'kyivpost-refinery', 'euronews-ukraine-strikes', 'nrk-ukraine-nine', 'france24-ukraine-media'].map(src) },
    { observation: { ru: 'Зеленский отверг сделку Трампа, которая «заставляет Украину платить за войну»; Уиткофф проведёт брифинг по Украине для комитета сената США, Кабмин предусмотрел лагеря для военнопленных после военного положения.', en: 'Zelensky rejected Trump’s deal that "makes Ukraine pay for war"; Witkoff will brief the US Senate committee on Ukraine, and the cabinet provided for prisoner-of-war camps after martial law.' },
      why: { ru: 'Переговорный трек и кадровые меры (D3.4, D9.5).', en: 'The negotiating track and personnel measures (D3.4, D9.5).' },
      contribution: 'medium', confidence: 'medium', sources: ['aljazeera-zelensky-deal', 'belta-witkoff', 'mezha-pow-camps'].map(src) },
  ],
  'baltic': [
    { observation: { ru: 'В Германии опасаются распространения украинского конфликта на Балтику; политологи обсуждают вероятность морской блокады Калининградской области.', en: 'Germany fears the Ukrainian conflict spreading to the Baltics; analysts discuss the probability of a naval blockade of the Kaliningrad region.' },
      why: { ru: 'Страхи расширения театра на восточный фланг (D7.3, D7.2).', en: 'Fears of the theatre expanding to the eastern flank (D7.3, D7.2).' },
      contribution: 'medium', confidence: 'medium', sources: ['belta-germany-baltics', 'iz-kaliningrad'].map(src) },
    { observation: { ru: 'Британия готовит к войне 100 тысяч бывших военнослужащих, учения НАТО запланированы на 2027 год; ВМС США продвигают программу ядерной ракеты, запускаемой с подлодок.', en: 'Britain prepares 100,000 former soldiers for war with NATO exercises planned for 2027; the US Navy pushes ahead with a submarine-launched nuclear missile programme.' },
      why: { ru: 'Подготовка восточного фланга и стратегические системы (D1.2, D1.5).', en: 'Eastern-flank preparation and strategic systems (D1.2, D1.5).' },
      contribution: 'medium', confidence: 'medium', sources: ['defence24-britain', 'scmp-slbm'].map(src) },
  ],
  'balkans': [
    { observation: { ru: 'День независимости Албании омрачили жёсткие протесты: 47 пострадавших в Тиране, полицейский подожжён; оппозиция требует отставки правительства на фоне коррупционных скандалов.', en: 'Albania’s Independence Day was rocked by violent protests: 47 injured in Tirana, a police officer set on fire; the opposition demands the government’s resignation amid corruption scandals.' },
      why: { ru: 'Политическая нестабильность без военных мер (D1.4, D6.1 — измеренные оценки).', en: 'Political instability without military measures (D1.4, D6.1 — measured values).' },
      contribution: 'high', confidence: 'medium', sources: ['politico-albania', 'danas-albania-protests', 'aljazeera-albania-officer'].map(src) },
    { observation: { ru: 'Новый спикер Сербии назначил президентские выборы на декабрь, Вучич намекает на бойкот; выяснилось, что агенты следили за наблюдателями ОБСЕ ещё в 2023 году, а медиамагнат — ключевой союзник уходящей администрации — арестован.', en: 'Serbia’s new speaker set December presidential elections as Vucic signals a boycott; it emerged that agents tailed OSCE observers back in 2023, and a media magnate — a key ally of the outgoing administration — was arrested.' },
      why: { ru: 'Избирательный цикл и давление на наблюдателей (D8.3 — измеренный ноль).', en: 'The election cycle and pressure on observers (D8.3 — measured zero).' },
      contribution: 'medium', confidence: 'medium', sources: ['balkaninsight-serbia-election', 'balkaninsight-serbia-osce', 'balkaninsight-media-owner', 'n1-karic'].map(src) },
  ],
  'eu-north-europe': [
    { observation: { ru: 'Британское министерство труда и пенсий подтвердило остановку выплат из-за хакерской атаки; Швейцария подтвердила первые кибератаки ИИ-агентов на критическую инфраструктуру.', en: 'Britain’s work and pensions department confirmed payments were halted by a cyberattack; Switzerland confirmed the first AI-agent cyberattacks on critical infrastructure.' },
      why: { ru: 'Кибероперации против государственных сервисов (D5.2).', en: 'Cyber operations against government services (D5.2).' },
      contribution: 'high', confidence: 'high', sources: ['danas-dwp-hack', 'etnow-dwp', 'cyberpress-swiss-ai'].map(src) },
    { observation: { ru: 'Франция создала запас редкоземельных элементов, газовые хранилища Германии упали до 54,5 %, S&P может понизить рейтинг Франции; протесты во Франции продолжаются, но число участников сокращается.', en: 'France built a rare-earth stockpile, Germany’s gas storage fell to 54.5%, and S&P may downgrade France; French protests continue but participation is shrinking.' },
      why: { ru: 'Стратегические запасы и финансовый стресс (D9.4, D4.6, D8.4).', en: 'Strategic stockpiles and financial stress (D9.4, D4.6, D8.4).' },
      contribution: 'medium', confidence: 'medium', sources: ['uza-france-rare-earth', 'belta-germany-gas', 'france24-sp-france', 'danas-france-protests'].map(src) },
  ],
  'south-caucasus': [
    { observation: { ru: 'Пашинян предложил новую конституцию ради мира с Азербайджаном и пообещал подписать соглашение после её принятия; США и Армения запустили транзитный маршрут, гражданские общества двух стран начали новый раунд переговоров.', en: 'Pashinyan proposed a new constitution to pave the way for peace with Azerbaijan and promised to sign the agreement once it is adopted; the US and Armenia launched a transit route, and civil societies of both countries opened a new round of talks.' },
      why: { ru: 'Мирные рамки и выход третьих сторон (D8.2, D3.4, D7.4).', en: 'Peace frameworks and third-party withdrawal (D8.2, D3.4, D7.4).' },
      contribution: 'high', confidence: 'medium', sources: ['ap-armenia-constitution', 'apa-pashinyan-peace', 'euronews-armenia-transit', 'aol-armenia-talks'].map(src) },
    { observation: { ru: 'Десятки тысяч вышли в Тбилиси на митинг за ЕС во вторую годовщину протестов; Европарламент потребовал освободить политзаключённых, Турция вызвала посла Грузии после беспорядков на матче в Батуми.', en: 'Tens of thousands rallied in Tbilisi for the EU on the second anniversary of the protests; the European Parliament demanded the release of political prisoners, and Turkey summoned Georgia’s ambassador after unrest at a Batumi match.' },
      why: { ru: 'Протестный контур и дипломатические трения (D3.1, D9.6a).', en: 'The protest circuit and diplomatic friction (D3.1, D9.6a).' },
      contribution: 'medium', confidence: 'medium', sources: ['malaymail-georgia-eu', 'kavkaz-georgia-rally', 'civil-eu-resolution', 'civil-turkey-summons'].map(src) },
  ],
  'central-asia': [
    { observation: { ru: 'Таджикистан выходит из Международного уголовного суда; обзор The Diplomat фиксирует, как Центральная Азия урегулировала самые опасные границы.', en: 'Tajikistan is leaving the International Criminal Court; a Diplomat review records how Central Asia fixed its most dangerous borders.' },
      why: { ru: 'Юридические меры и границы региона (D3.3, D8.2).', en: 'Legal measures and the region’s borders (D3.3, D8.2).' },
      contribution: 'medium', confidence: 'medium', sources: ['thediplomat-tajikistan-icc', 'thediplomat-central-asia-borders'].map(src) },
    { observation: { ru: 'В Казахстане прошли выборы в маслихаты; страна обсуждает, кто определяет повестку Центральной Азии, на фоне нефтяного скачка, бьющего по импортёрам региона.', en: 'Kazakhstan held maslikhat elections; the country debates who gets to define Central Asia, against an oil surge hitting the region’s importers.' },
      why: { ru: 'Политический цикл и сырьевой фон (D4.6, D9.4).', en: 'The political cycle and the commodity backdrop (D4.6, D9.4).' },
      contribution: 'low', confidence: 'medium', sources: ['astanatimes-maslikhat', 'tradingview-oil-surge'].map(src) },
  ],
  'east-asia': [
    { observation: { ru: 'Тайвань выбрал мэров и местное руководство под пристальным взглядом Китая: оппозиция сохранила Тайбэем, Пекин ответил призывом к «воссоединению», которое «не остановить»; накануне фиксировалось вмешательство в кампанию.', en: 'Taiwan chose mayors and local leaders under China’s close watch: the opposition kept Taipei, and Beijing responded with a call for "reunification" that "cannot be stopped"; interference in the campaign was recorded beforehand.' },
      why: { ru: 'Выборы под давлением и риторика Пекина (D5.1, D5.3).', en: 'Elections under pressure and Beijing’s rhetoric (D5.1, D5.3).' },
      contribution: 'high', confidence: 'high', sources: ['france24-taiwan-elections', 'asiaone-taiwan-taipei', 'reuters-taiwan-reunification', 'thediplomat-taiwan-interference'].map(src) },
    { observation: { ru: 'Северная Корея приостановила поставки ракет КН-23 и артиллерийских боеприпасов России на фоне трений из-за Сеула; Япония развёртывает гиперзвуковые комплексы Type 25 с прицелом на Дальний Восток.', en: 'North Korea paused deliveries of KN-23 missiles and artillery ammunition to Russia amid friction over Seoul; Japan is deploying Type 25 hypersonic systems aimed at Russia’s Far East.' },
      why: { ru: 'Пауза военной помощи и стратегические развёртывания (D7.4, D1.5).', en: 'A pause in military aid and strategic deployments (D7.4, D1.5).' },
      contribution: 'high', confidence: 'medium', sources: ['fakti-nk-pause', 'foxnews-nk-pause', 'oboronka-nk-pause', 'defenceua-japan-fareast'].map(src) },
  ],
  'middle-east': [
    { observation: { ru: 'Морская блокада Ирана: США вывели из строя очередное судно, Тегеран пригрозил «всеми инструментами» и торгуется открытием Ормуза за снятие блокады; в проливе горит танкер, боевые действия продолжаются в Йемене.', en: 'The naval blockade of Iran: the US disabled another ship, Tehran threatened to use "all tools" and is bargaining Hormuz for lifting the blockade; a tanker is on fire in the strait, and fighting continues in Yemen.' },
      why: { ru: 'Блокада, удары и торговый шантаж (D1.4, D4.4, D3.2, D9.3).', en: 'Blockade, strikes and trade blackmail (D1.4, D4.4, D3.2, D9.3).' },
      contribution: 'high', confidence: 'high', sources: ['ap-blockade-ship', 'yahoo-iran-alltools', 'marineinsight-hormuz-offer', 'aljazeera-iran-live'].map(src) },
    { observation: { ru: 'Обмен заложников между Израилем и ХАМАС назначен на понедельник — «начало нового пути»; восемь стран призвали Палестинскую автономию провести выборы, израильский удар убил двух медиков MSF в Газе.', en: 'The Israel–Hamas hostage swap is set for Monday — "the beginning of a new path"; eight countries urged the Palestinian Authority to hold elections, and an Israeli strike killed two MSF medics in Gaza.' },
      why: { ru: 'Гуманитарные договорённости на фоне продолжающихся ударов (D3.5, D3.4, D1.4).', en: 'Humanitarian arrangements amid ongoing strikes (D3.5, D3.4, D1.4).' },
      contribution: 'high', confidence: 'medium', sources: ['wion-hostage-swap', 'almon-pa-elections', 'france24-msf-gaza', 'almon-msf-gaza'].map(src) },
  ],
  'north-america': [
    { observation: { ru: 'United Fidelity Bank изъят регуляторами — крупнейшее банкротство в США с 2024 года; нефтяной скачок превратил прогнозируемый дефицит Альберты в профицит 8,5 млрд долларов.', en: 'United Fidelity Bank was seized by regulators — the biggest US bank failure since 2024; the oil surge flipped Alberta’s projected deficit into an $8.5B surplus.' },
      why: { ru: 'Банковский стресс и сырьевая рента (D4.6, D9.2).', en: 'Banking stress and commodity rent (D4.6, D9.2).' },
      contribution: 'high', confidence: 'high', sources: ['scmp-united-fidelity', 'npr-united-fidelity', 'cbc-alberta-oil'].map(src) },
    { observation: { ru: 'Армия США объявила первую батарею гиперзвуковых Dark Eagle боеготовой к глобальному развёртыванию; американские порты ежедневно отражают тысячи кибератак, военные отбивали дроны над британской авиабазой.', en: 'The US Army declared the first Dark Eagle hypersonic battery ready for global deployment; US ports repel thousands of cyberattack attempts daily, and the military repelled drones over a UK airbase.' },
      why: { ru: 'Стратегические системы и киберфронт (D1.5, D5.2, D7.2).', en: 'Strategic systems and the cyber front (D1.5, D5.2, D7.2).' },
      contribution: 'medium', confidence: 'medium', sources: ['sofx-dark-eagle', 'armyrecognition-dark-eagle', 'ednews-us-ports', 'almon-uk-airbase'].map(src) },
  ],
  'south-asia': [
    { observation: { ru: 'Индия напомнила в Совбезе ООН о голоде в Бенгалии 1943 года, предупредив, что война России и Украины может вызвать продовольственный кризис вдали от поля боя; ООН фиксирует риск голода в 16 странах.', en: 'India invoked the 1943 Bengal famine at the UN Security Council, warning that the Russia–Ukraine war could trigger a food crisis far from the battlefield; the UN flags famine risk in 16 countries.' },
      why: { ru: 'Продовольственная безопасность как глобальный риск (D3.5, D9.1).', en: 'Food security as a global risk (D3.5, D9.1).' },
      contribution: 'high', confidence: 'medium', sources: ['mathrubhumi-india-unsc', 'eastleighvoice-famine16', 'zamin-famine16'].map(src) },
    { observation: { ru: 'Взрыв в школе на востоке Афганистана убил от семи до десяти учеников, более сотни ранены; США предложили Индии тариф до 25 %, но стороны сообщают, что торговая сделка близка.', en: 'A school explosion in eastern Afghanistan killed seven to ten pupils and wounded over a hundred; the US proposed tariffs of up to 25% on India, yet both sides say a trade deal is close.' },
      why: { ru: 'Насилие и торговый трек региона (D1.4, D4.1, D4.5).', en: 'Violence and the region’s trade track (D1.4, D4.1, D4.5).' },
      contribution: 'medium', confidence: 'medium', sources: ['almon-afghan-school', 'npr-afghan-school', 'hindubusinessline-tariff', 'indianexpress-us-deal'].map(src) },
  ],
  'africa': [
    { observation: { ru: 'Украинский удар по российским судам в Ливии перекинул войну на африканский театр: Алжир осудил «spillover», флотилия РФ развернулась после потопления корабля в Бенгази; Уганда выводит войска из восточной ДР Конго.', en: 'Ukraine’s strike on Russian ships in Libya carried the war into the African theatre: Algeria condemned the "spillover", Russia’s flotilla turned around after a warship sank in Benghazi; Uganda is withdrawing troops from eastern DR Congo.' },
      why: { ru: 'Новый фронт и выход третьих сторон (D7.3, D7.4).', en: 'A new front and third-party withdrawal (D7.3, D7.4).' },
      contribution: 'high', confidence: 'medium', sources: ['africanews-algeria-spillover', 'africanews-flotilla', 'africanews-uganda-withdraw'].map(src) },
    { observation: { ru: 'Голод усилится в 16 мировых очагах — ООН; риск голода в Байдоа предотвращён, но 5,3 млн сомалийцев остаются в острой небезопасности, миллионы голодают на севере Йемена; Южный Судан снял ЧП в четырёх регионах.', en: 'Hunger is expected to worsen across 16 global hotspots, the UN warns; famine risk in Baidoa was averted, but 5.3 million Somalis remain acutely insecure and millions are starving in northern Yemen; South Sudan lifted its state of emergency in four regions.' },
      why: { ru: 'Гуманитарный кризис и откат чрезвычайных мер (D3.5, D8.4, D6.4).', en: 'The humanitarian crisis and the rollback of emergency measures (D3.5, D8.4, D6.4).' },
      contribution: 'high', confidence: 'medium', sources: ['eastleighvoice-famine16', 'ftlsomalia-baidoa', 'almon-yemen-starving', 'africanews-south-sudan'].map(src) },
  ],
};

mkdirSync(root + '/data/' + WEEK, { recursive: true });

writeFileSync(root + `/data/${WEEK}/drivers.js`, header + `  s.drivers = ${j(drivers)};\n` + footer, 'utf8');

for (const [id, list] of Object.entries(regions)) {
  if (list.length !== 2) throw new Error('Нужно ровно 2 драйвера: ' + id);
  const body = { index: 0, delta: 0, status: 'very', background: false, confidence: list[0].confidence, drivers: list };
  writeFileSync(root + `/data/${WEEK}/region-${id}.js`, header + `  s.regions[${JSON.stringify(id)}] = ${j(body)};\n` + footer, 'utf8');
}
console.log('Сиды записаны: drivers.js +', Object.keys(regions).length, 'регионов');
