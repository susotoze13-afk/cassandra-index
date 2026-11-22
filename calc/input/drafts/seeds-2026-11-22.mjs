// Редакционные сиды недели 2026-11-22 (окно 2026-11-16…2026-11-22).
// Источники драйверов — verbatim-записи из calc/input/2026-11-22.json по id:
// иначе linkcheck пошёл бы проверять URL вне входа недели.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = 'C:/Users/1/Projects/Cassandra Index';
const WEEK = '2026-11-22';
const input = JSON.parse(readFileSync(root + '/calc/input/' + WEEK + '.json', 'utf8'));
const byId = new Map(input.sources.map((s) => [s.id, s]));

const src = (id) => {
  const s = byId.get(id);
  if (!s) throw new Error('нет источника во входе: ' + id);
  return { ...s, title: { ...s.title } };
};

const header = `window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };\n(function () {\n  var s = window.CI_DATA.snapshots["${WEEK}"] = window.CI_DATA.snapshots["${WEEK}"] || {};\n`;
const footer = '})();\n';
const j = (o) => JSON.stringify(o, null, 2);

const drivers = [
  {
    label: { ru: 'Саммит Трамп—Си—Путин: APEC, реформа ООН и энергобезопасность', en: 'Trump–Xi–Putin summit: APEC, UN reform and energy security' },
    observation: {
      ru: 'На полях саммита APEC в Шэньчжэне Трамп, Си и Путин заложили основу диалога о реформе ООН; Си призвал избежать конфликта и защитить энергобезопасность, а средние державы ищут собственный курс.',
      en: 'On the sidelines of the APEC summit in Shenzhen, Trump, Xi and Putin laid the basis for talks on UN reform; Xi called for avoiding conflict and protecting energy security, while middle powers chart their own course.',
    },
    why: { ru: 'Возвращение великодержавной дипломатии и переговорной рамки (Д3.4, Д9.7).', en: 'The return of great-power diplomacy and a negotiating frame (D3.4, D9.7).' },
    contribution: 'high',
    confidence: 'medium',
    sources: ['aa-apec-peace', 'scmp-apec-xi-speech', 'tass-apec-un-reforms', 'japantimes-apec-court', 'scmp-apec-energy'].map(src),
  },
  {
    label: { ru: 'Решение ИСС: геноцид рохинджа в Мьянме', en: 'ICJ ruling: genocide of the Rohingya in Myanmar' },
    observation: {
      ru: 'Международный суд признал обращение с рохинджа в Мьянме геноцидом; Мьянма назвала решение «несправедливым», правозащитники опасаются санкций США против судьи — лауреата Нобелевской премии, а президент Генассамблеи ООН заверил беженцев: «вы не останетесь одни».',
      en: 'The International Court of Justice ruled that the treatment of Rohingya in Myanmar amounts to genocide; Myanmar called the ruling ‘unfair’, rights advocates fear US sanctions against the Nobel-winning judge, and the UN General Assembly president assured refugees: ‘you will not be alone’.',
    },
    why: { ru: 'Международно-правовая квалификация массового насилия (Д3.3).', en: 'Legal qualification of mass violence (D3.3).' },
    contribution: 'high',
    confidence: 'medium',
    sources: ['guardian-myanmar-icj', 'africanews-myanmar-reject', 'guardian-myanmar-judge-sanctions', 'un-rohingya-refugees'].map(src),
  },
  {
    label: { ru: 'Распродажа ИИ-акций: Nasdaq стёр прибыли 2026 года', en: 'AI sell-off: Nasdaq erases its 2026 gains' },
    observation: {
      ru: 'Nasdaq стёр все прибыли 2026 года на фоне распродажи ИИ-акций: Nvidia потеряла 14 % за неделю и вышла из тройки самых дорогих компаний, а рекордное IPO Anthropic совпало с худшей неделей Уолл-стрит с 2020 года.',
      en: 'The Nasdaq erased all of its 2026 gains amid an AI sell-off: Nvidia fell 14 % on the week and dropped out of the world’s top three most valuable companies, while Anthropic’s record IPO collided with Wall Street’s worst week since 2020.',
    },
    why: { ru: 'Стресс финансовых рынков — ранний экономический индикатор (Д4.6, Д4.3).', en: 'Financial-market stress as an early economic indicator (D4.6, D4.3).' },
    contribution: 'high',
    confidence: 'high',
    sources: ['guardian-nasdaq-erase', 'tass-nvidia-drop', 'africanews-anthropic-ipo', 'cnbc-nvidia-plunge'].map(src),
  },
];

const regions = {
  'russia-belarus': [
    { observation: { ru: 'Россия полностью восстановила движение поездов через Крымский мост после украинских ударов; Киев продолжает давить на российскую логистику ударами по мосту.', en: 'Russia fully restored rail traffic across the Crimean Bridge after Ukrainian strikes, while Kyiv keeps straining Russian logistics with further bridge attacks.' },
      why: { ru: 'Удары по логистике и её восстановление (Д1.3, Д7.2).', en: 'Strikes on logistics and its restoration (D1.3, D7.2).' },
      contribution: 'high', confidence: 'high', sources: ['tass-crimea-bridge', 'japantimes-crimea-logistics'].map(src) },
    { observation: { ru: 'После санкций ЕС ушёл в отставку CEO Wildberries; российские силы тем временем ударили по энергообъекту и сухогрузу, который использовала украинская армия.', en: 'Russia’s Wildberries CEO stepped down days after EU sanctions, while Russian forces struck an energy site and a dry cargo ship used by the Ukrainian military.' },
      why: { ru: 'Санкционное давление на бизнес и удары по инфраструктуре (Д3.3, Д4.1, Д1.3).', en: 'Sanctions pressure on business and strikes on infrastructure (D3.3, D4.1, D1.3).' },
      contribution: 'medium', confidence: 'medium', sources: ['straitstimes-wildberries', 'tass-kyiv-energy'].map(src) },
  ],
  'ukraine-moldova': [
    { observation: { ru: 'Российские удары по Киеву повредили посольства Австрии и Нидерландов, спасатели разбирали завалы после смертельного удара; во Львове камера зафиксировала мощный взрыв, станции метро Киева стали ночлежками.', en: 'Russian strikes on Kyiv damaged the Austrian and Dutch embassies and rescuers searched the wreckage after a deadly hit; a dashcam captured a massive explosion in Lviv, and Kyiv metro stations became overnight shelters.' },
      why: { ru: 'Удары по городам и дипмиссиям, укрытия (Д1.4, Д7.2, Д6.2).', en: 'Strikes on cities and diplomatic missions, shelters (D1.4, D7.2, D6.2).' },
      contribution: 'high', confidence: 'high', sources: ['africanews-embassies-kyiv', 'africanews-kyiv-rescue', 'africanews-lviv-explosion', 'africanews-kyiv-shelters'].map(src) },
    { observation: { ru: 'Зеленский допустил новый раунд мирных переговоров на полях G-20; Трамп говорит о хороших переговорах с Путиным по Украине, но не даёт гарантий безопасности.', en: 'Zelensky suggested a new round of peace talks could take place during the G-20 summit; Trump cites good talks with Putin on Ukraine but holds back on security guarantees.' },
      why: { ru: 'Переговорный трек и условия сторон (Д3.4, Д7.4).', en: 'The negotiating track and each side’s terms (D3.4, D7.4).' },
      contribution: 'medium', confidence: 'medium', sources: ['washingtonpost-zelensky-g20', 'al-monitor-trump-putin'].map(src) },
  ],
  'baltic': [
    { observation: { ru: 'Финские военные видят вероятную причастность Украины к атаке на российское судно в Балтийском море.', en: 'Finnish military sees likely Ukrainian involvement in the attack on a Russian ship in the Baltic Sea.' },
      why: { ru: 'Атака вне украинского театра в Балтийском море (Д7.2, Д7.3).', en: 'An attack outside the Ukrainian theatre in the Baltic Sea (D7.2, D7.3).' },
      contribution: 'medium', confidence: 'medium', sources: ['tass-baltic-ship'].map(src) },
    { observation: { ru: 'Союзники поддержали Польшу после нарушения воздушного пространства Россией; глава НАТО пообещал защищать каждый дюйм территории альянса — сигнал и для воздушного пространства Балтии.', en: 'Allies stood with Poland after Russia’s airspace breach, and NATO’s chief pledged to defend every inch of allied territory — a signal for Baltic airspace as well.' },
      why: { ru: 'Гарантии НАТО восточному флангу (Д7.1, Д7.3).', en: 'NATO guarantees for the eastern flank (D7.1, D7.3).' },
      contribution: 'medium', confidence: 'medium', sources: ['aa-nato-allies-poland', 'straitstimes-nato-poland'].map(src) },
  ],
  'balkans': [
    { observation: { ru: 'Сотни тысяч протестовали против реформ чешского правительства в сфере общественных медиа; в Албании протесты бросили вызов двухпартийной системе перед выборами.', en: 'Hundreds of thousands protested Czech government reforms to public media, while protests in Albania challenged the traditional party duopoly ahead of elections.' },
      why: { ru: 'Массовая мобилизация общества без военных мер (Д6.1, Д6.3 — замеренные нули).', en: 'Mass social mobilisation without military measures (D6.1, D6.3 — measured zeros).' },
      contribution: 'medium', confidence: 'medium', sources: ['balkan-czech-protest', 'balkan-albania-protest'].map(src) },
    { observation: { ru: 'Сербия официально закрыла дело о «насильственном перевороте» против студентов-протестующих.', en: 'Serbia formally dropped the ‘violent overthrow’ case against student protesters.' },
      why: { ru: 'Снижение репрессивного давления на протест (Д6.3, Д8.4).', en: 'Reduced repressive pressure on protest (D6.3, D8.4).' },
      contribution: 'low', confidence: 'medium', sources: ['balkan-serbia-case'].map(src) },
  ],
  'eu-north-europe': [
    { observation: { ru: 'Столкновения по всей Франции в очередную ночь протестов против роста цен, задержаны не менее 144 человек; в Лиссабоне тысячи вышли против стоимости жизни и жилищного кризиса.', en: 'Clashes erupted across France in another night of protests against rising prices, with at least 144 detained; thousands in Lisbon protested the cost of living and the housing crisis.' },
      why: { ru: 'Волна протестов против стоимости жизни (Д6.1, Д6.3 — замеренные нули).', en: 'A wave of cost-of-living protests (D6.1, D6.3 — measured zeros).' },
      contribution: 'high', confidence: 'medium', sources: ['aljazeera-france-protest', 'tass-france-detained', 'belta-france-protest', 'n1info-lisbon-protest'].map(src) },
    { observation: { ru: 'Российские ракеты попали на территорию Польши, Трамп назвал это ошибкой; НАТО обещает защитить каждый дюйм польской территории.', en: 'Russian missiles hit Polish territory, Trump called it a mistake, and NATO pledged to defend every inch of Polish territory.' },
      why: { ru: 'Удар по территории союзника и реакция НАТО (Д7.2, Д7.3).', en: 'A strike on allied territory and the NATO response (D7.2, D7.3).' },
      contribution: 'high', confidence: 'high', sources: ['washingtonpost-poland-missiles', 'hindustantimes-nato-rutte'].map(src) },
  ],
  'south-caucasus': [
    { observation: { ru: 'Взрыв в жилом доме Тбилиси унёс шесть жизней, включая двух несовершеннолетних; следствие рассматривает утечку газа.', en: 'A blast in a residential building in Tbilisi killed six people, including two minors; investigators are looking at a gas leak.' },
      why: { ru: 'Региональный фон: техногенная катастрофа, военной эскалации нет.', en: 'Regional backdrop: an industrial accident with no military escalation.' },
      contribution: 'medium', confidence: 'medium', sources: ['civil-georgia-tbilisi-blast', 'ocmedia-tbilisi-gas'].map(src) },
    { observation: { ru: 'Грузия объявила 22 ноября днём траура; число погибших при взрыве газа выросло до шести, включая двух детей.', en: 'Georgia declared 22 November a day of mourning; the gas explosion death toll rose to six, including two children.' },
      why: { ru: 'Официальная реакция на катастрофу (фон региона).', en: 'Official response to the disaster (regional backdrop).' },
      contribution: 'low', confidence: 'medium', sources: ['civil-georgia-mourning'].map(src) },
  ],
  'central-asia': [
    { observation: { ru: 'Нефтяные цены зажаты между грядущим избытком и потрясениями на Ближнем Востоке; американские нефтяники ускоряют бурение на падающих ценах.', en: 'Oil prices are caught between a looming glut and Middle East turmoil, while US drillers pick up the pace as prices fall.' },
      why: { ru: 'Экспортная выручка и бюджетные риски региона (Д4.6, Д4.4).', en: 'Export revenue and the region’s budget risks (D4.6, D4.4).' },
      contribution: 'medium', confidence: 'medium', sources: ['oilprice-oil-glut', 'oilprice-drillers'].map(src) },
    { observation: { ru: 'На саммите в Шэньчжэне Путин, Трамп и Си заложили основу реформы ООН; Си призвал защитить энергобезопасность.', en: 'At the Shenzhen summit, Putin, Trump and Xi laid the basis for UN reform; Xi called for protecting energy security.' },
      why: { ru: 'Переговорная рамка и энергомаршруты Центральной Азии (Д3.4, Д9.4).', en: 'The negotiating frame and Central Asian energy routes (D3.4, D9.4).' },
      contribution: 'medium', confidence: 'medium', sources: ['tass-apec-un-reforms', 'scmp-apec-energy'].map(src) },
  ],
  'east-asia': [
    { observation: { ru: 'Си на саммите APEC призвал к сотрудничеству; на фоне сближения Трампа с Си и Путиным средние державы ищут собственный курс.', en: 'Xi’s APEC speech called for cooperation, while middle powers chart their own course as Trump courts Xi and Putin.' },
      why: { ru: 'Дипломатическая активность и позиция средних держав (Д3.4, Д7.1).', en: 'Diplomatic activity and the stance of middle powers (D3.4, D7.1).' },
      contribution: 'medium', confidence: 'medium', sources: ['scmp-apec-xi-speech', 'japantimes-apec-court'].map(src) },
    { observation: { ru: 'Калифорния расследует Nvidia из-за возможного попадания чипов в Китай; компания столкнулась с расследованием бухгалтерии, а ТАСС пишет, что США не выиграть торговую войну с Китаем.', en: 'California is investigating Nvidia over whether chips ended up in China; the company faces an accounting probe, and TASS argues the US cannot win a trade war with China.' },
      why: { ru: 'Технологические цепочки и торговая война (Д4.3, Д5.1).', en: 'Technology supply chains and the trade war (D4.3, D5.1).' },
      contribution: 'medium', confidence: 'medium', sources: ['guardian-nvidia-probe', 'straitstimes-nvidia-accounting', 'tass-trade-war'].map(src) },
  ],
  'middle-east': [
    { observation: { ru: 'Бахрейн сообщил об ударе Ирана по промышленному объекту, ИКГС заявила об атаке на два радара Patriot США; Иран провёл одну из самых интенсивных операций в Ормузе и увязал открытие пролива со своими требованиями.', en: 'Bahrain said an Iranian attack hit an industrial facility and the IRGC claimed strikes on two US Patriot radars; Iran conducted one of its most intense operations in Hormuz and tied reopening the strait to its demands.' },
      why: { ru: 'Удары по объектам США и морская блокада (Д1.4, Д1.5, Д4.4).', en: 'Strikes on US facilities and a maritime blockade (D1.4, D1.5, D4.4).' },
      contribution: 'high', confidence: 'high', sources: ['aljazeera-bahrain-iran', 'tass-bahrain-patriot', 'tass-hormuz-operations', 'tass-hormuz-reopen'].map(src) },
    { observation: { ru: 'Ядерные переговоры США—Иран в тупике из-за запасов обогащённого урана; иранский депутат говорит, что страна фактически вне ДНЯО, Вэнс не подтверждает близость к оружию.', en: 'US–Iran nuclear talks hit a deadlock over enriched uranium stockpiles; an Iranian MP says the country is effectively outside the NPT, and Vance does not confirm proximity to a weapon.' },
      why: { ru: 'Ядерный трек и риск эскалации (Д2.2, Д3.2).', en: 'The nuclear track and escalation risk (D2.2, D3.2).' },
      contribution: 'high', confidence: 'medium', sources: ['hindustantimes-iran-deadlock', 'tass-iran-npt', 'guardian-vance-nuclear'].map(src) },
  ],
  'north-america': [
    { observation: { ru: 'Акции Nvidia рухнули на 14 % за неделю, рекордное IPO Anthropic совпало с худшей неделей Уолл-стрит с 2020 года, Nvidia вышла из тройки самых дорогих компаний.', en: 'Nvidia shares plunged 14 % on the week, Anthropic’s record IPO collided with Wall Street’s worst week since 2020, and Nvidia dropped out of the top three most valuable companies.' },
      why: { ru: 'Стресс рынков и ИИ-пузырь (Д4.6).', en: 'Market stress and the AI bubble (D4.6).' },
      contribution: 'high', confidence: 'medium', sources: ['cnbc-nvidia-plunge', 'cnbc-anthropic-ipo', 'tass-nvidia-drop'].map(src) },
    { observation: { ru: 'База данных ФБР по борьбе с преступностью (NCIC) подверглась предполагаемому взлому; национальный кибердиректор США уволен после волны технологических сбоев.', en: 'The FBI’s national crime database (NCIC) suffered a suspected breach, and the US national cyber director was ousted after a wave of tech outages.' },
      why: { ru: 'Кибероперации против госинфраструктуры (Д5.2).', en: 'Cyber operations against government infrastructure (D5.2).' },
      contribution: 'high', confidence: 'high', sources: ['aljazeera-fbi-ncic', 'africanews-cyber-director'].map(src) },
  ],
  'south-asia': [
    { observation: { ru: 'Иран провёл одну из самых интенсивных операций в Ормузском проливе и не откроет его до выполнения требований — маршрут критичен для энергопоставок Южной Азии.', en: 'Iran conducted one of its most intense operations in the Strait of Hormuz and will not reopen it until its demands are met — the route is critical for South Asian energy supplies.' },
      why: { ru: 'Разрыв цепочек поставок и морские риски (Д4.4, Д9.3).', en: 'Supply-chain rupture and maritime risk (D4.4, D9.3).' },
      contribution: 'medium', confidence: 'medium', sources: ['tass-hormuz-operations', 'tass-hormuz-reopen'].map(src) },
    { observation: { ru: 'Африканские переговорщики на COP31 требуют конкретных мер по климатической справедливости; саммит близок к финальной сделке, но буксует по ископаемому топливу.', en: 'African negotiators at COP31 demand concrete measures on climate justice; the summit is close to a final deal but stalled on fossil fuels.' },
      why: { ru: 'Климатическая повестка и финансирование (Д9.4, Д9.6a).', en: 'The climate agenda and finance (D9.4, D9.6a).' },
      contribution: 'medium', confidence: 'medium', sources: ['africanews-cop31-africa', 'al-monitor-cop31-deal', 'guardian-cop31-risk'].map(src) },
  ],
  'africa': [
    { observation: { ru: 'Около 700 тыс. человек перемещены конфликтом на юге Эфиопии; ВПП планирует помочь 91 млн человек в 2027 году на фоне углубляющегося голода.', en: 'Around 700,000 people have been displaced by conflict in southern Ethiopia, and the WFP plans to assist 91 million people in 2027 as hunger deepens.' },
      why: { ru: 'Эвакуация и гуманитарный кризис (Д6.2, Д8.1).', en: 'Displacement and a humanitarian crisis (D6.2, D8.1).' },
      contribution: 'high', confidence: 'medium', sources: ['africanews-ethiopia-displaced', 'un-wfp-hunger'].map(src) },
    { observation: { ru: 'На Канарских островах построили полевой госпиталь из-за потока мигрантов; ООН и Сенегал призывают к региональным действиям против торговцев людьми.', en: 'A field hospital was erected on a Canary island amid a migrant influx, and the UN and Senegal urged regional action against migrant traffickers.' },
      why: { ru: 'Миграционное давление и реакция (Д6.2, Д8.1).', en: 'Migration pressure and the response (D6.2, D8.1).' },
      contribution: 'medium', confidence: 'medium', sources: ['africanews-canary-migrants', 'africanews-senegal-traffickers'].map(src) },
  ],
};

mkdirSync(root + '/data/' + WEEK, { recursive: true });

writeFileSync(root + `/data/${WEEK}/drivers.js`, header + `  s.drivers = ${j(drivers)};\n` + footer, 'utf8');

for (const [id, list] of Object.entries(regions)) {
  if (list.length !== 2) throw new Error('нужно ровно 2 драйвера: ' + id);
  const body = { index: 0, delta: 0, status: 'very', background: false, confidence: list[0].confidence, drivers: list };
  writeFileSync(root + `/data/${WEEK}/region-${id}.js`, header + `  s.regions[${JSON.stringify(id)}] = ${j(body)};\n` + footer, 'utf8');
}
console.log('сиды записаны: drivers.js +', Object.keys(regions).length, 'регионов');
