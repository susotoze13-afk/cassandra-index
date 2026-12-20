// js/bundle.js — СГЕНЕРИРОВАН build.js, не править вручную.
// Исходники: js/criteria.js, js/data.js, js/region.js, js/risk.js, js/ui.js, js/i18n.js, js/analytics.js, js/place.js, js/sections/hero-media.js, js/sections/states.js, js/sections/hero.js, js/sections/precursor.js, js/sections/trust.js, js/sections/contribution.js, js/sections/drivers.js, js/sections/trend.js, js/geo.js, js/sections/regions.js, js/sections/history.js, js/sections/methodology.js, js/sections/feedback.js, js/render.js, js/demo.js, js/app.js, js/share.js. Пересборка: node build.js
(function () {
'use strict';
const modules = {};
function __ci_require(name) {
  const m = modules[name];
  if (!m) throw new Error('CI module not found: ' + name);
  return m.exports;
}
const factories = [];
factories.push(["js/criteria.js", function (exports) {
// Статический список 46 критериев D1.1–D9.7 для раздела «Методология» (R05).
// Данные по METHODOLOGY.md §4: сжатые названия и описания наблюдаемого сигнала,
// тип шкалы (scale: count|ordinal|binary) и направление (dir: esc|deesc, ADR 0045).
// Формулы агрегации, веса, CAP и пороги в публичный UI не выносятся — эта граница
// раскрытия зафиксирована в ADR 0045. Порядок позиций совпадает с engine.CRITERIA
// (calc/engine.js); рассинхрон страхует тест-паритет tests/methodology-criteria.test.js.
// Сайт не импортирует calc/ (конвенция) — список дублируется здесь намеренно.

const CRITERIA_LIST = [
  {
    id: 'D1.1',
    driver: 'D1',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Перемещения войск и военных колонн', en: 'Troop and military column movements' },
    desc: {
      ru: 'Наземные переброски, железнодорожные эшелоны и морские перевозки войск вблизи театра военных действий или границ.',
      en: 'Ground transfers, railway echelons and sealifts of troops near the theatre of operations or borders.',
    },
  },
  {
    id: 'D1.2',
    driver: 'D1',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Учения необычного масштаба', en: 'Exercises of unusual scale' },
    desc: {
      ru: 'Анонсированные и фактические учения, необычные по масштабу, близости к границе или одновременности на нескольких фронтах.',
      en: 'Announced and actual exercises unusual in scale, proximity to borders, or simultaneity across several fronts.',
    },
  },
  {
    id: 'D1.3',
    driver: 'D1',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Наращивание военной логистики', en: 'Military logistics build-up' },
    desc: {
      ru: 'Склады боеприпасов, топливные резервы, развёртывание полевых госпиталей, мостов и переправ.',
      en: 'Ammunition depots, fuel reserves, and deployment of field hospitals, bridges and crossings.',
    },
  },
  {
    id: 'D1.4',
    driver: 'D1',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Актуальные боевые действия', en: 'Active hostilities' },
    desc: {
      ru: 'Обстрелы, авиаудары, пограничные инциденты и попытки прорыва; вторжение или открытие нового театра учитываются как наиболее тяжёлые события.',
      en: 'Shelling, airstrikes, border incidents and breakthrough attempts; an invasion or a new theatre counts among the most severe events.',
    },
  },
  {
    id: 'D1.5',
    driver: 'D1',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Развёртывание стратегических систем', en: 'Deployment of strategic systems' },
    desc: {
      ru: 'Переброска ПВО, надводных групп, подводных сил и ядерной инфраструктуры; ядерная риторика учитывается отдельным драйвером.',
      en: 'Deployment of air defence, surface groups, submarines and nuclear infrastructure; nuclear rhetoric is tracked by a separate driver.',
    },
  },
  {
    id: 'D1.6',
    driver: 'D1',
    scale: 'ordinal',
    dir: 'deesc',
    name: { ru: 'Разведение сил', en: 'Drawdown of forces' },
    desc: {
      ru: 'Подтверждённое разведение войск, вывод из позиций и сокращение активности.',
      en: 'Confirmed troop drawdowns, withdrawal from positions and reduced activity.',
    },
  },
  {
    id: 'D2.1',
    driver: 'D2',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Публичные ядерные угрозы', en: 'Public nuclear threats' },
    desc: {
      ru: 'Явные заявления о применении ядерного оружия на уровне глав государств и министров обороны или иностранных дел.',
      en: 'Explicit statements about nuclear weapons use by heads of state and ministers of defence or foreign affairs.',
    },
  },
  {
    id: 'D2.2',
    driver: 'D2',
    scale: 'binary',
    dir: 'esc',
    name: { ru: 'Смена доктрины и договоров', en: 'Doctrine and treaty shifts' },
    desc: {
      ru: 'Изменения ядерной доктрины, выход из договоров по контролю над вооружениями, приостановка участия в механизмах уведомления.',
      en: 'Changes to nuclear doctrine, withdrawal from arms-control treaties, suspension of notification mechanisms.',
    },
  },
  {
    id: 'D2.3',
    driver: 'D2',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Технические ядерные сигналы', en: 'Technical nuclear signals' },
    desc: {
      ru: 'Учения стратегических сил, подвижки ракетных комплексов, подготовка полигонов, смена режима дежурств.',
      en: 'Strategic force exercises, movements of missile systems, test-site preparations, changes in duty rotations.',
    },
  },
  {
    id: 'D2.4',
    driver: 'D2',
    scale: 'binary',
    dir: 'esc',
    name: { ru: 'Повышение готовности ядерных сил', en: 'Raised nuclear readiness' },
    desc: {
      ru: 'Публичные заявления о переводе ядерных сил на особый режим.',
      en: 'Public announcements of moving nuclear forces to a special readiness regime.',
    },
  },
  {
    id: 'D2.5',
    driver: 'D2',
    scale: 'binary',
    dir: 'deesc',
    name: { ru: 'Отход от ядерной риторики', en: 'Step back from nuclear rhetoric' },
    desc: {
      ru: 'Отказ от ядерных угроз, подтверждённое возвращение сил к штатному режиму, восстановление договорных механизмов.',
      en: 'Renunciation of nuclear threats, confirmed return of forces to normal posture, restoration of treaty mechanisms.',
    },
  },
  {
    id: 'D3.1',
    driver: 'D3',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Разрыв дипломатических отношений', en: 'Breakdown of diplomatic relations' },
    desc: {
      ru: 'Разрыв или понижение отношений, массовая высылка дипломатов, закрытие посольств.',
      en: 'Rupture or downgrading of relations, mass expulsions of diplomats, embassy closures.',
    },
  },
  {
    id: 'D3.2',
    driver: 'D3',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Ультиматумы', en: 'Ultimatums' },
    desc: {
      ru: 'Публично заявленные несовместимые требования сторон конфликта.',
      en: 'Publicly stated incompatible demands by the parties to the conflict.',
    },
  },
  {
    id: 'D3.3',
    driver: 'D3',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Санкции и международно-правовые решения', en: 'Sanctions and legal measures' },
    desc: {
      ru: 'Новые пакеты санкций, резолюции, признание сторон конфликта террористическими и подобные решения.',
      en: 'New sanctions packages, resolutions, designations of parties as terrorist and similar measures.',
    },
  },
  {
    id: 'D3.4',
    driver: 'D3',
    scale: 'ordinal',
    dir: 'deesc',
    name: { ru: 'Переговоры и посредничество', en: 'Talks and mediation' },
    desc: {
      ru: 'Возобновление или запуск переговоров, посредничество третьих стран и организаций.',
      en: 'Resumption or launch of negotiations, mediation by third countries and organisations.',
    },
  },
  {
    id: 'D3.5',
    driver: 'D3',
    scale: 'count',
    dir: 'deesc',
    name: { ru: 'Гуманитарные договорённости', en: 'Humanitarian arrangements' },
    desc: {
      ru: 'Договорённости о коридорах, обменах пленными и доступе инспекций.',
      en: 'Arrangements on corridors, prisoner exchanges and inspection access.',
    },
  },
  {
    id: 'D4.1',
    driver: 'D4',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Новые санкции и контрсанкции', en: 'New sanctions and countersanctions' },
    desc: {
      ru: 'Ограничения на экспорт энергоносителей и критичных товаров; само решение об ограничениях учитывается дипломатическим драйвером.',
      en: 'Restrictions on exports of energy and critical goods; the decision itself is tracked by the diplomatic driver.',
    },
  },
  {
    id: 'D4.2',
    driver: 'D4',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Военные расходы', en: 'Military spending' },
    desc: {
      ru: 'Экстренные бюджетные ассигнования и переход экономики на военные рельсы по открытым бюджетам и официальным решениям.',
      en: 'Emergency budget allocations and a shift of the economy onto a war footing, per open budgets and official decisions.',
    },
  },
  {
    id: 'D4.3',
    driver: 'D4',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Разрыв цепочек поставок', en: 'Supply chain disruption' },
    desc: {
      ru: 'Перебои с критичными ресурсами: редкие металлы, микроэлектроника, компоненты оборонной промышленности.',
      en: 'Disruptions in critical resources: rare metals, microelectronics, defence industry components.',
    },
  },
  {
    id: 'D4.4',
    driver: 'D4',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Конфискации и блокировка торговли', en: 'Asset seizures and trade blockage' },
    desc: {
      ru: 'Конфискации и национализация активов конфликтующих сторон, блокировка торговых путей.',
      en: 'Seizures and nationalisation of the parties’ assets, blockage of trade routes.',
    },
  },
  {
    id: 'D4.5',
    driver: 'D4',
    scale: 'count',
    dir: 'deesc',
    name: { ru: 'Снятие экономических ограничений', en: 'Easing of economic restrictions' },
    desc: {
      ru: 'Отмена ограничений, восстановление торговых связей, гуманитарные экономические исключения.',
      en: 'Lifting of restrictions, restoration of trade ties, humanitarian economic exemptions.',
    },
  },
  {
    id: 'D4.6',
    driver: 'D4',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Стресс на финансовых и сырьевых рынках', en: 'Financial and commodity market stress' },
    desc: {
      ru: 'Сырьевые биржи, рынки облигаций и ценных бумаг реагируют на эскалацию раньше других сигналов: обвал индексов, скачки цен на нефть и золото, разрыв кредитных спредов.',
      en: 'Commodity exchanges, bond and equity markets react to escalation earlier than other signals: index sell-offs, spikes in oil and gold prices, widening credit spreads.',
    },
  },
  {
    id: 'D5.1',
    driver: 'D5',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Эскалация военной риторики', en: 'Escalation of war rhetoric' },
    desc: {
      ru: 'Переход к языку неизбежности и дегуманизации противника в официальных государственных СМИ и заявлениях.',
      en: 'A shift to the language of inevitability and dehumanisation of the enemy in official state media and statements.',
    },
  },
  {
    id: 'D5.2',
    driver: 'D5',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Кибероперации', en: 'Cyber operations' },
    desc: {
      ru: 'Подтверждённые атаки на критическую инфраструктуру — энергетику, связь, транспорт, госорганы — с атрибуцией конфликтующей стороной.',
      en: 'Confirmed attacks on critical infrastructure — power, communications, transport, government — attributed to a party to the conflict.',
    },
  },
  {
    id: 'D5.3',
    driver: 'D5',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Дезинформационные кампании', en: 'Disinformation campaigns' },
    desc: {
      ru: 'Координированные кампании, разворачиваемые в преддверии военных действий, по отчётам проверенных аналитических центров.',
      en: 'Coordinated campaigns rolled out ahead of hostilities, per reports of vetted analytical centres.',
    },
  },
  {
    id: 'D5.4',
    driver: 'D5',
    scale: 'ordinal',
    dir: 'deesc',
    name: { ru: 'Снижение пропаганды', en: 'Easing of propaganda' },
    desc: {
      ru: 'Снижение уровня военной пропаганды, закрытие каналов разжигания, публичные опровержения эскалационных нарративов.',
      en: 'Lower levels of war propaganda, closure of incitement channels, public denials of escalatory narratives.',
    },
  },
  {
    id: 'D6.1',
    driver: 'D6',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Военное положение и мобилизация', en: 'Martial law and mobilisation' },
    desc: {
      ru: 'Введение или расширение военного положения, мобилизационные законы, скрытая мобилизация по подтверждённым данным.',
      en: 'Introduction or expansion of martial law, mobilisation laws, covert mobilisation per confirmed data.',
    },
  },
  {
    id: 'D6.2',
    driver: 'D6',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Эвакуация населения', en: 'Evacuation of population' },
    desc: {
      ru: 'Эвакуация из приграничных и прифронтовых зон, создание убежищ, учения гражданской обороны необычного масштаба.',
      en: 'Evacuation from border and frontline areas, construction of shelters, civil defence drills of unusual scale.',
    },
  },
  {
    id: 'D6.3',
    driver: 'D6',
    scale: 'binary',
    dir: 'esc',
    name: { ru: 'Военная переориентация экономики', en: 'Military reorientation of the economy' },
    desc: {
      ru: 'Военные госзаказы, ограничение выезда для военнообязанных.',
      en: 'Military state orders, exit restrictions for military-age citizens.',
    },
  },
  {
    id: 'D6.4',
    driver: 'D6',
    scale: 'binary',
    dir: 'deesc',
    name: { ru: 'Отмена мобилизационных мер', en: 'Rollback of mobilisation measures' },
    desc: {
      ru: 'Отмена мобилизационных мер, возвращение гражданских режимов, возвращение эвакуированных.',
      en: 'Cancellation of mobilisation measures, return of civilian regimes and of evacuees.',
    },
  },
  {
    id: 'D7.1',
    driver: 'D7',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Вовлечение новых государств', en: 'Entry of new states' },
    desc: {
      ru: 'Прямое военное вовлечение новых государств: ввод войск, поставки оружия с эскалационным эффектом, базирование.',
      en: 'Direct military entry of new states: troop deployments, arms deliveries with an escalatory effect, basing.',
    },
  },
  {
    id: 'D7.2',
    driver: 'D7',
    scale: 'count',
    dir: 'esc',
    name: { ru: 'Атаки за пределами театра', en: 'Attacks beyond the theatre' },
    desc: {
      ru: 'Атаки на объекты за пределами основного театра: торговые суда, трубопроводы, дипмиссии, инфраструктура третьих стран.',
      en: 'Attacks on objects outside the main theatre: merchant ships, pipelines, diplomatic missions, third countries’ infrastructure.',
    },
  },
  {
    id: 'D7.3',
    driver: 'D7',
    scale: 'binary',
    dir: 'esc',
    name: { ru: 'Новые фронты', en: 'New fronts' },
    desc: {
      ru: 'Открытие новых фронтов или театров в соседних регионах.',
      en: 'Opening of new fronts or theatres in neighbouring regions.',
    },
  },
  {
    id: 'D7.4',
    driver: 'D7',
    scale: 'ordinal',
    dir: 'deesc',
    name: { ru: 'Выход третьих сторон', en: 'Withdrawal of third parties' },
    desc: {
      ru: 'Выход третьих сторон из конфликта, прекращение поставок, закрытие базирования.',
      en: 'Withdrawal of third parties from the conflict, cessation of supplies, closure of basing.',
    },
  },
  {
    id: 'D8.1',
    driver: 'D8',
    scale: 'binary',
    dir: 'deesc',
    name: { ru: 'Прекращение огня', en: 'Ceasefire' },
    desc: {
      ru: 'Прекращение огня или перемирие, соблюдаемое в течение всего окна без нарушений.',
      en: 'A ceasefire or truce observed throughout the window without violations.',
    },
  },
  {
    id: 'D8.2',
    driver: 'D8',
    scale: 'ordinal',
    dir: 'deesc',
    name: { ru: 'Мирные договорённости', en: 'Peace arrangements' },
    desc: {
      ru: 'Подписанные мирные договорённости, разведение сил и тяжёлого вооружения по верифицируемым схемам.',
      en: 'Signed peace arrangements, verified drawdown schemes for forces and heavy weapons.',
    },
  },
  {
    id: 'D8.3',
    driver: 'D8',
    scale: 'ordinal',
    dir: 'deesc',
    name: { ru: 'Наблюдение и верификация', en: 'Monitoring and verification' },
    desc: {
      ru: 'Международное наблюдение: миссии, инспекции, мониторинг соблюдения режимов.',
      en: 'International monitoring: missions, inspections, verification of compliance.',
    },
  },
  {
    id: 'D8.4',
    driver: 'D8',
    scale: 'ordinal',
    dir: 'deesc',
    name: { ru: 'Снижение интенсивности событий', en: 'Sustained drop in event intensity' },
    desc: {
      ru: 'Устойчивое снижение числа эскалационных инцидентов на протяжении нескольких недель подряд без нарушения режимов.',
      en: 'A sustained decline in the number of escalation incidents over several consecutive weeks without regime violations.',
    },
  },
  {
    id: 'D9.1',
    driver: 'D9',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Медицинская подготовка', en: 'Medical preparation' },
    desc: {
      ru: 'Необычные закупки препаратов для лечения ранений, запасы крови и плазмы, расширение коечного фонда, ускоренная подготовка военных медиков.',
      en: 'Unusual procurements of wound-care medicines, blood and plasma stockpiles, expansion of hospital bed capacity, accelerated training of military medics.',
    },
  },
  {
    id: 'D9.2',
    driver: 'D9',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Финансовая изоляция', en: 'Financial isolation' },
    desc: {
      ru: 'Капитальные ограничения, отзыв активов из-за рубежа, приостановка выплат по внешнему долгу, военные займы, запреты на экспорт продовольствия и топлива.',
      en: 'Capital controls, repatriation of assets from abroad, suspension of external debt payments, war loans, bans on food and fuel exports.',
    },
  },
  {
    id: 'D9.3',
    driver: 'D9',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Транспорт и страхование', en: 'Transport and insurance' },
    desc: {
      ru: 'Рост военных страховых надбавок, отзыв страхового покрытия, массовая отмена авиарейсов, закрытие воздушного пространства, военные приоритеты на железных дорогах, изъятие подвижного состава.',
      en: 'Rising war-risk insurance premiums, withdrawal of coverage, mass flight cancellations, airspace closures, military priorities on railways, requisition of rolling stock.',
    },
  },
  {
    id: 'D9.4',
    driver: 'D9',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Стратегическое накопление', en: 'Strategic stockpiling' },
    desc: {
      ru: 'Аномальные закупки в госрезервы, круглосуточные режимы предприятий оборонной промышленности, мобилизационные заказы гражданским заводам, накопление топлива вблизи театра.',
      en: 'Abnormal state reserve purchases, round-the-clock shifts at defence plants, mobilisation orders to civilian factories, fuel stockpiling near the theatre.',
    },
  },
  {
    id: 'D9.5',
    driver: 'D9',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Кадровые и мобилизационные меры', en: 'Personnel and mobilisation measures' },
    desc: {
      ru: 'Изменение возраста и категорий призыва, расширение списков военнообязанных, ограничения выезда для отдельных категорий специалистов, изменения законов о военной службе без объявления мобилизации.',
      en: 'Changes to draft age and categories, expanded military registers, exit restrictions for select categories of specialists, changes to military service laws without declared mobilisation.',
    },
  },
  {
    id: 'D9.6a',
    driver: 'D9',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Информационный суверенитет', en: 'Information sovereignty' },
    desc: {
      ru: 'Усиление цензуры и фильтрации интернета, учения на автономность от глобальной сети, замена импортного ПО и оборудования в критичных отраслях, «подогревка» госСМИ и военно-патриотические кампании, постановка помех спутниковой навигации.',
      en: 'Tighter censorship and internet filtering, drills for autonomy from the global network, replacement of imported software and equipment in critical sectors, stoking of state media and military-patriotic campaigns, satellite navigation jamming.',
    },
  },
  {
    id: 'D9.6b',
    driver: 'D9',
    scale: 'ordinal',
    dir: 'esc',
    name: { ru: 'Эвакуация элит и активов', en: 'Evacuation of elites and assets' },
    desc: {
      ru: 'Вывоз семей дипломатов и чиновников, отзыв студентов и специалистов из-за рубежа, эвакуация музейных ценностей и архивов, перебазирование командных пунктов и правительственных резервов.',
      en: 'Evacuation of diplomats’ and officials’ families, recall of students and specialists from abroad, removal of museum collections and archives, relocation of command posts and government reserves.',
    },
  },
  {
    id: 'D9.7',
    driver: 'D9',
    scale: 'ordinal',
    dir: 'deesc',
    name: { ru: 'Снятие «тихих» мер', en: 'Lifting of quiet measures' },
    desc: {
      ru: 'Отмена капитального контроля, возвращение дипломатических семей, возобновление публикации статистики, возврат предприятий к гражданским режимам, возвращение эвакуированных коллекций.',
      en: 'Lifting of capital controls, return of diplomats’ families, resumption of statistics publication, return of plants to civilian regimes, return of evacuated collections.',
    },
  },
];

exports["CRITERIA_LIST"] = CRITERIA_LIST;
return exports;
}]);
factories.push(["js/data.js", function (exports) {
const { CRITERIA_LIST } = __ci_require("js/criteria.js");
// data.js — чтение снапшотов из window.CI_DATA (заполненного script-тегами, без fetch),
// указатель latest, схема validate. Битый/отсутствующий снапшот → «Model unavailable»
// в данных + событие ci:datastate, не падение.

// Статический перечень 46 критериев — для проверки id в coverageCriteria.uncovered
// (ADR 0045). Импорт сайтовый (criteria.js без зависимостей), calc/ не читается.

const CRITERIA_IDS = new Set(CRITERIA_LIST.map((c) => c.id));

const DATA_STATES = ['published', 'updating', 'delayed', 'insufficient', 'unavailable'];

// Наборы регионов по версии таксономии (ADR 0028). Порядок id — канонический
// (совпадает с порядком регионов в data/regions/reference.json и в js/region.js;
// пин-тест фиксирует тройное равенство). '1.0' — легаси-шестёрка, '2.0' — текущая
// двенадцатка.
const REGION_TAXONOMIES = {
  '1.0': ['europe', 'east-asia', 'middle-east', 'north-america', 'south-asia', 'africa'],
  '2.0': [
    'russia-belarus', 'ukraine-moldova', 'baltic', 'balkans', 'eu-north-europe',
    'south-caucasus', 'central-asia', 'east-asia', 'middle-east', 'north-america',
    'south-asia', 'africa',
  ],
};

// Резолвер набора id по версии снапшота; отсутствие/неизвестная версия = '1.0'
// (старые недели поля не несут).
function regionIdsFor(taxonomy = '1.0') {
  return REGION_TAXONOMIES[taxonomy] ?? REGION_TAXONOMIES['1.0'];
}

// Версия текущего набора и дата переключения (неделя пилота). REGION_IDS —
// псевдоним текущего набора (CURRENT_TAXONOMY, двенадцать id) для обратной
// совместимости: контракт и расчёт недели ходят через regionIdsFor(версию
// недели), а дефолт движка (engine.validate/regionalSignals) — текущий набор.
const CURRENT_TAXONOMY = '2.0';
const TAXONOMY_V2_FROM = '2026-10-18';
const REGION_IDS = REGION_TAXONOMIES[CURRENT_TAXONOMY];

// Число подгрупп Д9 (§4.3.8) — единственный источник числа на сайте: отсюда
// его берут контракт снапшота (validateQuality ниже), секция precursor
// (js/sections/precursor.js) и подпись «из N» (i18n-ключ precursor.signals
// получает его плейсхолдером {total}). Сайт не читает calc/, поэтому зеркало
// движка (calc/engine.js D9_SUBGROUPS.length) — паритет пинит
// tests/precursor-ui.test.js: смена числа в движке даёт красный тест,
// а не тихую ложь в подписи.
const PRECURSOR_SUBGROUPS = 8;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const LEVELS = ['high', 'medium', 'low'];

function ciData() {
  const root = typeof window !== 'undefined' ? window : globalThis;
  return root.CI_DATA ?? null;
}

function emit(state, detail) {
  if (typeof document === 'undefined' || typeof CustomEvent === 'undefined') return;
  if (typeof document.dispatchEvent !== 'function') return;
  document.dispatchEvent(new CustomEvent('ci:datastate', { detail: { state, ...detail } }));
}

function unavailable(date, errors) {
  emit('unavailable', { date, errors });
  return {
    date: date ?? null,
    dataState: 'unavailable',
    unavailable: true,
    errors,
    global: null,
    regions: {},
    trend: [],
    drivers: [],
    sources: [],
  };
}

function latest() {
  return ciData()?.latest ?? null;
}

function listWeeks() {
  const d = ciData();
  if (!d || !d.snapshots) return [];
  return Object.keys(d.snapshots).sort();
}

// week(date?) — снапшот по дате (или latest); валидирует и отдаёт с date-меткой.
// Битый файл → синтетический снапшот { dataState: 'unavailable', unavailable: true, errors }.
function week(date) {
  const d = ciData();
  const key = date ?? d?.latest ?? null;
  if (!key || !d?.snapshots?.[key]) {
    return unavailable(key, key ? [`snapshot not found: ${key}`] : ['no CI_DATA']);
  }
  const v = validate(d.snapshots[key]);
  if (!v.ok) return unavailable(key, v.errors);
  return { ...d.snapshots[key], date: key };
}

function isIndex(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100;
}

function isDelta(v) {
  return typeof v === 'number' && Number.isFinite(v);
}

function isLocalized(v) {
  return !!v && typeof v === 'object' && typeof v.ru === 'string' && typeof v.en === 'string';
}

function isSource(s) {
  if (!s || typeof s !== 'object') return false;
  if (!isLocalized(s.title) || typeof s.url !== 'string' || typeof s.domain !== 'string') {
    return false;
  }
  // quotes (R05i) — опциональное поле: список {criterion, text} с непустыми
  // строками. Отсутствие — норма (недели без цитат); битая форма — ошибка.
  if (s.quotes !== undefined && !isQuotes(s.quotes)) return false;
  // Легаси-схема демо-недель: скалярная дата публикации.
  if (typeof s.date === 'string') return true;
  // Полная схема ingestion (R55): обязательные поля новой записи.
  return (
    typeof s.id === 'string' &&
    typeof s.publication_date === 'string' &&
    typeof s.accessed_date === 'string' &&
    ['primary', 'secondary', 'OSINT'].includes(s.source_type) &&
    typeof s.cluster_id === 'string' &&
    typeof s.state_affiliated === 'boolean'
  );
}

function isQuotes(v) {
  if (!Array.isArray(v)) return false;
  return v.every(
    (q) =>
      !!q && typeof q === 'object' && !Array.isArray(q) &&
      typeof q.criterion === 'string' && q.criterion.trim() !== '' &&
      typeof q.text === 'string' && q.text.trim() !== ''
  );
}

// validate(snapshot) → { ok, errors[] }. Схема — контракт данных из interfaces.md.
function validate(snapshot) {
  const errors = [];
  if (!snapshot || typeof snapshot !== 'object') {
    return { ok: false, errors: ['snapshot is not an object'] };
  }
  if (typeof snapshot.published !== 'string' || !DATE_RE.test(snapshot.published)) {
    errors.push('published: required YYYY-MM-DD');
  }
  if (typeof snapshot.through !== 'string' || !DATE_RE.test(snapshot.through)) {
    errors.push('through: required YYYY-MM-DD');
  }
  if (typeof snapshot.methodology !== 'string' || !snapshot.methodology) {
    errors.push('methodology: required non-empty string');
  }
  if (!DATA_STATES.includes(snapshot.dataState)) {
    errors.push(`dataState: must be one of ${DATA_STATES.join(', ')}`);
  }
  // global: null допускается только при insufficient/unavailable; неделя
  // insufficient обязана иметь global:null (публикация запрещена, R11–R13).
  const nullGlobalAllowed = snapshot.dataState === 'insufficient' || snapshot.dataState === 'unavailable';
  if (snapshot.global === null || snapshot.global === undefined) {
    if (!nullGlobalAllowed) {
      errors.push('global: null allowed only when dataState is insufficient or unavailable');
    }
  } else if (!isIndex(snapshot.global.index) || !isDelta(snapshot.global.delta)) {
    errors.push('global: { index: 0..100, delta: number } required');
  }
  if (!snapshot.regions || typeof snapshot.regions !== 'object') {
    errors.push('regions: object required');
  } else {
    // Набор регионов — по версии снапшота: поле regions_taxonomy опционально
    // (старые недели его не несут = '1.0'); если есть — '1.0'|'2.0'.
    const taxonomy = snapshot.regions_taxonomy ?? '1.0';
    if (!Object.prototype.hasOwnProperty.call(REGION_TAXONOMIES, taxonomy)) {
      errors.push("regions_taxonomy: must be one of 1.0, 2.0 (or absent = '1.0')");
    }
    for (const id of regionIdsFor(taxonomy)) {
      const r = snapshot.regions[id];
      if (!r || !isIndex(r.index) || !isDelta(r.delta)) {
        errors.push(`regions.${id}: { index: 0..100, delta: number } required`);
        continue;
      }
      // Фоновый регион (нет региональных данных, индекс = глобальный фон):
      // опционально, отсутствие = false (обратная совместимость со старыми
      // снапшотами); сайт при true не подаёт дельту как региональную.
      if (r.background !== undefined && typeof r.background !== 'boolean') {
        errors.push(`regions.${id}.background: boolean`);
      }
      // Число региональных сигналов (ADR 0069 §2): опциональное целое ≥ 0;
      // отсутствие валидно — демо-недели 1.0 поля не несут (это не «0»).
      if (r.signals !== undefined && (!Number.isInteger(r.signals) || r.signals < 0)) {
        errors.push(`regions.${id}.signals: int >= 0`);
      }
    }
  }
  if (!Array.isArray(snapshot.trend) || snapshot.trend.length !== 12) {
    errors.push('trend: exactly 12 weekly points required');
  } else {
    snapshot.trend.forEach((p, i) => {
      if (!p || !DATE_RE.test(p.date ?? '')) {
        errors.push(`trend[${i}]: { date: YYYY-MM-DD, value: 0..100 } required`);
        return;
      }
      // Точка может нести methodology (версия снапшота недели точки);
      // value:null — только с methodology: неделя не опубликована.
      if (p.methodology !== undefined && typeof p.methodology !== 'string') {
        errors.push(`trend[${i}]: methodology must be a string`);
      }
      const nullPoint = p.value === null && typeof p.methodology === 'string' && p.methodology !== '';
      if (!isIndex(p.value) && !nullPoint) {
        errors.push(`trend[${i}]: { date: YYYY-MM-DD, value: 0..100 } required (value:null only with methodology)`);
      }
    });
  }
  if (!Array.isArray(snapshot.drivers) || snapshot.drivers.length !== 3) {
    errors.push('drivers: exactly 3 required');
  } else {
    snapshot.drivers.forEach((drv, i) => {
      const pfx = `drivers[${i}]`;
      if (!isLocalized(drv.observation)) errors.push(`${pfx}.observation: { ru, en } required`);
      if (!isLocalized(drv.why)) errors.push(`${pfx}.why: { ru, en } required`);
      if (!LEVELS.includes(drv.contribution)) errors.push(`${pfx}.contribution: high|medium|low`);
      if (!LEVELS.includes(drv.confidence)) errors.push(`${pfx}.confidence: high|medium|low`);
      if (drv.confidence === 'low' || drv.confidence === 'medium') {
        if (drv.confidenceNote !== undefined && !isLocalized(drv.confidenceNote)) {
          errors.push(`${pfx}.confidenceNote: { ru, en }`);
        }
      }
      if (!Array.isArray(drv.sources) || drv.sources.length < 2 || drv.sources.length > 5) {
        errors.push(`${pfx}.sources: 2..5 required`);
      } else if (!drv.sources.every(isSource)) {
        errors.push(`${pfx}.sources[]: { title:{ru,en}, url, domain, date }`);
      }
    });
  }
  if (!Array.isArray(snapshot.sources) || !snapshot.sources.every(isSource)) {
    errors.push('sources: array of { title:{ru,en}, url, domain, date }');
  }
  const vc = validateCountries(snapshot);
  errors.push(...vc.errors);
  validateQuality(snapshot, errors);
  return { ok: errors.length === 0, errors };
}

// Страновой слой (ADR 0067): опциональный блок countries недель
// ≥ PARAMS.countryLayerFrom. Отсутствие — валидно (вся история до гейта);
// битая форма — ошибка контракта с путями. Блок: { total, published, rows },
// rows — объект с ключами /^[A-Z]{2}$/; строка: index 0..100, delta число,
// background boolean, region — id региона версии снапшота, signals int ≥ 0,
// name { ru, en }; published ≤ total.
function validateCountries(snapshot) {
  const errors = [];
  const c = snapshot ? snapshot.countries : undefined;
  if (c === undefined) return { ok: true, errors };
  if (!c || typeof c !== 'object' || Array.isArray(c)) {
    return { ok: false, errors: ['countries: { total: int > 0, published: 0..total, rows } required'] };
  }
  if (!Number.isInteger(c.total) || c.total <= 0) errors.push('countries.total: int > 0');
  if (!Number.isInteger(c.published) || c.published < 0
    || (Number.isInteger(c.total) && c.published > c.total)) {
    errors.push('countries.published: int 0..total');
  }
  if (!c.rows || typeof c.rows !== 'object' || Array.isArray(c.rows)) {
    errors.push('countries.rows: object { <ISO2>: row } required');
    return { ok: false, errors };
  }
  const taxonomy = snapshot.regions_taxonomy ?? '1.0';
  const regionIds = new Set(regionIdsFor(taxonomy));
  for (const [iso, row] of Object.entries(c.rows)) {
    if (!/^[A-Z]{2}$/.test(iso)) {
      errors.push(`countries.rows.${iso}: key must be ISO2 (^[A-Z]{2}$)`);
      continue;
    }
    if (!row || typeof row !== 'object' || Array.isArray(row)) {
      errors.push(`countries.rows.${iso}: row object required`);
      continue;
    }
    if (!isIndex(row.index)) errors.push(`countries.rows.${iso}.index: 0..100`);
    if (!isDelta(row.delta)) errors.push(`countries.rows.${iso}.delta: number`);
    if (typeof row.background !== 'boolean') errors.push(`countries.rows.${iso}.background: boolean`);
    if (typeof row.region !== 'string' || !regionIds.has(row.region)) {
      errors.push(`countries.rows.${iso}.region: id региона версии ${taxonomy}`);
    }
    if (!Number.isInteger(row.signals) || row.signals < 0) {
      errors.push(`countries.rows.${iso}.signals: int >= 0`);
    }
    if (!isLocalized(row.name)) errors.push(`countries.rows.${iso}.name: { ru, en }`);
  }
  return { ok: errors.length === 0, errors };
}

// Опциональные поля качества публикации (таск 05): q, nullWeight, confidence,
// coverage, preview, recalc, incompleteCoverage; sensitivity (таск 02, R02) —
// метрика чувствительности недели в п.п. Старые снапшоты без них —
// валидны. Неделя insufficient обязана нести полное описание непубликации.
const CONFIDENCES = ['full', 'reduced', 'none'];

function isUnitInterval(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 1;
}

function validateQuality(snapshot, errors) {
  if (snapshot.q !== undefined && !isUnitInterval(snapshot.q)) {
    errors.push('q: number 0..1');
  }
  if (snapshot.nullWeight !== undefined && !isUnitInterval(snapshot.nullWeight)) {
    errors.push('nullWeight: number 0..1');
  }
  if (snapshot.confidence !== undefined && !CONFIDENCES.includes(snapshot.confidence)) {
    errors.push(`confidence: must be one of ${CONFIDENCES.join(', ')}`);
  }
  if (snapshot.coverage !== undefined) {
    const c = snapshot.coverage;
    const ok =
      !!c && typeof c === 'object' &&
      Number.isInteger(c.coveredDrivers) && c.coveredDrivers >= 0 &&
      Number.isInteger(c.totalDrivers) && c.totalDrivers > 0;
    if (!ok) errors.push('coverage: { coveredDrivers: int >= 0, totalDrivers: int > 0 }');
  }
  // Покрытие критериев недели (R05/R06/R18, ADR 0045): { covered: int >= 0,
  // total: int > 0, covered <= total, uncovered?: string[] }. Поле опционально —
  // недели, записанные до правки, валидны. uncovered, если есть, перечисляет
  // ровно total − covered известных id без дублей.
  if (snapshot.coverageCriteria !== undefined) {
    const cc = snapshot.coverageCriteria;
    let ok =
      !!cc && typeof cc === 'object' && !Array.isArray(cc) &&
      Number.isInteger(cc.covered) && cc.covered >= 0 &&
      Number.isInteger(cc.total) && cc.total > 0 &&
      cc.covered <= cc.total;
    if (ok && cc.uncovered !== undefined) {
      ok =
        Array.isArray(cc.uncovered) &&
        cc.uncovered.every((id) => typeof id === 'string' && CRITERIA_IDS.has(id)) &&
        new Set(cc.uncovered).size === cc.uncovered.length &&
        cc.uncovered.length === cc.total - cc.covered;
    }
    if (!ok) {
      errors.push('coverageCriteria: { covered: int >= 0, total: int > 0, covered <= total, uncovered?: string[] }');
    }
  }
  if (snapshot.preview !== undefined) {
    const p = snapshot.preview;
    if (!p || !isIndex(p.index) || !isDelta(p.internal)) {
      errors.push('preview: { index: 0..100, internal: number }');
    }
  }
  if (snapshot.recalc !== undefined) {
    const r = snapshot.recalc;
    const ok =
      !!r && typeof r === 'object' &&
      typeof r.at === 'string' && !Number.isNaN(Date.parse(r.at)) &&
      typeof r.reason === 'string' && r.reason !== '' &&
      (r.previous === null || isIndex(r.previous)) &&
      typeof r.methodologyBefore === 'string' && r.methodologyBefore !== '' &&
      typeof r.methodologyAfter === 'string' && r.methodologyAfter !== '' &&
      typeof r.approvedBy === 'string' && r.approvedBy !== '';
    if (!ok) errors.push('recalc: { at: ISO datetime, reason, previous: 0..100|null, methodologyBefore, methodologyAfter, approvedBy }');
  }
  if (snapshot.incompleteCoverage !== undefined && typeof snapshot.incompleteCoverage !== 'boolean') {
    errors.push('incompleteCoverage: boolean');
  }
  // Метрика чувствительности недели (R02): max|ΔI| leave-one-out в п.п.
  // (одно десятичное, ≥ 0); поле опционально — недели до внедрения его не несут.
  if (
    snapshot.sensitivity !== undefined &&
    (typeof snapshot.sensitivity !== 'number' || !Number.isFinite(snapshot.sensitivity) ||
      snapshot.sensitivity < 0 || snapshot.sensitivity > 100)
  ) {
    errors.push('sensitivity: number 0..100 (percentage points)');
  }

  // Публичный слой Д9 (§4.3.6, R07/R12): { value: int 0..100,
  // signalingSubgroups: int 0..PRECURSOR_SUBGROUPS }. Поле опционально — недели
  // до внедрения и непересчитанная история 08-30…10-18 валидны без него; лишние
  // ключи игнорируются, битая форма — ошибка контракта. Верхняя граница — из
  // единственного источника PRECURSOR_SUBGROUPS (паритет с движком в тесте).
  if (snapshot.precursor !== undefined) {
    const p = snapshot.precursor;
    const ok =
      !!p && typeof p === 'object' && !Array.isArray(p) &&
      Number.isInteger(p.value) && p.value >= 0 && p.value <= 100 &&
      Number.isInteger(p.signalingSubgroups) && p.signalingSubgroups >= 0 &&
      p.signalingSubgroups <= PRECURSOR_SUBGROUPS;
    if (!ok) {
      errors.push(
        `precursor: { value: int 0..100, signalingSubgroups: int 0..${PRECURSOR_SUBGROUPS} }`,
      );
    }
  }

  // Рубрика «Разбор недели» (ADR 0037): выпуск как отдельная часть набора недели,
  // НЕ входит в week.js — главная его не грузит (отсутствие валидно, forward-only).
  // Полный контракт и ворота (лексика/числа/источники) — js/article.js; здесь только
  // лёгкая проверка формы, чтобы битый article.js не рисовался как валидный.
  if (snapshot.article !== undefined) {
    const a = snapshot.article;
    const ok =
      !!a && typeof a === 'object' && !Array.isArray(a) &&
      typeof a.week === 'string' && a.week !== '' &&
      typeof a.title === 'string' && a.title !== '' &&
      Array.isArray(a.blocks);
    if (!ok) errors.push('article: { week: string, title: string, blocks: array } required');
  }

  if (snapshot.dataState === 'insufficient') {
    if (snapshot.global !== null) {
      errors.push('insufficient: global must be null (publication blocked)');
    }
    if (!isUnitInterval(snapshot.q)) errors.push('insufficient: q (0..1) required');
    if (!isUnitInterval(snapshot.nullWeight)) errors.push('insufficient: nullWeight (0..1) required');
    if (snapshot.confidence !== 'none') errors.push("insufficient: confidence must be 'none'");
    if (snapshot.coverage === undefined) errors.push('insufficient: coverage required');
    if (snapshot.preview === undefined) errors.push('insufficient: preview { index, internal } required');
  }
}

exports["DATA_STATES"] = DATA_STATES;
exports["REGION_TAXONOMIES"] = REGION_TAXONOMIES;
exports["regionIdsFor"] = regionIdsFor;
exports["CURRENT_TAXONOMY"] = CURRENT_TAXONOMY;
exports["TAXONOMY_V2_FROM"] = TAXONOMY_V2_FROM;
exports["REGION_IDS"] = REGION_IDS;
exports["PRECURSOR_SUBGROUPS"] = PRECURSOR_SUBGROUPS;
exports["latest"] = latest;
exports["listWeeks"] = listWeeks;
exports["week"] = week;
exports["validate"] = validate;
exports["validateCountries"] = validateCountries;
return exports;
}]);
factories.push(["js/region.js", function (exports) {
// js/region.js — справочник регионов: две таксономии (v1 — легаси для старых
// недель, v2 — текущая, ADR 0028) + города для поиска.
//
// Порядок в REGIONS_V2 важен: detect() возвращает первый совпавший префикс,
// поэтому специфичные пояса идут раньше catch-all 'Europe/'. Российские 'Asia/*'
// стоят выше центральноазиатских.

const REGIONS_V1 = [
  {
    id: 'europe',
    name: { ru: 'Европа', en: 'Europe' },
    city: { ru: 'Амстердам', en: 'Amsterdam' },
    prefixes: ['Europe/'],
  },
  {
    id: 'east-asia',
    name: { ru: 'Восточная Азия', en: 'East Asia' },
    city: { ru: 'Токио', en: 'Tokyo' },
    prefixes: [
      'Asia/Tokyo', 'Asia/Shanghai', 'Asia/Hong_Kong', 'Asia/Macau', 'Asia/Taipei',
      'Asia/Seoul', 'Asia/Pyongyang', 'Asia/Singapore', 'Asia/Jakarta', 'Asia/Bangkok', 'Asia/Manila',
    ],
  },
  {
    id: 'middle-east',
    name: { ru: 'Ближний Восток', en: 'Middle East' },
    city: { ru: 'Бейрут', en: 'Beirut' },
    prefixes: [
      'Asia/Beirut', 'Asia/Damascus', 'Asia/Jerusalem', 'Asia/Riyadh', 'Asia/Dubai',
      'Asia/Qatar', 'Asia/Kuwait', 'Asia/Baghdad', 'Asia/Tehran', 'Asia/Amman',
    ],
  },
  {
    id: 'north-america',
    name: { ru: 'Северная Америка', en: 'North America' },
    city: { ru: 'Вашингтон', en: 'Washington' },
    prefixes: [
      'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
      'America/Toronto', 'America/Vancouver', 'America/Mexico_City', 'America/Halifax', 'US/', 'Canada/',
    ],
  },
  {
    id: 'south-asia',
    name: { ru: 'Южная Азия', en: 'South Asia' },
    city: { ru: 'Нью-Дели', en: 'New Delhi' },
    prefixes: ['Asia/Kolkata', 'Asia/Karachi', 'Asia/Kathmandu', 'Asia/Dhaka', 'Asia/Colombo', 'Asia/Kabul'],
  },
  {
    id: 'africa',
    name: { ru: 'Африка', en: 'Africa' },
    city: { ru: 'Найроби', en: 'Nairobi' },
    prefixes: ['Africa/'],
  },
];

// Текущая таксономия (ADR 0028): семь регионов вместо europe + пять макрорегионов.
const REGIONS_V2 = [
  {
    id: 'russia-belarus',
    name: { ru: 'Россия и Беларусь', en: 'Russia and Belarus' },
    city: { ru: 'Москва', en: 'Moscow' },
    prefixes: [
      'Europe/Moscow', 'Europe/Kaliningrad', 'Europe/Kirov', 'Europe/Samara', 'Europe/Astrakhan',
      'Europe/Saratov', 'Europe/Ulyanovsk', 'Europe/Volgograd',
      'Asia/Yekaterinburg', 'Asia/Omsk', 'Asia/Novosibirsk', 'Asia/Barnaul', 'Asia/Krasnoyarsk',
      'Asia/Irkutsk', 'Asia/Chita', 'Asia/Yakutsk', 'Asia/Vladivostok', 'Asia/Magadan',
      'Asia/Sakhalin', 'Asia/Kamchatka', 'Asia/Anadyr', 'Asia/Novokuznetsk', 'Asia/Tomsk',
      'Asia/Ust-Nera', 'Asia/Srednekolymsk', 'Asia/Khandyga',
      'Europe/Minsk',
    ],
  },
  {
    id: 'ukraine-moldova',
    name: { ru: 'Украина и Молдова', en: 'Ukraine and Moldova' },
    city: { ru: 'Киев', en: 'Kyiv' },
    prefixes: ['Europe/Kyiv', 'Europe/Kiev', 'Europe/Chisinau', 'Europe/Uzhgorod', 'Europe/Zaporozhye'],
  },
  {
    id: 'baltic',
    name: { ru: 'Балтия', en: 'The Baltics' },
    city: { ru: 'Рига', en: 'Riga' },
    prefixes: ['Europe/Tallinn', 'Europe/Riga', 'Europe/Vilnius'],
  },
  {
    id: 'balkans',
    name: { ru: 'Балканы', en: 'The Balkans' },
    city: { ru: 'Белград', en: 'Belgrade' },
    prefixes: [
      'Europe/Belgrade', 'Europe/Bucharest', 'Europe/Sofia', 'Europe/Zagreb', 'Europe/Ljubljana',
      'Europe/Sarajevo', 'Europe/Skopje', 'Europe/Tirane', 'Europe/Podgorica', 'Europe/Athens',
    ],
  },
  {
    id: 'eu-north-europe',
    name: { ru: 'Европа (ЕС и Север)', en: 'Europe (EU & North)' },
    city: { ru: 'Брюссель', en: 'Brussels' },
    // catch-all 'Europe/' — последним: всё европейское, не поймано выше.
    prefixes: [
      'Atlantic/Reykjavik', 'Atlantic/Azores', 'Atlantic/Madeira', 'Atlantic/Canary',
      'Asia/Nicosia', 'Asia/Famagusta', 'Europe/',
    ],
  },
  {
    id: 'south-caucasus',
    name: { ru: 'Южный Кавказ', en: 'South Caucasus' },
    city: { ru: 'Тбилиси', en: 'Tbilisi' },
    prefixes: ['Asia/Tbilisi', 'Asia/Yerevan', 'Asia/Baku'],
  },
  {
    id: 'central-asia',
    name: { ru: 'Средняя Азия', en: 'Central Asia' },
    city: { ru: 'Алматы', en: 'Almaty' },
    prefixes: [
      'Asia/Almaty', 'Asia/Qostanay', 'Asia/Aqtobe', 'Asia/Aqtau', 'Asia/Atyrau', 'Asia/Oral',
      'Asia/Qyzylorda', 'Asia/Tashkent', 'Asia/Samarkand', 'Asia/Ashgabat', 'Asia/Dushanbe', 'Asia/Bishkek',
    ],
  },
  {
    id: 'east-asia',
    name: { ru: 'Восточная Азия', en: 'East Asia' },
    city: { ru: 'Токио', en: 'Tokyo' },
    prefixes: [
      'Asia/Tokyo', 'Asia/Shanghai', 'Asia/Hong_Kong', 'Asia/Macau', 'Asia/Taipei',
      'Asia/Seoul', 'Asia/Pyongyang', 'Asia/Singapore', 'Asia/Jakarta', 'Asia/Bangkok', 'Asia/Manila',
    ],
  },
  {
    id: 'middle-east',
    name: { ru: 'Ближний Восток', en: 'Middle East' },
    city: { ru: 'Бейрут', en: 'Beirut' },
    prefixes: [
      'Asia/Beirut', 'Asia/Damascus', 'Asia/Jerusalem', 'Asia/Riyadh', 'Asia/Dubai',
      'Asia/Qatar', 'Asia/Kuwait', 'Asia/Baghdad', 'Asia/Tehran', 'Asia/Amman',
    ],
  },
  {
    id: 'north-america',
    name: { ru: 'Северная Америка', en: 'North America' },
    city: { ru: 'Вашингтон', en: 'Washington' },
    prefixes: [
      'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
      'America/Toronto', 'America/Vancouver', 'America/Mexico_City', 'America/Halifax', 'US/', 'Canada/',
    ],
  },
  {
    id: 'south-asia',
    name: { ru: 'Южная Азия', en: 'South Asia' },
    city: { ru: 'Нью-Дели', en: 'New Delhi' },
    prefixes: ['Asia/Kolkata', 'Asia/Karachi', 'Asia/Kathmandu', 'Asia/Dhaka', 'Asia/Colombo', 'Asia/Kabul'],
  },
  {
    id: 'africa',
    name: { ru: 'Африка', en: 'Africa' },
    city: { ru: 'Найроби', en: 'Nairobi' },
    prefixes: ['Africa/'],
  },
];

// Текущий набор (для detect/выбора); легаси — REGIONS_V1.
const REGIONS = REGIONS_V2;

// Набор регионов по версии таксономии снапшота (ADR 0028). Согласовано с
// regionIdsFor(taxonomy) из js/data.js: отсутствие/неизвестная версия = '1.0'.
function regionForTaxonomy(version) {
  return version === '2.0' ? REGIONS_V2 : REGIONS_V1;
}

const CITIES = [
  { name: { ru: 'Москва', en: 'Moscow' }, region: 'russia-belarus' },
  { name: { ru: 'Санкт-Петербург', en: 'Saint Petersburg' }, region: 'russia-belarus' },
  { name: { ru: 'Минск', en: 'Minsk' }, region: 'russia-belarus' },
  { name: { ru: 'Киев', en: 'Kyiv' }, region: 'ukraine-moldova' },
  { name: { ru: 'Кишинёв', en: 'Chisinau' }, region: 'ukraine-moldova' },
  { name: { ru: 'Рига', en: 'Riga' }, region: 'baltic' },
  { name: { ru: 'Вильнюс', en: 'Vilnius' }, region: 'baltic' },
  { name: { ru: 'Таллин', en: 'Tallinn' }, region: 'baltic' },
  { name: { ru: 'Белград', en: 'Belgrade' }, region: 'balkans' },
  { name: { ru: 'Бухарест', en: 'Bucharest' }, region: 'balkans' },
  { name: { ru: 'София', en: 'Sofia' }, region: 'balkans' },
  { name: { ru: 'Загреб', en: 'Zagreb' }, region: 'balkans' },
  { name: { ru: 'Афины', en: 'Athens' }, region: 'balkans' },
  { name: { ru: 'Любляна', en: 'Ljubljana' }, region: 'balkans' },
  { name: { ru: 'Сараево', en: 'Sarajevo' }, region: 'balkans' },
  { name: { ru: 'Тирана', en: 'Tirana' }, region: 'balkans' },
  { name: { ru: 'Скопье', en: 'Skopje' }, region: 'balkans' },
  { name: { ru: 'Брюссель', en: 'Brussels' }, region: 'eu-north-europe' },
  { name: { ru: 'Амстердам', en: 'Amsterdam' }, region: 'eu-north-europe' },
  { name: { ru: 'Берлин', en: 'Berlin' }, region: 'eu-north-europe' },
  { name: { ru: 'Париж', en: 'Paris' }, region: 'eu-north-europe' },
  { name: { ru: 'Лондон', en: 'London' }, region: 'eu-north-europe' },
  { name: { ru: 'Варшава', en: 'Warsaw' }, region: 'eu-north-europe' },
  { name: { ru: 'Тбилиси', en: 'Tbilisi' }, region: 'south-caucasus' },
  { name: { ru: 'Ереван', en: 'Yerevan' }, region: 'south-caucasus' },
  { name: { ru: 'Баку', en: 'Baku' }, region: 'south-caucasus' },
  { name: { ru: 'Алматы', en: 'Almaty' }, region: 'central-asia' },
  { name: { ru: 'Ташкент', en: 'Tashkent' }, region: 'central-asia' },
  { name: { ru: 'Бишкек', en: 'Bishkek' }, region: 'central-asia' },
  { name: { ru: 'Душанбе', en: 'Dushanbe' }, region: 'central-asia' },
  { name: { ru: 'Ашхабад', en: 'Ashgabat' }, region: 'central-asia' },
  { name: { ru: 'Токио', en: 'Tokyo' }, region: 'east-asia' },
  { name: { ru: 'Пекин', en: 'Beijing' }, region: 'east-asia' },
  { name: { ru: 'Шанхай', en: 'Shanghai' }, region: 'east-asia' },
  { name: { ru: 'Гонконг', en: 'Hong Kong' }, region: 'east-asia' },
  { name: { ru: 'Сеул', en: 'Seoul' }, region: 'east-asia' },
  { name: { ru: 'Тайбэй', en: 'Taipei' }, region: 'east-asia' },
  { name: { ru: 'Сингапур', en: 'Singapore' }, region: 'east-asia' },
  { name: { ru: 'Бейрут', en: 'Beirut' }, region: 'middle-east' },
  { name: { ru: 'Иерусалим', en: 'Jerusalem' }, region: 'middle-east' },
  { name: { ru: 'Дубай', en: 'Dubai' }, region: 'middle-east' },
  { name: { ru: 'Эр-Рияд', en: 'Riyadh' }, region: 'middle-east' },
  { name: { ru: 'Тегеран', en: 'Tehran' }, region: 'middle-east' },
  { name: { ru: 'Вашингтон', en: 'Washington' }, region: 'north-america' },
  { name: { ru: 'Нью-Йорк', en: 'New York' }, region: 'north-america' },
  { name: { ru: 'Лос-Анджелес', en: 'Los Angeles' }, region: 'north-america' },
  { name: { ru: 'Торонто', en: 'Toronto' }, region: 'north-america' },
  { name: { ru: 'Ванкувер', en: 'Vancouver' }, region: 'north-america' },
  { name: { ru: 'Нью-Дели', en: 'New Delhi' }, region: 'south-asia' },
  { name: { ru: 'Мумбаи', en: 'Mumbai' }, region: 'south-asia' },
  { name: { ru: 'Карачи', en: 'Karachi' }, region: 'south-asia' },
  { name: { ru: 'Катманду', en: 'Kathmandu' }, region: 'south-asia' },
  { name: { ru: 'Дакка', en: 'Dhaka' }, region: 'south-asia' },
  { name: { ru: 'Найроби', en: 'Nairobi' }, region: 'africa' },
  { name: { ru: 'Каир', en: 'Cairo' }, region: 'africa' },
  { name: { ru: 'Лагос', en: 'Lagos' }, region: 'africa' },
  { name: { ru: 'Йоханнесбург', en: 'Johannesburg' }, region: 'africa' },
  { name: { ru: 'Аккра', en: 'Accra' }, region: 'africa' },
];

const LS_KEY = 'cassandra.region';
const SS_KEY = 'cassandra.region.session';

// ---------- Версионированный справочник регионов (data/regions/reference.*) ----------
// Канонический источник — data/regions/reference.json (ISO 3166-2, админцентры,
// политика спорных территорий, версия таксономии). Сайт читает его через
// data/regions/reference.js (window.CI_REGION_REF) — fetch на file:// невозможен.

// Ссылка на справочник, если загрузчик не подключён (тесты, вне браузера).
// Значения — зеркало data/regions/reference.json (синхрон проверяется тестом).
const LADDER_FALLBACK = { city: 80, region: 90, floor: 50 };

function reference() {
  const g = typeof globalThis !== 'undefined' ? globalThis : {};
  return g.CI_REGION_REF ?? g.window?.CI_REGION_REF ?? null;
}

// Лестница «что показывать по уверенности» (История 37, R38) — детерминированная
// чистая функция, готовая к edge-слою. Две независимые оси:
//   город:   cityConf ≥ 80% → город; 50–80% → админцентр; null → города нет;
//   регион:  regionConf ≥ 90% → атрибуция к региону; 50–90% → только страна;
//   любая ось < 50% (или регион не определён) → глобальный индекс.
// conf: {cityConf, regionConf, city, adminCenter, regionId} — доли 0..1.
// Возвращает {level, place, regionId}: level 'city'|'adminCenter'|'region'|
// 'country'|'global'; place — показываемый город (null, если level не городской).
function representative(conf = {}, ladder) {
  const ld = ladder ?? reference()?.confidenceLadder ?? LADDER_FALLBACK;
  const cityConf = conf.cityConf ?? null;
  const regionConf = conf.regionConf ?? null;
  const regionId = conf.regionId ?? null;
  const globalResult = { level: 'global', place: null, regionId: null };
  if (!regionId) return globalResult;
  if (regionConf === null || regionConf * 100 < ld.floor) return globalResult;
  if (cityConf !== null && cityConf * 100 < ld.floor) return globalResult;
  if (regionConf * 100 < ld.region) {
    return { level: 'country', place: null, regionId };
  }
  if (cityConf === null) return { level: 'region', place: null, regionId };
  if (cityConf * 100 >= ld.city) {
    return { level: 'city', place: conf.city ?? null, regionId };
  }
  return { level: 'adminCenter', place: conf.adminCenter ?? null, regionId };
}

// ---------- Согласие на автоматическое определение региона (R49–R51, A4) ----------
// Opt-in для всех: без granted детект не вызывается и регион не сохраняется.
// Запись: {v, status:'granted'|'denied', at, deniedUntil} в localStorage;
// denied действует до denied_until (30 дней тишины), затем запрос повторяется.

const CONSENT_DENY_DAYS = 30;

const consent = {
  KEY: 'cassandra.region.consent',

  // {status:'granted'|'denied'|null, at, deniedUntil} — 'denied' только пока
  // действует denied_until; истёкший отказ приравнивается к отсутствию ответа.
  status() {
    const ls = storage('local');
    if (!ls) return { status: null, at: null, deniedUntil: null };
    let raw = null;
    try {
      raw = JSON.parse(ls.getItem(this.KEY) ?? 'null');
    } catch {
      raw = null;
    }
    if (!raw || (raw.status !== 'granted' && raw.status !== 'denied')) {
      return { status: null, at: null, deniedUntil: null };
    }
    if (raw.status === 'denied' && raw.deniedUntil && Date.parse(raw.deniedUntil) > Date.now()) {
      return { status: 'denied', at: raw.at ?? null, deniedUntil: raw.deniedUntil };
    }
    if (raw.status === 'denied') {
      return { status: null, at: null, deniedUntil: null };
    }
    return { status: 'granted', at: raw.at ?? null, deniedUntil: null };
  },

  // «Согласен» в toast: разрешает tz-детект и сохранение региона.
  grant() {
    const ls = storage('local');
    if (!ls) return false;
    try {
      ls.setItem(this.KEY, JSON.stringify({ v: 1, status: 'granted', at: new Date().toISOString(), deniedUntil: null }));
      return true;
    } catch {
      return false;
    }
  },

  // «Закрыть» в toast: отказ — повторный запрос не раньше denied_until.
  dismiss() {
    const ls = storage('local');
    if (!ls) return false;
    const at = new Date();
    const until = new Date(at.getTime() + CONSENT_DENY_DAYS * 86400_000);
    try {
      ls.setItem(this.KEY, JSON.stringify({
        v: 1, status: 'denied', at: at.toISOString(), deniedUntil: until.toISOString(),
      }));
      return true;
    } catch {
      return false;
    }
  },
};

// Поиск региона по id в наборе — одна форма для get()/choose().
function findById(list, id) {
  return list.find((r) => r.id === id) ?? null;
}

// get(id) — поиск по ОБОИМ наборам (нужно для отрисовки старых недель v1 и
// текущих v2). Для выбора региона см. current()/choose() — только текущий набор.
function get(id) {
  return findById(REGIONS_V2, id) ?? findById(REGIONS_V1, id);
}

// id присутствует в текущем наборе (v2)? Устаревшее значение ('europe')
// считается отсутствующим — при выборе забывается, не ре-бакетится (ADR 0028).
function isCurrent(id) {
  return REGIONS_V2.some((r) => r.id === id);
}

// Детект по IANA-префиксам часового пояса браузера; неизвестный пояс → null.
// Итерирует текущий набор (v2) в объявленном порядке.
function detect(tz) {
  if (typeof tz !== 'string' || !tz) return null;
  for (const r of REGIONS_V2) {
    if (r.prefixes.some((p) => tz === p || tz.startsWith(p))) return r.id;
  }
  return null;
}

function storage(kind) {
  try {
    if (kind === 'local' && typeof localStorage !== 'undefined') return localStorage;
    if (kind === 'session' && typeof sessionStorage !== 'undefined') return sessionStorage;
  } catch {
    /* доступ к хранилищу может быть запрещён — считаем его отсутствующим */
  }
  return null;
}

// Выбор пользователя: localStorage (только при явном persist) → session → null.
// Значение вне текущего набора (напр. устаревшее 'europe') игнорируется.
function current() {
  const ls = storage('local');
  if (ls) {
    const v = ls.getItem(LS_KEY);
    if (v && isCurrent(v)) return v;
  }
  const ss = storage('session');
  if (ss) {
    const v = ss.getItem(SS_KEY);
    if (v && isCurrent(v)) return v;
  }
  return null;
}

// choose(id, { persist }) — persist=true пишет в localStorage, иначе выбор живёт в сессии.
// Автосохранения нет: persist — только явное действие («Запомнить» в пикере).
function choose(id, { persist = false } = {}) {
  const r = findById(REGIONS_V2, id);
  if (!r) return null;
  const ss = storage('session');
  if (ss) ss.setItem(SS_KEY, id);
  if (persist) {
    const ls = storage('local');
    if (ls) ls.setItem(LS_KEY, id);
  }
  return r;
}

// Поиск по справочнику городов и названиям регионов; регистронезависимый.
// Без каталога (catalog == null) — прежнее поведение по встроенному CITIES
// (graceful fallback, тесты без сети). С переданным каталогом `{cities,countries}`
// (ленивый справочник data/geo/*, ADR 0029) — префиксный матч по ru/en именам
// городов и стран плюс имена регионов текущей таксономии, минимум 2 символа;
// широкий запрос (> 20 совпадений) → топ-20 по населению + флаг `broad` (подсказка
// «уточните запрос» на стороне UI). Каждый результат несёт `region_v2`
// (город/страна — из справочника, регион — свой id), страна — ещё и `capital`
// `{ru,en}|null` (ADR 0029: PPLC суверена или курируемое исключение), и свойство
// массива `.broad: boolean` — всегда, в том числе в fallback без каталога (там false).
function search(q, catalog) {
  const s = (q ?? '').trim().toLowerCase();
  if (!catalog) {
    const out = [];
    if (!s) {
      for (const c of CITIES) out.push({ ...c, region_v2: c.region, regionName: get(c.region).name });
    } else {
      for (const c of CITIES) {
        const region = get(c.region);
        const hay = `${c.name.ru} ${c.name.en} ${region.name.ru} ${region.name.en}`.toLowerCase();
        if (hay.includes(s)) out.push({ ...c, region_v2: c.region, regionName: region.name });
      }
    }
    // Контракт `.broad` — boolean в обеих ветках; офлайн-fallback не широкий.
    out.broad = false;
    return out;
  }

  const out = [];
  if (s.length < 2) return out;

  const startsWith = (name) => name.ru.toLowerCase().startsWith(s) || name.en.toLowerCase().startsWith(s);

  for (const r of REGIONS_V2) {
    if (startsWith(r.name)) {
      out.push({ type: 'region', id: r.id, name: r.name, region_v2: r.id, region_v1: null, pop: 0, regionName: r.name });
    }
  }
  for (const iso of Object.keys(catalog.countries ?? {})) {
    const c = catalog.countries[iso];
    if (startsWith(c.name)) {
      out.push({
        type: 'country', country: iso, name: c.name,
        region_v2: c.region_v2 ?? null, region_v1: c.region_v1 ?? null, pop: 0,
        // Столица — для блока регионального индекса; null у стран без PPLC
        // (IL/PS — политический выбор не делаем, UI покажет название страны).
        capital: c.capital ?? null,
      });
    }
  }
  for (const c of catalog.cities ?? []) {
    if (startsWith(c.name)) {
      out.push({
        type: 'city', name: c.name, country: c.country,
        region_v2: c.region_v2 ?? null, region_v1: c.region_v1 ?? null, pop: c.pop ?? 0,
      });
    }
  }

  // Регионы и страны — раньше городов (не тонут в широком запросе); внутри — по
  // населению убыв., затем по EN-имени (детерминизм).
  const priority = { region: 0, country: 1, city: 2 };
  out.sort((a, b) => (priority[a.type] - priority[b.type])
    || ((b.pop ?? 0) - (a.pop ?? 0))
    || a.name.en.localeCompare(b.name.en));

  const broad = out.length > 20;
  const limited = broad ? out.slice(0, 20) : out;
  limited.broad = broad;
  return limited;
}

exports["REGIONS_V1"] = REGIONS_V1;
exports["REGIONS_V2"] = REGIONS_V2;
exports["REGIONS"] = REGIONS;
exports["regionForTaxonomy"] = regionForTaxonomy;
exports["CITIES"] = CITIES;
exports["reference"] = reference;
exports["representative"] = representative;
exports["CONSENT_DENY_DAYS"] = CONSENT_DENY_DAYS;
exports["consent"] = consent;
exports["get"] = get;
exports["isCurrent"] = isCurrent;
exports["detect"] = detect;
exports["current"] = current;
exports["choose"] = choose;
exports["search"] = search;
return exports;
}]);
factories.push(["js/risk.js", function (exports) {
// Публикационная шкала состояний уровня риска (METHODOLOGY §1.2, §9):
// диапазоны описывают уровень риска, а не отнесение конфликта к глобальному —
// граница «глобального» задана в METHODOLOGY §1.2 процедурой (а)/(б)/(в).
// Единственное место, где живут пороги.
const SCALE = [
  { max: 20, id: 'calm' },
  { max: 40, id: 'tense' },
  { max: 60, id: 'danger' },
  { max: 80, id: 'very' },
  { max: 96, id: 'critical' },
  { max: 100, id: 'extreme' },
];

const TONES = {
  calm: '--state-calm',
  tense: '--state-tense',
  danger: '--state-danger',
  very: '--state-very',
  critical: '--state-critical',
  extreme: '--state-extreme',
};

function status(index) {
  if (typeof index !== 'number' || Number.isNaN(index) || index < 0 || index > 100) return null;
  return SCALE.find((s) => index <= s.max).id;
}

function tone(statusId) {
  return TONES[statusId] ?? null;
}

// Цвет недельного изменения: рост → --state-very, снижение → --state-calm, ноль → --text-secondary.
function deltaTone(change) {
  if (typeof change !== 'number' || Number.isNaN(change)) return null;
  if (change > 0) return '--state-very';
  if (change < 0) return '--state-calm';
  return '--text-secondary';
}

exports["SCALE"] = SCALE;
exports["status"] = status;
exports["tone"] = tone;
exports["deltaTone"] = deltaTone;
return exports;
}]);
factories.push(["js/ui.js", function (exports) {
const risk = __ci_require("js/risk.js");
// js/ui.js — общие хелперы интерфейса, единый экземпляр каждого (таск 11):
// el() — DOM-фабрика секций; deltaClass() — класс тона Δ из risk.deltaTone;
// resolveLang() — всегда 'ru' (сайт одноязычный); parseWeekParam() — разбор ?week=;
// createToast() — неблокирующий toast (role=status, кнопки-действия, a11y).
// Модуль без побочных эффектов: безопасен для импорта из privacy.html и тестов.


// DOM-фабрика: createElement + className + textContent (конвенция проекта —
// никакого innerHTML со строками).
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Класс тона недельного изменения — из risk.deltaTone (единый каскад §12,
// пороги направления живут в risk.js, а не в знаковых ветках по месту).
const DELTA_CLASS = {
  '--state-very': 'delta--rise',
  '--state-calm': 'delta--fall',
  '--text-secondary': 'delta--same',
};

function deltaClass(change) {
  return DELTA_CLASS[risk.deltaTone(change)] ?? null;
}

// Сайт одноязычный (русский); сигнатура сохранена для вызывающего кода.
function resolveLang() {
  return 'ru';
}

// Разбор ?week= из query-строки: строгий формат YYYY-MM-DD, иначе null.
// Владелец разбора — один на app.js/share.js/sections.
function parseWeekParam(search) {
  if (typeof search !== 'string' || !search) return null;
  const q = new URLSearchParams(search).get('week');
  return q && /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : null;
}

// Неблокирующий toast: role=status + aria-live polite, фокус не воруется,
// кнопки-действия с доступными именами (сторона вызывающего кода — монтирование
// и обработчики). actions: [{ label, onClick, className? }]; dismiss: {label, onClick}.
// Возвращает корневой элемент (не прикреплён к документу).
function createToast({ text, actions = [], dismiss = null }) {
  const node = document.createElement('div');
  node.className = 'toast';
  node.setAttribute('role', 'status');
  node.setAttribute('aria-live', 'polite');
  const body = document.createElement('p');
  body.className = 'toast-text';
  body.textContent = text;
  node.appendChild(body);
  const controls = document.createElement('div');
  controls.className = 'toast-actions';
  for (const a of actions) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = a.className ?? 'toast-btn';
    b.textContent = a.label;
    b.addEventListener('click', a.onClick);
    controls.appendChild(b);
  }
  if (dismiss) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'toast-close';
    b.setAttribute('aria-label', dismiss.label);
    b.textContent = '×';
    b.addEventListener('click', dismiss.onClick);
    controls.appendChild(b);
  }
  node.appendChild(controls);
  return node;
}

exports["el"] = el;
exports["deltaClass"] = deltaClass;
exports["resolveLang"] = resolveLang;
exports["parseWeekParam"] = parseWeekParam;
exports["createToast"] = createToast;
return exports;
}]);
factories.push(["js/i18n.js", function (exports) {
// Словарь RU (сайт одноязычный; EN удалён — прогон 2026-10-03-ru-only-ui-tweaks).
// Ни одной пользовательской строки вне словаря (§11.3).
// Экспорт — для теста лексики (контент-ревью, PRD §11.5): сканер читает словарь напрямую.
const DICTS = {
  ru: {
    'app.title': 'Cassandra Index — индекс конфликтного риска',
    'app.description': 'Еженедельная оценка уровня и направления глобального конфликтного риска на основе открытых данных.',
    'nav.overview': 'Обзор',
    'nav.regions': 'Регионы',
    'nav.trend': 'Тренд',
    'nav.method': 'Методология',
    'nav.blog': 'Блог',
    'nav.howto': 'Как читать индекс',
    'nav.sources': 'История и источники',
    'nav.label': 'Основная навигация',
    'nav.menu': 'Меню',
    'skip.toContent': 'Перейти к содержанию',
    'regions.title': 'Что это значит для моего региона?',
    'regions.yours': 'ваш регион',
    'regions.drivers': 'Главные драйверы',
    'hero.title': 'Индекс риска глобального военного конфликта',
    'hero.index.label': 'Мировой индекс',
    'hero.subtitle': 'Индекс состояния риска по шкале от 0 до 100, рассчитываемый еженедельно по открытым данным: уровень и направление изменения риска.',
    'hero.howto': 'Как читать индекс',
    'hero.legal.disclaimer': 'Оценка состояния, а не прогноз даты.',
    'hero.preliminary': 'Предварительная оценка — неполное покрытие источников',
    'meta.published': 'Последняя публикация',
    'meta.through': 'Данные по',
    'hero.index.of': 'из 100',
    'hero.week.change': 'за неделю',
    'status.calm': 'Спокойно',
    'status.tense': 'Напряжённо',
    'status.danger': 'Опасно',
    'status.very': 'Очень опасно',
    'status.critical': 'Критически опасно',
    'status.extreme': 'Экстремальная угроза',
    'statusLower.calm': 'спокойно',
    'statusLower.tense': 'напряжённо',
    'statusLower.danger': 'опасно',
    'statusLower.very': 'очень опасно',
    'statusLower.critical': 'критически опасно',
    'statusLower.extreme': 'экстремальная угроза',
    'region.yours': 'ВАШ РЕГИОН',
    'region.change': 'изменить',
    'region.unavailable': 'данные по региону временно недоступны',
    'region.background': 'Индекс отражает глобальный фон; региональных данных недостаточно',
    'region.signals.low': 'мало региональных сигналов',
    // Страновой под-блок в секции регионов (R08i): только строки из словаря.
    'country.title': 'По странам',
    'country.background': 'Индекс отражает глобальный фон; страновых данных недостаточно',
    'country.note': 'Индекс страны считается по событиям, атрибутированным этой стране; индекс региона может включать и региональные события и не равен среднему по странам.',
    'country.count': '{n} {n, plural, one{страна} few{страны} many{стран} other{стран}}',
    'region.empty': 'Регион не выбран',
    'region.empty.hint': 'Выберите город или регион, чтобы увидеть локальный риск.',
    'region.note': 'Это контекстный региональный риск, а не прогноз атаки на этот город.',
    'region.cta': 'Узнать риск для моего региона →',
    'region.panel.title': 'Выбор региона',
    'region.panel.search': 'Город или регион',
    'region.panel.remember': 'Запомнить',
    'region.panel.remember.hint': 'Сохранит выбор в этом браузере',
    'region.panel.geolocate': 'Уточнить точнее',
    'region.panel.cancel': 'Отмена',
    'region.panel.notfound': 'Ничего не найдено — выберите регион из списка',
    'region.panel.broad': 'Уточните запрос — показаны первые совпадения',
    'region.panel.noregion': 'регион не определён',
    'a11y.region.changed': 'Ваш регион: {city} · {region}, индекс {index} из 100',
    'state.published': 'Опубликовано',
    'state.updating': 'Обновляется',
    'state.delayed': 'Задержка данных',
    'state.insufficient': 'Недостаточно данных',
    'state.unavailable': 'Model unavailable',
    'history.banner': 'Архивный снапшот: опубликован {published}, данные по {through}. Значения не являются текущими.',
    'quality.label': 'Качество данных',
    'quality.level.high': 'Высокое',
    'quality.level.medium': 'Среднее',
    'quality.level.low': 'Низкое',
    'quality.badge': 'Качество данных: {level}',
    'quality.badge.aria': 'Качество данных: {level}. Подробнее о расчёте.',
    'quality.modal.title': 'Качество данных',
    'quality.modal.q': 'Доля веса драйверов с данными (q): {pct}%',
    'quality.modal.nullWeight': 'Доля без данных: {pct}%',
    'quality.modal.coverage': 'Драйверов с данными: {covered} из {total}',
    'quality.modal.explained': 'q — доля веса драйверов, закрытая данными. Чем ниже q, тем сильнее новое значение сжимается к предыдущему опубликованному.',
    'quality.modal.incomplete': 'Неполное покрытие источников.',
    'quality.modal.reduced': 'Публикация с пониженной уверенностью из-за неполного покрытия.',
    'quality.modal.insufficient': 'Неделя не опубликована: покрытие данных ниже порога публикации.',
    'quality.modal.sensitive': 'Неделя чувствительна к выбору источников: исключение одного домена или кластера меняет индекс более чем на 5 пунктов.',
    'quality.modal.close': 'Закрыть',
    'a11y.quality.opened': 'Открыт диалог «Качество данных».',
    'critical.title': 'Очень высокий модельный риск',
    'critical.disclaimer': 'Это модельная оценка на основе последних недельных данных. Она не означает, что официально объявлена чрезвычайная ситуация или что война началась.',
    'critical.official.title': 'Официальная информация',
    'critical.official.text': 'Следите за сообщениями компетентных органов вашего региона — служб гражданской защиты и экстренных служб. Cassandra Index не является официальным источником оповещений и не заменяет их.',
    'critical.actions.title': 'Спокойные действия',
    'critical.action.1': 'следите за официальными местными оповещениями;',
    'critical.action.2': 'ознакомьтесь с местными инструкциями на случай ЧС;',
    'critical.action.3': 'держите базовый запас;',
    'critical.action.4': 'договоритесь с близкими о способе связи.',
    'unavailable.title': 'Model unavailable',
    'unavailable.text': 'Не удалось загрузить данные текущей недели. Проверьте соединение и повторите попытку.',
    'demo.link': 'Демо-состояния',
    'demo.title': 'Демо-состояния',
    'demo.hint': 'Подмена работает только в текущей сессии и помечена «демо»; на реальные данные не влияет.',
    'demo.critical': 'Критический режим',
    'demo.delayed': 'Задержка данных',
    'demo.insufficient': 'Недостаточно данных',
    'demo.unavailable': 'Модель недоступна',
    'demo.off': 'Выключить демо',
    'demo.close': 'Закрыть',
    'demo.banner': 'Демо-состояние: {mode}',
    'data.retry': 'Повторить',
    'sources.word': '{n} {n, plural, one{источник} few{источника} many{источников} other{источников}}',
    'sources.type.primary': 'первичный',
    'sources.type.OSINT': 'OSINT',
    'sources.type.secondary': 'вторичный',
    'sources.sort.tooltip': 'Сортировка: тип (primary → OSINT → secondary) → дата → алфавит',
    'sources.affiliated': 'государственная принадлежность',
    'sources.quote.label': 'Цитата',
    'drivers.title': 'Что изменилось',
    'drivers.observation': 'Наблюдение',
    'drivers.why': 'Почему это важно',
    'drivers.contribution.label': 'Вклад',
    'drivers.contribution.high': 'высокий',
    'drivers.contribution.medium': 'средний',
    'drivers.contribution.low': 'низкий',
    'drivers.confidence.label': 'Уверенность',
    'drivers.confidence.high': 'высокая',
    'drivers.confidence.medium': 'средняя',
    'drivers.confidence.low': 'низкая',
    'drivers.sources.hide': 'скрыть',
    'drivers.sources.showAll': 'Показать все источники',
    'drivers.sources.hideAll': 'Свернуть список источников',
    'drivers.measures.title': 'Дополнительные измерения риска',
    'drivers.measures.direct': 'Прямое военное столкновение',
    'drivers.measures.nuclear': 'Риск применения ядерного оружия',
    'drivers.measures.level.high': 'Высокий',
    'drivers.measures.level.medium': 'Средний',
    'drivers.measures.level.low': 'Низкий',
    'drivers.measures.horizon': 'Горизонт оценки: 12 месяцев.',
    'drivers.measures.direct.def': 'Событие: открытые боевые действия между регулярными вооружёнными силами двух или более государств.',
    'drivers.measures.nuclear.def': 'Событие: применение ядерного оружия в боевой обстановке любой из сторон.',
    'drivers.measures.calibration': 'Уровни — качественные категории: сопоставления с частотой таких событий в прошлом пока не выполнено, численная калибровка не проводилась.',
    'contribution.title': 'Почему индекс изменился',
    'contribution.summary': 'За неделю индекс изменился с {from} до {to} ({delta} п.п.).',
    'contribution.summary.flat': 'За неделю индекс не изменился: {value} из 100.',
    'contribution.residual': 'Инерция и механика модели',
    'contribution.total': 'Итог: {value} из 100.',
    'contribution.breakdown': 'Из чего сложился индекс',
    'contribution.breakdown.note': 'Вклад драйверов в опубликованный индекс; сумма равна {index}. п.п. — пункты индекса из 100; отрицательный вклад — деэскалация Д8.',
    'contribution.table.caption': 'Разложение индекса по драйверам',
    'contribution.table.driver': 'Драйвер',
    'contribution.table.points': 'Вклад, п.п.',
    'contribution.table.criteria': 'Ключевые критерии',
    'contribution.criteria.none': 'нет покрытых критериев',
    'contribution.what.title': 'Что бы изменило оценку',
    'contribution.what.down': 'Нижний порог: {index} («{state}») — {gap} п.п.',
    'contribution.what.up': 'Верхний порог: {index} («{state}») — {gap} п.п.',
    'contribution.what.item': '{id} «{name}»: без сигнала {impact} п.п.{tail}',
    'contribution.what.crosses': '; пересекает порог',
    'contribution.what.breaks': '; драйвер стал бы слепым',
    'contribution.what.note': 'Контрфактическая оценка: сигнал одного критерия обнулён, прочие равны. Это плечо критерия, а не прогноз.',
    'trend.now': 'Сейчас: {value} из 100',
    'trend.now.na': 'Сейчас: не опубликовано',
    'trend.weekAgo': 'Неделю назад: {value}',
    'trend.weekAgo.na': 'Неделю назад: не опубликовано',
    'trend.direction.label': 'Направление',
    'trend.direction.up': 'растёт',
    'trend.direction.down': 'снижается',
    'trend.direction.flat': 'без изменений',
    'trend.points': '{n, plural, one{пункт} few{пункта} many{пунктов} other{пунктов}}',
    'trend.summary': 'За неделю индекс изменился на {week} {weekWord}; за 12 недель — на {total} {totalWord}.',
    'trend.summary.v2': 'За неделю индекс изменился на {week} {weekWord}; за {weeks} {weeksWord} методологии {version} — на {total} {totalWord}.',
    'trend.weeks': '{n, plural, one{неделю} few{недели} many{недель} other{недель}}',
    'trend.point.aria': 'Дата: {date}, Индекс: {value}, Состояние: {state}',
    'trend.point.na': 'не опубликовано',
    'trend.state.na': '—',
    'trend.chart.label': 'График индекса за 12 недель',
    'trend.sheet.close': 'Закрыть',
    'trend.sheet.delta': 'Изменение за неделю: {value}',
    'trend.sheet.methodology': 'Методология недели: v{version}',
    'trend.break.mark': 'Смена методологии v{from} → v{to}',
    'trend.break.note': 'Дальше методология обновлена до v{to}: значения до и после могут быть несопоставимы.',
    'trend.table.caption': 'Таблица: индекс за 12 недель',
    'trend.table.date': 'Дата',
    'trend.table.index': 'Индекс',
    'trend.table.state': 'Состояние',
    'footer.next': 'Следующая публикация: {when}',
    'footer.geo': '© GeoNames, CC BY 4.0',
    'disclaimer.full': 'Cassandra Index — экспериментальная оценка риска на основе открытых данных. Это не официальный прогноз правительства или международной организации. Оценка может быть ошибочной.',
    'footer.ip': 'регион определяется приблизительно по часовому поясу вашего браузера — только после вашего согласия; для этого IP-адрес не используется и не сохраняется. Если вы разрешите аналитику, включается cookie-less аналитика Cloudflare Web Analytics — подробности в политике приватности',
    'region.toast.text': 'Мы можем определить ваш регион приблизительно по часовому поясу браузера, чтобы показать региональный контекст. IP-адрес не используется и не сохраняется.',
    'region.toast.change': 'Изменить',
    'region.toast.accept': 'Согласен',
    'region.toast.dismiss': 'Закрыть',
    'region.toast.stale': 'Этот регион больше не входит в текущую сетку — выберите регион из списка.',
    'analytics.banner.text': 'Разрешить сбор статистики посещений? Сайт использует cookie-less аналитику Cloudflare Web Analytics, чтобы понимать, сколько людей его открывает. Счётчик подключится только с вашего согласия — без него аналитика не работает.',
    'analytics.banner.accept': 'Разрешить',
    'analytics.banner.decline': 'Не разрешать',
    'footer.privacy': 'Приватность',
    'footer.howto': 'Как читать индекс',
    'footer.compare': 'Сравнение с другими индексами',
    'footer.digest': 'Дайджест',
    'footer.changelog': 'История изменений',
    'footer.data': 'Данные (JSON)',
    'share.brand': 'CASSANDRA INDEX',
    'share.button': 'Поделиться',
    'share.region': 'Ваш регион: {name} · {index} / 100',
    'share.announce': 'Карточка снапшота скачана',
    // Витрина доверия (ADR 0033 §1, фаза 1): пять фактов строки и детали раскрытия.
    'trust.title': 'На чём стоит индекс',
    'trust.na': 'н/д',
    'trust.fact.criteria': '{n} {n, plural, one{критерий} few{критерия} many{критериев} other{критериев}}',
    'trust.fact.sources': '{n} {n, plural, one{источник} few{источника} many{источников} other{источников}}',
    'trust.fact.clusters': '{n} {n, plural, one{независимый кластер} few{независимых кластера} many{независимых кластеров} other{независимых кластеров}}',
    'trust.fact.blind': '{n} {n, plural, one{слепой регион} few{слепых региона} many{слепых регионов} other{слепых регионов}}',
    'trust.fact.methodology': 'методология {version}',
    'trust.details.clusters': 'Источники по кластерам',
    'trust.cluster.A-mainstream': 'Мейнстрим-агентства (A)',
    'trust.cluster.B-state-media': 'Гос/госфинансируемые СМИ (B)',
    'trust.cluster.C-registries': 'Аналитические реестры (C)',
    'trust.cluster.D-satellite-osint': 'Спутниковые OSINT (D)',
    'trust.cluster.E-field-osint': 'Полевые OSINT (E)',
    'trust.cluster.F-financial': 'Финансовые данные (F)',
    'trust.details.affiliated': '{count} из {total} — гос/госфинансируемые, помечены честно',
    'trust.details.quotes': 'С цитатой: {n} из {total}',
    'trust.details.quotedSources': 'Источники с цитатами',
    'trust.details.coverage': 'не покрыто {n} {n, plural, one{критерий} few{критерия} many{критериев} other{критериев}} — нет подтверждающих сигналов в окне недели',
    'trust.details.coverage.na': 'Покрытие критериев: н/д',
    'trust.details.coverage.drivers': 'Непокрытые критерии по драйверам',
    'trust.details.coverage.driver': '{title} — {n} из {total}: {ids}',
    'trust.details.coverage.all': 'Все критерии покрыты в окне недели',
    'trust.details.sensitivity': 'Чувствительность индекса: {delta} п.п. — максимальный сдвиг при исключении одного домена',
    'trust.details.sensitivity.na': 'Чувствительность индекса: н/д',
    'trust.details.sensitive': 'индекс чувствителен к одному из доменов (Δ {delta} п.п.)',
    // Косвенные предвестники (Д9) — публичный слой §4.3.6, ADR 0047. R07–R11:
    // процент целым числом, число сигналящих групп и честные оговорки — «не
    // сравнимо с индексом» и «не подтверждено прямыми наблюдениями». Без цифр
    // в подписи: подпись — про смысл, а не про конкретное число.
    'precursor.title': 'Косвенные предвестники (Д9)',
    'precursor.value': '{value} %',
    'precursor.signals': '{n, plural, one{группа сигналов} few{группы сигналов} many{групп сигналов} other{групп сигналов}} из {total} подают сигнал',
    'precursor.none': 'сигналов нет',
    'precursor.intro': 'Это опережающий сигнал: мы следим за косвенными признаками напряжения — ростом военных закупок, страховок, перебросок техники — которые трудно подделать и которые ведут себя необычно до открытых событий. Чем выше процент, тем больше разных косвенных признаков проснулось.',
    'precursor.note': 'Это доля косвенных сигналов Д9 — отдельный показатель, не сравнимо с индексом',
    'precursor.disclaimer': 'Косвенные индикаторы, не подтверждено прямыми наблюдениями.',
    'footer.nav': 'Сервисные ссылки',
    'footer.group.project': 'О проекте',
    'footer.group.data': 'Данные и методология',
    'footer.group.legal': 'Правовое',
    'backToTop': 'Наверх',
    'feedback.title': 'Обратная связь',
    'feedback.topic.label': 'Тема',
    'feedback.topic.wish': 'Пожелание',
    'feedback.topic.remark': 'Замечание',
    'feedback.topic.question': 'Вопрос',
    'feedback.topic.digest': 'Подписка на дайджест',
    'feedback.message.label': 'Сообщение',
    'feedback.message.hint': 'От 5 до 4000 символов',
    'feedback.reply.label': 'Ваш email для ответа (необязательно)',
    'feedback.submit': 'Отправить',
    'feedback.hp.label': 'Не заполняйте это поле',
    'feedback.status.sending': 'Отправляем…',
    'feedback.status.sent': 'Отправлено. Спасибо!',
    'feedback.status.invalid': 'Проверьте выделенные поля',
    'feedback.status.error': 'Не удалось отправить, текст сохранён — попробуйте ещё раз',
    'feedback.error.message': 'Напишите от 5 до 4000 символов',
    'feedback.error.replyTo': 'Похоже, это не email',
    'feedback.subject': 'Cassandra Index — обратная связь: {topic}',
    'feedback.note': 'Сообщение и ваш адрес (если указан) передаются через сервис FormSubmit владельцу сайта на почту.',
    'privacy.feedback.h': 'Форма обратной связи',
    'privacy.feedback.text': 'Если вы пишете через форму обратной связи на главной странице, текст сообщения и указанный вами обратный адрес передаются через сервис FormSubmit (formsubmit.co) на почту владельцу сайта. Сайт сам ничего не хранит: отправка идёт напрямую из вашего браузера во внешний сервис. Адрес получателя виден в коде страницы — на статическом сайте его нельзя скрыть.',
    'privacy.analytics.h': 'Аналитика посещений (Cloudflare Web Analytics)',
    'privacy.analytics.text': 'На главной странице используется Cloudflare Web Analytics — cookie-less аналитика: она не ставит cookie, не отслеживает вас между сайтами и не сохраняет персональные данные. Учитываются только адрес страницы, источник перехода, примерная страна, тип устройства и скорость загрузки. Счётчик подключается только после вашего согласия: до него никакие данные не отправляются. Отказаться можно в любой момент, очистив данные сайта в браузере.',
    'privacy.title': 'Политика приватности',
    'privacy.back': '← На главную',
    'privacy.storage.h': 'Что сайт хранит в вашем браузере',
    'privacy.delete.text': 'Очистка данных сайта в настройках браузера (или удаление ключей cassandra.region, cassandra.region.consent и cassandra.analytics.consent из localStorage) стирает сохранённые значения. После удаления cassandra.region.consent сайт снова спросит согласие о регионе при следующем визите, а после удаления cassandra.analytics.consent — снова предложит аналитику. Других данных о вас у сайта нет.',
    'privacy.storage.region': 'cassandra.region — выбранный вами регион. Записывается, только если вы включили переключатель «Запомнить» в панели выбора региона; без него выбор живёт только до закрытия вкладки.',
    'privacy.storage.consent': 'cassandra.region.consent — ваш ответ на вопрос об автоматическом определении региона: статус (granted/denied), время ответа и, при отказе, срок повторного запроса (denied_until, 30 дней). Записывается, только когда вы отвечаете на уведомление на главной странице.',
    'privacy.storage.analytics': 'cassandra.analytics.consent — ваш ответ на предложение включить аналитику: статус (granted/denied) и время ответа. Записывается, только когда вы отвечаете на баннер аналитики; отказ сохраняется, пока вы не очистите данные сайта.',
    'privacy.storage.first': 'До согласия ничего не сохраняется: до вашего явного действия localStorage остаётся пустым, регион не определяется, показывается только глобальный индекс.',
    'privacy.region.h': 'Как определяется регион',
    'privacy.region.static': 'Сайт полностью статический и работает без бэкенда. Регион определяется приблизительно по часовому поясу вашего браузера — и только после вашего согласия: до согласия регион не определяется и не сохраняется. Часовой пояс не сохраняется и никуда не передаётся.',
    'privacy.region.future': 'В будущей версии с сервером (edge-слой) определение будет происходить на сервере: сырой IP-адрес не будет попадать в инфраструктуру сайта, в приложение уйдёт только код региона. Для юрисдикций вне EU/UK и России — opt-out (автоопределение с возможностью отключить), для EU/UK и России сохраняется opt-in.',
    'privacy.consent.h': 'Согласие на определение региона (region_consent)',
    'privacy.consent.text': 'При первом визите показывается неблокирующее уведомление с кнопками «Изменить» (открывает выбор региона вручную), «Согласен» и «Закрыть». «Согласен» разрешает определение по часовому поясу и запоминает ответ с меткой времени; «Закрыть» фиксирует отказ — повторный запрос возможен не раньше чем через 30 дней. Ответ не привязан к IP-адресу и не покидает ваш браузер.',
    'privacy.edge.h': 'Модель «edge/браузер» и сырой IP',
    'privacy.edge.text': 'Сырой IP-адрес не попадает в инфраструктуру сайта: регион определяется в браузере (часовой пояс) и только после согласия. Отдельно, если вы разрешите аналитику, технические данные запроса получает сервис Cloudflare Web Analytics, который не использует cookie и не сохраняет персональные данные. При появлении бэкенда геолокация выполняется на edge-сервере, в приложение уходит только код региона; сырой IP не логируется (хэш с солью, хранение 24 часа — протокол в docs/governance.md).',
    'privacy.laws.h': 'Применимое право',
    'privacy.ccpa.h': 'CCPA (Калифорния)',
    'privacy.ccpa.text': 'IP-адрес и идентификаторы устройства относятся к персональной информации. Сайт уведомляет о сборе при первом визите (уведомление о регионе и баннер аналитики), предоставляет право на отказ: «Закрыть» откладывает вопрос о регионе на 30 дней, отказ от аналитики сохраняется. Передача данных третьим лицам ограничена cookie-less аналитикой Cloudflare Web Analytics (только с вашего согласия) и формой обратной связи.',
    'privacy.gdpr.h': 'GDPR (EU/UK)',
    'privacy.gdpr.text': 'Определение региона после согласия опирается на законный интерес — ст. 6(1)(f) GDPR с учётом Recital 30: обработка минимальна (производный код региона, без сырого IP). Аналитика Cloudflare Web Analytics включается только по вашему явному согласию, не использует cookie и отключается очисткой данных сайта в браузере.',
    'privacy.fz.h': '152-ФЗ (Россия)',
    'privacy.fz.text': 'С 2026 года IP-адреса, cookie-идентификаторы и геоданные относятся к персональным данным; их хранение подлежит локализации на территории РФ. Геолокация на зарубежном edge-сервере может нарушать требование локализации — перед запуском edge-слоя обязательна юридическая экспертиза (открытый вопрос зафиксирован в docs/governance.md).',
    'privacy.geo.h': 'Точная геолокация',
    'privacy.geo.text': 'Координаты запрашиваются, только если вы нажимаете «Уточнить точнее»; автоматического запроса GPS нет. Координаты используются только на вашем устройстве, чтобы уточнить регион, и никуда не отправляются.',
    'privacy.geodata.h': 'Справочник городов и стран',
    'privacy.geodata.text': 'Для поиска города или страны панель выбора региона использует статический справочник на основе данных GeoNames. Справочник подгружается, только когда вы открываете панель выбора региона. Данные GeoNames предоставлены по лицензии Creative Commons Attribution 4.0:',
    'privacy.not.h': 'Чего сайт не делает',
    'privacy.not.cookies': 'Не использует файлы cookie и сторонние виджеты, кроме cookie-less аналитики Cloudflare Web Analytics — она подключается только с вашего согласия.',
    'privacy.not.third': 'Данные передаются третьим лицам только в двух случаях: отправка сообщения через форму обратной связи и cookie-less аналитика Cloudflare Web Analytics (подключается только с вашего согласия) — оба описаны выше. Без согласия сайт можно открыть с локального диска, не подключаясь к сети.',
    'privacy.delete.h': 'Как удалить сохранённое',
    'history.week.label': 'Неделя',
    'history.week.current': 'текущая',
    'history.index': 'Глобальный индекс',
    'history.methodology': 'Версия методологии',
    'history.methodology.note': 'Эта неделя рассчитана по версии методологии {viewed}, а текущая неделя — по версии {current}: значения могут быть несопоставимы.',
    'history.taxonomy.note': 'Региональная сетка обновлена с {date}: набор регионов отличается от текущего, значения по регионам несопоставимы.',
    'history.review.title': 'Разбор недели ({date}): где ошиблись, где были правы, где неопределённость',
    'history.review.wrong': 'Где ошиблись',
    'history.review.right': 'Где были правы',
    'history.review.uncertain': 'Где неопределённость',
    'history.sources.title': 'Источники недели',
    'method.definition.title': 'Что такое «глобальный военный конфликт»',
    'method.definition.1': 'Конфликт — это поведение двух и более субъектов (индивидов или групп), направленное на распределение или перераспределение спорных ресурсов между ними (Ильясов Ф. Н. Причины и типология этнических конфликтов // Социальные исследования. 2017. № 2). Конфликт шире войны: он может идти в дипломатической, экономической, информационной или иной форме.',
    'method.definition.2': 'Война — не отдельное явление рядом с конфликтом, а форма его проявления: переход конфликта в силовую форму, когда стороны применяют вооружённое насилие, добиваясь перераспределения спорных ресурсов. Война — наиболее острая стадия конфликта, и далеко не каждый конфликт до неё доходит.',
    'method.definition.3': 'Глобальный военный конфликт — это война, которая охватывает несколько регионов мира сразу (по таксономии проекта — не менее двух) и в которую напрямую втянуты крупные державы — государства, способные вести самостоятельную военную кампанию за пределами своего региона. Отдельная война или несколько локальных конфликтов — ещё не глобальный конфликт: им недостаёт ни охвата, ни прямого участия держав.',
    'method.definition.4': 'Слово «глобальный» в названии индекса означает охват: модель собирает сигналы по всему миру и по всем девяти направлениям сразу. Оно не означает, что все страны уже воюют.',
    'method.definition.5': 'Индекс не устанавливает факт войны и не имеет отметки, после которой объявляет глобальный конфликт начавшимся: он показывает, насколько текущая комбинация сигналов похожа на опасные периоды прошлого. Поэтому состояния «Опасно», «Очень опасно» и «Критически опасно» описывают уровень риска, а не подтверждают, что конфликт перешёл в войну, тем более — что эта война стала глобальной. Границы между состояниями — шкала публикации уровней риска, а не критерий отнесения конфликта к глобальным. Факт войны устанавливают по событиям: кто с кем воюет, на скольких театрах и какие государства вовлечены напрямую.',
    'method.measures.title': 'Что модель измеряет',
    'method.measures.1': 'Состояние риска глобального конфликта по подтверждённым открытым сигналам — включая косвенные индикаторы подготовки. Значение 0–100 — индекс аномальности относительно базовой линии мирного времени (ориентир — 2010–2019 годы): мера схожести текущей комбинации сигналов с историческими кризисами, а не прогноз будущего.',
    // R04, ADR 0045/0047: что шкала доказывает и чего не доказывает — те же
    // 3–4 предложения, что в журнале калибровки (раздел «Интервальность»).
    'method.scale.title': 'Что доказывает шкала',
    'method.scale.intro': 'Шкала индекса порядковая: число упорядочивает недели по уровню риска, а границы состояний прокалиброваны на исторических эпизодах и модельных якорях. Расстояние между числами — не измеренная величина, а соглашение модели: отрезок от 40 до 60 не означает то же изменение, что от 80 до 100. Читать имеет смысл положение недели относительно границ состояний и направление движения, а не разность двух значений. По той же логике публикуется слой предвестников: он показывает долю сигналов Д9 и не складывается с индексом.',
    'method.criteria.title': 'Полный перечень критериев',
    'method.criteria.intro': 'Индекс собирается из 46 критериев, сгруппированных по 9 драйверам. Ниже — что именно наблюдает модель по каждому критерию, какая у него шкала и в какую сторону он двигает оценку. Формулы агрегации, веса и пороги в публичный интерфейс не выносятся.',
    'method.criteria.driver.d1': 'Д1. Военная активность',
    'method.criteria.driver.d2': 'Д2. Ядерная сигнальная активность',
    'method.criteria.driver.d3': 'Д3. Дипломатическая эскалация и деэскалация',
    'method.criteria.driver.d4': 'Д4. Экономические индикаторы конфликта',
    'method.criteria.driver.d5': 'Д5. Информационная и киберсфера',
    'method.criteria.driver.d6': 'Д6. Мобилизация общества',
    'method.criteria.driver.d7': 'Д7. Распространение и вовлечение третьих сторон',
    'method.criteria.driver.d8': 'Д8. Подтверждённые деэскалирующие исходы',
    'method.criteria.driver.d9': 'Д9. Косвенные индикаторы подготовки',
    // Шкала и направление критерия — публичны (ADR 0045); подписи только здесь.
    'method.criteria.dir.esc': 'эскалационная',
    'method.criteria.dir.deesc': 'деэскалационная',
    'method.criteria.scale.count': 'счётная шкала',
    'method.criteria.scale.ordinal': 'порядковая шкала',
    'method.criteria.scale.binary': 'бинарная шкала',
    'method.not.title': 'Что модель не измеряет',
    'method.not.1': 'Начало войны и дату события — индекс никогда так не интерпретируется.',
    'method.not.2': 'Риск удара по конкретному городу: город в интерфейсе — только ярлык вашего региона.',
    'method.not.3': 'Сам факт тайной подготовки: косвенные сигналы — это наблюдения, а не доказательства.',
    'method.gaps.title': 'Пробелы в данных',
    'method.gaps.1': 'Покрытие источников неравномерно по регионам и типам сигналов; это влияет на уверенность в оценке.',
    'method.gaps.2': 'Для косвенных индикаторов подготовки в закрытых странах данных мало — там возможны слепые зоны.',
    'method.gaps.3': 'При плохом покрытии новое значение сжимается к предыдущему, а доля неопределённости показывается в интерфейсе отдельно.',
    'method.gaps.4': 'Наблюдаемость снижения напряжения асимметрична: подписанные договорённости запаздывают относительно реального снижения, а закрытые переговоры не видны открытым источникам до публикации.',
    'method.gaps.5': 'Репрезентативной выборки мирового инфополя нет: полный обход всех открытых источников по мощностям недоступен, покрытие — дисциплинированный обход по фиксированным критериям, а не полный учёт. Это граница метода, а не изъян отдельной недели.',
    'method.regional.lowSignals': 'У региона с числом региональных сигналов меньше двух рядом с индексом стоит пометка «мало региональных сигналов»: отклонение такого региона опирается на узкий набор данных, и это раскрывается, а не сглаживается.',
    'method.sources.title': 'Как выбираются источники',
    'method.sources.1': 'Отбор: 46 критериев фиксированы заранее и не подгоняются под результат. Источник закрывает критерий по правилу независимости — минимум два независимых кластера происхождения либо один первичный источник. Входные сигналы каждой недели публикуются открыто: ссылки, даты и классификация каждого источника.',
    'method.sources.2': 'Проверка: ссылки источников проверяются автоматически перед публикацией — неделя с битой ссылкой не выходит. Выбор источников проходит чек-лист красной команды из семи вопросов, итоги фиксируются в журнале аудита.',
    'method.sources.3': 'Устойчивость: чувствительность считается по каждому домену и кластеру недели — по очереди исключаем каждый источник и измеряем изменение индекса. Если наибольшее изменение превышает 5 пунктов, это раскрывается рядом с данными недели.',
    'method.conflicts.title': 'Конфликты источников',
    'method.conflicts.1': 'Если независимые по происхождению сигналы противоречат друг другу, уверенность в оценке снижается, а причина показывается рядом с драйвером.',
    'method.conflicts.2': 'Независимость проверяется через генеалогию источников: перепечатка одного первоисточника — это один источник, а не два независимых подтверждения.',
    'method.conflicts.3': 'Государственные акторы способны имитировать признаки подготовки или скрывать их; правила против информационных операций и регулярные внешние ревизии снижают, но не устраняют этот риск.',
    'method.failures.title': 'Случаи отказа',
    'method.failures.1': 'Если слишком большая доля драйверов остаётся без данных, снапшот либо не публикуется, либо публикуется с пониженной уверенностью — решение фиксируется в версии методологии.',
    'method.failures.2': 'Если модель недоступна, показывается последний корректный снапшот с явной пометкой «Архивный снапшот» и его датами.',
    'method.failures.3': 'Устаревшее значение никогда не выглядит текущим: рядом всегда есть индикатор состояния данных и дата.',
    'method.fpfn.title': 'Известные ошибки оценки: ложные срабатывания и пропуски',
    'method.fpfn.1': 'Косвенные индикаторы исторически давали ложные кластеры без реальной подготовки; поэтому их уверенность ограничена, а вклад в индекс — потолком.',
    'method.fpfn.2': 'Сезонные закупки и плановые учения периодически выглядят как сигналы подготовки; сравнение идёт с сезонной линией того же календарного периода предыдущих лет.',
    'method.fpfn.3': 'Пропуски возможны там, где событие скрыто от открытых источников; конкретные разборы публикуются в разделе «История и источники».',
    'method.thresholds.title': 'Обоснование порогов',
    'method.thresholds.intro': 'Пороги состояний калибруются не абстрактной математикой, а привязкой к историческим кризисам: расчёт на прошлых данных обязан помещать известные события в заявленные диапазоны. Каждый порог имеет документированное обоснование, а его изменение происходит только через версионирование методологии.',
    'method.anchor.col.event': 'Исторический ориентир',
    'method.anchor.col.range': 'Диапазон индекса',
    'method.anchor.routine': 'Рутина 2010-х годов',
    'method.anchor.proxy': 'Санкционные войны и локальные прокси-конфликты без прямого столкновения держав',
    'method.anchor.local': 'Крым и Донбасс 2014 года; Каргил 1999 года',
    'method.anchor.conv': 'Грузия 2008 года; Йом-Кипур 1973 года; преддверие Ирака 2003 года',
    'method.anchor.full': 'Начало полномасштабной войны России и Украины 2022 года; учения Able Archer 1983 года',
    'method.anchor.extreme': 'Карибский кризис 1962 года',
    'method.version.title': 'Версия методологии',
    'method.version.text': 'Каждый недельный снапшот привязан к версии методологии. Текущая версия: {version}.',
    'method.version.note': 'Если изменение методологии влияет на сопоставимость с прошлыми неделями, интерфейс раскрывает это рядом с затронутыми данными; история не пересчитывается молча.',
    'footer.disclaimer': 'Оценка риска на основе открытых данных. Не официальный прогноз.',
    'footer.blog': 'Блог',
    'footer.article': 'Разбор недели',
    // Рубрика «Разбор недели» (articles.html, ADR 0037): хром страницы; проза выпуска — данные, не словарь.
    'article.meta.through': 'Данные по',
    'article.meta.methodology': 'Методология {version}',
    'article.sources.title': 'Источники',
    'article.empty': 'Выпуск за эту неделю ещё не подготовлен.',
  },
};

const LANGS = ['ru'];

const LOCALES = { ru: 'ru-RU' };

// --- ICU MessageFormat (собственное подмножество, R62 / решение A3): ---
// интерполяция `{var}`, plural `{n, plural, one{…} few{…} many{…} other{…}}`,
// select `{x, select, …}`. CLDR-правила RU (one/few/many, дробные → other).
function pluralCategory(lang, n) {
  const v = Math.abs(Number(n));
  if (!Number.isFinite(v)) return 'other';
  if (lang === 'ru') {
    if (!Number.isInteger(v)) return 'other';
    const m10 = v % 10;
    const m100 = v % 100;
    if (m10 === 1 && m100 !== 11) return 'one';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'few';
    return 'many';
  }
  return v === 1 ? 'one' : 'other';
}

// Индекс парной `{}`: вложенные фигурные скобки учитываются.
function findClose(s, open) {
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

// Тело plural/select: последовательность `ключ{сообщение}`; сообщения рендерятся рекурсивно.
function parseOptions(body, vars, lang) {
  const opts = {};
  let i = 0;
  while (i < body.length) {
    while (i < body.length && /\s/.test(body[i])) i++;
    const m = /^[^\s{,]+/.exec(body.slice(i));
    if (!m) break;
    const key = m[0];
    i += key.length;
    while (i < body.length && /\s/.test(body[i])) i++;
    if (body[i] !== '{') break;
    const close = findClose(body, i);
    if (close === -1) break;
    opts[key] = renderMessage(body.slice(i + 1, close), vars, lang);
    i = close + 1;
  }
  return opts;
}

// Один блок `{…}`: `{var}` → интерполяция; `{n, plural, …}` / `{x, select, …}`.
function evalBlock(inner, vars, lang) {
  const ci1 = inner.indexOf(',');
  if (ci1 === -1) {
    const name = inner.trim();
    return vars && vars[name] !== undefined ? String(vars[name]) : `{${name}}`;
  }
  const name = inner.slice(0, ci1).trim();
  const rest = inner.slice(ci1 + 1);
  const ci2 = rest.indexOf(',');
  const type = (ci2 === -1 ? rest : rest.slice(0, ci2)).trim();
  const body = ci2 === -1 ? '' : rest.slice(ci2 + 1);
  const opts = parseOptions(body, vars, lang);
  if (type === 'plural') {
    const cat = pluralCategory(lang, vars?.[name]);
    return opts[cat] ?? opts.other ?? '';
  }
  if (type === 'select') {
    const value = vars?.[name];
    return opts[String(value)] ?? opts.other ?? '';
  }
  return `{${inner}}`;
}

function renderMessage(s, vars, lang) {
  let out = '';
  let i = 0;
  while (i < s.length) {
    if (s[i] === '{') {
      const close = findClose(s, i);
      if (close === -1) return out + s.slice(i);
      out += evalBlock(s.slice(i + 1, close), vars, lang);
      i = close + 1;
    } else {
      out += s[i];
      i++;
    }
  }
  return out;
}

function t(lang, key, vars) {
  const dict = DICTS[lang] ?? DICTS.ru;
  const s = dict[key] ?? DICTS.ru[key] ?? key;
  return s.includes('{') ? renderMessage(s, vars, lang) : s;
}

// Обратная совместимость: тонкая обёртка поверх CLDR-категорий (интерфейс §швы).
// RU: forms = [one, few, many/other].
function plural(lang, n, forms) {
  const cat = pluralCategory(lang, n);
  if (lang === 'ru') return forms[cat === 'one' ? 0 : cat === 'few' ? 1 : 2];
  return cat === 'one' ? forms[0] : forms[1];
}

// Формат подписей осей графиков: «12 июл» (RU) / «Jul 12» (EN) — день и
// сокращённый месяц без точки (ICU отдаёт «июл.» — точка срезается, §11.2).
function axisDate(lang, iso) {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  const locale = LOCALES[lang] ?? LOCALES.ru;
  const parts = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).formatToParts(d);
  const get = (type) => (parts.find((p) => p.type === type) ?? {}).value ?? '';
  const month = get('month').replace(/\.$/, '');
  return lang === 'ru' ? `${get('day')} ${month}` : `${month} ${get('day')}`;
}

// «13 сентября 2026»; короткие «13.09» (§11.2).
// Собирается из formatToParts, чтобы строка не зависела от суффиксов ICU («г.» и т.п.).
function date(lang, iso, short = false) {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  const locale = LOCALES[lang] ?? LOCALES.ru;
  const pad = (x) => String(x).padStart(2, '0');
  if (lang === 'ru') {
    if (short) return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`;
    const parts = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(d);
    const get = (type) => (parts.find((p) => p.type === type) ?? {}).value ?? '';
    return `${get('day')} ${get('month')} ${get('year')}`;
  }
  if (short) {
    const month = new Intl.DateTimeFormat(locale, { month: 'short' }).format(d);
    return `${month} ${d.getDate()}`;
  }
  const parts = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).formatToParts(d);
  const get = (type) => (parts.find((p) => p.type === type) ?? {}).value ?? '';
  return `${get('day')} ${get('month')}, ${get('year')}`;
}

exports["DICTS"] = DICTS;
exports["LANGS"] = LANGS;
exports["t"] = t;
exports["plural"] = plural;
exports["axisDate"] = axisDate;
exports["date"] = date;
return exports;
}]);
factories.push(["js/analytics.js", function (exports) {
const { createToast } = __ci_require("js/ui.js");
const { t } = __ci_require("js/i18n.js");
// js/analytics.js — согласие на аналитику и подключение cookie-less счётчика
// Cloudflare Web Analytics (https://developers.cloudflare.com/web-analytics/).
// Выбран как privacy-friendly: без cookie, без отслеживания между сайтами, без
// сохранения персональных данных. Проект сохраняет явное согласие
// (localStorage cassandra.analytics.consent). Загрузчик живёт в бандле
// (createElement + src) — CSP остаётся строгим (см. head index.html).
// Тесты: tests/analytics.test.js.


// Beacon-токен Cloudflare Web Analytics (Дашборд → Web Analytics → сайт
// cassindex.ru → установка «JS snippet»). Это НЕ секрет: токен встроен в HTML
// публичной страницы. Пусто = аналитика не настроена: баннер и загрузка выключены.
const CF_BEACON_TOKEN = '49a23a5d11824903ad1cc3a2c76223a9';

const CONSENT_KEY = 'cassandra.analytics.consent';

// beacon.min.js раздаётся Cloudflare; отчёты уходят на cloudflareinsights.com.
const BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';

function isConfigured() {
  return typeof CF_BEACON_TOKEN === 'string' && CF_BEACON_TOKEN.length > 0;
}

function storage() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch {
    /* доступ к хранилищу запрещён — считаем его отсутствующим */
  }
  return null;
}

function write(key, status) {
  const ls = storage();
  if (!ls) return false;
  try {
    ls.setItem(key, JSON.stringify({ v: 1, status, at: new Date().toISOString() }));
    return true;
  } catch {
    return false;
  }
}

// Согласие на аналитику: {status:'granted'|'denied'|null, at}.
// В отличие от region_consent отказ НЕ истекает: аналитику не переспрашиваем.
// Вернуть согласие можно, очистив данные сайта в браузере.
const consent = {
  KEY: CONSENT_KEY,

  status() {
    const ls = storage();
    if (!ls) return { status: null, at: null };
    let raw = null;
    try {
      raw = JSON.parse(ls.getItem(this.KEY) ?? 'null');
    } catch {
      raw = null;
    }
    if (!raw || (raw.status !== 'granted' && raw.status !== 'denied')) {
      return { status: null, at: null };
    }
    return { status: raw.status, at: raw.at ?? null };
  },

  grant() {
    return write(this.KEY, 'granted');
  },

  deny() {
    return write(this.KEY, 'denied');
  },
};

// Подключение счётчика: вставляет beacon.min.js через createElement, передавая
// токен в data-cf-beacon. Тип — module (официальный сниппет Cloudflare; модули
// выполняются отложенно). No-op вне браузера и при пустом токене — безопасно в тестах.
function loadCounter(token = CF_BEACON_TOKEN) {
  if (typeof token !== 'string' || token.length === 0) return false;
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (window.__ciCounterLoaded) return false;
  const script = document.createElement('script');
  script.type = 'module';
  script.src = BEACON_SRC;
  script.setAttribute('data-cf-beacon', JSON.stringify({ token }));
  document.head.appendChild(script);
  window.__ciCounterLoaded = true;
  return true;
}

// Загрузка при уже выданном согласии — вызывается при старте приложения.
function maybeInit() {
  if (!isConfigured()) return false;
  if (consent.status().status !== 'granted') return false;
  return loadCounter();
}

// Баннер согласия: один раз за сессию и только когда счётчик настроен, ответа ещё
// нет, пользователь уже ответил на региональное согласие (чтобы два toast не
// наслаивались) и на экране нет другого toast.
let bannerShown = false;

function maybeShowBanner({ lang = 'ru', regionAnswered = false } = {}) {
  if (bannerShown) return null;
  if (!isConfigured()) return null;
  if (!regionAnswered) return null;
  if (consent.status().status !== null) return null;
  if (typeof document === 'undefined') return null;
  if (document.querySelector('.toast')) return null;
  const host = document.querySelector('#overview');
  if (!host) return null;
  bannerShown = true;
  const toast = createToast({
    text: t(lang, 'analytics.banner.text'),
    actions: [
      {
        label: t(lang, 'analytics.banner.accept'),
        className: 'toast-btn toast-btn--primary',
        onClick: () => {
          consent.grant();
          toast.remove();
          loadCounter();
        },
      },
      {
        label: t(lang, 'analytics.banner.decline'),
        onClick: () => {
          consent.deny();
          toast.remove();
        },
      },
    ],
  });
  host.appendChild(toast);
  return toast;
}

exports["CF_BEACON_TOKEN"] = CF_BEACON_TOKEN;
exports["CONSENT_KEY"] = CONSENT_KEY;
exports["isConfigured"] = isConfigured;
exports["consent"] = consent;
exports["loadCounter"] = loadCounter;
exports["maybeInit"] = maybeInit;
exports["maybeShowBanner"] = maybeShowBanner;
return exports;
}]);
factories.push(["js/place.js", function (exports) {
// Выбранное в пикере место (город из поиска или столица выбранной страны) —
// сессионное, общее для секции «Регионы» (пикер) и hero (карточка региона).
// Без DOM — тестируется как чистый шов.

let chosenPlace = null;

function getChosenPlace() {
  return chosenPlace;
}

function setChosenPlace(place) {
  chosenPlace = place ? { name: place.name, region: place.region } : null;
}

exports["getChosenPlace"] = getChosenPlace;
exports["setChosenPlace"] = setChosenPlace;
return exports;
}]);
factories.push(["js/sections/hero-media.js", function (exports) {
// Медиа-блок hero: декоративное видео с автозапуском через JS и статичный постер
// при prefers-reduced-motion. Чистый шов heroMediaAllowed(reducedMotion) — без DOM;
// initHeroMedia(root) идемпотентна по root.dataset.heroMediaBound.

function heroMediaAllowed(reducedMotion) {
  return reducedMotion !== true;
}

function initHeroMedia(root) {
  if (!root || typeof document === 'undefined' || typeof window === 'undefined') return;
  if (root.dataset && root.dataset.heroMediaBound) return;
  const video = root.querySelector('[data-role="hero-video"]');
  if (!video) return;
  if (root.dataset) root.dataset.heroMediaBound = '1';

  const query = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  const apply = () => {
    const reduced = query ? query.matches === true : false;
    if (heroMediaAllowed(reduced)) {
      if (typeof video.play === 'function') {
        const started = video.play();
        if (started && typeof started.catch === 'function') started.catch(() => {});
      }
    } else if (typeof video.pause === 'function') {
      video.pause();
    }
  };

  apply();
  if (query && typeof query.addEventListener === 'function') {
    query.addEventListener('change', apply);
  }
}

exports["heroMediaAllowed"] = heroMediaAllowed;
exports["initHeroMedia"] = initHeroMedia;
return exports;
}]);
factories.push(["js/sections/states.js", function (exports) {
const { t, date } = __ci_require("js/i18n.js");
const data = __ci_require("js/data.js");
// Секция «Состояния данных» (js/render.js регистрирует render как 'states'):
// бейдж состояния рядом с датами, бейдж качества из q + модалка математики (R59–R61),
// баннер архивного снапшота, критический режим (функция данных, §6), экран
// «Model unavailable» с кнопкой повтора, выбор видимого снапшота при insufficient (R14).
// Чистые швы (criticalModeOn, badgeTone, isHistorical, historyBannerText,
// QUALITY_THRESHOLDS, qualityBadge, needsPreliminaryNote, pickVisibleSnapshot,
// visibleSnapshotOf) — без DOM, тестируются.


// Критический режим: функция данных — global.index ≥81 (История 16, Решение п.10).
function criticalModeOn(snapshot) {
  const index = snapshot?.global?.index;
  return typeof index === 'number' && index >= 81;
}

// Бейдж состояния данных (§7): тон — класс-модификатор, текст всегда рядом (не только цветом).
const BADGE_TONES = {
  published: 'data-state-badge--published',
  updating: 'data-state-badge--updating',
  delayed: 'data-state-badge--delayed',
  insufficient: 'data-state-badge--insufficient',
  unavailable: 'data-state-badge--unavailable',
};

function badgeTone(dataState) {
  return BADGE_TONES[dataState] ?? BADGE_TONES.unavailable;
}

// Просмотр недели, отличной от latest — архивный снапшот (История 20 / §7).
function isHistorical(week, latestWeek) {
  return !!week && !!latestWeek && week !== latestWeek;
}

// Текст баннера архивного снапшота с датами просматриваемых данных (§7:
// устаревшее значение никогда не выглядит текущим — даты в тексте баннера).
function historyBannerText(lang, snapshot) {
  return t(lang, 'history.banner', {
    published: date(lang, snapshot.published),
    through: date(lang, snapshot.through),
  });
}

// ---------- Качество данных (R59–R61) ----------

// Пороги бейджа качества — константа рядом с швом (значения совпадают
// с PARAMS.qualityThresholds {high: 0.8, medium: 0.6}).
const QUALITY_THRESHOLDS = { high: 0.8, medium: 0.6 };

// qualityBadge(q) → 'high'|'medium'|'low'|null. null — q нет или не число:
// недели до введения q бейдж не показывают (нет данных о качестве).
function qualityBadge(q) {
  if (typeof q !== 'number' || !Number.isFinite(q)) return null;
  if (q >= QUALITY_THRESHOLDS.high) return 'high';
  if (q >= QUALITY_THRESHOLDS.medium) return 'medium';
  return 'low';
}

// Порог показа пометки о чувствительности (R02) — равен PARAMS.sensitivityThreshold
// (calc/params.js); сайт не читает calc/, константа зашита с комментарием.
const SENSITIVITY_DISPLAY_THRESHOLD = 5; // п.п., = PARAMS.sensitivityThreshold

// Пометка «Предварительная оценка» (R61): q ниже порога 'medium' или явный
// флаг incompleteCoverage в снапшоте.
function needsPreliminaryNote(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') return false;
  return qualityBadge(snapshot.q) === 'low' || snapshot.incompleteCoverage === true;
}

// R14/R59.1: insufficient-неделя не публикует число — hero берёт последний
// валидный снапшот. Чистый шов: идём от конца списка недель, берём первый
// снапшот с опубликованным глобальным индексом. Недели 'unavailable' пропускаем.
function pickVisibleSnapshot(weekKeys, getSnapshot) {
  for (let i = weekKeys.length - 1; i >= 0; i--) {
    const snapshot = getSnapshot(weekKeys[i]);
    if (snapshot && !snapshot.unavailable && snapshot.global != null) {
      return { week: weekKeys[i], snapshot };
    }
  }
  return null;
}

// Видимый снапшот для appState: своя неделя, если индекс опубликован;
// иначе — последняя валидная неделя из данных (нет валидной — своя, hero
// покажет «—», overlay unavailable не включается: insufficient ≠ битый файл).
function visibleSnapshotOf(state) {
  const snap = state?.snapshot ?? null;
  if (!snap || snap.unavailable || snap.global != null) return snap;
  const found = pickVisibleSnapshot(data.listWeeks(), (w) => data.week(w));
  return found ? found.snapshot : snap;
}

// ---------- Бейдж состояния рядом с датами публикации/покрытия ----------

function renderBadge(state) {
  const meta = document.querySelector('.hero .meta');
  if (!meta) return;
  let badge = meta.querySelector('[data-role="data-state-badge"]');
  if (!badge) {
    badge = document.createElement('span');
    badge.className = 'data-state-badge';
    badge.dataset.role = 'data-state-badge';
    meta.appendChild(badge);
  }
  const dataState = state.dataState ?? 'unavailable';
  badge.textContent = t(state.lang, `state.${dataState}`);
  badge.className = `data-state-badge ${badgeTone(dataState)}`;
}

// ---------- Баннер архивного снапшота ----------

function renderHistoryBanner(state) {
  const host = document.querySelector('[data-role="history-banner"]');
  if (!host) return;
  // R14/R59.1: неделя без публикации (insufficient, global:null) — баннер
  // «Historical snapshot» с датами последнего ВАЛИДНОГО снапшота (hero на нём).
  if (!state.unavailable && state.snapshot?.global == null) {
    const fallback = pickVisibleSnapshot(data.listWeeks(), (w) => data.week(w));
    if (fallback) {
      host.hidden = false;
      host.textContent = historyBannerText(state.lang, fallback.snapshot);
      return;
    }
  }
  if (!isHistorical(state.week, data.latest()) || !state.snapshot?.published) {
    host.hidden = true;
    host.textContent = '';
    return;
  }
  host.hidden = false;
  host.textContent = historyBannerText(state.lang, state.snapshot);
}

// ---------- Качество данных: бейдж (R59) и модалка с математикой (R60) ----------

// Диалог живёт вне продакшен-потока renderAll: открывается по клику на бейдж,
// закрывается сам (X/Escape/вне карточки); при полном перерендере закрываем.
let qualityModal = null;    // построенный overlay
let qualityTrigger = null;  // бейдж — вернуть фокус при закрытии
let qualityKeydown = null;  // обработчик keydown фокус-ловушки
let currentState = null;    // последний appState (клик по бейджу — текущий язык/снапшот)

function buildQualityModal(lang, snapshot) {
  const pct = (v) => String(Math.round(v * 100));
  const addLine = (parent, key, vars) => {
    const p = document.createElement('p');
    p.textContent = t(lang, key, vars);
    parent.appendChild(p);
  };

  const overlay = document.createElement('div');
  overlay.className = 'quality-modal';
  overlay.dataset.role = 'quality-modal';

  const card = document.createElement('div');
  card.className = 'quality-modal-card';
  card.setAttribute('role', 'dialog');
  card.setAttribute('aria-modal', 'true');
  card.setAttribute('aria-labelledby', 'quality-modal-title');

  const head = document.createElement('div');
  head.className = 'quality-modal-head';
  const title = document.createElement('h2');
  title.id = 'quality-modal-title';
  title.textContent = t(lang, 'quality.modal.title');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'quality-modal-close';
  close.dataset.role = 'quality-modal-close';
  close.setAttribute('aria-label', t(lang, 'quality.modal.close'));
  close.textContent = '×';
  head.append(title, close);

  const body = document.createElement('div');
  body.className = 'quality-modal-body';
  if (qualityBadge(snapshot.q)) addLine(body, 'quality.modal.q', { pct: pct(snapshot.q) });
  if (typeof snapshot.nullWeight === 'number' && Number.isFinite(snapshot.nullWeight)) {
    addLine(body, 'quality.modal.nullWeight', { pct: pct(snapshot.nullWeight) });
  }
  if (snapshot.coverage && Number.isInteger(snapshot.coverage.coveredDrivers)) {
    addLine(body, 'quality.modal.coverage', {
      covered: snapshot.coverage.coveredDrivers,
      total: snapshot.coverage.totalDrivers,
    });
  }
  addLine(body, 'quality.modal.explained');
  if (snapshot.incompleteCoverage === true) addLine(body, 'quality.modal.incomplete');
  // R02: пометка чувствительности — только при превышении порога; поля нет или
  // значение ≤ порога — строка не показывается.
  if (typeof snapshot.sensitivity === 'number' && Number.isFinite(snapshot.sensitivity)
    && snapshot.sensitivity > SENSITIVITY_DISPLAY_THRESHOLD) {
    addLine(body, 'quality.modal.sensitive');
  }
  if (snapshot.confidence === 'reduced') addLine(body, 'quality.modal.reduced');
  if (snapshot.dataState === 'insufficient') addLine(body, 'quality.modal.insufficient');

  card.append(head, body);
  overlay.appendChild(card);
  return overlay;
}

function openQualityModal(lang, trigger, snapshot) {
  closeQualityModal(false);
  qualityTrigger = trigger;
  qualityModal = buildQualityModal(lang, snapshot);
  document.body.appendChild(qualityModal);
  trigger.setAttribute('aria-expanded', 'true');

  const closeBtn = qualityModal.querySelector('[data-role="quality-modal-close"]');
  closeBtn.addEventListener('click', () => closeQualityModal(true));
  qualityModal.addEventListener('click', (e) => {
    if (e.target === qualityModal) closeQualityModal(true);
  });
  qualityKeydown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeQualityModal(true);
      return;
    }
    if (e.key !== 'Tab') return;
    // Фокус-ловушка: Tab циклит внутри карточки диалога.
    const els = [...qualityModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
      .filter((el) => !el.disabled && el.getClientRects().length > 0);
    if (!els.length) return;
    const first = els[0];
    const last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  document.addEventListener('keydown', qualityKeydown);

  const live = document.querySelector('[data-role="a11y-live"]');
  if (live) live.textContent = t(lang, 'a11y.quality.opened');
  closeBtn.focus();
}

function closeQualityModal(refocus) {
  if (!qualityModal) return;
  document.removeEventListener('keydown', qualityKeydown);
  qualityKeydown = null;
  qualityModal.remove();
  qualityModal = null;
  if (qualityTrigger) {
    qualityTrigger.setAttribute('aria-expanded', 'false');
    if (refocus) qualityTrigger.focus();
    qualityTrigger = null;
  }
}

function renderQualityBadge(state) {
  const meta = document.querySelector('.hero .meta');
  if (!meta) return;
  let badge = meta.querySelector('[data-role="quality-badge"]');
  if (!badge) {
    badge = document.createElement('button');
    badge.type = 'button';
    badge.className = 'quality-badge';
    badge.dataset.role = 'quality-badge';
    badge.setAttribute('aria-haspopup', 'dialog');
    badge.setAttribute('aria-expanded', 'false');
    badge.addEventListener('click', () => openQualityModal(currentState.lang, badge, currentState.snapshot));
    meta.appendChild(badge);
  }
  // Качество — просматриваемой недели: при insufficient-снапшоте герой показывает
  // последний валидный индекс, но состояние данных недели — своё (R59.1, R26).
  const level = qualityBadge(state.snapshot?.q);
  if (!level) {
    badge.hidden = true;
    return;
  }
  badge.hidden = false;
  const levelText = t(state.lang, `quality.level.${level}`);
  badge.textContent = t(state.lang, 'quality.badge', { level: levelText });
  badge.setAttribute('aria-label', t(state.lang, 'quality.badge.aria', { level: levelText }));
}

// ---------- Критический режим (§6): спокойная плашка, без §6.4 ----------

function renderCriticalPanel(state) {
  const host = document.querySelector('[data-role="critical-panel"]');
  if (!host) return;
  if (!criticalModeOn(state.snapshot)) {
    host.hidden = true;
    host.innerHTML = '';
    return;
  }
  const lang = state.lang;
  host.hidden = false;
  host.innerHTML = `
    <section class="critical-panel" aria-labelledby="critical-title">
      <h2 id="critical-title">${t(lang, 'critical.title')}</h2>
      <p class="critical-disclaimer">${t(lang, 'critical.disclaimer')}</p>
      <h3>${t(lang, 'critical.official.title')}</h3>
      <p>${t(lang, 'critical.official.text')}</p>
      <h3>${t(lang, 'critical.actions.title')}</h3>
      <ul>
        <li>${t(lang, 'critical.action.1')}</li>
        <li>${t(lang, 'critical.action.2')}</li>
        <li>${t(lang, 'critical.action.3')}</li>
        <li>${t(lang, 'critical.action.4')}</li>
      </ul>
    </section>`;
}

// ---------- «Model unavailable»: понятный экран с кнопкой повтора, не белый экран (R63.1) ----------

function renderUnavailable(state) {
  const overlay = document.querySelector('[data-role="unavailable-overlay"]');
  if (!overlay) return;
  if (!state.unavailable) {
    overlay.hidden = true;
    overlay.innerHTML = '';
    return;
  }
  const lang = state.lang;
  overlay.innerHTML = `
    <div class="unavailable-card" role="alert">
      <h2>${t(lang, 'unavailable.title')}</h2>
      <p>${t(lang, 'unavailable.text')}</p>
      <button type="button" class="retry-btn" data-role="unavailable-retry">${t(lang, 'data.retry')}</button>
    </div>`;
  overlay.hidden = false;
  overlay.querySelector('[data-role="unavailable-retry"]')
    .addEventListener('click', () => { location.reload(); });
  overlay.querySelector('[data-role="unavailable-retry"]').focus();
}

function render(appState) {
  if (typeof document === 'undefined') return;
  currentState = appState;
  // Полный перерендер (язык/неделя/регион) закрывает открытый диалог качества:
  // его содержимое собрано под прежний язык/снапшот.
  closeQualityModal(false);
  renderBadge(appState);
  renderQualityBadge(appState);
  renderHistoryBanner(appState);
  renderCriticalPanel(appState);
  renderUnavailable(appState);
}

exports["criticalModeOn"] = criticalModeOn;
exports["badgeTone"] = badgeTone;
exports["isHistorical"] = isHistorical;
exports["historyBannerText"] = historyBannerText;
exports["QUALITY_THRESHOLDS"] = QUALITY_THRESHOLDS;
exports["qualityBadge"] = qualityBadge;
exports["needsPreliminaryNote"] = needsPreliminaryNote;
exports["pickVisibleSnapshot"] = pickVisibleSnapshot;
exports["visibleSnapshotOf"] = visibleSnapshotOf;
exports["render"] = render;
return exports;
}]);
factories.push(["js/sections/hero.js", function (exports) {
const { t, date } = __ci_require("js/i18n.js");
const risk = __ci_require("js/risk.js");
const region = __ci_require("js/region.js");
const { deltaClass } = __ci_require("js/ui.js");
const { getChosenPlace } = __ci_require("js/place.js");
const { initHeroMedia } = __ci_require("js/sections/hero-media.js");
const { maybeShowBanner } = __ci_require("js/analytics.js");
const { visibleSnapshotOf, needsPreliminaryNote } = __ci_require("js/sections/states.js");
// Секция hero (js/render.js регистрирует render как 'hero'): живые данные недели
// (глобальный индекс, шкала, персональный регион/CTA) на фоне размытого видео-слоя
// (js/sections/hero-media.js) + чистые функции, тестируемые без DOM (tests/hero.test.js).


// Δ со знаком: +6 / -3 / 0 (значения не только цветом — §12).
// Не-число (null/NaN) → '0': изменение неизвестно, показываем нейтральное значение.
function formatDelta(n) {
  if (typeof n !== 'number' || Number.isFinite(n) === false) return '0';
  if (n > 0) return `+${n}`;
  if (n < 0) return `${n}`;
  return '0';
}

function deltaArrow(n) {
  if (typeof n !== 'number' || Number.isFinite(n) === false) return '→';
  if (n > 0) return '↑';
  if (n < 0) return '↓';
  return '→';
}

// R02 — запись региона с background:true — слепой регион (нет региональных сигналов):
// его Δ по построению равна глобальной и не подаётся как региональная динамика.
// Флаг обязателен только в новых записях; отсутствие = false (старые данные, §контракт).
function isBackgroundRegion(rdata) {
  return rdata?.background === true;
}

// Место в строке города: выбранный город/столица (если он относится к этому
// региону) или админцентр региона. Чистый шов — тестируется без DOM.
// Для страны со столицей chosen.name = capital, без столицы (IL/PS) — название
// страны: регион выбран верно, чужой админцентр не подставляется.
function displayedPlace(reg, chosen, lang) {
  if (chosen && chosen.region === reg.id) return chosen.name[lang];
  return reg.city[lang];
}

// Демо-маппинг координат → один из регионов таксономии v2 (ADR 0028) — грубые
// bounding-box, без tz-базы. Порядок задаёт приоритет: специфичные области
// (Кавказ, Средняя Азия) раньше перекрывающих их макрорегионов, catch-all
// «Европа (ЕС и Север)» — после российской и балканской частей. Координаты вне
// справочника → null (ничего не меняем). Столицы каждого региона — якорь теста.
const COORD_BOXES = [
  ['south-caucasus', 38, 44, 40, 51],
  ['central-asia', 40, 56, 46, 88],
  ['middle-east', 12, 42, 25, 63],
  ['ukraine-moldova', 43, 53, 21, 41],
  ['baltic', 54.2, 60, 20, 30],
  ['balkans', 34, 47, 12, 30],
  ['russia-belarus', 48, 82, 19, 180],
  ['eu-north-europe', 36, 72, -25, 40],
  ['east-asia', -12, 55, 95, 180],
  ['south-asia', 5, 40, 60, 95],
  ['north-america', -60, 75, -180, -45],
  ['africa', -40, 37, -20, 52],
];

function refineRegionFromCoords(lat, lon) {
  if (typeof lat !== 'number' || typeof lon !== 'number') return null;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
  for (const [id, latMin, latMax, lonMin, lonMax] of COORD_BOXES) {
    if (lat >= latMin && lat <= latMax && lon >= lonMin && lon <= lonMax) return id;
  }
  return null;
}

function setDelta(el, value) {
  if (!el) return;
  const val = el.querySelector('[data-role$="-delta-value"]') ?? el;
  val.textContent = `${deltaArrow(value)} ${formatDelta(value)}`;
  el.classList.remove('delta--rise', 'delta--fall', 'delta--same');
  const cls = deltaClass(value);
  if (cls) el.classList.add(cls);
}

// Текст статуса — всегда языком интерфейса; цвет не инлайним (контраст §12).
function setStatus(el, index, lang, lower) {
  if (!el) return;
  const id = risk.status(index);
  el.textContent = id ? t(lang, lower ? `statusLower.${id}` : `status.${id}`) : '';
}

// Кнопки региона в hero ведут к пикеру в секции «Регионы» (там же хост #region-picker):
// прокручиваем к секции и открываем панель её же кнопкой.
function openPickerFromHero() {
  const section = document.querySelector('#regions');
  if (!section) return;
  const reduce = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  const trigger = document.querySelector(
    '#regions [data-role="region-cta"]:not([hidden]), #regions [data-role="region-change"]:not([hidden])',
  );
  if (trigger) trigger.click();
}

// ---------- Рендер секции ----------

function render(appState) {
  if (typeof document === 'undefined') return;
  const root = document.querySelector('#overview');
  if (!root) return;
  const { lang } = appState;
  const $ = (sel) => root.querySelector(sel);

  if (!root.dataset.heroBound) {
    root.dataset.heroBound = '1';
    $('[data-role="region-change"]')?.addEventListener('click', openPickerFromHero);
    $('[data-role="region-cta"]')?.addEventListener('click', openPickerFromHero);
  }
  // Фоновое видео hero: идемпотентная привязка (root.dataset.heroMediaBound).
  initHeroMedia(root);

  // R14/R59.1: неделя без публикации (insufficient) — числа и даты hero берутся
  // из последнего валидного снапшота (баннер «Historical snapshot» — states.js);
  // качество данных (q) и пометка «Предварительная оценка» — просматриваемой недели.
  const snapshot = visibleSnapshotOf(appState);
  const viewed = appState.snapshot;

  // Глобальный индекс + статус + Δ + шкала + обе даты.
  const g = snapshot?.global;
  const gDelta = $('[data-role="global-delta"]');
  const tick = $('[data-role="global-scale-tick"]');
  if (g) {
    $('[data-role="global-index"]').textContent = String(g.index);
    setStatus($('[data-role="global-status"]'), g.index, lang, false);
    setDelta(gDelta, g.delta);
    gDelta.hidden = false;
    if (tick) tick.style.left = `${Math.max(0, Math.min(100, Number(g.index) || 0))}%`;
  } else {
    // Нет глобальных данных: показываем состояние явно, без прошлых чисел (§7).
    $('[data-role="global-index"]').textContent = '—';
    $('[data-role="global-status"]').textContent = t(lang, 'state.unavailable');
    gDelta.hidden = true;
    if (tick) tick.style.left = '0%';
  }
  // Пометка «Предварительная оценка» (R61) — качество просматриваемой недели.
  const prelim = $('[data-role="preliminary-note"]');
  if (prelim) {
    const show = needsPreliminaryNote(viewed);
    prelim.hidden = !show;
    if (show) prelim.textContent = t(lang, 'hero.preliminary');
  }

  if (snapshot?.published) $('[data-role="meta-published"]').textContent = date(lang, snapshot.published);
  if (snapshot?.through) $('[data-role="meta-through"]').textContent = date(lang, snapshot.through);

  // Персональная карточка региона (живые данные) или CTA в секцию «Регионы».
  const card = $('[data-role="region-card"]');
  const cta = $('[data-role="region-cta"]');
  const regId = appState.region;
  const weekSet = region.regionForTaxonomy(viewed?.regions_taxonomy);
  const inWeek = !!regId && weekSet.some((r) => r.id === regId);
  const emptyHint = $('[data-role="region-empty-hint"]');
  if (!inWeek) {
    card.hidden = true;
    cta.hidden = false;
    if (emptyHint) emptyHint.hidden = false;
  } else {
    card.hidden = false;
    cta.hidden = true;
    if (emptyHint) emptyHint.hidden = true;
    const reg = region.get(regId);
    const chosen = getChosenPlace();
    $('[data-role="region-city"]').textContent = displayedPlace(reg, chosen, lang);
    $('[data-role="region-name"]').textContent = reg.name[lang];
    const stats = $('[data-role="region-stats"]');
    const rdata = snapshot?.regions?.[regId];
    if (rdata) {
      stats.hidden = false;
      $('[data-role="region-unavailable"]').hidden = true;
      $('[data-role="region-index"]').textContent = String(rdata.index);
      setStatus($('[data-role="region-status"]'), rdata.index, lang, true);
      // R02: слепой регион — Δ не подаётся как региональная, вместо неё пометка.
      const rDelta = $('[data-role="region-delta"]');
      const bgNote = $('[data-role="region-background"]');
      if (isBackgroundRegion(rdata)) {
        rDelta.hidden = true;
        bgNote.hidden = false;
        bgNote.textContent = t(lang, 'region.background');
      } else {
        bgNote.hidden = true;
        rDelta.hidden = false;
        setDelta(rDelta, rdata.delta);
      }
      card.style.setProperty('--region-tone', `var(${risk.tone(risk.status(rdata.index))})`);
    } else {
      // Региональный снапшот недоступен: глобальный жив, карточка — fallback (R56.1).
      stats.hidden = true;
      const un = $('[data-role="region-unavailable"]');
      un.hidden = false;
      un.textContent = t(lang, 'region.unavailable');
      card.style.setProperty('--region-tone', 'var(--text-muted)');
    }
    $('[data-role="region-note"]').hidden = !chosen;
  }

  // Баннер аналитики — только после ответа на региональное согласие (два toast
  // не наслаиваются), один раз за сессию; внутри — свои ворота (настроен ли счётчик).
  maybeShowBanner({
    lang,
    regionAnswered: region.consent.status().status !== null,
  });
}

exports["formatDelta"] = formatDelta;
exports["deltaArrow"] = deltaArrow;
exports["isBackgroundRegion"] = isBackgroundRegion;
exports["displayedPlace"] = displayedPlace;
exports["refineRegionFromCoords"] = refineRegionFromCoords;
exports["render"] = render;
return exports;
}]);
factories.push(["js/sections/precursor.js", function (exports) {
const { t } = __ci_require("js/i18n.js");
const { el } = __ci_require("js/ui.js");
const { PRECURSOR_SUBGROUPS } = __ci_require("js/data.js");
// js/sections/precursor.js — блок «Косвенные предвестники (Д9)» между hero и
// витриной доверия (§4.3.6 METHODOLOGY, ADR 0047): доля сигналов Д9 без потолка
// §4.3.5, число сигналящих подгрупп и честные оговорки — «не сравнимо с
// индексом» и «не подтверждено прямыми наблюдениями». Блок неинтерактивен и не
// попадает в тон риска: числа берутся из уже загруженного снапшота недели,
// ничего не пересчитывается. Неделя без поля precursor, неопубликованная неделя
// или битая форма поля — блока нет вовсе (R10). Чистый шов precursorFacts.


// Число подгрупп Д9 (§4.3.8: иерархическая агрегация по восьми подгруппам).
// Единственный источник числа — js/data.js (контракт снапшота); отсюда его
// берут проверка формы и подпись «из N». Паритет с engine.D9_SUBGROUPS пинит
// tests/precursor-ui.test.js.

// precursorFacts(snapshot) → { value, signaling, total } | null. null — если
// снапшота/глобального индекса нет, неделя не published (R11.1), поля нет или
// форма поля битая (R12.1): блок молчит, страница не падает. Стиль проверки —
// как validCoverage в js/sections/trust.js: отказ без исключений.
function precursorFacts(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') return null;
  if (snapshot.dataState !== 'published') return null;
  if (snapshot.global == null) return null;

  const p = snapshot.precursor;
  if (!p || typeof p !== 'object' || Array.isArray(p)) return null;

  const ok =
    Number.isInteger(p.value) && p.value >= 0 && p.value <= 100 &&
    Number.isInteger(p.signalingSubgroups) &&
    p.signalingSubgroups >= 0 &&
    p.signalingSubgroups <= PRECURSOR_SUBGROUPS;
  if (!ok) return null;

  return {
    value: p.value,
    signaling: p.signalingSubgroups,
    total: PRECURSOR_SUBGROUPS,
  };
}

// Пометка «сигналов нет» — только когда нет ни значения, ни сигналящих
// подгрупп (R10): при signaling = 0 и ненулевом значении пометки нет.
function showsNoSignals(facts) {
  if (!facts) return false;
  return facts.value === 0 && facts.signaling === 0;
}

function render(appState) {
  if (typeof document === 'undefined') return;
  const host = document.querySelector('[data-section="precursor"]');
  if (!host) return;

  // Секция целиком скрыта, пока нет валидных фактов: пустой заголовок без
  // данных читался бы как сбой (R10).
  const section =
    typeof host.closest === 'function' ? host.closest('.precursor-section') : null;

  host.textContent = '';
  const facts = precursorFacts(appState?.snapshot);
  if (section) section.hidden = !facts;
  if (!facts) return;

  const lang = appState?.lang ?? 'ru';

  const row = el('div', 'precursor-row');
  row.appendChild(el('p', 'precursor-note', t(lang, 'precursor.intro')));
  row.appendChild(el('div', 'precursor-value', t(lang, 'precursor.value', { value: facts.value })));
  row.appendChild(el('p', 'precursor-note',
    t(lang, 'precursor.signals', { n: facts.signaling, total: PRECURSOR_SUBGROUPS })));
  if (showsNoSignals(facts)) {
    row.appendChild(el('p', 'precursor-note', t(lang, 'precursor.none')));
  }
  row.appendChild(el('p', 'precursor-note', t(lang, 'precursor.note')));
  row.appendChild(el('p', 'precursor-note', t(lang, 'precursor.disclaimer')));

  host.appendChild(row);
}

exports["PRECURSOR_SUBGROUPS"] = PRECURSOR_SUBGROUPS;
exports["precursorFacts"] = precursorFacts;
exports["showsNoSignals"] = showsNoSignals;
exports["render"] = render;
return exports;
}]);
factories.push(["js/sections/trust.js", function (exports) {
const { t } = __ci_require("js/i18n.js");
const region = __ci_require("js/region.js");
const { CRITERIA_LIST } = __ci_require("js/criteria.js");
// Секция «Витрина доверия» (регистрируется в js/render.js как 'trust'):
// компактная строка-факт сразу под hero — 46 критериев · N источников ·
// M независимых кластеров · S слепой регион · методология X.Y. Клик раскрывает
// честные детали: распределение источников по кластерам, долю гос/госфинансируемых
// СМИ (нейтрально), число непокрытых критериев и — только при заметном значении —
// строку чувствительности индекса. Числа берутся из уже загруженного снапшота
// недели (calc/ не читается, ничего не пересчитывается); единственное, что сайт
// добавляет своего, — общее число критериев из статического js/criteria.js.
// Чистый шов trustFacts(snapshot) — без DOM, тестируется.


// Порог показа строки чувствительности, п.п. — равен PARAMS.sensitivityThreshold
// (calc/params.js); сайт не читает calc/, константа зашита с комментарием
// (как в js/sections/states.js).
const TRUST_SENSITIVITY_THRESHOLD = 5;

// trustFacts(snapshot) → объект | null. null — если снапшота или глобального
// индекса нет (недоступный/insufficient снапшот → секция пуста).
// Критериев — статический список (сайт его знает); источники/кластеры/слепые
// регионы/методология — из снапшота; coverage — из snapshot.coverageCriteria
// (нет/битая форма → null); sensitivity — из snapshot.sensitivity.
function trustFacts(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') return null;
  if (snapshot.global == null) return null;

  const sources = Array.isArray(snapshot.sources) ? snapshot.sources : [];

  const counts = new Map();
  for (const s of sources) {
    const id = s && typeof s.cluster_id === 'string' ? s.cluster_id : null;
    if (!id) continue;
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const clusterCounts = [...counts.entries()].sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]));

  const affiliatedCount = sources.filter((s) => s && s.state_affiliated === true).length;

  // R05i.1: сколько источников подкреплено хотя бы одной цитатой (R05i).
  const quotedCount = sources.filter(
    (s) => s && Array.isArray(s.quotes) && s.quotes.length > 0
  ).length;

  const set = region.regionForTaxonomy(snapshot.regions_taxonomy);
  const regions = snapshot.regions && typeof snapshot.regions === 'object' ? snapshot.regions : {};
  const blindRegions = set.filter((r) => regions[r.id]?.background === true).length;

  const coverage = validCoverage(snapshot.coverageCriteria);
  const sensitivity =
    typeof snapshot.sensitivity === 'number' && Number.isFinite(snapshot.sensitivity)
      ? snapshot.sensitivity
      : null;
  const methodology =
    typeof snapshot.methodology === 'string' && snapshot.methodology !== ''
      ? snapshot.methodology
      : null;

  return {
    criteriaTotal: CRITERIA_LIST.length,
    sources: sources.length,
    clusters: clusterCounts.length,
    blindRegions,
    methodology,
    coverage,
    // ADR 0045: непокрытые id по драйверам — только когда снапшот несёт
    // coverageCriteria.uncovered (forward-only; иначе «н/д»).
    uncoveredByDriver: coverage?.uncovered ? groupUncovered(coverage.uncovered) : null,
    sensitivity,
    clusterCounts,
    affiliated: { count: affiliatedCount, total: sources.length },
    quoted: { count: quotedCount, total: sources.length },
    // R05i: список для блока «Источники с цитатами» (пустой → блок не рисуется).
    quotedSources: quotedSources(snapshot),
  };
}

// Группировка непокрытых id по драйверам в порядке статического списка:
// [{driver, total, ids}]. Драйверы без дыр в результат не попадают.
function groupUncovered(uncovered) {
  const byId = new Set(uncovered);
  const groups = new Map();
  for (const c of CRITERIA_LIST) {
    let g = groups.get(c.driver);
    if (!g) {
      g = { driver: c.driver, total: 0, ids: [] };
      groups.set(c.driver, g);
    }
    g.total += 1;
    if (byId.has(c.id)) g.ids.push(c.id);
  }
  return [...groups.values()].filter((g) => g.ids.length > 0);
}

// coverageCriteria валиден только как { covered:int >= 0, total:int > 0,
// covered <= total, uncovered?: string[] }; иначе (нет поля, битая форма) —
// null → «н/д». Битый uncovered счётчики покрытия не роняет — он игнорируется.
function validCoverage(cc) {
  if (!cc || typeof cc !== 'object' || Array.isArray(cc)) return null;
  const ok =
    Number.isInteger(cc.covered) && cc.covered >= 0 &&
    Number.isInteger(cc.total) && cc.total > 0 &&
    cc.covered <= cc.total;
  if (!ok) return null;
  const uncoveredOk =
    Array.isArray(cc.uncovered) &&
    cc.uncovered.every((id) => typeof id === 'string' && id !== '');
  return {
    covered: cc.covered,
    total: cc.total,
    ...(uncoveredOk ? { uncovered: cc.uncovered } : {}),
  };
}

// R05i: источники, подкреплённые хотя бы одной цитатой, — список для раскрытия
// витрины. Не зависит от того, попал ли источник в драйвер или регион: у недели
// 09-27 URL цитат не совпадают с источниками драйверов, и аккордеон их не видит.
// Порядок — по числу цитат (больше — выше), затем по домену и url; пустой
// результат означает «блока нет» (buildDetails его не рисует).
function quotedSources(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') return [];
  const sources = Array.isArray(snapshot.sources) ? snapshot.sources : [];
  const out = [];
  for (const s of sources) {
    if (!s || !Array.isArray(s.quotes)) continue;
    const quotes = s.quotes
      .filter((q) => q && typeof q.text === 'string' && q.text.trim() !== '')
      .map((q) => ({
        criterion: typeof q.criterion === 'string' ? q.criterion : '',
        text: q.text,
      }));
    if (quotes.length === 0) continue;
    out.push({
      title: sourceTitle(s.title),
      url: typeof s.url === 'string' ? s.url : '',
      quotes,
      // Служебное поле только для сортировки; наружу не показывается.
      domain: sourceDomain(s),
    });
  }
  out.sort(
    (a, b) =>
      (b.quotes.length - a.quotes.length) ||
      a.domain.localeCompare(b.domain) ||
      a.url.localeCompare(b.url)
  );
  // domain — только ключ сортировки, в публичной форме ({title, url, quotes}) его нет.
  return out.map((s) => ({ title: s.title, url: s.url, quotes: s.quotes }));
}

function sourceDomain(s) {
  if (typeof s.domain === 'string' && s.domain !== '') return s.domain;
  const url = typeof s.url === 'string' ? s.url : '';
  return url.replace(/^[a-z]+:\/\//i, '').split('/')[0];
}

// title{ru,en} по контракту js/data.js; строковая форма — только для терпимости
// к синтетике, в снапшотах её нет.
function sourceTitle(title) {
  if (title && typeof title === 'object' && !Array.isArray(title)) {
    return {
      ru: typeof title.ru === 'string' ? title.ru : '',
      en: typeof title.en === 'string' ? title.en : '',
    };
  }
  return { ru: typeof title === 'string' ? title : '', en: '' };
}

// ---------- DOM ----------

const DETAILS_ID = 'trust-details';

// Название кластера происхождения (A–F, provenance-matrix): перевод по id;
// неизвестный id показываем как есть, не роняем строку.
function clusterLabel(lang, id) {
  const key = `trust.cluster.${id}`;
  const label = t(lang, key);
  return label === key ? id : label;
}

// Название источника по языку страницы (title{ru,en}); пустое — '' (вызывающий
// подставит url). Отдельная функция, чтобы buildDetails не знал формы title.
function sourceTitleFor(lang, title) {
  if (!title || typeof title !== 'object') return '';
  return title[lang] || title.ru || title.en || '';
}

function factsLine(lang, facts) {
  return [
    t(lang, 'trust.fact.criteria', { n: facts.criteriaTotal }),
    t(lang, 'trust.fact.sources', { n: facts.sources }),
    t(lang, 'trust.fact.clusters', { n: facts.clusters }),
    t(lang, 'trust.fact.blind', { n: facts.blindRegions }),
    facts.methodology ? t(lang, 'trust.fact.methodology', { version: facts.methodology }) : t(lang, 'trust.na'),
  ].join(' · ');
}

// Решение о показе строки чувствительности — чистый шов без DOM (R08):
// true только при числовом значении не ниже порога; null/отсутствие → false.
function showSensitivity(sensitivity) {
  return (
    typeof sensitivity === 'number' &&
    Number.isFinite(sensitivity) &&
    sensitivity >= TRUST_SENSITIVITY_THRESHOLD
  );
}

function buildDetails(lang, facts) {
  const wrap = document.createElement('div');
  wrap.className = 'trust-details-body';
  wrap.id = DETAILS_ID;

  const clusterHead = document.createElement('h3');
  clusterHead.className = 'trust-details-title';
  clusterHead.textContent = t(lang, 'trust.details.clusters');
  wrap.appendChild(clusterHead);

  const list = document.createElement('ul');
  list.className = 'trust-clusters';
  for (const [id, count] of facts.clusterCounts) {
    const li = document.createElement('li');
    // NBSP перед числом: счётчик не сиротой на второй строке, если метка
    // не влезает в колонку сетки — переносится целиком.
    li.textContent = `${clusterLabel(lang, id)}:\u00A0${count}`;
    list.appendChild(li);
  }
  wrap.appendChild(list);

  const affiliated = document.createElement('p');
  affiliated.className = 'trust-affiliated';
  affiliated.textContent = t(lang, 'trust.details.affiliated', {
    count: facts.affiliated.count,
    total: facts.affiliated.total,
  });
  wrap.appendChild(affiliated);

  // R05i.1: строка «С цитатой: N из M» — раскрытие витрины, не основная строка.
  const quoted = document.createElement('p');
  quoted.className = 'trust-quoted';
  quoted.textContent = t(lang, 'trust.details.quotes', {
    n: facts.quoted.count,
    total: facts.quoted.total,
  });
  wrap.appendChild(quoted);

  // R05i: «Источники с цитатами» — название источника по языку, под ним каждая
  // цитата с подписью и id критерия. Блока нет, если цитат нет ни у одного.
  const quotedList = facts.quotedSources ?? [];
  if (quotedList.length > 0) {
    const quotedHead = document.createElement('h3');
    quotedHead.className = 'trust-details-title trust-quoted-title';
    quotedHead.textContent = t(lang, 'trust.details.quotedSources');
    wrap.appendChild(quotedHead);

    const sourcesList = document.createElement('ul');
    sourcesList.className = 'trust-quoted-sources';
    for (const src of quotedList) {
      const item = document.createElement('li');
      item.className = 'trust-quoted-source';

      const name = document.createElement('p');
      name.className = 'trust-quoted-source-title';
      // Название — по языку страницы; пустое название → url, а не пустая строка.
      name.textContent = sourceTitleFor(lang, src.title) || src.url;
      item.appendChild(name);

      const quotes = document.createElement('ul');
      quotes.className = 'trust-quote-list';
      for (const q of src.quotes) {
        const quote = document.createElement('li');
        quote.className = 'trust-quote';

        const label = document.createElement('p');
        label.className = 'trust-quote-label';
        // Подпись «Цитата» из словаря, id критерия — рядом, mono-стилем.
        label.textContent = q.criterion
          ? `${t(lang, 'sources.quote.label')} · ${q.criterion}`
          : t(lang, 'sources.quote.label');
        quote.appendChild(label);

        const text = document.createElement('blockquote');
        text.className = 'trust-quote-text';
        text.textContent = q.text;
        quote.appendChild(text);

        quotes.appendChild(quote);
      }
      item.appendChild(quotes);
      sourcesList.appendChild(item);
    }
    wrap.appendChild(sourcesList);
  }

  const coverage = document.createElement('p');
  coverage.className = 'trust-coverage';
  if (facts.coverage) {
    coverage.textContent = t(lang, 'trust.details.coverage', {
      n: facts.coverage.total - facts.coverage.covered,
    });
  } else {
    coverage.textContent = t(lang, 'trust.details.coverage.na');
  }
  wrap.appendChild(coverage);

  // ADR 0045: где именно дыры — сводка по драйверам с id. Поля нет (старые
  // недели) → блок не рисуется, выше остаётся честное «н/д» или счётчик.
  if (facts.coverage?.uncovered) {
    const uncoveredHead = document.createElement('h3');
    uncoveredHead.className = 'trust-details-title trust-uncovered-title';
    uncoveredHead.textContent = t(lang, 'trust.details.coverage.drivers');
    wrap.appendChild(uncoveredHead);

    const uncoveredList = document.createElement('ul');
    uncoveredList.className = 'trust-uncovered';
    if (facts.uncoveredByDriver.length === 0) {
      const li = document.createElement('li');
      li.textContent = t(lang, 'trust.details.coverage.all');
      uncoveredList.appendChild(li);
    } else {
      for (const g of facts.uncoveredByDriver) {
        const li = document.createElement('li');
        li.textContent = t(lang, 'trust.details.coverage.driver', {
          title: t(lang, `method.criteria.driver.${g.driver.toLowerCase()}`),
          n: g.ids.length,
          total: g.total,
          ids: g.ids.join(', '),
        });
        uncoveredList.appendChild(li);
      }
    }
    wrap.appendChild(uncoveredList);
  }

  // ADR 0045: число чувствительности — всегда (0 честно, отсутствие поля «н/д»);
  // порог 5 управляет только предупреждением ниже.
  const sensitivity = document.createElement('p');
  sensitivity.className = 'trust-sensitivity';
  sensitivity.textContent =
    typeof facts.sensitivity === 'number'
      ? t(lang, 'trust.details.sensitivity', { delta: facts.sensitivity })
      : t(lang, 'trust.details.sensitivity.na');
  wrap.appendChild(sensitivity);

  // Строка-предупреждение — только при заметном значении (≥ порога).
  if (showSensitivity(facts.sensitivity)) {
    const sensitive = document.createElement('p');
    sensitive.className = 'trust-sensitive';
    sensitive.textContent = t(lang, 'trust.details.sensitive', { delta: facts.sensitivity });
    wrap.appendChild(sensitive);
  }

  return wrap;
}

function render(appState) {
  if (typeof document === 'undefined') return;
  const host = document.querySelector('[data-section="trust"]');
  if (!host) return;

  host.textContent = '';
  const facts = trustFacts(appState?.snapshot);
  if (!facts) return; // пустой/недоступный снапшот → секция пуста, без исключений

  const lang = appState.lang ?? 'ru';
  const panel = document.createElement('div');
  panel.className = 'trust-panel';

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'trust-row';
  toggle.dataset.role = 'trust-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', DETAILS_ID);
  toggle.textContent = factsLine(lang, facts);

  const details = buildDetails(lang, facts);
  details.hidden = true;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    details.hidden = expanded;
  });

  panel.append(toggle, details);
  host.appendChild(panel);
}

exports["TRUST_SENSITIVITY_THRESHOLD"] = TRUST_SENSITIVITY_THRESHOLD;
exports["trustFacts"] = trustFacts;
exports["quotedSources"] = quotedSources;
exports["factsLine"] = factsLine;
exports["showSensitivity"] = showSensitivity;
exports["render"] = render;
return exports;
}]);
factories.push(["js/sections/contribution.js", function (exports) {
const { t } = __ci_require("js/i18n.js");
const { el } = __ci_require("js/ui.js");
// js/sections/contribution.js — «Почему индекс изменился» (ADR 0062): водопад
// «прошлая неделя → вклады драйверов → эта неделя», разложение опубликованного
// индекса по девяти драйверам с top-3 критериями и блок «что бы изменило
// оценку». Источник — data/analysis.js (window.CI_ANALYSIS), зеркало
// data/public/*: сайт по конвенции не грузит публичный слой.
//
// Ничего не пересчитывается: числа приходят готовыми. Нет недели в зеркале
// (демо-история 1.0, архив без входа) — секция скрыта целиком, а не показывает
// нули. Чистые швы без DOM: analysisFor, waterfallRows, levelRows, whatRows,
// barWidth, formatPp.


// Пункты индекса: «+5.7», «−7.2», «0». Минус — типографский (U+2212), как в
// остальных подписях изменений; дробная часть — не больше одной.
function formatPp(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—';
  const text = Math.abs(value).toFixed(1).replace(/\.0$/, '');
  if (value > 0) return `+${text}`;
  if (value < 0) return `−${text}`;
  return '0';
}

// Подпись драйвера для узкой колонки водопада: модельный id D1…D9 → «Д1»…«Д9».
// Полное название («Д1. Военная активность») остаётся в таблице разложения.
function driverLabel(id) {
  return /^D[1-9]$/.test(id) ? `Д${id.slice(1)}` : id;
}

// analysisFor(store, week) → {drivers, waterfall, what} | null. store — форма
// window.CI_ANALYSIS ({weeks: {<неделя>: {...}}}). Битая/отсутствующая запись
// даёт null: секция молчит, страница не падает.
function analysisFor(store, week) {
  if (!store || typeof store !== 'object' || !store.weeks || typeof week !== 'string') {
    return null;
  }
  const raw = store.weeks[week];
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const drivers = Array.isArray(raw.driver_breakdown)
    ? raw.driver_breakdown.filter((d) => d && typeof d === 'object')
    : [];
  const waterfall = raw.waterfall && Array.isArray(raw.waterfall.steps)
    ? raw.waterfall
    : null;
  const what = raw.what_would_change && Array.isArray(raw.what_would_change.criteria)
    ? raw.what_would_change
    : null;
  if (!drivers.length && !waterfall) return null;
  return { drivers, waterfall, what };
}

// waterfallRows(waterfall, drivers) — шаги в порядке модели + остаток механики.
// Нулевые шаги остаются: «драйвер не изменился» — полезный факт, а не пропуск.
// Подпись — название драйвера из driver_breakdown (журналисту «Д1» мало);
// без него — короткая подпись «Д1».
function waterfallRows(waterfall, drivers) {
  if (!waterfall || !Array.isArray(waterfall.steps)) return null;
  const names = new Map();
  for (const d of Array.isArray(drivers) ? drivers : []) {
    if (d && typeof d.id === 'string' && d.name && typeof d.name.ru === 'string') {
      names.set(d.id, d.name.ru);
    }
  }
  const rows = waterfall.steps
    .filter((s) => s && typeof s.driver === 'string'
      && typeof s.contribution_pp === 'number' && Number.isFinite(s.contribution_pp))
    .map((s) => ({
      id: s.driver,
      label: names.get(s.driver) || driverLabel(s.driver),
      pp: s.contribution_pp,
    }));
  return {
    from: waterfall.from && typeof waterfall.from.index === 'number' ? waterfall.from : null,
    to: waterfall.to && typeof waterfall.to.index === 'number' ? waterfall.to : null,
    rows,
    residual: typeof waterfall.residual_pp === 'number' ? waterfall.residual_pp : null,
  };
}

// levelRows(drivers) — разложение опубликованного индекса: вклад драйвера и
// id top-критериев (названия критериев не дублируются — они уже в снапшоте
// и в секции «Методология»).
function levelRows(drivers) {
  return (Array.isArray(drivers) ? drivers : [])
    .filter((d) => d && typeof d.id === 'string' && typeof d.contribution_pp === 'number')
    .map((d) => ({
      id: d.id,
      name: d.name && typeof d.name.ru === 'string' ? d.name.ru : d.id,
      pp: d.contribution_pp,
      top: (Array.isArray(d.top_criteria) ? d.top_criteria : [])
        .map((c) => (c && typeof c.id === 'string'
          ? { id: c.id, name: c.name && typeof c.name.ru === 'string' ? c.name.ru : c.id }
          : null))
        .filter(Boolean),
    }));
}

// whatRows(what) — «что бы изменило оценку»: пороги и до трёх критериев.
function whatRows(what) {
  if (!what || !Array.isArray(what.criteria)) return null;
  const threshold = (v) => (v && typeof v.index === 'number'
    ? { state: typeof v.state === 'string' ? v.state : null, index: v.index, gap: v.gap_pp }
    : null);
  return {
    state: typeof what.state === 'string' ? what.state : null,
    down: threshold(what.thresholds && what.thresholds.down),
    up: threshold(what.thresholds && what.thresholds.up),
    criteria: what.criteria
      .filter((c) => c && typeof c.id === 'string')
      .map((c) => ({
        id: c.id,
        name: c.name && typeof c.name.ru === 'string' ? c.name.ru : c.id,
        pp: c.impact_pp,
        effect: c.effect === 'up' ? 'up' : 'down',
        crosses: c.crosses_state === true,
        breaks: c.breaks_driver === true,
      })),
  };
}

// barWidth(pp, maxAbs) — ширина полосы в процентах, минимум 2 % для ненулевого
// вклада (иначе «+0.2» рисуется пустотой).
function barWidth(pp, maxAbs) {
  if (typeof pp !== 'number' || !(maxAbs > 0)) return 0;
  if (pp === 0) return 0;
  return Math.max(2, Math.round((Math.abs(pp) / maxAbs) * 100));
}

function bar(pp, maxAbs) {
  const node = el('span', 'contribution-bar');
  node.setAttribute('aria-hidden', 'true');
  node.style.width = `${barWidth(pp, maxAbs)}%`;
  node.classList.add(pp < 0 ? 'contribution-bar--down' : 'contribution-bar--up');
  return node;
}

function renderWaterfall(model, lang) {
  const wrap = el('div', 'contribution-waterfall');
  const maxAbs = Math.max(0.1, ...model.rows.map((r) => Math.abs(r.pp)),
    model.residual === null ? 0 : Math.abs(model.residual));

  if (model.from && model.to) {
    const delta = model.to.index - model.from.index;
    wrap.appendChild(el('p', 'contribution-lead', delta === 0
      ? t(lang, 'contribution.summary.flat', { value: model.to.index })
      : t(lang, 'contribution.summary', {
        from: model.from.index,
        to: model.to.index,
        delta: formatPp(delta),
      })));
  }

  const list = el('ul', 'contribution-steps');
  for (const row of model.rows) {
    const item = el('li', 'contribution-step');
    item.appendChild(el('span', 'contribution-step-label', row.label));
    item.appendChild(el('span', 'contribution-step-value', formatPp(row.pp)));
    item.appendChild(bar(row.pp, maxAbs));
    list.appendChild(item);
  }
  if (model.residual !== null) {
    const item = el('li', 'contribution-step contribution-step--residual');
    item.appendChild(el('span', 'contribution-step-label', t(lang, 'contribution.residual')));
    item.appendChild(el('span', 'contribution-step-value', formatPp(model.residual)));
    item.appendChild(bar(model.residual, maxAbs));
    list.appendChild(item);
  }
  wrap.appendChild(list);

  if (model.to) {
    wrap.appendChild(el('p', 'contribution-total',
      t(lang, 'contribution.total', { value: model.to.index })));
  }
  return wrap;
}

function renderBreakdown(rows, index, lang) {
  if (!rows.length) return null;
  const details = el('details', 'contribution-breakdown');
  details.appendChild(el('summary', 'contribution-summary-toggle',
    t(lang, 'contribution.breakdown')));
  if (typeof index === 'number') {
    details.appendChild(el('p', 'contribution-note',
      t(lang, 'contribution.breakdown.note', { index })));
  }

  const table = el('table', 'contribution-table');
  const caption = el('caption', 'sr-only', t(lang, 'contribution.table.caption'));
  table.appendChild(caption);
  const head = el('tr');
  head.appendChild(el('th', null, t(lang, 'contribution.table.driver')));
  head.appendChild(el('th', null, t(lang, 'contribution.table.points')));
  head.appendChild(el('th', null, t(lang, 'contribution.table.criteria')));
  const thead = el('thead');
  thead.appendChild(head);
  table.appendChild(thead);

  const tbody = el('tbody');
  for (const row of rows) {
    const tr = el('tr');
    tr.appendChild(el('th', null, row.name));
    tr.appendChild(el('td', 'contribution-table-pp', formatPp(row.pp)));
    tr.appendChild(el('td', null, row.top.length
      ? row.top.map((c) => `${c.id} — ${c.name}`).join('; ')
      : t(lang, 'contribution.criteria.none')));
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  details.appendChild(table);
  return details;
}

function renderWhat(model, lang) {
  if (!model) return null;
  const wrap = el('div', 'contribution-what');
  wrap.appendChild(el('h3', 'contribution-what-title', t(lang, 'contribution.what.title')));

  const thresholds = [];
  const gapText = (gap) => (typeof gap === 'number' && Number.isFinite(gap)
    ? String(Math.abs(gap)) : '—');
  if (model.down) thresholds.push(t(lang, 'contribution.what.down', {
    index: model.down.index,
    state: model.down.state ? t(lang, `status.${model.down.state}`) : '—',
    gap: gapText(model.down.gap),
  }));
  if (model.up) thresholds.push(t(lang, 'contribution.what.up', {
    index: model.up.index,
    state: model.up.state ? t(lang, `status.${model.up.state}`) : '—',
    gap: gapText(model.up.gap),
  }));
  for (const line of thresholds) {
    wrap.appendChild(el('p', 'contribution-note', line));
  }

  const list = el('ul', 'contribution-what-list');
  for (const c of model.criteria) {
    const tail = c.crosses ? t(lang, 'contribution.what.crosses') : '';
    const breaks = c.breaks ? t(lang, 'contribution.what.breaks') : '';
    list.appendChild(el('li', 'contribution-what-item',
      t(lang, 'contribution.what.item', {
        id: c.id,
        name: c.name,
        impact: formatPp(c.pp),
        tail: `${tail}${breaks}`,
      })));
  }
  wrap.appendChild(list);
  wrap.appendChild(el('p', 'contribution-note', t(lang, 'contribution.what.note')));
  return wrap;
}

function render(appState) {
  if (typeof document === 'undefined') return;
  const host = document.querySelector('[data-section="contribution"]');
  if (!host) return;
  const section = typeof host.closest === 'function'
    ? host.closest('.contribution-section')
    : null;

  host.textContent = '';
  const store = typeof window !== 'undefined' ? window.CI_ANALYSIS : null;
  const data = analysisFor(store, appState?.week);
  if (section) section.hidden = !data;
  if (!data) return;

  const lang = appState?.lang ?? 'ru';
  const waterfall = waterfallRows(data.waterfall, data.drivers);
  if (waterfall) host.appendChild(renderWaterfall(waterfall, lang));

  const index = waterfall && waterfall.to
    ? waterfall.to.index
    : (appState?.snapshot?.global?.index ?? null);
  const breakdown = renderBreakdown(levelRows(data.drivers), index, lang);
  if (breakdown) host.appendChild(breakdown);

  const what = renderWhat(whatRows(data.what), lang);
  if (what) host.appendChild(what);
}

exports["formatPp"] = formatPp;
exports["driverLabel"] = driverLabel;
exports["analysisFor"] = analysisFor;
exports["waterfallRows"] = waterfallRows;
exports["levelRows"] = levelRows;
exports["whatRows"] = whatRows;
exports["barWidth"] = barWidth;
exports["render"] = render;
return exports;
}]);
factories.push(["js/sections/drivers.js", function (exports) {
const { t, date } = __ci_require("js/i18n.js");
const { el } = __ci_require("js/ui.js");
// Секция «Что изменилось» (регистрируется как 'drivers'): три драйвера недели
// по цепочке Наблюдение → Почему это важно → Уверенность → Источники (§4.3)
// + дополнительные измерения риска без процентов (R41, §4.5).
// Чистые швы (sourcesLabel, visibleSources, resolveMeasures, sortSources,
// sourcesOpenState, rememberSourcesOpen) — без DOM, тестируются.


const LEVELS = ['high', 'medium', 'low'];

// R56: порядок типа при сортировке источников: primary выше OSINT выше secondary.
const TYPE_RANK = { primary: 0, OSINT: 1, secondary: 2 };

// Единая сортировка источников (R56): тип → дата (новые выше) → домен (азбучно).
// Легаси-записи демо-недель без source_type сортируются как secondary. Возвращает
// новый массив — вход не мутируется (аккордеон держит исходный порядок данных).
function sortSources(sources) {
  const list = Array.isArray(sources) ? sources : [];
  const rank = (s) => TYPE_RANK[s?.source_type] ?? TYPE_RANK.secondary;
  const dateOf = (s) => s?.publication_date ?? s?.date ?? '';
  return list.slice().sort((a, b) =>
    rank(a) - rank(b) ||
    dateOf(b).localeCompare(dateOf(a)) ||
    String(a?.domain ?? '').localeCompare(String(b?.domain ?? '')) ||
    String(a?.url ?? '').localeCompare(String(b?.url ?? ''))
  );
}

// R57: разворот аккордеона источников — только sessionStorage, живёт ≤ 30 минут;
// новая сессия и истёкшая метка → свёрнут. Чистые швы с подменой хранилища/времени.
const SOURCES_OPEN_KEY = 'cassandra.sources.open';
const SOURCES_OPEN_TTL_MS = 30 * 60 * 1000;

function sourcesOpenState(storage, now = Date.now(), key = SOURCES_OPEN_KEY, ttl = SOURCES_OPEN_TTL_MS) {
  try {
    const raw = storage?.getItem?.(key);
    if (!raw) return false;
    const at = Number(JSON.parse(raw)?.at);
    if (!Number.isFinite(at)) return false;
    return now - at <= ttl;
  } catch {
    return false;
  }
}

function rememberSourcesOpen(storage, now = Date.now(), key = SOURCES_OPEN_KEY) {
  try {
    storage?.setItem?.(key, JSON.stringify({ at: now }));
  } catch {
    /* хранилище недоступно — состояние просто не запоминается */
  }
}

function forgetSourcesOpen(storage, key = SOURCES_OPEN_KEY) {
  try {
    storage?.removeItem?.(key);
  } catch {
    /* см. rememberSourcesOpen */
  }
}

// Кнопка аккордеона: «3 источника» / «3 sources» (§4.3.1, ICU-plural §11.2).
// Склонения живут в словаре (sources.word) — целиком ICU-строка, без конкатенации.
function sourcesLabel(lang, n) {
  return t(lang, 'sources.word', { n });
}

// >5 источников: первые 5 + «Показать все источники» (§4.3.1).
function visibleSources(sources, showAll) {
  const list = Array.isArray(sources) ? sources : [];
  if (showAll || list.length <= 5) return { shown: list, remaining: 0 };
  return { shown: list.slice(0, 5), remaining: list.length - 5 };
}

// R41: уровни измерений из снапшота (snapshot.measures), дефолты — демо.
// data/ пока не отдаёт measures: пайплайн добавит поле — код подхватит без правки.
const DEFAULT_MEASURES = { direct: 'high', nuclear: 'low' };

function resolveMeasures(snapshot) {
  const m = snapshot?.measures ?? {};
  const pick = (v) => (LEVELS.includes(v) ? v : null);
  return {
    direct: pick(m.direct) ?? DEFAULT_MEASURES.direct,
    nuclear: pick(m.nuclear) ?? DEFAULT_MEASURES.nuclear,
  };
}

// Краткий пользовательский лейбл карточки (§4.3): короткое имя драйвера,
// отличное от observation. Локализованное поле данных { ru, en }; фолбэк на RU.
function driverLabel(lang, drv) {
  return drv?.label?.[lang] ?? drv?.label?.ru ?? '';
}

// Гендерные уровни: «высокий вклад» / «высокая уверенность» (§11.2).
// Экспортируется — общий компонент уверенности для карточек регионов (таск 05).
function levelLabel(lang, kind, level) {
  return t(lang, `drivers.${kind}.${level}`);
}

// Уверенность драйвера: слово с родом + строка-причина при сниженной уверенности
// (меньше данных / противоречащие сигналы / неполное покрытие — формулирует редактор снапшота).
function confidenceInfo(lang, drv) {
  const note = drv?.confidence !== 'high' ? (drv?.confidenceNote?.[lang] ?? null) : null;
  return { word: levelLabel(lang, 'confidence', drv?.confidence), note };
}

// ---------- Цитаты источников (R05i) ----------

// Цитаты лежат у полной записи источника в snapshot.sources ({criterion, text}),
// а источники драйверов и регионов несут сокращённую схему без id — поэтому
// связываем их по url (спецификация, «Решения по реализации»).
// quoteLookup(snapshot) → Map<url, quotes[]>, только источники с непустым списком.
function quoteLookup(snapshot) {
  const map = new Map();
  const sources = Array.isArray(snapshot?.sources) ? snapshot.sources : [];
  for (const s of sources) {
    const quotes = quotesFor(s);
    if (typeof s?.url === 'string' && quotes.length) map.set(s.url, quotes);
  }
  return map;
}

// quotesFor(source, lookup) → Array<{criterion, text}>; [] — цитат нет.
// Полная запись со своим полем quotes приоритетнее карты (не теряем свежие данные).
function quotesFor(source, lookup) {
  if (source && Array.isArray(source.quotes) && source.quotes.length) {
    return source.quotes.slice();
  }
  const url = source?.url;
  if (!(lookup instanceof Map) || typeof url !== 'string') return [];
  const found = lookup.get(url);
  return Array.isArray(found) ? found.slice() : [];
}

// ---------- DOM ----------

const LEVEL_TONE = {
  high: '--state-very',
  medium: '--state-danger',
  low: '--state-calm',
};

// Иконка типа источника (R56): строго CSS-токены, aria-hidden — рядом текстовая
// метка типа (значения не только цветом/иконкой).
function buildTypeBadge(lang, src) {
  const type = ['primary', 'OSINT', 'secondary'].includes(src?.source_type) ? src.source_type : 'secondary';
  const badge = el('span', `src-type src-type--${type.toLowerCase()}`);
  badge.setAttribute('aria-hidden', 'true');
  badge.title = t(lang, `sources.type.${type}`);
  return { badge, label: t(lang, `sources.type.${type}`) };
}

function buildSourceItem(lang, src, quotes) {
  const li = el('li', 'driver-source');
  const a = el('a', 'driver-source-link');
  a.href = src.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  const { badge, label } = buildTypeBadge(lang, src);
  a.append(badge);
  a.append(el('span', 'driver-source-title', src.title?.[lang] ?? src.title?.ru ?? ''));
  const meta = el('span', 'driver-source-meta');
  meta.append(el('span', 'driver-source-type', label));
  meta.append(el('span', 'driver-source-domain', src.domain ?? ''));
  // Новая схема R55: publication_date; легаси-поле date — фолбэк демо-истории.
  meta.append(el('span', 'driver-source-date', date(lang, src.publication_date ?? src.date, true)));
  a.append(meta);
  li.append(a);

  // R05i: дословная цитата под источником — подпись «Цитата», id критерия, текст.
  // У источника без цитат блок не создаётся вовсе (нет пустой подписи и сдвига).
  for (const q of Array.isArray(quotes) ? quotes : []) {
    if (!q || typeof q.text !== 'string' || q.text === '') continue;
    const block = el('p', 'driver-source-quote');
    block.append(el('span', 'driver-source-quote-label', t(lang, 'sources.quote.label')));
    if (typeof q.criterion === 'string' && q.criterion) {
      block.append(el('span', 'driver-source-quote-criterion', q.criterion));
    }
    block.append(el('span', 'driver-source-quote-text', q.text));
    li.append(block);
  }
  return li;
}

// Аккордеон источников (§4.3.1) — единый builder для драйверов и регионов.
// Возвращает узлы, чтобы вызывающий сам решил, куда их вставить: карточка
// драйвера добавляет в корень, блок региона — в обёртку .region-driver-sources.
// Список отсортирован (R56), разворот по умолчанию свёрнут и живёт в
// sessionStorage ≤ 30 минут (R57).
function buildSourcesAccordion(lang, sources, listId, lookup) {
  const sorted = sortSources(sources);
  const list = el('ul', 'driver-sources');
  list.id = listId;
  const moreBtn = el('button', 'driver-sources-more', t(lang, 'drivers.sources.showAll'));
  moreBtn.type = 'button';
  moreBtn.hidden = true;

  const session = typeof sessionStorage !== 'undefined' ? sessionStorage : null;
  const state = { expanded: sourcesOpenState(session), showAll: false };

  const paint = () => {
    const { shown, remaining } = visibleSources(sorted, state.showAll);
    list.innerHTML = '';
    for (const src of shown) list.append(buildSourceItem(lang, src, quotesFor(src, lookup)));
    // Кнопка «все источники» живёт под раскрытым списком: при свёрнутом
    // аккордеоне не показываем (иначе — висящая кнопка без списка).
    moreBtn.hidden = !state.expanded || (!state.showAll && remaining === 0);
    moreBtn.textContent = state.showAll
      ? t(lang, 'drivers.sources.hideAll')
      : t(lang, 'drivers.sources.showAll');
    list.hidden = !state.expanded;
    toggle.setAttribute('aria-expanded', String(state.expanded));
    // При раскрытии label меняется: «N источников — скрыть» (§4.3.1).
    toggle.querySelector('[data-role="src-count"]').textContent = state.expanded
      ? `${sourcesLabel(lang, sorted.length)} — ${t(lang, 'drivers.sources.hide')}`
      : sourcesLabel(lang, sorted.length);
    toggle.classList.toggle('is-open', state.expanded);
  };

  const toggle = el('button', 'src-toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', listId);
  toggle.title = t(lang, 'sources.sort.tooltip');
  toggle.append(el('span', 'src-toggle-label', ''));
  toggle.querySelector('.src-toggle-label').dataset.role = 'src-count';
  toggle.addEventListener('click', () => {
    state.expanded = !state.expanded;
    if (state.expanded) rememberSourcesOpen(session);
    else forgetSourcesOpen(session);
    paint();
  });
  moreBtn.addEventListener('click', () => {
    state.showAll = !state.showAll;
    paint();
  });

  paint();
  return { toggle, list, moreBtn };
}

function buildDriverCard(lang, drv, index, lookup) {
  const card = el('article', 'driver-card');
  card.dataset.driver = String(index);

  // Карточка начинается с краткого лейбла (§4.3), затем цепочка Наблюдение → …
  card.append(el('h3', 'driver-label', driverLabel(lang, drv)));

  card.append(el('p', 'driver-overline', t(lang, 'drivers.observation')));
  card.append(el('p', 'driver-observation', drv.observation?.[lang] ?? ''));

  card.append(el('p', 'driver-overline', t(lang, 'drivers.why')));
  card.append(el('p', 'driver-why', drv.why?.[lang] ?? ''));

  // Вклад · Уверенность — словами, род согласован (§11.2); значения не только цветом.
  const metaLine = el('p', 'driver-meta');
  const contribution = el('span', 'driver-chip');
  contribution.append(el('span', 'driver-chip-label', `${t(lang, 'drivers.contribution.label')}:`));
  contribution.append(el('span', 'driver-chip-value', levelLabel(lang, 'contribution', drv.contribution)));
  const confidence = el('span', 'driver-chip');
  confidence.append(el('span', 'driver-chip-label', `${t(lang, 'drivers.confidence.label')}:`));
  confidence.append(el('span', 'driver-chip-value', confidenceInfo(lang, drv).word));
  metaLine.append(contribution, el('span', 'driver-meta-sep', '·'), confidence);
  card.append(metaLine);

  // Причина сниженной уверенности — строкой из данных (общий компонент confidenceInfo).
  const conf = confidenceInfo(lang, drv);
  if (conf.note) {
    card.append(el('p', 'driver-confidence-note', conf.note));
  }

  // Аккордеон источников (§4.3.1): кнопка --accent, chevron 90°, aria-expanded/aria-controls.
  const sources = Array.isArray(drv.sources) ? drv.sources : [];
  const acc = buildSourcesAccordion(lang, sources, `driver-${index}-sources`, lookup);
  card.append(acc.toggle, acc.list, acc.moreBtn);
  return card;
}

function buildMeasureRow(lang, key, level, defKey) {
  const row = el('div', 'measure');
  const head = el('button', 'measure-head');
  head.type = 'button';
  head.setAttribute('aria-expanded', 'false');
  head.setAttribute('aria-controls', `measure-${key}`);
  head.setAttribute('aria-label', `${t(lang, `drivers.measures.${key}`)} — ${t(lang, `drivers.measures.level.${level}`)}`);

  const left = el('span', 'measure-left');
  left.append(el('span', 'measure-name', t(lang, `drivers.measures.${key}`)));
  const lvl = el('span', `measure-level measure-level--${level}`);
  lvl.style.setProperty('--measure-tone', `var(${LEVEL_TONE[level]})`);
  lvl.append(el('span', 'measure-dot', ''), el('span', '', t(lang, `drivers.measures.level.${level}`)));
  left.append(lvl);
  head.append(left);

  const body = el('div', 'measure-body');
  body.id = `measure-${key}`;
  body.hidden = true;
  body.append(el('p', 'measure-line', t(lang, 'drivers.measures.horizon')));
  body.append(el('p', 'measure-line', t(lang, defKey)));
  body.append(el('p', 'measure-line measure-calibration', t(lang, 'drivers.measures.calibration')));

  head.addEventListener('click', () => {
    const open = head.getAttribute('aria-expanded') === 'true';
    head.setAttribute('aria-expanded', String(!open));
    body.hidden = open;
    head.classList.toggle('is-open', !open);
  });

  row.append(head, body);
  return row;
}

function render(appState) {
  if (typeof document === 'undefined') return;
  const host = document.querySelector('[data-section="drivers"]');
  if (!host) return;
  const { lang, snapshot } = appState;
  host.innerHTML = '';

  const drivers = Array.isArray(snapshot?.drivers) ? snapshot.drivers : [];
  const lookup = quoteLookup(snapshot);
  const cards = el('div', 'drivers-list');
  drivers.forEach((drv, i) => cards.append(buildDriverCard(lang, drv, i, lookup)));
  host.append(cards);

  const measures = resolveMeasures(snapshot);
  const mHost = el('div', 'measures');
  mHost.append(el('h3', 'measures-title', t(lang, 'drivers.measures.title')));
  mHost.append(buildMeasureRow(lang, 'direct', measures.direct, 'drivers.measures.direct.def'));
  mHost.append(buildMeasureRow(lang, 'nuclear', measures.nuclear, 'drivers.measures.nuclear.def'));
  host.append(mHost);
}

exports["sortSources"] = sortSources;
exports["SOURCES_OPEN_KEY"] = SOURCES_OPEN_KEY;
exports["SOURCES_OPEN_TTL_MS"] = SOURCES_OPEN_TTL_MS;
exports["sourcesOpenState"] = sourcesOpenState;
exports["rememberSourcesOpen"] = rememberSourcesOpen;
exports["forgetSourcesOpen"] = forgetSourcesOpen;
exports["sourcesLabel"] = sourcesLabel;
exports["visibleSources"] = visibleSources;
exports["resolveMeasures"] = resolveMeasures;
exports["driverLabel"] = driverLabel;
exports["levelLabel"] = levelLabel;
exports["confidenceInfo"] = confidenceInfo;
exports["quoteLookup"] = quoteLookup;
exports["quotesFor"] = quotesFor;
exports["buildSourceItem"] = buildSourceItem;
exports["buildSourcesAccordion"] = buildSourcesAccordion;
exports["render"] = render;
return exports;
}]);
factories.push(["js/sections/trend.js", function (exports) {
const { t, date, axisDate } = __ci_require("js/i18n.js");
const risk = __ci_require("js/risk.js");
const { el } = __ci_require("js/ui.js");
// Секция «Тренд» (регистрируется как 'trend'): интерактивный график индекса
// за 12 недель, целиком инлайн-SVG из данных снапшота (Решение п.8, История 13).
// Подпись: текущее значение, неделю назад, направление, нарративный summary.
// Чистые швы (signedDelta, arrowOf, directionOf, pointAriaLabel, summaryText,
// clampX, trendSegments) — без DOM, тестируются; R28: разрыв серии при смене
// methodology; R63: aria-label «Дата / Индекс / Состояние» + sr-таблица + live.


// Δ со знаком: '+6' | '-3' | '0' (подпись и summary).
function signedDelta(n) {
  if (!Number.isFinite(n)) return '0';
  const r = Math.round(n);
  if (r > 0) return `+${r}`;
  if (r < 0) return `-${Math.abs(r)}`;
  return '0';
}

// Стрелка направления: значения не только цветом (R24).
function arrowOf(delta) {
  return delta > 0 ? '↑' : delta < 0 ? '↓' : '→';
}

function directionOf(delta) {
  return delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
}

// aria-label точки графика (R63): «Дата: X, Индекс: Y, Состояние: Z».
// Неопубликованная неделя (value:null) подписана словами, состояние не выдумывается.
function pointAriaLabel(lang, point) {
  const valued = typeof point?.value === 'number';
  const stateId = valued ? risk.status(point.value) : null;
  return t(lang, 'trend.point.aria', {
    date: date(lang, point?.date),
    value: valued ? point.value : t(lang, 'trend.point.na'),
    state: stateId ? t(lang, `statusLower.${stateId}`) : t(lang, 'trend.state.na'),
  });
}

// R28: разбиение ряда на непрерывные сегменты линии. Серия рвётся между
// соседними точками при смене methodology либо при value:null (неделя не
// опубликована — точки контракта таска 05). Возвращает сегменты (только
// точки с числовым value) и метки разрывов с причиной и версиями.
function trendSegments(points) {
  const list = Array.isArray(points) ? points : [];
  const methOf = (p) =>
    p && typeof p.methodology === 'string' && p.methodology !== '' ? p.methodology : null;
  const segments = [];
  const breaks = [];
  let current = [];
  let prev = null;
  list.forEach((p, i) => {
    const point = p ?? {};
    const valued = typeof point.value === 'number';
    let reason = null;
    if (prev) {
      // Неопубликованная неделя рвёт серию сама по себе; смена methodology
      // фиксируется отдельно, между опубликованными точками.
      if (!valued && typeof prev.value === 'number') reason = 'unpublished';
      else if (methOf(point) !== methOf(prev)) reason = 'methodology';
    }
    if (reason) {
      if (current.length) segments.push(current);
      breaks.push({ index: i, reason, from: methOf(prev), to: methOf(point) });
      current = [];
    }
    if (valued) current.push(point);
    prev = point;
  });
  if (current.length) segments.push(current);
  return { segments, breaks };
}

// Дата вторичной строки tooltip: длинный локальный формат, совпадает с aria-label
// точки (История 13 / R36: «13 сентября 2026 / 13 Sep, 2026», не короткий «13.09»).
function tooltipDate(lang, point) {
  return date(lang, point?.date);
}

// Короткий нарративный summary: Δ за неделю и за всё окно, слово «пункт» со склонением (ICU).
// Неопубликованные точки (value:null) игнорируются: Δ считается между опубликованными неделями.
function summaryText(lang, points) {
  const list = (Array.isArray(points) ? points : []).filter((p) => typeof p?.value === 'number');
  if (list.length < 2) return '';
  const cur = list[list.length - 1].value;
  const prev = list[list.length - 2].value;
  const week = cur - prev;
  const total = cur - list[0].value;
  return t(lang, 'trend.summary', {
    week: signedDelta(week),
    weekWord: t(lang, 'trend.points', { n: Math.abs(week) }),
    total: signedDelta(total),
    totalWord: t(lang, 'trend.points', { n: Math.abs(total) }),
  });
}

// Подпись для тренда, показывающего только текущую версию методологии
// (по умолчанию 4.0, ADR 0069): недельное Δ и Δ за всё окно из точек этой версии.
// Именно этот формат используется секцией после отсечения точек старых версий.
function summaryTextV2(lang, points, version = '4.0') {
  const filtered = selectMethodology(points, version);
  const list = filtered.filter((p) => typeof p?.value === 'number');
  if (list.length < 2) return '';
  const cur = list[list.length - 1].value;
  const prev = list[list.length - 2].value;
  const week = cur - prev;
  const total = cur - list[0].value;
  return t(lang, 'trend.summary.v2', {
    week: signedDelta(week),
    weekWord: t(lang, 'trend.points', { n: Math.abs(week) }),
    weeks: list.length,
    weeksWord: t(lang, 'trend.weeks', { n: list.length }),
    total: signedDelta(total),
    totalWord: t(lang, 'trend.points', { n: Math.abs(total) }),
    version,
  });
}

// Tooltip не выходит за контейнер по X (История 13): позиция зажата с обеих сторон.
function clampX(left, width, containerWidth) {
  const max = Math.max(0, containerWidth - width);
  return Math.min(Math.max(left, 0), max);
}

// ---------- DOM ----------

const NS = 'http://www.w3.org/2000/svg';
const VIEW_W = 640;
const VIEW_H = 280;
const PAD = { top: 16, right: 30, bottom: 30, left: 34 };
const GRID = [30, 60, 90];

// X-координата i-й точки в системе viewBox — один источник и для линии,
// и для подписей оси (иначе координата и её подпись разъедутся).
function plotX(i, count, width = VIEW_W, pad = PAD) {
  if (count < 2) return pad.left;
  return pad.left + (i / (count - 1)) * (width - pad.left - pad.right);
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

// Детект сенсорного ввода (R58): coarse pointer; fallback — первый touchstart
// на графике переводит взаимодействие в тач-режим до конца сессии страницы.
function detectTouch() {
  try {
    return typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
  } catch {
    return false;
  }
}

// Вибрация при листании точек — опционально, без ошибок где API нет (R58).
function vibrate(ms) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(ms);
    }
  } catch {
    /* не поддерживается — молча */
  }
}

// Анонс скринридеру через общий live-регион (R63).
function announce(text) {
  const live = document.querySelector('[data-role="a11y-live"]');
  if (live) live.textContent = text;
}

// Методология точки (строка либо null — точки ручных неделей её не несут).
function methOf(p) {
  return p && typeof p.methodology === 'string' && p.methodology !== '' ? p.methodology : null;
}

// Точки тренда для показа: только методология version (по умолчанию «4.0»,
// ADR 0069). Точки старых версий не показываются: они построены по другой
// методике и несопоставимы.
function selectMethodology(points, version = '4.0') {
  return (Array.isArray(points) ? points : []).filter((p) => methOf(p) === version);
}

// Подписи горизонтальной оси тренда: дата расчёта индекса каждой недели в
// читаемом формате «12 июл» (R01). Все подписи центрированы на своей точке:
// формат «ДД мон» (до 7 знаков ≈ 46px при 11px) не влезает между соседними
// точками при краевых якорях start/end — центровка не пересекается.
// Пустая дата — пустая подпись, не выдумываем. Чистый шов — тестируется без DOM.
function axisLabels(lang, points, width = VIEW_W, pad = PAD) {
  const list = Array.isArray(points) ? points : [];
  const n = list.length;
  if (n < 2) return [];
  const step = n > 8 ? 2 : 1;
  return list.map((p, i) => {
    const show = i === 0 || i === n - 1 || i % step === 0;
    // Avoid crowding the last label.
    if (!show) return null;
    if (i !== n - 1 && i !== 0 && (n - 1 - i) < step) return null;
    return {
      x: plotX(i, n, width, pad),
      text: p && p.date ? axisDate(lang, p.date) : '',
      anchor: 'middle',
    };
  }).filter(Boolean);
}

function render(appState) {
  if (typeof document === 'undefined') return;
  const host = document.querySelector('[data-section="trend"]');
  if (!host) return;
  const { lang, snapshot } = appState;

  // Полный перерендер (смена недели/языка) убирает открытую sheet: иначе
  // подложка и диалог останутся висеть над новым содержимым.
  document.querySelectorAll('.trend-sheet, .trend-sheet-backdrop').forEach((n) => n.remove());

  host.innerHTML = '';

  const points = selectMethodology(snapshot?.trend);
  if (points.length < 2) return;

  // Δ подписи — по последним опубликованным точкам: неделя insufficient
  // (value:null, таск 05) не должна превращать подпись в NaN.
  const valued = points.filter((p) => typeof p.value === 'number');
  const lastValued = valued[valued.length - 1] ?? null;
  const prevValued = valued[valued.length - 2] ?? null;
  const week = lastValued && prevValued ? lastValued.value - prevValued.value : 0;

  // Подпись: текущее, неделю назад, направление (словом и стрелкой), summary.
  // id — мишень aria-describedby графика (R63: сводка описывает svg).
  const caption = el('p', 'trend-caption');
  caption.id = 'trend-caption';
  caption.append(el('span', 'trend-caption-item', lastValued
    ? t(lang, 'trend.now', { value: lastValued.value })
    : t(lang, 'trend.now.na')));
  caption.append(el('span', 'trend-caption-item', prevValued
    ? t(lang, 'trend.weekAgo', { value: prevValued.value })
    : t(lang, 'trend.weekAgo.na')));
  const dir = el('span', 'trend-caption-item');
  dir.append(el('span', 'trend-caption-label', `${t(lang, 'trend.direction.label')}:`));
  dir.append(el('span', 'trend-direction', `${t(lang, `trend.direction.${directionOf(week)}`)} ${arrowOf(week)}`));
  caption.append(dir);
  host.append(caption);
  host.append(el('p', 'trend-summary', summaryTextV2(lang, points)));

  // График: контейнер + инлайн-SVG + HTML-tooltip (desktop) + bottom sheet (touch).
  const chart = el('div', 'trend-chart');
  chart.dataset.role = 'trend-chart';
  const svg = svgEl('svg', {
    viewBox: `0 0 ${VIEW_W} ${VIEW_H}`,
    role: 'img',
    'aria-label': t(lang, 'trend.chart.label'),
    'aria-describedby': 'trend-caption',
  });

  const x = (i) => plotX(i, points.length);
  const y = (v) => PAD.top + (1 - Math.min(100, Math.max(0, v)) / 100) * (VIEW_H - PAD.top - PAD.bottom);

  // Градиентная область rgba(88,166,255,.30) → 0 (§4.4).
  const defs = svgEl('defs');
  const grad = svgEl('linearGradient', { id: 'trend-area-fill', x1: 0, y1: 0, x2: 0, y2: 1 });
  grad.append(svgEl('stop', { offset: '0%', 'stop-color': 'rgba(88,166,255,.30)' }));
  grad.append(svgEl('stop', { offset: '100%', 'stop-color': 'rgba(88,166,255,0)' }));
  defs.append(grad);
  svg.append(defs);

  // Направляющие 30/60/90 (--border-soft 1px) с подписями mono 10px.
  for (const g of GRID) {
    svg.append(svgEl('line', {
      x1: PAD.left, x2: VIEW_W - PAD.right, y1: y(g), y2: y(g),
      stroke: 'var(--border-soft)', 'stroke-width': 1,
    }));
    const label = svgEl('text', { x: PAD.left - 8, y: y(g) + 3, 'text-anchor': 'end' });
    label.setAttribute('class', 'trend-grid-label');
    label.textContent = String(g);
    svg.append(label);
  }
  svg.append(svgEl('line', {
    x1: PAD.left, x2: VIEW_W - PAD.right, y1: y(0), y2: y(0),
    stroke: 'var(--border-soft)', 'stroke-width': 1,
  }));

  // Серия: сегменты по trendSegments (R28 — разрыв при смене methodology,
  // таск 05 — разрыв вокруг неопубликованных недель).
  const { segments, breaks } = trendSegments(points);
  const baseline = y(0);
  for (const seg of segments) {
    const coords = seg.map((p) => [x(points.indexOf(p)), y(p.value)]);
    if (coords.length > 1) {
      const area = svgEl('path', {
        d: `M ${coords[0][0]} ${baseline} ` + coords.map(([cx, cy]) => `L ${cx} ${cy}`).join(' ') + ` L ${coords[coords.length - 1][0]} ${baseline} Z`,
        fill: 'url(#trend-area-fill)',
      });
      svg.append(area);
    }
    svg.append(svgEl('polyline', {
      points: coords.map(([cx, cy]) => `${cx},${cy}`).join(' '),
      fill: 'none', stroke: 'var(--accent)', 'stroke-width': 2,
    }));
  }

  // Маркеры разрыва: подпись «Смена методологии vX → vY» со ссылкой на
  // changelog-якорь methodology-секции (R28). Неопубликованные недели — без
  // подписи: пустоту в серии и aria-label точек достаточно.
  for (const br of breaks) {
    if (br.reason !== 'methodology' || br.index < 1) continue;
    const xMid = (x(br.index - 1) + x(br.index)) / 2;
    svg.append(svgEl('line', {
      x1: xMid, x2: xMid, y1: PAD.top, y2: VIEW_H - PAD.bottom,
      'class': 'trend-break-line',
      stroke: 'var(--border)', 'stroke-width': 1, 'stroke-dasharray': '3 3',
    }));
    const link = svgEl('a', { href: '#methodology', 'class': 'trend-break-label' });
    const text = svgEl('text', { x: xMid + 5, y: PAD.top + 10 });
    text.textContent = t(lang, 'trend.break.mark', { from: br.from ?? '—', to: br.to ?? '—' });
    link.append(text);
    svg.append(link);
  }

  // Tooltip (desktop): «N / 100» mono 15/600 + дата; при разрыве методологии
  // — строка версии. aria-hidden: те же данные в aria-label точек и sheet.
  const tooltip = el('div', 'trend-tooltip');
  tooltip.setAttribute('aria-hidden', 'true');
  tooltip.hidden = true;
  const tipValue = el('span', 'trend-tooltip-value');
  const tipDate = el('span', 'trend-tooltip-date');
  const tipNote = el('span', 'trend-tooltip-note');
  tooltip.append(tipValue, tipDate, tipNote);

  let touchMode = detectTouch();
  chart.addEventListener('touchstart', () => { touchMode = true; }, { once: true, passive: true });

  const hide = () => {
    tooltip.hidden = true;
  };

  const tooltipLines = (p) => {
    const valuedPoint = typeof p.value === 'number';
    tipValue.textContent = valuedPoint ? `${p.value} / 100` : t(lang, 'trend.point.na');
    tipDate.textContent = tooltipDate(lang, p);
    const i = points.indexOf(p);
    const methChanged = i > 0 && methOf(p) && methOf(p) !== methOf(points[i - 1]);
    tipNote.textContent = methChanged ? t(lang, 'trend.sheet.methodology', { version: methOf(p) }) : '';
    tipNote.hidden = !methChanged;
  };

  const show = (hitEl, p) => {
    tooltipLines(p);
    tooltip.hidden = false;
    const chartRect = chart.getBoundingClientRect();
    const r = hitEl.getBoundingClientRect();
    const left = clampX(
      r.left + r.width / 2 - chartRect.left - tooltip.offsetWidth / 2,
      tooltip.offsetWidth,
      chartRect.width
    );
    tooltip.style.left = `${Math.round(left)}px`;
    tooltip.style.top = `${Math.round(r.top - chartRect.top - tooltip.offsetHeight - 10)}px`;
  };

  // Bottom sheet (touch, R58): role=dialog, aria-modal, закрытие только по X,
  // тапу вне области или Escape; автоскрытия по таймеру нет; фокус уходит на
  // панель при открытии и возвращается на точку при закрытии.
  let sheet = null;
  let sheetBackdrop = null;
  let sheetReturnFocus = null;
  let sheetKeyHandler = null;

  const closeSheet = () => {
    if (!sheet) return;
    sheet.remove();
    sheetBackdrop.remove();
    sheet = null;
    sheetBackdrop = null;
    if (sheetKeyHandler) {
      document.removeEventListener('keydown', sheetKeyHandler, true);
      sheetKeyHandler = null;
    }
    if (sheetReturnFocus && typeof sheetReturnFocus.focus === 'function') {
      sheetReturnFocus.focus();
    }
    sheetReturnFocus = null;
  };

  const trapTab = (ev) => {
    if (ev.key !== 'Tab' || !sheet) return;
    const focusables = sheet.querySelectorAll('button, a[href]');
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (ev.shiftKey && document.activeElement === first) {
      ev.preventDefault();
      last.focus();
    } else if (!ev.shiftKey && document.activeElement === last) {
      ev.preventDefault();
      first.focus();
    }
  };

  const openSheet = (dotEl, p) => {
    closeSheet();
    sheetReturnFocus = dotEl;
    sheetBackdrop = el('div', 'trend-sheet-backdrop');
    sheet = el('div', 'trend-sheet');
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', pointAriaLabel(lang, p));
    sheet.tabIndex = -1;

    const head = el('div', 'trend-sheet-head');
    head.append(el('p', 'trend-sheet-date', tooltipDate(lang, p)));
    const closeBtn = el('button', 'trend-sheet-close', '×');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', t(lang, 'trend.sheet.close'));
    closeBtn.addEventListener('click', closeSheet);
    head.append(closeBtn);

    const body = el('div', 'trend-sheet-body');
    const valuedPoint = typeof p.value === 'number';
    body.append(el('p', 'trend-sheet-value',
      valuedPoint ? `${p.value} / 100` : t(lang, 'trend.point.na')));
    const stateId = valuedPoint ? risk.status(p.value) : null;
    body.append(el('p', 'trend-sheet-state',
      stateId ? t(lang, `statusLower.${stateId}`) : t(lang, 'trend.state.na')));
    const i = points.indexOf(p);
    const prev = valuedPoint ? [...points.slice(0, i)].reverse().find((q) => typeof q.value === 'number') : null;
    if (valuedPoint && prev) {
      body.append(el('p', 'trend-sheet-delta',
        t(lang, 'trend.sheet.delta', { value: signedDelta(p.value - prev.value) })));
    }
    const methChanged = i > 0 && methOf(p) && methOf(p) !== methOf(points[i - 1]);
    if (methChanged) {
      body.append(el('p', 'trend-sheet-note',
        t(lang, 'trend.break.note', { to: methOf(p) })));
    }

    sheet.append(head, body);
    sheetBackdrop.addEventListener('click', closeSheet);
    // Подпись-маркер R26 (баннер) живёт в таске 10; здесь — ссылка на changelog.
    sheetKeyHandler = (ev) => {
      if (ev.key === 'Escape') {
        ev.stopPropagation();
        closeSheet();
      } else {
        trapTab(ev);
      }
    };
    document.addEventListener('keydown', sheetKeyHandler, true);
    document.body.append(sheetBackdrop, sheet);
    sheet.focus();
  };

  // Точки: фокусируемые (tabindex=0, role=button, aria-label «Дата / Индекс /
  // Состояние», R63). Неопубликованные недели — пустые точки на нулевой линии.
  const dots = [];
  points.forEach((p, i) => {
    const isValued = typeof p.value === 'number';
    const wrap = svgEl('g');
    const cy = isValued ? y(p.value) : baseline;
    const hit = svgEl('circle', { cx: x(i), cy, r: 20, 'class': 'trend-hit' });
    const classes = ['trend-point'];
    if (i === points.length - 1) classes.push('trend-point--last');
    if (!isValued) classes.push('trend-point--na');
    const dot = svgEl('circle', { cx: x(i), cy, 'class': classes.join(' ') });
    dot.setAttribute('tabindex', '0');
    dot.setAttribute('role', 'button');
    dot.setAttribute('aria-label', pointAriaLabel(lang, p));
    wrap.append(hit, dot);
    dots.push(dot);

    const activate = () => {
      dot.classList.add('is-active');
      show(dot, p);
    };
    const deactivate = () => {
      dot.classList.remove('is-active');
      hide();
    };
    // Desktop: hover — с автоскрытием при уходе; фокус — без автоскрытия
    // (скрывается только по blur/Escape, R58.1).
    wrap.addEventListener('pointerenter', () => { if (!touchMode) activate(); });
    wrap.addEventListener('pointerleave', () => { if (!touchMode) deactivate(); });
    dot.addEventListener('focus', () => { if (!touchMode) activate(); });
    dot.addEventListener('blur', () => { if (!touchMode) deactivate(); });
    dot.addEventListener('keydown', (ev) => {
      // Клавиатурная навигация по точкам: анонс через aria-live (R63) + вибрация.
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
        ev.preventDefault();
        const next = dots[i + (ev.key === 'ArrowRight' ? 1 : -1)];
        if (next) {
          next.focus();
          announce(pointAriaLabel(lang, points[dots.indexOf(next)]));
          vibrate(10);
        }
        return;
      }
      if (ev.key === 'Escape' && !touchMode) {
        hide();
        dot.blur();
      }
    });
    // Tap: сенсорный путь — bottom sheet без автоскрытия (R58); desktop-клик —
    // тот же tooltip, что по hover.
    dot.addEventListener('click', () => {
      if (touchMode) openSheet(dot, p);
      else activate();
    });
    svg.append(wrap);
  });

  // Подписи горизонтальной оси: дата расчёта индекса каждой недели (R01) —
  // «12 июл». Ниже линии нуля, в нижнем поле SVG; декоративны — SVG несёт
  // role=img, полные даты остаются в sr-only таблице.
  for (const spec of axisLabels(lang, points)) {
    const label = svgEl('text', { x: spec.x, y: VIEW_H - PAD.bottom + 14, 'text-anchor': spec.anchor });
    label.setAttribute('class', 'trend-axis-label');
    label.textContent = spec.text;
    svg.append(label);
  }

  chart.append(svg, tooltip);
  host.append(chart);

  // R63: скрытая таблица тренда для скринридера — все 12 точек: дата, индекс,
  // состояние. Под графиком, caption из словаря.
  const table = el('table', 'sr-only trend-table');
  table.append(el('caption', '', t(lang, 'trend.table.caption')));
  const thead = el('thead');
  const headRow = el('tr');
  for (const k of ['trend.table.date', 'trend.table.index', 'trend.table.state']) {
    headRow.append(el('th', '', t(lang, k)));
  }
  thead.append(headRow);
  const tbody = el('tbody');
  for (const p of points) {
    const row = el('tr');
    const stateId = typeof p.value === 'number' ? risk.status(p.value) : null;
    row.append(el('td', '', date(lang, p.date)));
    row.append(el('td', '', typeof p.value === 'number' ? String(p.value) : t(lang, 'trend.point.na')));
    row.append(el('td', '', stateId ? t(lang, `statusLower.${stateId}`) : t(lang, 'trend.state.na')));
    tbody.append(row);
  }
  table.append(thead, tbody);
  host.append(table);
}

exports["signedDelta"] = signedDelta;
exports["arrowOf"] = arrowOf;
exports["directionOf"] = directionOf;
exports["pointAriaLabel"] = pointAriaLabel;
exports["trendSegments"] = trendSegments;
exports["tooltipDate"] = tooltipDate;
exports["summaryText"] = summaryText;
exports["summaryTextV2"] = summaryTextV2;
exports["clampX"] = clampX;
exports["selectMethodology"] = selectMethodology;
exports["axisLabels"] = axisLabels;
exports["render"] = render;
return exports;
}]);
factories.push(["js/geo.js", function (exports) {
// js/geo.js — ленивая загрузка статического справочника городов и стран
// (ADR 0029). Данные — два классических скрипта data/geo/cities.js и
// countries.js (window.CI_GEO_*; запись страны несёт `capital: {ru,en}|null`
// для блока регионального индекса): работают с file://, в бандл не входят и в
// index.html статически не подключены. Первый вызов loadGeo() инжектит их
// <script>-тегами, ждёт загрузку, кэширует в памяти сессии; повторный вызов
// отдаёт кэш. Поиск и резолв региона — чистые функции над каталогом.

let cache = null;
let loading = null;

// Инъекция классического скрипта (по умолчанию). Тесты передают свой inject в
// loadGeo, чтобы не ходить в сеть/DOM.
function injectScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Не удалось загрузить справочник: ${src}`));
    document.head.appendChild(s);
  });
}

// loadGeo(inject?) -> Promise<{cities, countries}>. Кэш в памяти: повторный
// вызов не инжектит заново. `inject` — шов тестов (src -> Promise).
function loadGeo(inject) {
  if (cache) return Promise.resolve(cache);
  if (loading) return loading;
  const put = inject ?? injectScript;
  loading = Promise.all([
    Promise.resolve(put('data/geo/cities.js')),
    Promise.resolve(put('data/geo/countries.js')),
  ]).then(() => {
    const root = typeof window !== 'undefined' ? window : globalThis;
    cache = {
      cities: Array.isArray(root.CI_GEO_CITIES) ? root.CI_GEO_CITIES : [],
      countries: root.CI_GEO_COUNTRIES ?? {},
    };
    loading = null;
    return cache;
  }, (err) => {
    loading = null;
    throw err;
  });
  return loading;
}

// Сброс кэша — шов тестов (в браузере не нужен: справочник неизменен).
function resetGeoCache() {
  cache = null;
  loading = null;
}

// Поиск по справочнику — единый вход region.search(q, catalog) (см. js/region.js):
// отдельной обёртки здесь нет, поведение не дублируется.

// resolveRegion(countryOrCity, catalog) -> {country, region_v2, region_v1, name}|null.
// Принимает ISO2-код, объект-город ({country}) или строку-имя страны/города.
// Страна вне разбиения → region_*: null (честная пометка). Неизвестное → null.
function resolveRegion(countryOrCity, catalog) {
  if (!catalog) return null;
  const countries = catalog.countries ?? {};
  let country = null;

  if (typeof countryOrCity === 'string') {
    const raw = countryOrCity.trim();
    if (/^[A-Za-z]{2}$/.test(raw) && countries[raw.toUpperCase()]) {
      country = raw.toUpperCase();
    } else {
      const q = raw.toLowerCase();
      country = Object.keys(countries).find((iso) => {
        const c = countries[iso];
        return c.name.ru.toLowerCase() === q || c.name.en.toLowerCase() === q;
      }) ?? null;
      if (!country) {
        const city = (catalog.cities ?? []).find((c) => (
          c.name.ru.toLowerCase() === q || c.name.en.toLowerCase() === q
        ));
        if (city) country = city.country ?? null;
      }
    }
  } else if (countryOrCity && typeof countryOrCity === 'object') {
    country = countryOrCity.country ?? null;
  }

  if (!country) return null;
  const info = countries[country];
  if (!info) return { country, region_v2: null, region_v1: null, name: null };
  return {
    country,
    region_v2: info.region_v2 ?? null,
    region_v1: info.region_v1 ?? null,
    name: info.name ?? null,
  };
}

exports["loadGeo"] = loadGeo;
exports["resetGeoCache"] = resetGeoCache;
exports["resolveRegion"] = resolveRegion;
return exports;
}]);
factories.push(["js/sections/regions.js", function (exports) {
const { t } = __ci_require("js/i18n.js");
const risk = __ci_require("js/risk.js");
const region = __ci_require("js/region.js");
const { el, deltaClass, createToast } = __ci_require("js/ui.js");
const { loadGeo } = __ci_require("js/geo.js");
const { getChosenPlace, setChosenPlace } = __ci_require("js/place.js");
const { formatDelta, deltaArrow, isBackgroundRegion, displayedPlace, refineRegionFromCoords } = __ci_require("js/sections/hero.js");
const { confidenceInfo, levelLabel, driverLabel, buildSourcesAccordion, quoteLookup } = __ci_require("js/sections/drivers.js");
// Секция «Что это значит для моего региона?» (регистрируется как 'regions'):
// ranked-лист регионов набора недели по индексу убыванию — «где выше риск»
// (ADR 0069 §2: не по |Δ|).
// Семантический ol/li — не карта: карта не может быть единственным источником
// значения. Клик/фокус раскрывает карточку: статус, Δ, драйверы, уверенность
// (с причиной при сниженной), источники — тот же аккордеон-шаблон, что в таске 03
// (переиспользуются чистые швы confidenceInfo/levelLabel и общий аккордеон
// источников buildSourcesAccordion из drivers.js — таск 11).
// Чистые швы (rankedRegions, orderedForDisplay, formatIndex, needsSignalsNote,
// statusLabel) — без DOM, тестируются.


// Ranked-лист: все регионы набора отображаемой недели по индексу убыванию;
// при равенстве индекса — по id (ADR 0069 §2), чтобы порядок не зависел от
// порядка справочника и был воспроизводим. Набор — по версии таксономии
// недели (ADR 0028): 6 строк на v1-неделе, 12 на v2. Битые записи
// (нечисловой индекс/Δ) пропускаем — нечисловую дельту в данные не вводить.
function rankedRegions(snapshot) {
  const regs = snapshot?.regions;
  if (!regs || typeof regs !== 'object') return [];
  const set = region.regionForTaxonomy(snapshot?.regions_taxonomy);
  const rows = [];
  for (const r of set) {
    const d = regs[r.id];
    if (!d || typeof d.index !== 'number' || !Number.isFinite(d.index)) continue;
    if (typeof d.delta !== 'number' || !Number.isFinite(d.delta)) continue;
    rows.push({ id: r.id, ...d });
  }
  rows.sort((a, b) => {
    if (a.index !== b.index) return b.index - a.index;
    if (a.id === b.id) return 0;
    return a.id < b.id ? -1 : 1;
  });
  return rows;
}

// Q16a: личный регион показывается первой строкой в DOM, остальные сохраняют
// строгий порядок по индексу (перестановка, а не вторая сортировка). Чистый
// шов — порядок строк проверяется без DOM.
function orderedForDisplay(rows, personal) {
  const list = Array.isArray(rows) ? rows : [];
  if (!personal) return list.slice();
  const own = list.filter((r) => r.id === personal);
  if (!own.length) return list.slice();
  return [...own, ...list.filter((r) => r.id !== personal)];
}

// Формат индекса региона — строго из данных (ADR 0069 §2, Q2): 73.4 → «73.4»,
// целое 73 → «73», `.0` не навязывается (образец — formatPp в contribution.js).
// Нечисловое значение — пустая строка: ячейка не рисуется, «NaN» не печатается.
function formatIndex(value) {
  return typeof value === 'number' && Number.isFinite(value) ? String(value) : '';
}

// Q13: пометка «мало региональных сигналов» при signals < 2. Поле опционально:
// демо-недели его не несут, и отсутствие — это «неизвестно», а не ноль сигналов.
function needsSignalsNote(row) {
  return typeof row?.signals === 'number' && Number.isFinite(row.signals) && row.signals < 2;
}

// Слово статуса: нижний регистр — для встроенной строки (как в hero), верхний —
// для автономной подписи в карточке региона. Шкала §10 + словарь; вне шкалы — ''.
function statusLabel(lang, index, lower = true) {
  const id = risk.status(index);
  return id ? t(lang, `${lower ? 'statusLower' : 'status'}.${id}`) : '';
}

// Блок выбора региона в секции «Регионы»: 'card' — личный регион есть в наборе
// отображаемой недели (карточка с индексом и «изменить»), 'cta' — региона нет
// или он вне сетки недели (кнопка «Узнать риск для моего региона →»).
function personalChooseView(state) {
  const regId = state?.region;
  const set = region.regionForTaxonomy(state?.snapshot?.regions_taxonomy);
  const reg = regId ? region.get(regId) : null;
  const inWeek = !!regId && !!reg && set.some((r) => r.id === regId);
  if (!inWeek) return { mode: 'cta', id: null, reg: null, data: null };
  const data = state?.snapshot?.regions?.[regId] ?? null;
  return { mode: 'card', id: regId, reg, data };
}

// Страновой под-блок «По странам» (R08i): чистый шов — строки опубликованных
// стран из опционального блока snapshot.countries. null без блока / пустых rows
// (недели раньше гейта слоя — под-блок не рендерится, секция прежняя). Строки
// без числовой delta/index пропускаются; сортировка по |Δ|, при равенстве —
// по алфавиту имени; имя — name.ru, fallback name.en, далее ISO2.
function countryRows(snapshot) {
  const block = snapshot?.countries;
  const data = block && typeof block === 'object' ? block.rows : null;
  if (!data || typeof data !== 'object') return null;
  const rows = [];
  for (const [iso, d] of Object.entries(data)) {
    if (!d || typeof d.delta !== 'number' || !Number.isFinite(d.delta)) continue;
    if (typeof d.index !== 'number' || !Number.isFinite(d.index)) continue;
    const nameRu = d.name && typeof d.name.ru === 'string' ? d.name.ru : '';
    const nameEn = d.name && typeof d.name.en === 'string' ? d.name.en : '';
    rows.push({
      iso,
      name: nameRu || nameEn || iso,
      index: d.index,
      delta: d.delta,
      background: d.background === true,
      region: d.region,
    });
  }
  if (!rows.length) return null;
  rows.sort((a, b) => {
    const byAbs = Math.abs(b.delta) - Math.abs(a.delta);
    if (byAbs !== 0) return byAbs;
    return a.name.localeCompare(b.name, 'ru');
  });
  return rows;
}

// ---------- DOM ----------

function deltaSpan(lang, value, extraClass = '') {
  const span = el('span', `delta ${extraClass}`.trim());
  const cls = deltaClass(value);
  if (cls) span.classList.add(cls);
  span.textContent = `${deltaArrow(value)} ${formatDelta(value)}`;
  span.setAttribute('aria-label', `${t(lang, 'hero.week.change')}: ${formatDelta(value)}`);
  return span;
}

// Пометка для слепого региона (R02): вместо Δ, поданной как региональная динамика,
// — честное объяснение, что индекс несёт глобальный фон. Тон --text-muted (CSS).
function backgroundNote(lang) {
  return el('span', 'region-background', t(lang, 'region.background'));
}

// Пометка «мало региональных сигналов» (Q13, ADR 0069 §2): текст, не только
// цвет — отклонение региона при 0–1 сигнале опирается на узкий набор данных.
function signalsNote(lang) {
  return el('span', 'region-signals-low', t(lang, 'region.signals.low'));
}

// Пометка для слепой страны: вместо Δ — честное объяснение (тот же смысл, что
// у регионов, тон --text-muted через CSS-класс .country-background).
function countryBackgroundNote(lang) {
  return el('span', 'country-background', t(lang, 'country.background'));
}

// Страновой под-блок после ranked-списка (R08i): семантический ul, строка =
// страна + индекс + Δ (у слепой страны — пометка вместо Δ), сортировка по |Δ|
// — на шве countryRows. Строки — только из словаря country.*; a11y-анонс
// через live-регион, как в trend (R63).
function buildCountryBlock(lang, rows) {
  const block = el('div', 'country-block');

  const head = el('h3', 'country-title');
  head.append(el('span', 'country-title-text', t(lang, 'country.title')));
  head.append(el('span', 'country-count', t(lang, 'country.count', { n: rows.length })));
  block.append(head);

  const list = el('ul', 'country-list');
  rows.forEach((row) => {
    const li = el('li', 'country-row');
    li.append(el('span', 'country-name', row.name));
    li.append(el('span', 'country-row-index', `${row.index} ${t(lang, 'hero.index.of')}`));
    li.append(row.background ? countryBackgroundNote(lang) : deltaSpan(lang, row.delta));
    list.append(li);
  });
  block.append(list);
  block.append(el('p', 'country-note', t(lang, 'country.note')));

  const live = document.querySelector('[data-role="a11y-live"]');
  if (live) live.textContent = `${t(lang, 'country.title')}: ${t(lang, 'country.count', { n: rows.length })}`;
  return block;
}

// Источники драйвера — общий аккордеон-шаблон §4.3.1 из drivers.js (таск 11);
// регион оборачивает узлы в .region-driver-sources.
function wrapSourcesAccordion(lang, drv, uid, lookup) {
  const sources = Array.isArray(drv?.sources) ? drv.sources : [];
  const wrap = el('div', 'region-driver-sources');
  if (!sources.length) return wrap;
  const acc = buildSourcesAccordion(lang, sources, `region-src-${uid}`, lookup);
  wrap.append(acc.toggle, acc.list, acc.moreBtn);
  return wrap;
}

// Главные драйверы региона — кратко: лейбл/наблюдение, вклад и уверенность словами,
// причина при сниженной уверенности (общий компонент confidenceInfo, таск 03).
function buildDriverBlock(lang, drv, uid, lookup) {
  const block = el('div', 'region-driver');

  const label = driverLabel(lang, drv);
  if (label) block.append(el('h4', 'region-driver-label', label));
  block.append(el('p', 'region-driver-observation', drv.observation?.[lang] ?? ''));

  const meta = el('p', 'driver-meta');
  const contribution = el('span', 'driver-chip');
  contribution.append(el('span', 'driver-chip-label', `${t(lang, 'drivers.contribution.label')}:`));
  contribution.append(el('span', 'driver-chip-value', levelLabel(lang, 'contribution', drv.contribution)));
  const conf = confidenceInfo(lang, drv);
  const confidence = el('span', 'driver-chip');
  confidence.append(el('span', 'driver-chip-label', `${t(lang, 'drivers.confidence.label')}:`));
  confidence.append(el('span', 'driver-chip-value', conf.word));
  meta.append(contribution, el('span', 'driver-meta-sep', '·'), confidence);
  block.append(meta);
  if (conf.note) block.append(el('p', 'driver-confidence-note', conf.note));

  block.append(wrapSourcesAccordion(lang, drv, uid, lookup));
  return block;
}

// Раскрытая карточка региона (§4.6): статус, Δ, уверенность региона, драйверы, источники.
function buildDetail(lang, row, data, personal, lookup) {
  const detail = el('div', 'region-detail');

  // Статус + индекс + Δ: значения не только цветом — слова и знак рядом с тоном (§12).
  // R02: у слепого региона (background:true) Δ не подаётся как региональная — пометка.
  const head = el('p', 'region-detail-head');
  head.append(el('span', 'status', statusLabel(lang, row.index, false)));
  head.append(el('span', 'region-detail-index', `${formatIndex(row.index)} ${t(lang, 'hero.index.of')}`));
  if (isBackgroundRegion(row)) {
    head.append(backgroundNote(lang));
  } else {
    const d = deltaSpan(lang, row.delta);
    d.append(el('span', 'region-detail-week', ` ${t(lang, 'hero.week.change')}`));
    head.append(d);
  }
  if (needsSignalsNote(row)) head.append(signalsNote(lang));
  detail.append(head);

  // Уверенность по региону — словами; причина — если снапшот её отдаёт (поле
  // confidenceNote на уровне региона; демо-данные пока несут причины на драйверах —
  // они показываются ниже в блоках драйверов через тот же confidenceInfo).
  const conf = confidenceInfo(lang, data);
  const confLine = el('p', 'driver-meta');
  const chip = el('span', 'driver-chip');
  chip.append(el('span', 'driver-chip-label', `${t(lang, 'drivers.confidence.label')}:`));
  chip.append(el('span', 'driver-chip-value', conf.word));
  confLine.append(chip);
  detail.append(confLine);
  if (conf.note) detail.append(el('p', 'driver-confidence-note', conf.note));

  // Приписка про контекстный риск — всегда в карточке (§5.1: индекс привязан к региону).
  detail.append(el('p', 'region-note', t(lang, 'region.note')));

  const drivers = Array.isArray(data?.drivers) ? data.drivers : [];
  if (drivers.length) {
    detail.append(el('h3', 'region-detail-subtitle', t(lang, 'regions.drivers')));
    drivers.forEach((drv, i) => detail.append(buildDriverBlock(lang, drv, `${row.id}-${i}`, lookup)));
  }

  return detail;
}

// ---------- Выбор региона: панель, чипы, поиск, геолокация, согласие ----------
// Перенесено из hero после того, как hero стал только моушен-блоком. Хост
// пикера — статический #region-picker в секции #regions (вне [data-section]),
// поэтому построенная панель переживает перерендер списка регионов.

let panel = null;           // построенный DOM панели (переживает перерендеры)
let panelOpen = false;
let activeOption = -1;      // активный пункт автокомплита
let current = null;         // последний appState (для синхронизации панели)
let lastTrigger = null;     // кнопка, открывшая панель (для возврата фокуса)
let catalog = null;         // ленивый справочник городов/стран (js/geo.js) после загрузки
let geoRequested = false;   // loadGeo запрошен (не повторяем попытку)

function buildPanel(host, state) {
  const lang = state.lang;
  const picker = el('div', 'picker');
  picker.setAttribute('role', 'dialog');
  picker.setAttribute('aria-label', t(lang, 'region.panel.title'));

  const chips = el('div', 'picker-chips');
  chips.dataset.role = 'picker-chips';
  picker.append(chips);

  const input = document.createElement('input');
  input.className = 'picker-input';
  input.type = 'text';
  input.dataset.role = 'picker-input';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.placeholder = t(lang, 'region.panel.search');
  input.setAttribute('aria-label', t(lang, 'region.panel.search'));
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('aria-controls', 'picker-list');
  input.setAttribute('role', 'combobox');
  picker.append(input);

  const list = el('ul', 'picker-list');
  list.id = 'picker-list';
  list.dataset.role = 'picker-list';
  list.setAttribute('role', 'listbox');
  list.hidden = true;
  picker.append(list);

  const row = el('div', 'picker-row');
  const remember = el('button', 'picker-remember');
  remember.type = 'button';
  remember.dataset.role = 'picker-remember';
  remember.setAttribute('role', 'switch');
  remember.setAttribute('aria-checked', 'false');
  remember.append(el('span', '', t(lang, 'region.panel.remember')));
  const geo = el('button', 'picker-geo', t(lang, 'region.panel.geolocate'));
  geo.type = 'button';
  geo.dataset.role = 'picker-geo';
  const hint = el('span', 'picker-hint', t(lang, 'region.panel.remember.hint'));
  const cancel = el('button', 'picker-cancel', t(lang, 'region.panel.cancel'));
  cancel.type = 'button';
  cancel.dataset.role = 'picker-cancel';
  row.append(remember, geo, hint, cancel);
  picker.append(row);

  host.append(picker);
  panel = picker;

  cancel.addEventListener('click', () => closePanel(true));
  remember.addEventListener('click', (e) => {
    const sw = e.currentTarget;
    sw.setAttribute('aria-checked', String(sw.getAttribute('aria-checked') !== 'true'));
  });

  if (typeof navigator !== 'undefined' && navigator.geolocation) {
    geo.addEventListener('click', () => {
      // Geolocation — только по клику; отказ: ничего не меняется, без ошибок (R51).
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const id = refineRegionFromCoords(pos.coords.latitude, pos.coords.longitude);
          if (id) pick(id, null);
        },
        () => { /* отказ/таймаут — текущий регион без изменений */ },
        { timeout: 8000 },
      );
    });
  } else {
    geo.hidden = true;
  }

  input.addEventListener('input', () => renderList());
  input.addEventListener('blur', () => {
    // Тап по пункту успевает сработать раньше скрытия (mousedown → blur → click).
    setTimeout(() => {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      activeOption = -1;
    }, 150);
  });
  input.addEventListener('keydown', (e) => {
    const options = listItems();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (list.hidden || !options.length) return;
      e.preventDefault();
      const dir = e.key === 'ArrowDown' ? 1 : -1;
      activeOption = (activeOption + dir + options.length) % options.length;
      paintActive(options);
    } else if (e.key === 'Enter') {
      if (list.hidden || !options.length) return;
      e.preventDefault();
      const idx = activeOption >= 0 ? activeOption : 0;
      options[idx].querySelector('button').click();
    } else if (e.key === 'Escape') {
      // Текст не теряется: список закрывается, ввод остаётся (R50).
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      activeOption = -1;
    }
  });

  renderChips(state);
}

function listItems() {
  return [...panel.querySelectorAll('[data-role="picker-list"] li[data-region]')];
}

function paintActive(options) {
  options.forEach((li, i) => {
    li.classList.toggle('is-active', i === activeOption);
    li.setAttribute('aria-selected', String(i === activeOption));
  });
  options[activeOption]?.scrollIntoView({ block: 'nearest' });
}

function renderChips(state) {
  const host = panel.querySelector('[data-role="picker-chips"]');
  host.replaceChildren();
  // Чипы — по набору отображаемой недели (v1 → 6, v2 → 12), а не по текущему:
  // на старой неделе европейская «europe» остаётся в списке, но выбрать её нельзя
  // (она вне текущей сетки — app.js покажет одноразовый тост).
  const set = region.regionForTaxonomy(state.snapshot?.regions_taxonomy);
  for (const r of set) {
    const b = el('button', 'chip', `${r.name[state.lang]} · ${r.city[state.lang]}`);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(r.id === state.region));
    b.addEventListener('click', () => pick(r.id, null));
    host.append(b);
  }
}

// Ленивый справочник (R16): грузим только при первом открытии пикера; ошибка
// загрузки — тихий откат к встроенному CITIES (region.search без каталога).
function ensureCatalog() {
  if (catalog || geoRequested) return;
  geoRequested = true;
  loadGeo().then((c) => {
    catalog = c;
    const list = panel?.querySelector('[data-role="picker-list"]');
    if (panelOpen && list && !list.hidden) renderList();
  }, () => {
    // Тихий откат: поиск по встроенному CITIES. Флаг снимаем — повторное
    // открытие/ввод даёт вторую попытку подгрузки справочника за сессию.
    geoRequested = false;
  });
}

function renderList() {
  const lang = current.lang;
  const input = panel.querySelector('[data-role="picker-input"]');
  const list = panel.querySelector('[data-role="picker-list"]');
  const q = input.value;
  // R17: поиск идёт от двух символов — и со справочником, и в офлайн-fallback
  // по встроенному CITIES. Пустой/короткий запрос — список скрыт.
  if (q.trim().length < 2) {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    activeOption = -1;
    return;
  }
  const results = region.search(q, catalog);
  list.replaceChildren();
  activeOption = -1;
  if (!results.length) {
    const li = el('li', 'picker-empty', t(lang, 'region.panel.notfound'));
    list.append(li);
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    return;
  }
  results.forEach((c, i) => {
    // regionId един: каталог несёт region_v2, офлайн-fallback — region.
    const rid = c.region_v2 ?? c.region ?? null;
    const rname = c.regionName?.[lang] ?? (rid ? region.get(rid)?.name?.[lang] : null);
    const li = el('li');
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', 'false');
    const b = el('button', '', rname
      ? `${c.name[lang]} · ${rname}`
      : `${c.name[lang]} · ${t(lang, 'region.panel.noregion')}`);
    b.type = 'button';
    if (rid) {
      li.dataset.region = rid;
      // Город — сам себя; страна — свою столицу (нет столицы → название страны);
      // регион из списка — без места (админцентр региона).
      const place = c.type === 'city'
        ? { name: c.name }
        : c.type === 'country'
          ? { name: c.capital ?? c.name }
          : null;
      b.addEventListener('click', () => pick(rid, place));
    } else {
      // Страна вне разбиения — честная пометка, выбора нет (R15.2/R17.1).
      b.disabled = true;
    }
    li.append(b);
    list.append(li);
    if (i === 0 && rid) activeOption = 0;
  });
  if (results.broad) {
    list.append(el('li', 'picker-broad', t(lang, 'region.panel.broad')));
  }
  paintActive(listItems());
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}

function pick(id, place) {
  setChosenPlace(place ? { name: place.name, region: id } : null);
  const chosen = getChosenPlace();
  const remember = panel.querySelector('[data-role="picker-remember"]');
  const persist = remember.getAttribute('aria-checked') === 'true';
  closePanel(false);
  document.dispatchEvent(new CustomEvent('ci:regionchange', {
    detail: { id, persist, place: chosen?.name ?? null },
  }));
  // renderApp уже перестроил секцию: возвращаем фокус на новую кнопку.
  document.querySelector('[data-role="region-change"], [data-role="region-cta"]')?.focus();
}

function openPanel(state, trigger) {
  const host = document.querySelector('[data-role="region-picker"]');
  if (!host) return;
  if (!panel) buildPanel(host, state);
  lastTrigger = trigger ?? null;
  host.hidden = false;
  panelOpen = true;
  setTriggersExpanded(true);
  renderChips(state);
  ensureCatalog();
  // Полный список городов не показываем до ввода: фокус в поле, список скрыт.
  const list = panel.querySelector('[data-role="picker-list"]');
  list.hidden = true;
  const input = panel.querySelector('[data-role="picker-input"]');
  input.setAttribute('aria-expanded', 'false');
  input.focus();
}

function closePanel(refocus) {
  if (!panel) return;
  panel.parentElement.hidden = true;
  panelOpen = false;
  setTriggersExpanded(false);
  if (refocus) {
    const target = lastTrigger && lastTrigger.isConnected
      ? lastTrigger
      : document.querySelector('[data-role="region-change"], [data-role="region-cta"]');
    target?.focus();
  }
}

function setTriggersExpanded(v) {
  document.querySelectorAll('[data-role="region-change"], [data-role="region-cta"]')
    .forEach((b) => b.setAttribute('aria-expanded', String(v)));
}

// Синхронизация открытой панели после renderAll: текст ввода не трогаем.
function syncPanel(state) {
  renderChips(state);
  const input = panel.querySelector('[data-role="picker-input"]');
  const list = panel.querySelector('[data-role="picker-list"]');
  if (!list.hidden && input.value.trim()) renderList();
}

// Toast согласия на определение региона (Истории 40–41, R49–R51): один раз за
// сессию, только когда ответа ещё нет и пользователь не выбрал регион вручную.
let consentToastShown = false;

function maybeShowConsentToast(state) {
  if (consentToastShown) return;
  if (region.consent.status().status !== null) return;
  if (region.current()) return; // ручной выбор сильнее согласия — не мешаем
  const host = document.querySelector('#regions');
  if (!host) return;
  consentToastShown = true;
  const lang = state.lang;
  const close = (node) => node.remove();
  const toast = createToast({
    text: t(lang, 'region.toast.text'),
    actions: [
      {
        label: t(lang, 'region.toast.change'),
        onClick: () => {
          close(toast);
          openPanel(current, document.querySelector('[data-role="region-cta"]'));
        },
      },
      {
        label: t(lang, 'region.toast.accept'),
        className: 'toast-btn toast-btn--primary',
        onClick: () => {
          region.consent.grant();
          close(toast);
          document.dispatchEvent(new CustomEvent('ci:consent'));
        },
      },
    ],
    dismiss: {
      label: t(lang, 'region.toast.dismiss'),
      onClick: () => { region.consent.dismiss(); close(toast); },
    },
  });
  host.appendChild(toast);
}

// Блок выбора региона над списком: CTA (региона нет) или карточка личного
// региона (есть в наборе недели) с кнопкой «изменить».
function buildChooseBlock(lang, state) {
  const wrap = el('div', 'region-choose');
  wrap.dataset.role = 'region-choose';
  const view = personalChooseView(state);
  if (view.mode === 'cta') {
    const cta = el('button', 'cta-btn', t(lang, 'region.cta'));
    cta.type = 'button';
    cta.dataset.role = 'region-cta';
    cta.setAttribute('aria-expanded', 'false');
    cta.setAttribute('aria-controls', 'region-picker');
    cta.addEventListener('click', (e) => openPanel(current, e.currentTarget));
    const hint = el('p', 'region-empty-hint', t(lang, 'region.empty.hint'));
    hint.dataset.role = 'region-empty-hint';
    wrap.append(cta, hint);
    return wrap;
  }

  const chosen = getChosenPlace();
  const card = el('div', 'region-card');
  card.dataset.role = 'region-card';
  card.append(el('div', 'region-overline', t(lang, 'region.yours')));
  const line = el('div', 'region-line');
  const city = el('span', 'region-city', displayedPlace(view.reg, chosen, lang));
  city.dataset.role = 'region-city';
  const nameWrap = el('span', 'region-name');
  nameWrap.append(document.createTextNode('· '));
  const nameEl = el('span', '', view.reg.name[lang]);
  nameEl.dataset.role = 'region-name';
  nameWrap.append(nameEl);
  const change = el('button', 'link-btn', t(lang, 'region.change'));
  change.type = 'button';
  change.dataset.role = 'region-change';
  change.setAttribute('aria-expanded', 'false');
  change.setAttribute('aria-controls', 'region-picker');
  change.addEventListener('click', (e) => openPanel(current, e.currentTarget));
  line.append(city, nameWrap, change);
  card.append(line);

  const rdata = view.data;
  if (rdata && typeof rdata.index === 'number') {
    const stats = el('div', 'region-stats');
    stats.dataset.role = 'region-stats';
    const idx = el('span', 'region-index', String(rdata.index));
    idx.dataset.role = 'region-index';
    stats.append(idx);
    stats.append(el('span', 'index-caption', t(lang, 'hero.index.of')));
    stats.append(el('span', 'status', statusLabel(lang, rdata.index, true)));
    if (isBackgroundRegion(rdata)) {
      stats.append(el('span', 'region-background', t(lang, 'region.background')));
    } else {
      const d = deltaSpan(lang, rdata.delta);
      d.dataset.role = 'region-delta';
      d.append(el('span', 'region-delta-week', ` ${t(lang, 'hero.week.change')}`));
      stats.append(d);
    }
    card.append(stats);
    card.style.setProperty('--region-tone', `var(${risk.tone(risk.status(rdata.index))})`);
  } else {
    card.append(el('p', 'region-unavailable', t(lang, 'region.unavailable')));
    card.style.setProperty('--region-tone', 'var(--text-muted)');
  }
  if (chosen) card.append(el('p', 'region-note', t(lang, 'region.note')));
  wrap.append(card);
  return wrap;
}

function afterRender(state) {
  if (panel && panelOpen) syncPanel(state);
  maybeShowConsentToast(state);
}

function render(appState) {
  if (typeof document === 'undefined') return;
  const host = document.querySelector('[data-section="regions"]');
  if (!host) return;
  current = appState;
  const { lang, snapshot } = appState;
  const personal = appState.region;
  host.replaceChildren();

  const choose = buildChooseBlock(lang, appState);
  if (choose) host.append(choose);

  const rows = rankedRegions(snapshot);
  if (!rows.length) {
    host.append(el('p', 'region-unavailable', t(lang, 'region.unavailable')));
    afterRender(appState);
    return;
  }
  // Место в строгом порядке по индексу — номер строки не зависит от
  // перестановки личного региона (он остаётся на своей позиции по индексу).
  const rankOf = new Map(rows.map((r, i) => [r.id, i + 1]));
  const lookup = quoteLookup(snapshot);

  const list = el('ol', 'regions-list');
  orderedForDisplay(rows, personal).forEach((row) => {
    const li = el('li', 'region-row');
    if (row.id === personal) {
      li.classList.add('is-personal');
      // ADR 0028/0069: личный регион пиннится вверху — первой строкой в DOM,
      // а на узких экранах ещё и CSS-порядком (класс-модификатор). Бейдж
      // «ваш регион» остаётся отдельным сигналом, порядок — не единственный.
      li.classList.add('region-row--pinned');
    }

    // Строка-раскрывалка: №, регион, индекс, Δ со знаком и цветом; личный регион — текстовым бейджем.
    const head = el('button', 'region-row-head');
    head.type = 'button';
    head.setAttribute('aria-expanded', 'false');
    const detailId = `region-detail-${row.id}`;
    head.setAttribute('aria-controls', detailId);
    head.append(el('span', 'region-rank', String(rankOf.get(row.id) ?? '')));
    head.append(el('span', 'region-name', region.get(row.id)?.name[lang] ?? row.id));
    if (row.id === personal) {
      // Бейдж текстом + aria — пометка не единственным полаганием на цвет (§12).
      head.append(el('span', 'region-yours', t(lang, 'regions.yours')));
      const bg = isBackgroundRegion(row);
      const signalsAria = needsSignalsNote(row) ? `, ${t(lang, 'region.signals.low')}` : '';
      const place = region.get(row.id)?.name[lang] ?? row.id;
      if (bg) {
        head.setAttribute('aria-label',
          `${place}, ${formatIndex(row.index)} ${t(lang, 'hero.index.of')}, ${t(lang, 'region.background')}, ${t(lang, 'regions.yours')}${signalsAria}`);
      } else {
        head.setAttribute('aria-label',
          `${place}, ${formatIndex(row.index)} ${t(lang, 'hero.index.of')}, ${formatDelta(row.delta)}, ${t(lang, 'regions.yours')}${signalsAria}`);
      }
    }
    const indexText = formatIndex(row.index);
    if (indexText) {
      head.append(el('span', 'region-row-index', `${indexText} ${t(lang, 'hero.index.of')}`));
    }
    head.append(isBackgroundRegion(row) ? backgroundNote(lang) : deltaSpan(lang, row.delta));
    if (needsSignalsNote(row)) head.append(signalsNote(lang));

    const detail = buildDetail(lang, row, snapshot.regions[row.id], row.id === personal, lookup);
    detail.id = detailId;
    detail.hidden = true;

    head.addEventListener('click', () => {
      const open = head.getAttribute('aria-expanded') === 'true';
      head.setAttribute('aria-expanded', String(!open));
      detail.hidden = open;
      head.classList.toggle('is-open', !open);
    });

    li.append(head, detail);
    list.append(li);
  });
  host.append(list);

  // Страновой под-блок (R08i): только при наличии блока countries в снапшоте;
  // без него — секция прежняя.
  const countries = countryRows(snapshot);
  if (countries) host.append(buildCountryBlock(lang, countries));
  afterRender(appState);
}

exports["rankedRegions"] = rankedRegions;
exports["orderedForDisplay"] = orderedForDisplay;
exports["formatIndex"] = formatIndex;
exports["needsSignalsNote"] = needsSignalsNote;
exports["statusLabel"] = statusLabel;
exports["personalChooseView"] = personalChooseView;
exports["countryRows"] = countryRows;
exports["render"] = render;
return exports;
}]);
factories.push(["js/sections/history.js", function (exports) {
const { t, date } = __ci_require("js/i18n.js");
const data = __ci_require("js/data.js");
const { isHistorical, historyBannerText } = __ci_require("js/sections/states.js");
const { signedDelta, arrowOf } = __ci_require("js/sections/trend.js");
const { sortSources } = __ci_require("js/sections/drivers.js");
const { statusLabel } = __ci_require("js/sections/regions.js");
const { deltaClass } = __ci_require("js/ui.js");
// Секция «История и источники» (регистрируется как 'history'): выбор недели из
// доступных снапшотов (≥6), просмотр старого снапшота с пометкой и датами,
// раскрытие смены версии методологии (§8.5), демо-разборы «где ошиблись / где
// были правы / где неопределённость» (§8.4), список источников недели.
// Плюс футер: «Следующая публикация» — ближайшее воскресенье 11:00 МСК
// (= 08:00 UTC; МСК круглый год UTC+3), показанное через Intl в фиксированном
// часовом поясе Europe/Moscow и подписанное «по мск» (§9, R62.1).
// Чистые швы (nextPublication, publicationLabel, methodologyNote, regionalGridNote,
// DEMO_REVIEWS, reviewFor) — без DOM, тестируются.


// Смена недели — оркестрация в app.js (владелец состояния и URL ?week=):
// секция только инициирует событие ci:weekchange {week}.

const LOCALES = { ru: 'ru-RU', en: 'en-US' };

// Ближайшая публикация — следующее воскресенье 11:00 МСК (§9). МСК не имеет
// перехода на летнее время (круглый год UTC+3), поэтому 11:00 МСК = 08:00 UTC.
// Возвращает момент времени; показ в фиксированном поясе — publicationLabel.
function nextPublication(from = new Date()) {
  const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate(), 8, 0, 0));
  const add = (0 - d.getUTCDay() + 7) % 7; // 0 = воскресенье
  if (add === 0 && from.getTime() >= d.getTime()) {
    d.setUTCDate(d.getUTCDate() + 7); // воскресенье после 08:00 UTC — следующая неделя
  } else {
    d.setUTCDate(d.getUTCDate() + add);
  }
  return d;
}

// «воскресенье, 11:00 по мск» / «Sunday, 11:00 MSK» — формат фиксированного
// часового пояса Europe/Moscow (не локального): публикация привязана к МСК,
// а не к поясу читателя (R62.1). Собирается из formatToParts, чтобы не
// зависеть от суффиксов ICU.
function publicationLabel(lang, d) {
  const locale = LOCALES[lang] ?? LOCALES.ru;
  const parts = new Intl.DateTimeFormat(locale, {
    weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    timeZone: 'Europe/Moscow',
  }).formatToParts(d);
  const get = (type) => (parts.find((p) => p.type === type) ?? {}).value ?? '';
  const tz = lang === 'en' ? 'MSK' : 'по мск';
  return `${get('weekday')}, ${get('hour')}:${get('minute')} ${tz}`;
}

// §8.5: смена версии методологии между просматриваемой неделей и текущей
// раскрывается строкой; совпадающие или неизвестные версии — без строки.
function methodologyNote(lang, viewed, current) {
  if (!viewed || !current || viewed === current) return '';
  return t(lang, 'history.methodology.note', { viewed, current });
}

// ADR 0028: версии таксономии регионов различаются (v1 — 6 строк, v2 — 12);
// смена сетки раскрывается заметкой рядом с methodologyNote. Пусто при
// совпадении/отсутствии версий, непусто при расхождении. Дата — TAXONOMY_V2_FROM.
function regionalGridNote(lang, viewed, current) {
  if (!viewed || !current || viewed === current) return '';
  return t(lang, 'history.taxonomy.note', { date: date(lang, data.TAXONOMY_V2_FROM) });
}

// §8.4: демо-разборы недель — где ошиблись / где были правы / где неопределённость.
const DEMO_REVIEWS = [
  {
    week: '2026-08-16',
    wrong: {
      ru: 'Неделя 16 августа: косвенные индикаторы подготовки сформировали ложный кластер — необычные госзакупки оказались плановыми сезонными закупками, а не сигналом подготовки. Вклад косвенных сигналов был ограничен потолком модели, поэтому индекс вырос меньше, чем предполагал первичный сигнал.',
      en: 'Week of 16 August: the shadow preparation indicators formed a false cluster — the unusual public procurements turned out to be routine seasonal purchases, not preparation signals. The shadow-signal ceiling limited their contribution, so the index rose less than the raw signal implied.',
    },
    right: {
      ru: 'Неделя 16 августа: рост индекса на +4 пункта корректно отразил подтверждённое наращивание военной логистики у театра — сигнал был независимо подтверждён спутниковыми снимками и двумя кластерами источников.',
      en: 'Week of 16 August: the +4 point rise correctly reflected confirmed military logistics build-up near the theatre — the signal was independently confirmed by satellite imagery and two distinct source clusters.',
    },
    uncertain: {
      ru: 'Неделя 16 августа: остаётся неопределённость вокруг транспортно-страховых сигналов: рост страховых надбавок частично идёт из аффилированных с одной из сторон кластеров, и независимого рыночного подтверждения недостаточно.',
      en: 'Week of 16 August: uncertainty remains around transport and insurance signals: the rise in insurance premiums comes partly from clusters affiliated with one of the parties, and independent market confirmation is insufficient.',
    },
  },
  {
    week: '2026-09-06',
    wrong: {
      ru: 'Неделя 6 сентября: мы недооценили скорость деэскалации — подписанная договорённость о прекращении огня снизила напряжение раньше, чем инерция индекса успела это отразить. Сдвиг был пойман только на следующей неделе.',
      en: 'Week of 6 September: we underestimated the speed of de-escalation — the signed ceasefire arrangement reduced tension faster than the index inertia could reflect it. The shift was only captured the following week.',
    },
    right: {
      ru: 'Неделя 6 сентября: пониженная уверенность по региону с неполным покрытием источников оказалась оправданной — поздняя верификация подтвердила, что часть региональных сигналов была шумом.',
      en: 'Week of 6 September: the lowered confidence for a region with incomplete source coverage proved justified — late verification confirmed that part of the regional signals was noise.',
    },
    uncertain: {
      ru: 'Неделя 6 сентября: неопределённость держится на закрытых переговорах — они принципиально не видны открытым источникам до публикации, поэтому индекс может запаздывать относительно реального снижения напряжения.',
      en: 'Week of 6 September: uncertainty comes from closed-door negotiations — they are inherently invisible to open sources until published, so the index may lag the actual easing of tension.',
    },
  },
];

function reviewFor(week) {
  return DEMO_REVIEWS.find((r) => r.week === week) ?? null;
}

// ---------- DOM ----------

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

// Источник недели: иконка типа (CSS, aria-hidden) + заголовок-ссылка +
// мета «тип · домен · дата публикации». Поле даты — publication_date (R55),
// легаси date — фолбэк; порядок — единая сортировка R56 (sortSources).
function sourceItem(lang, s) {
  const title = s.title?.[lang] ?? s.title?.ru ?? '';
  const type = ['primary', 'OSINT', 'secondary'].includes(s.source_type) ? s.source_type : 'secondary';
  return `<li class="source-row">
    <span class="src-type src-type--${type.toLowerCase()}" aria-hidden="true" title="${escapeHtml(t(lang, `sources.type.${type}`))}"></span>
    <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(title)}</a>
    <span class="source-meta">${escapeHtml(t(lang, `sources.type.${type}`))} · ${escapeHtml(s.domain)} · ${date(lang, s.publication_date ?? s.date, true)}</span>
  </li>`;
}

function renderFooter(appState) {
  const host = document.querySelector('[data-role="footer-next"]');
  if (!host) return;
  host.textContent = '';
  host.appendChild(document.createTextNode(t(appState.lang, 'footer.next', {
    when: publicationLabel(appState.lang, nextPublication()),
  })));
  // Атрибуция справочника GeoNames (ADR 0029, R19) — отдельной строкой в футере.
  host.appendChild(document.createElement('br'));
  const geo = document.createElement('span');
  geo.className = 'footer-geo';
  geo.textContent = t(appState.lang, 'footer.geo');
  host.appendChild(geo);
}

function render(appState) {
  if (typeof document === 'undefined') return;
  renderFooter(appState);
  const host = document.querySelector('[data-section="history"]');
  if (!host) return;
  const lang = appState.lang;
  const weeks = data.listWeeks();
  const week = appState.week ?? data.latest();
  const snapshot = appState.snapshot;
  const latest = data.latest();
  const historical = isHistorical(week, latest);

  const options = weeks.map((w) => {
    const label = `${date(lang, w)}${w === latest ? ` — ${t(lang, 'history.week.current')}` : ''}`;
    return `<option value="${w}"${w === week ? ' selected' : ''}>${escapeHtml(label)}</option>`;
  }).join('');

  const note = methodologyNote(lang, snapshot?.methodology, data.week(latest)?.methodology);
  // ADR 0028: смена региональной сетки — заметка рядом; секция скрыта, шов дормантен.
  const gridNote = regionalGridNote(
    lang,
    snapshot?.regions_taxonomy ?? '1.0',
    data.week(latest)?.regions_taxonomy ?? '1.0',
  );
  const review = reviewFor(week);
  const index = snapshot?.global?.index;
  const delta = snapshot?.global?.delta;

  host.innerHTML = `
    <div class="history-controls">
      <label class="history-label" for="history-week">${t(lang, 'history.week.label')}</label>
      <select id="history-week" class="history-select" data-role="history-select">
        ${options}
      </select>
    </div>
    ${historical && snapshot?.published ? `<p class="history-banner">${escapeHtml(historyBannerText(lang, snapshot))}</p>` : ''}
    <div class="history-meta">
      <span class="meta-item"><strong>${t(lang, 'meta.published')}</strong>: ${date(lang, snapshot?.published)}</span>
      <span class="meta-item"><strong>${t(lang, 'meta.through')}</strong>: ${date(lang, snapshot?.through)}</span>
      ${typeof index === 'number' ? `<span class="meta-item"><strong>${t(lang, 'history.index')}</strong>: ${index} ${t(lang, 'hero.index.of')}
        · ${escapeHtml(statusLabel(lang, index))}
        · <span class="delta ${deltaClass(delta) ?? ''}">${arrowOf(delta)} ${signedDelta(delta)}</span>
        ${t(lang, 'hero.week.change')}</span>` : ''}
      <span class="meta-item"><strong>${t(lang, 'history.methodology')}</strong>: ${escapeHtml(snapshot?.methodology ?? '—')}</span>
    </div>
    ${note ? `<p class="history-note">${escapeHtml(note)}</p>` : ''}
    ${gridNote ? `<p class="history-note history-note--grid">${escapeHtml(gridNote)}</p>` : ''}
    ${review ? `
    <div class="history-review">
      <h3>${t(lang, 'history.review.title', { date: date(lang, review.week) })}</h3>
      <div class="review-grid">
        <section class="review-card" aria-label="${escapeHtml(t(lang, 'history.review.wrong'))}">
          <h4>${t(lang, 'history.review.wrong')}</h4>
          <p>${escapeHtml(review.wrong[lang])}</p>
        </section>
        <section class="review-card" aria-label="${escapeHtml(t(lang, 'history.review.right'))}">
          <h4>${t(lang, 'history.review.right')}</h4>
          <p>${escapeHtml(review.right[lang])}</p>
        </section>
        <section class="review-card" aria-label="${escapeHtml(t(lang, 'history.review.uncertain'))}">
          <h4>${t(lang, 'history.review.uncertain')}</h4>
          <p>${escapeHtml(review.uncertain[lang])}</p>
        </section>
      </div>
    </div>` : ''}
    ${Array.isArray(snapshot?.sources) && snapshot.sources.length ? `
    <div class="history-sources">
      <h3>${t(lang, 'history.sources.title')}</h3>
      <ul class="source-list">
        ${sortSources(snapshot.sources).map((s) => sourceItem(lang, s)).join('')}
      </ul>
    </div>` : ''}`;

  host.querySelector('[data-role="history-select"]')
    ?.addEventListener('change', (e) => {
      document.dispatchEvent(new CustomEvent('ci:weekchange', { detail: { week: e.target.value } }));
    });
}

exports["nextPublication"] = nextPublication;
exports["publicationLabel"] = publicationLabel;
exports["methodologyNote"] = methodologyNote;
exports["regionalGridNote"] = regionalGridNote;
exports["DEMO_REVIEWS"] = DEMO_REVIEWS;
exports["reviewFor"] = reviewFor;
exports["render"] = render;
return exports;
}]);
factories.push(["js/sections/methodology.js", function (exports) {
const { t } = __ci_require("js/i18n.js");
const risk = __ci_require("js/risk.js");
const { el } = __ci_require("js/ui.js");
const { CRITERIA_LIST } = __ci_require("js/criteria.js");
// Секция «Методология» (регистрируется как 'methodology'): что модель измеряет
// и не измеряет, пробелы в данных, конфликты источников, случаи отказа,
// известные ложные срабатывания и пропуски (PRD §8.3, методология §12);
// обоснование порогов историческими якорями и версия методологии (R66);
// открытые вопросы PRD §19 + v1.3, перенесённые документально (R85).
// Метафора часов нигде не используется (R79). Контент статичен — из словаря
// i18n; формулы агрегации, веса, CAP и пороги в публичный UI не выносятся —
// публичны тип шкалы и направление критерия (ADR 0045).


// Пункты списков и якоря порогов — из ключей словаря (§11.3: жёстких строк нет).
const LIST_KEYS = {
  measures: ['method.measures.1'],
  notMeasures: ['method.not.1', 'method.not.2', 'method.not.3'],
  gaps: ['method.gaps.1', 'method.gaps.2', 'method.gaps.3', 'method.gaps.4', 'method.gaps.5',
    'method.regional.lowSignals'],
  sources: ['method.sources.1', 'method.sources.2', 'method.sources.3'],
  conflicts: ['method.conflicts.1', 'method.conflicts.2', 'method.conflicts.3'],
  failures: ['method.failures.1', 'method.failures.2', 'method.failures.3'],
  fpfn: ['method.fpfn.1', 'method.fpfn.2', 'method.fpfn.3'],
  definition: [
    'method.definition.1',
    'method.definition.2',
    'method.definition.3',
    'method.definition.4',
    'method.definition.5',
  ],
};

// Якоря порогов — ключи словаря в порядке risk.SCALE; сами диапазоны выводятся
// из risk.SCALE (таск 11: пороги живут только в risk.js — risk.SCALE и таблица
// не могут разойтись). Порядок ключей обязан совпадать с порядком SCALE.
const ANCHOR_KEYS = [
  'method.anchor.routine',
  'method.anchor.proxy',
  'method.anchor.local',
  'method.anchor.conv',
  'method.anchor.full',
  'method.anchor.extreme',
];

// Диапазоны шкалы из risk.SCALE: каждый следующий начинается с max+1 предыдущего.
function thresholdRanges() {
  let start = 0;
  return risk.SCALE.map((step) => {
    const range = `${start}–${step.max}`;
    start = step.max + 1;
    return range;
  });
}

// R05: полный перечень 46 критериев из js/criteria.js, сгруппированный по
// драйверам. Чистый шов: модель групп (заголовок драйвера + позиции) по языку —
// без DOM, тестируется. Названия драйверов — прозаические ключи словаря;
// названия и описания критериев — данные модуля criteria.js.
function criteriaModel(lang) {
  const groups = [];
  for (const c of CRITERIA_LIST) {
    let group = groups.find((g) => g.driver === c.driver);
    if (!group) {
      group = {
        driver: c.driver,
        title: t(lang, `method.criteria.driver.${c.driver.toLowerCase()}`),
        items: [],
      };
      groups.push(group);
    }
    group.items.push({
      id: c.id,
      name: c.name[lang],
      desc: c.desc[lang],
      // Шкала и направление — только идентификаторы; подписи берёт рендер из
      // словаря (ADR 0045). Здесь чисел нет: диапазоны и CAP закрыты.
      scale: c.scale,
      dir: c.dir,
    });
  }
  return groups;
}

// Чипы «направление» и «тип шкалы» — публичная часть методологии (ADR 0045):
// сама формула агрегации, веса и пороги остаются закрытыми.
function criteriaMetaNode(lang, item) {
  const meta = el('div', 'method-criteria-meta');
  meta.appendChild(el('span', 'method-criteria-chip', t(lang, `method.criteria.dir.${item.dir}`)));
  meta.appendChild(el('span', 'method-criteria-chip', t(lang, `method.criteria.scale.${item.scale}`)));
  return meta;
}

// Сворачиваемая группа драйвера: <details>/<summary> — нативная a11y
// (клавиатура и скринридер без скриптов). DOM только createElement + textContent.
function criteriaGroupNode(group, lang) {
  const details = el('details', 'method-criteria-group');
  const summary = el('summary', 'method-criteria-summary');
  summary.appendChild(el('span', 'method-criteria-driver', group.title));
  summary.appendChild(el('span', 'method-criteria-count', String(group.items.length)));
  details.appendChild(summary);
  const ul = el('ul', 'method-criteria-list');
  for (const item of group.items) {
    const li = el('li', 'method-criteria-item');
    const head = el('div', 'method-criteria-head');
    head.appendChild(el('span', 'method-criteria-id', item.id));
    head.appendChild(el('span', 'method-criteria-name', item.name));
    li.appendChild(head);
    li.appendChild(criteriaMetaNode(lang, item));
    li.appendChild(el('div', 'method-criteria-desc', item.desc));
    ul.appendChild(li);
  }
  details.appendChild(ul);
  return details;
}

// Блок «Полный перечень критериев» для раздела (R05). Сигналы — без формул
// агрегации и порогов; тип шкалы и направление критерия публичны (ADR 0045).
function criteriaBlock(lang) {
  const block = el('div', 'method-block');
  block.appendChild(el('h3', '', t(lang, 'method.criteria.title')));
  block.appendChild(el('p', '', t(lang, 'method.criteria.intro')));
  for (const group of criteriaModel(lang)) {
    block.appendChild(criteriaGroupNode(group, lang));
  }
  return block;
}

function list(lang, keys) {
  return `<ul>${keys.map((k) => `<li>${t(lang, k)}</li>`).join('')}</ul>`;
}

// Термин из заголовка сайта («глобальный военный конфликт») обязан быть
// определён до описания модели: иначе состояние «Опасно» легко прочитать как
// констатацию идущей войны. DOM — createElement + textContent.
function definitionBlock(lang) {
  const block = el('div', 'method-block');
  block.appendChild(el('h3', '', t(lang, 'method.definition.title')));
  for (const key of LIST_KEYS.definition) {
    block.appendChild(el('p', '', t(lang, key)));
  }
  return block;
}

function render(appState) {
  if (typeof document === 'undefined') return;
  const host = document.querySelector('[data-section="methodology"]');
  if (!host) return;
  const lang = appState.lang;
  const version = appState.snapshot?.methodology;

  const ranges = thresholdRanges();
  const anchors = ANCHOR_KEYS.map((key, i) =>
    `<tr><td>${t(lang, key)}</td><td>${ranges[i]}</td></tr>`).join('');

  host.innerHTML = `
    <div class="method-block">
      <h3>${t(lang, 'method.measures.title')}</h3>
      ${list(lang, LIST_KEYS.measures)}
    </div>
    <div class="method-block">
      <h3>${t(lang, 'method.sources.title')}</h3>
      ${list(lang, LIST_KEYS.sources)}
    </div>
    <div class="method-block">
      <h3>${t(lang, 'method.not.title')}</h3>
      ${list(lang, LIST_KEYS.notMeasures)}
    </div>
    <div class="method-block">
      <h3>${t(lang, 'method.gaps.title')}</h3>
      ${list(lang, LIST_KEYS.gaps)}
    </div>
    <div class="method-block">
      <h3>${t(lang, 'method.conflicts.title')}</h3>
      ${list(lang, LIST_KEYS.conflicts)}
    </div>
    <div class="method-block">
      <h3>${t(lang, 'method.failures.title')}</h3>
      ${list(lang, LIST_KEYS.failures)}
    </div>
    <div class="method-block">
      <h3>${t(lang, 'method.fpfn.title')}</h3>
      ${list(lang, LIST_KEYS.fpfn)}
    </div>
    <div class="method-block">
      <h3>${t(lang, 'method.thresholds.title')}</h3>
      <p>${t(lang, 'method.thresholds.intro')}</p>
      <table class="method-table">
        <thead><tr><th>${t(lang, 'method.anchor.col.event')}</th><th>${t(lang, 'method.anchor.col.range')}</th></tr></thead>
        <tbody>${anchors}</tbody>
      </table>
    </div>
    <div class="method-block">
      <h3>${t(lang, 'method.version.title')}</h3>
      <p>${t(lang, 'method.version.text', { version: version ?? '—' })}</p>
      <p>${t(lang, 'method.version.note')}</p>
    </div>`;
  // Перечень критериев — сразу после «Что модель измеряет»: это первое, что
  // ищет посетитель раздела (R05); прочие блоки методологии — после него.
  const anchor = host.querySelector('.method-block');
  host.insertBefore(criteriaBlock(lang), anchor?.nextSibling ?? null);
  // Определение термина — самый первый блок раздела.
  host.insertBefore(definitionBlock(lang), host.firstChild);
}

exports["thresholdRanges"] = thresholdRanges;
exports["criteriaModel"] = criteriaModel;
exports["render"] = render;
return exports;
}]);
factories.push(["js/sections/feedback.js", function (exports) {
const { t } = __ci_require("js/i18n.js");
const { el } = __ci_require("js/ui.js");
// Секция «Обратная связь» (регистрируется как 'feedback' в render.js): форма
// пожелания/замечания/вопроса с отправкой через FormSubmit AJAX на почту
// владельца. Антиспам многослойный и чисто тестируемый (без DOM):
// honeypotCheck / timingCheck / rateLimit / originAllowed / timingToken /
// validateFeedback. Ловушки (honeypot, время, rate-limit, origin, подделка
// токена) не роняют форму — показывают фейковый успех и молча не отправляют.
// Ограничение честное: инфраструктурный DDoS статического сайта на GitHub
// Pages клиентским кодом не закрывается — закрывается только злоупотребление
// самой формой; флод отправок режется rate-limit'ом с бэкоффом.
// DOM собирается только через el() (createElement + textContent), ввод
// пользователя нигде не отображается обратно в DOM.


// Белый список тем и лимиты — константы модуля (единственный источник).
const FEEDBACK_TOPICS = ['wish', 'remark', 'question', 'digest'];
const MIN_MESSAGE = 5;
const MAX_MESSAGE = 4000;
const TIMING_MIN_MS = 2000;
// Бэкофф повторных отправок: 1-я сразу, далее 30 с → 120 с → 300 с (4+ ждут 300 с).
const RATE_LIMIT_STEPS_MS = [30000, 120000, 300000];

// Имена honeypot-полей — намеренно нестандартные (НЕ 'honeypot'/'email_confirm'):
// легитимный пользователь их не видит и не заполняет.
const HONEYPOT_FIELDS = ['contact_me', 'company_site', 'site_url'];

// Транспорт — единственное место адреса в модуле (внешний HTTPS, ок с file://).
const ENDPOINT = 'https://formsubmit.co/ajax/Zasik2008@yandex.ru';
// Статический сайт: отправка только со своего origin; 'null' — file:// в браузере.
const ALLOWED_ORIGINS = ['https://cassindex.ru', 'https://www.cassindex.ru', 'null', null];

// Соль токена времени — строка в коде модуля, секретов в репозитории нет
// (токен — от простой подмены скрытого поля, не от целенаправленного обхода).
const TOKEN_SALT = 'ci-feedback-token-v1';

// Состояние rate-limit — в памяти сессии модуля (localStorage не трогаем).
const rateState = { attempts: [] };

// --- Чистые швы (без DOM, покрыты tests/feedback.test.js) ---

// Бот, заполнивший любое скрытое поле. formData — FormData или plain object.
function honeypotCheck(formData) {
  for (const name of HONEYPOT_FIELDS) {
    const value = typeof formData?.get === 'function' ? formData.get(name) : formData?.[name];
    if (typeof value === 'string' && value !== '') return true;
  }
  return false;
}

// Ловушка времени: заполнение быстрее TIMING_MIN_MS — бот.
function timingCheck(ms) {
  return Number.isFinite(ms) && ms >= TIMING_MIN_MS;
}

// Rate-limit повторных отправок: state {attempts:[timestamps ms]} — моменты
// успешных отправок. now прокидывается снаружи для детерминизма тестов.
// Первая отправка (attempts пуст) — сразу; далее бэкофф по RATE_LIMIT_STEPS_MS,
// шаг не выше последнего. retryAfterMs — сколько ждать от now (0 если можно).
function rateLimit(state, now = Date.now()) {
  const attempts = Array.isArray(state?.attempts) ? state.attempts : [];
  if (attempts.length === 0) return { allowed: true, retryAfterMs: 0 };
  const wait = RATE_LIMIT_STEPS_MS[Math.min(attempts.length - 1, RATE_LIMIT_STEPS_MS.length - 1)];
  const last = attempts[attempts.length - 1];
  const retryAfterMs = Math.max(0, last + wait - now);
  return { allowed: retryAfterMs === 0, retryAfterMs };
}

// Отправка только со своего origin (список — константа модуля, шов — функция).
function originAllowed(origin, allowedOrigins) {
  return Array.isArray(allowedOrigins) && allowedOrigins.includes(origin);
}

// Токен времени: форма показана в момент issuedAt; валиден, если с момента
// отрисовки прошло >= TIMING_MIN_MS (та же семантика, что у timingCheck).
function timingToken(issuedAt, now) {
  return timingCheck(now - issuedAt);
}

// Валидация полей: message обязателен 5..4000 (по строке после trim), replyTo
// опционален, но если не пуст — строгий email; topic — из белого списка.
function validateFeedback({ topic, message, replyTo } = {}) {
  const errors = {};
  if (!FEEDBACK_TOPICS.includes(topic)) errors.topic = 'topic';
  const text = typeof message === 'string' ? message.trim() : '';
  if (text.length < MIN_MESSAGE || text.length > MAX_MESSAGE) errors.message = 'length';
  if (replyTo !== undefined && replyTo !== null && String(replyTo).trim() !== '') {
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(String(replyTo).trim())) {
      errors.replyTo = 'email';
    }
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

// --- Токен времени: подпись и проверка скрытого поля ---

function tokenHash(at) {
  const s = `${TOKEN_SALT}:${at}`;
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h + s.charCodeAt(i)) % 1000003;
  return String(h);
}

function issueToken(now) {
  return JSON.stringify({ at: now, sig: tokenHash(now) });
}

// Скрытое поле несёт {at, sig}; подделка не проходит: sig пересчитывается
// от at по соли модуля, а на прошедшее с отрисовки время действует timingToken.
function tokenValid(raw, now) {
  if (typeof raw !== 'string' || raw === '') return false;
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return false;
  }
  if (typeof parsed?.at !== 'number' || parsed.sig !== tokenHash(parsed.at)) return false;
  return timingToken(parsed.at, now);
}

// --- DOM-рендер секции ---

function field(lang, { labelKey, input, hintKey = null, errorKey = null }) {
  const wrap = el('div', 'feedback-field');
  const id = `feedback-${input.name}`;
  input.id = id;
  const label = el('label', 'feedback-label', t(lang, labelKey));
  label.setAttribute('for', id);
  wrap.appendChild(label);
  wrap.appendChild(input);
  let hint = null;
  if (hintKey) {
    hint = el('p', 'feedback-hint', t(lang, hintKey));
    hint.id = `${id}-hint`;
    input.setAttribute('aria-describedby', hint.id);
    wrap.appendChild(hint);
  }
  let error = null;
  if (errorKey) {
    error = el('p', 'feedback-error');
    error.id = `${id}-error`;
    error.hidden = true;
    if (hint) input.setAttribute('aria-describedby', `${hint.id} ${error.id}`);
    else input.setAttribute('aria-describedby', error.id);
    wrap.appendChild(error);
  }
  return { wrap, input, error };
}

function honeypotNode(lang) {
  // Ловушки: visibility:hidden (не display:none — боты их всё равно «видят»),
  // из фокуса и автозаполнения, aria-hidden для скринридера.
  const wrap = el('div', 'feedback-hp');
  wrap.setAttribute('aria-hidden', 'true');
  for (const name of HONEYPOT_FIELDS) {
    const input = el('input', 'feedback-hp-input');
    input.type = 'text';
    input.name = name;
    input.tabIndex = -1;
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('aria-label', t(lang, 'feedback.hp.label'));
    wrap.appendChild(input);
  }
  return wrap;
}

// Одна отправка: сначала молчаливые ловушки (фейковый успех), затем валидация
// полей, затем fetch. Неудача fetch — честная ошибка, текст в поле сохранён.
async function send(form, ui, lang) {
  const { status, button } = ui;
  const setStatus = (key) => { status.textContent = t(lang, key); };
  const data = new FormData(form);
  button.disabled = true;
  setStatus('feedback.status.sending');
  try {
    const now = Date.now();
    const trapped = honeypotCheck(data)
      || !tokenValid(data.get('form_token'), now)
      || !rateLimit(rateState, now).allowed
      || !originAllowed(window.location.origin, ALLOWED_ORIGINS);
    if (trapped) {
      // Молчаливая нейтрализация: бот получает фейковый успех, отправки нет.
      setStatus('feedback.status.sent');
      form.reset();
      return;
    }
    const check = validateFeedback({
      topic: data.get('topic'),
      message: data.get('message'),
      replyTo: data.get('reply_to'),
    });
    if (!check.ok) {
      ui.messageError.hidden = !check.errors.message;
      if (check.errors.message) ui.messageError.textContent = t(lang, 'feedback.error.message');
      ui.messageInput.classList.toggle('feedback-input--error', Boolean(check.errors.message));
      ui.replyError.hidden = !check.errors.replyTo;
      if (check.errors.replyTo) ui.replyError.textContent = t(lang, 'feedback.error.replyTo');
      ui.replyInput.classList.toggle('feedback-input--error', Boolean(check.errors.replyTo));
      setStatus('feedback.status.invalid');
      return;
    }
    const topicLabel = t(lang, `feedback.topic.${data.get('topic')}`);
    const body = {
      _subject: t(lang, 'feedback.subject', { topic: topicLabel }),
      topic: data.get('topic'),
      message: data.get('message'),
    };
    if (String(data.get('reply_to') ?? '').trim() !== '') body.reply_to = data.get('reply_to');
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    rateState.attempts.push(Date.now());
    form.reset();
    form.querySelector('[name="form_token"]').value = issueToken(Date.now());
    setStatus('feedback.status.sent');
  } catch {
    // Сетевая ошибка / недоступность FormSubmit: текст сохранён в поле.
    setStatus('feedback.status.error');
  } finally {
    button.disabled = false;
  }
}

function render(appState) {
  if (typeof document === 'undefined') return;
  const host = document.querySelector('[data-section="feedback"]');
  if (!host) return;
  const lang = appState.lang;
  host.textContent = '';

  const form = el('form', 'feedback-form');
  form.noValidate = true;

  const topicSelect = el('select', 'feedback-input');
  topicSelect.name = 'topic';
  for (const topic of FEEDBACK_TOPICS) {
    const option = el('option', '', t(lang, `feedback.topic.${topic}`));
    option.value = topic;
    topicSelect.appendChild(option);
  }
  form.appendChild(field(lang, { labelKey: 'feedback.topic.label', input: topicSelect }).wrap);

  const messageInput = el('textarea', 'feedback-input');
  messageInput.name = 'message';
  messageInput.maxLength = MAX_MESSAGE;
  messageInput.required = true;
  const message = field(lang, {
    labelKey: 'feedback.message.label',
    input: messageInput,
    hintKey: 'feedback.message.hint',
    errorKey: 'feedback.error.message',
  });
  form.appendChild(message.wrap);

  const replyInput = el('input', 'feedback-input');
  replyInput.type = 'email';
  replyInput.name = 'reply_to';
  replyInput.setAttribute('autocomplete', 'email');
  const reply = field(lang, {
    labelKey: 'feedback.reply.label',
    input: replyInput,
    errorKey: 'feedback.error.replyTo',
  });
  form.appendChild(reply.wrap);

  form.appendChild(honeypotNode(lang));

  const tokenInput = el('input');
  tokenInput.type = 'hidden';
  tokenInput.name = 'form_token';
  tokenInput.value = issueToken(Date.now());
  form.appendChild(tokenInput);

  const button = el('button', 'feedback-btn', t(lang, 'feedback.submit'));
  button.type = 'submit';
  form.appendChild(button);

  const status = el('p', 'feedback-status');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  form.appendChild(status);

  const ui = {
    status,
    button,
    messageInput,
    messageError: message.error,
    replyInput,
    replyError: reply.error,
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void send(form, ui, lang);
  });

  host.appendChild(form);
  // Раскрытие обработки данных — мелким текстом под формой (R05i).
  host.appendChild(el('p', 'feedback-note', t(lang, 'feedback.note')));
}

exports["FEEDBACK_TOPICS"] = FEEDBACK_TOPICS;
exports["MIN_MESSAGE"] = MIN_MESSAGE;
exports["MAX_MESSAGE"] = MAX_MESSAGE;
exports["TIMING_MIN_MS"] = TIMING_MIN_MS;
exports["RATE_LIMIT_STEPS_MS"] = RATE_LIMIT_STEPS_MS;
exports["HONEYPOT_FIELDS"] = HONEYPOT_FIELDS;
exports["honeypotCheck"] = honeypotCheck;
exports["timingCheck"] = timingCheck;
exports["rateLimit"] = rateLimit;
exports["originAllowed"] = originAllowed;
exports["timingToken"] = timingToken;
exports["validateFeedback"] = validateFeedback;
exports["render"] = render;
return exports;
}]);
factories.push(["js/render.js", function (exports) {
const { t } = __ci_require("js/i18n.js");
const { render: heroRender } = __ci_require("js/sections/hero.js");
const { render: precursorRender } = __ci_require("js/sections/precursor.js");
const { render: trustRender } = __ci_require("js/sections/trust.js");
const { render: contributionRender } = __ci_require("js/sections/contribution.js");
const { render: driversRender } = __ci_require("js/sections/drivers.js");
const { render: trendRender } = __ci_require("js/sections/trend.js");
const { render: regionsRender } = __ci_require("js/sections/regions.js");
const { render: statesRender } = __ci_require("js/sections/states.js");
const { render: historyRender } = __ci_require("js/sections/history.js");
const { render: methodologyRender } = __ci_require("js/sections/methodology.js");
const { render: feedbackRender } = __ci_require("js/sections/feedback.js");
// render.js — вся DOM-разметка всех секций. Скелет dispatch: таск 02 регистрирует
// рендереры секций через registerSection(); renderAll проходит по SECTIONS и вызывает
// зарегистрированные. appState: { lang, region, detected, week, snapshot, dataState }.


const SECTIONS = [
  'hero',
  'precursor',
  'trust',
  'contribution',
  'regions',
  'trend',
  'drivers',
  'states',
  'history',
  'methodology',
  'feedback',
];

const registry = new Map();

// Секция hero — первая; остальные регистрируют свои таски.
registerSection('hero', heroRender);
registerSection('precursor', precursorRender);
registerSection('trust', trustRender);
registerSection('contribution', contributionRender);
registerSection('drivers', driversRender);
registerSection('trend', trendRender);
registerSection('regions', regionsRender);
registerSection('states', statesRender);
registerSection('history', historyRender);
registerSection('methodology', methodologyRender);
registerSection('feedback', feedbackRender);

function registerSection(name, renderFn) {
  if (!SECTIONS.includes(name)) return false;
  registry.set(name, renderFn);
  return true;
}

// renderSection(name, appState) → true если секция отрендерена, false если рендерер
// ещё не зарегистрирован (скелет; таск 02 наполняет).
function renderSection(name, appState) {
  const fn = registry.get(name);
  if (typeof fn !== 'function') return false;
  fn(appState);
  return true;
}

function renderAll(appState) {
  const rendered = [];
  for (const name of SECTIONS) {
    if (renderSection(name, appState)) rendered.push(name);
  }
  return rendered;
}

// applyI18n(root, lang) — проставляет текст по [data-i18n] из словаря (§11.3:
// жёстких строк вне словаря нет; дефолтная RU-разметка в HTML заменяется здесь).
function applyI18n(root, lang) {
  if (!root?.querySelectorAll) return;
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(lang, key);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(lang, el.getAttribute('data-i18n-aria')));
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(lang, el.getAttribute('data-i18n-placeholder')));
  });
}

exports["SECTIONS"] = SECTIONS;
exports["registerSection"] = registerSection;
exports["renderSection"] = renderSection;
exports["renderAll"] = renderAll;
exports["applyI18n"] = applyI18n;
return exports;
}]);
factories.push(["js/demo.js", function (exports) {
const { t } = __ci_require("js/i18n.js");
// Демо-панель A01 (История 28): неприметная ссылка в футере открывает панель
// с 4 состояниями продукта. Подмена данных — только в текущей сессии, помечена
// «демо», в продакшен-потоке данных не участвует (app.js держит режим в памяти).
// Чистые швы (DEMO_MODES, applyDemo, demoModeLabel) — без DOM, тестируются.


const DEMO_MODES = ['critical', 'delayed', 'insufficient', 'unavailable'];

// Демо-значение крит-режима: внутри диапазона 81–96 §10 («Критически опасно»).
const CRITICAL_DEMO_INDEX = 85;

// applyDemo(appState, mode) → новый appState с подменёнными данными.
// Не мутирует вход: подмена — копия снапшота; null/'off' — состояние как есть.
function applyDemo(state, mode) {
  if (!mode || mode === 'off' || !DEMO_MODES.includes(mode)) return state;
  const snap = state.snapshot ?? {};
  if (mode === 'critical') {
    return {
      ...state,
      snapshot: {
        ...snap,
        global: { ...(snap.global ?? {}), index: CRITICAL_DEMO_INDEX },
      },
    };
  }
  if (mode === 'delayed' || mode === 'insufficient') {
    return {
      ...state,
      dataState: mode,
      snapshot: { ...snap, dataState: mode },
    };
  }
  // unavailable — понятный экран с кнопкой повтора (states.js), как при битом файле.
  return {
    ...state,
    dataState: 'unavailable',
    unavailable: true,
    errors: [...(state.errors ?? []), 'demo: model unavailable'],
    snapshot: {
      ...snap,
      dataState: 'unavailable',
      unavailable: true,
      global: null,
      regions: {},
      trend: [],
      drivers: [],
      sources: [],
    },
  };
}

function demoModeLabel(lang, mode) {
  return t(lang, `demo.${mode}`);
}

// ---------- DOM: панель, баннер «демо», событие ci:demo ----------

function buildPanel(host, lang, activeMode) {
  host.innerHTML = `
    <div class="demo-panel" role="dialog" aria-label="${t(lang, 'demo.title')}">
      <p class="demo-hint">${t(lang, 'demo.hint')}</p>
      <div class="demo-actions" data-role="demo-actions"></div>
      <button type="button" class="demo-close" data-role="demo-close">${t(lang, 'demo.close')}</button>
    </div>`;
  const actions = host.querySelector('[data-role="demo-actions"]');
  for (const mode of DEMO_MODES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'demo-btn';
    b.dataset.demo = mode;
    b.setAttribute('aria-pressed', String(mode === activeMode));
    b.textContent = demoModeLabel(lang, mode);
    b.addEventListener('click', () => {
      const next = mode === activeMode ? null : mode;
      document.dispatchEvent(new CustomEvent('ci:demo', { detail: { mode: next } }));
    });
    actions.appendChild(b);
  }
  const off = document.createElement('button');
  off.type = 'button';
  off.className = 'demo-btn demo-btn--off';
  off.setAttribute('aria-pressed', String(!activeMode));
  off.textContent = t(lang, 'demo.off');
  off.addEventListener('click', () => {
    document.dispatchEvent(new CustomEvent('ci:demo', { detail: { mode: null } }));
  });
  actions.appendChild(off);
  host.querySelector('[data-role="demo-close"]').addEventListener('click', () => { host.hidden = true; });
}

// Панель и баннер живут вне продакшен-потока: их содержимое собирает demo.js,
// а app.js только применяет applyDemo к appState перед renderAll.
function initDemo(getLang) {
  if (typeof document === 'undefined') return;
  const link = document.querySelector('[data-role="demo-link"]');
  const panel = document.querySelector('[data-role="demo-panel"]');
  const banner = document.querySelector('[data-role="demo-banner"]');
  if (!link || !panel || !banner) return;

  let activeMode = null;

  function sync() {
    const lang = getLang();
    buildPanel(panel, lang, activeMode);
    if (activeMode) {
      banner.hidden = false;
      banner.textContent = t(lang, 'demo.banner', { mode: demoModeLabel(lang, activeMode) });
    } else {
      banner.hidden = true;
      banner.textContent = '';
    }
  }

  link.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) sync();
  });

  document.addEventListener('ci:demo', (e) => {
    activeMode = e.detail?.mode ?? null;
    sync();
  });
}

exports["DEMO_MODES"] = DEMO_MODES;
exports["CRITICAL_DEMO_INDEX"] = CRITICAL_DEMO_INDEX;
exports["applyDemo"] = applyDemo;
exports["demoModeLabel"] = demoModeLabel;
exports["initDemo"] = initDemo;
return exports;
}]);
factories.push(["js/app.js", function (exports) {
const data = __ci_require("js/data.js");
const region = __ci_require("js/region.js");
const analytics = __ci_require("js/analytics.js");
const { t } = __ci_require("js/i18n.js");
const { renderAll, applyI18n } = __ci_require("js/render.js");
const { applyDemo, initDemo } = __ci_require("js/demo.js");
const { resolveLang, parseWeekParam, createToast } = __ci_require("js/ui.js");
// app.js — оркестрация: регион, неделя (?week=), data-state, первый render.
// Скелет: собирает appState и дергает renderAll; глубокая обвязка событий — таск 02+.



function resolveWeek() {
  try {
    return parseWeekParam(location.search);
  } catch {
    /* вне браузера */
  }
  return null;
}

// appState — единый контракт между app и render:
// { lang, region (id|null), detected (id|null), week (YYYY-MM-DD|null),
//   snapshot, dataState, unavailable:boolean, errors:string[] }
// Демо-подмена (A01): режим держится в памяти сессии и применяется к копии
// состояния через applyDemo — на данные файлов и продакшен-поток не влияет.
let demoMode = null;

function currentState() {
  return applyDemo(buildState(), demoMode);
}

function buildState() {
  const lang = resolveLang();
  const tz = typeof Intl !== 'undefined'
    ? Intl.DateTimeFormat().resolvedOptions().timeZone
    : null;
  // tz-детект — только после согласия region_consent (R49–R51, opt-in для всех):
  // без granted регион не определяется и sessionStorage-детект не пишется.
  const detected = region.consent.status().status === 'granted' ? region.detect(tz) : null;
  const regionId = region.current() ?? detected;
  const weekKey = resolveWeek();
  const snapshot = data.week(weekKey ?? undefined);
  return {
    lang,
    region: regionId,
    detected,
    week: snapshot.date ?? data.latest(),
    snapshot,
    dataState: snapshot.dataState,
    unavailable: !!snapshot.unavailable,
    errors: snapshot.errors ?? [],
  };
}

function renderApp(state) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = state.lang;
    document.title = t(state.lang, 'app.title');
    document.querySelector('meta[name="description"]')
      ?.setAttribute('content', t(state.lang, 'app.description'));
    applyI18n(document, state.lang);
  }
  return renderAll(state);
}

// aria-live: объявления скринридеру о смене региона/языка (R71).
function announce(lang, key, vars) {
  const live = document.querySelector('[data-role="a11y-live"]');
  if (live) live.textContent = t(lang, key, vars);
}

// ADR 0028: устаревшее/недоступное значение региона (напр. 'europe') при явном
// ручном выборе не выбирается; один раз за сессию — тост. Тихий авторежим
// (detect/current) сюда не попадает и сообщений не даёт.
let staleRegionToastShown = false;

function showStaleRegionToast(lang) {
  if (staleRegionToastShown) return;
  const host = document.querySelector('#overview');
  if (!host) return;
  staleRegionToastShown = true;
  const toast = createToast({
    text: t(lang, 'region.toast.stale'),
    dismiss: { label: t(lang, 'region.toast.dismiss'), onClick: () => toast.remove() },
  });
  host.appendChild(toast);
}

// URL ?week=: текущая неделя — без параметра, архивная — с ним (§8.6).
function navigateToWeek(week) {
  try {
    const url = new URL(location.href);
    if (week === data.latest()) {
      url.searchParams.delete('week');
    } else {
      url.searchParams.set('week', week);
    }
    history.pushState(null, '', url);
  } catch {
    /* вне браузера — состояние пересоберётся без URL */
  }
}

let navToggleInit = false;

function initNavToggle() {
  if (navToggleInit) return;
  const btn = document.querySelector('[data-role="nav-toggle"]');
  const nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  navToggleInit = true;
  document.documentElement.classList.add('js-nav');
  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    setOpen(!open);
  });
  nav.addEventListener('click', (e) => {
    if (e.target && e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

function init() {
  const state = buildState();
  if (typeof document !== 'undefined') {
    initNavToggle();
    // Демо-панель A01: ci:demo меняет только сессионный режим подмены.
    document.addEventListener('ci:demo', (e) => {
      demoMode = e.detail?.mode ?? null;
      renderApp(currentState());
    });
    initDemo(() => resolveLang());
    // Аналитика: счётчик грузится только при уже выданном согласии
    // (cassandra.analytics.consent); при отсутствии ответа — показывает баннер hero.js.
    analytics.maybeInit();
    // Выбор региона из панели hero: запоминание — только по явному «Запомнить» (R49.1).
    document.addEventListener('ci:regionchange', (e) => {
      const { id, persist, place } = e.detail ?? {};
      if (!id) return;
      // Устаревшее (вне текущей сетки) значение — забываем, один раз предупреждаем.
      if (!region.isCurrent(id)) {
        showStaleRegionToast(resolveLang());
        return;
      }
      region.choose(id, { persist: !!persist });
      const next = currentState();
      renderApp(next);
      const reg = region.get(id);
      const rdata = next.snapshot?.regions?.[id];
      // Место — ровно то, что отрисовано в карточке: город/столица страны из
      // поиска либо админцентр региона (чипы, геолокация, перезагрузка).
      announce(next.lang, 'a11y.region.changed', {
        city: place?.[next.lang] ?? reg.city[next.lang],
        region: reg.name[next.lang],
        index: rdata ? rdata.index : '—',
      });
    });
    // Согласие region_consent из toast hero: теперь можно детектить — перерендер.
    document.addEventListener('ci:consent', () => renderApp(currentState()));
    // Смена недели из секции истории: владелец состояния и URL — app.js.
    // pushState ?week= (latest — без параметра), затем полный перерендер.
    document.addEventListener('ci:weekchange', (e) => {
      const week = e.detail?.week;
      if (!week || !data.listWeeks().includes(week)) return;
      navigateToWeek(week);
      renderApp(currentState());
    });
    // Кнопки «назад/вперёд» после pushState: неделя уже в URL — пересобираем состояние.
    if (typeof window !== 'undefined') {
      window.addEventListener('popstate', () => renderApp(currentState()));
    }
  }
  renderApp(state);
  // «Model unavailable» / битый снапшот: состояние уже в данных (R63.1);
  // UI с кнопкой повтора — таск 06, здесь только событие.
  if (typeof document !== 'undefined') {
    document.dispatchEvent(new CustomEvent('ci:ready', { detail: state }));
  }
  return state;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

exports["resolveLang"] = resolveLang;
exports["resolveWeek"] = resolveWeek;
exports["buildState"] = buildState;
exports["renderApp"] = renderApp;
exports["init"] = init;
return exports;
}]);
factories.push(["js/share.js", function (exports) {
const { t, date } = __ci_require("js/i18n.js");
const risk = __ci_require("js/risk.js");
const region = __ci_require("js/region.js");
const data = __ci_require("js/data.js");
const { formatDelta, deltaArrow } = __ci_require("js/sections/hero.js");
const { resolveLang, parseWeekParam } = __ci_require("js/ui.js");
// js/share.js — share-карточка 1200×630 (История 21, R80): canvas → PNG → download,
// Web Share API с файловой шарой где поддерживается (Решение п.9).
// Чистые швы (cardLayout, cardColors, shareFileName) — без DOM/canvas, тестируются.
// Модуль сам биндится к [data-role="share-btn"] — app.js не правим.


const CARD_W = 1200;
const CARD_H = 630;

// Палитра карточки — HEX тех же токенов §14.4, что и у сайта (canvas не умеет var()).
const COLORS = {
  bg: '#0A0E12',
  text: '#E6EDF3',
  secondary: '#8B949E',
  muted: '#6B7280',
  accent: '#58A6FF',
  border: '#232B36',
  states: {
    calm: '#3FB950',
    tense: '#A8B06B',
    danger: '#D29922',
    very: '#D17F52',
    critical: '#F85149',
    extreme: '#A83A3A',
  },
};

function cardColors() {
  return COLORS;
}

// Тон '--state-*'/'--text-secondary' → HEX из палитры карточки.
function resolveTone(tone) {
  if (!tone) return COLORS.secondary;
  if (tone.startsWith('--state-')) return COLORS.states[tone.slice(8)] ?? COLORS.secondary;
  if (tone === '--text-secondary') return COLORS.secondary;
  return COLORS.secondary;
}

// cardLayout(lang, snapshot, regionId) → упорядоченные элементы карточки (образец R80):
// CASSANDRA INDEX / «72 / 100 · VERY DANGEROUS» / «↑ +6 THIS WEEK» /
// «Your region: Europe · 74 / 100» (только регион, без города) / дата / дисклеймер.
// Нет глобального индекса → null (карточку не собираем). Без обратного отсчёта (§79).
function cardLayout(lang, snapshot, regionId) {
  const g = snapshot?.global;
  if (!g) return null;
  const gStatus = risk.status(g.index);
  const items = [
    { kind: 'brand', text: t(lang, 'share.brand') },
    {
      kind: 'index',
      text: `${g.index} / 100`,
      status: gStatus ? t(lang, `status.${gStatus}`).toUpperCase() : '',
      tone: risk.tone(gStatus),
    },
    {
      kind: 'delta',
      text: `${deltaArrow(g.delta)} ${formatDelta(g.delta)} ${t(lang, 'hero.week.change').toUpperCase()}`,
      tone: risk.deltaTone(g.delta),
    },
  ];
  const rdata = regionId ? snapshot.regions?.[regionId] : null;
  if (rdata) {
    const reg = region.get(regionId);
    if (reg) items.push({ kind: 'region', text: t(lang, 'share.region', { name: reg.name[lang], index: rdata.index }) });
  }
  items.push({ kind: 'date', text: date(lang, snapshot.published) });
  items.push({ kind: 'disclaimer', text: t(lang, 'footer.disclaimer') });
  return items;
}

function shareFileName(week) {
  return week ? `cassandra-index-${week}.png` : 'cassandra-index.png';
}

// ---------- Canvas-часть (только браузер) ----------

function font(size, weight = 400) {
  return `${weight} ${size}px system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`;
}

// drawCard(ctx, items, colors) — рисует layout на контексте CARD_W×CARD_H.
// Крупные контрастные элементы — читаема в маленьких превью (R80).
function drawCard(ctx, items, colors = COLORS) {
  const W = CARD_W;
  const H = CARD_H;
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, W, H);

  const byKind = Object.fromEntries(items.map((i) => [i.kind, i]));
  const pad = 72;

  // Левая цветная полоса в тоне статуса — узнаваемость в превью.
  const tone = resolveTone(byKind.index?.tone);
  ctx.fillStyle = tone;
  ctx.fillRect(0, 0, 14, H);

  ctx.textBaseline = 'alphabetic';

  // Дата — справа сверху.
  if (byKind.date) {
    ctx.font = font(30);
    ctx.fillStyle = colors.muted;
    ctx.textAlign = 'right';
    ctx.fillText(byKind.date.text, W - pad, pad + 20);
  }

  // Бренд.
  ctx.textAlign = 'left';
  ctx.font = font(32, 700);
  ctx.fillStyle = colors.accent;
  const brandText = (byKind.brand?.text ?? '').split('').join(' ');
  ctx.fillText(brandText, pad, 140);

  // Индекс — доминирующий элемент.
  let y = 350;
  if (byKind.index) {
    ctx.font = font(170, 700);
    ctx.fillStyle = colors.text;
    ctx.fillText(byKind.index.text, pad, y);
  }

  // Статус — строкой ниже, в цвете состояния.
  y = 440;
  if (byKind.index?.status) {
    ctx.font = font(56, 700);
    ctx.fillStyle = tone;
    ctx.fillText(byKind.index.status, pad, y);
  }

  // Δ за неделю — в тоне направления.
  y = 512;
  if (byKind.delta) {
    ctx.font = font(44, 700);
    ctx.fillStyle = resolveTone(byKind.delta.tone);
    ctx.fillText(byKind.delta.text, pad, y);
  }

  // Региональная строка.
  y = 572;
  if (byKind.region) {
    ctx.font = font(34);
    ctx.fillStyle = colors.secondary;
    ctx.fillText(byKind.region.text, pad, y);
  }

  // Дисклеймер — снизу, мелко, но одной строкой.
  if (byKind.disclaimer) {
    ctx.font = font(22);
    ctx.fillStyle = colors.muted;
    ctx.fillText(byKind.disclaimer.text, pad, H - 32);
  }
}

// ---------- DOM-часть: генерация, скачивание, Web Share API ----------

function currentRegion() {
  try {
    const tz = typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : null;
    return region.current() ?? region.detect(tz);
  } catch {
    return region.current();
  }
}

function announce(lang) {
  const live = document.querySelector('[data-role="a11y-live"]');
  if (live) live.textContent = t(lang, 'share.announce');
}

function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

// buildCard() → Promise<Blob> — canvas 1200×630 → PNG-блоб текущего снапшота.
function buildCard() {
  const lang = resolveLang();
  const snapshot = data.week(parseWeekParam(location.search) ?? undefined);
  const items = cardLayout(lang, snapshot, currentRegion());
  if (!items) return Promise.resolve(null);
  const canvas = document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  drawCard(ctx, items, COLORS);
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

// shareSnapshot() — Web Share API с файловой шарой, где есть; иначе скачивание PNG.
async function shareSnapshot() {
  const week = parseWeekParam(location.search) ?? data.latest();
  const filename = shareFileName(week);
  const blob = await buildCard();
  if (!blob) return false;
  const file = new File([blob], filename, { type: 'image/png' });
  const nav = typeof navigator !== 'undefined' ? navigator : null;
  if (nav?.canShare?.({ files: [file] }) && nav.share) {
    try {
      await nav.share({ files: [file], title: t(resolveLang(), 'share.brand') });
      announce(resolveLang());
      return true;
    } catch (err) {
      if (err && err.name === 'AbortError') return true; // пользователь отменил — не ошибка
      // иначе — фолбэк на скачивание ниже
    }
  }
  download(blob, filename);
  announce(resolveLang());
  return true;
}

// initShare() — биндит кнопку «Поделиться» (делегирование: кнопку пересоздаёт
// i18n-перерисовка, поэтому слушатель — на document). Гард на уровне модуля:
// повторный вызов и пересоздание кнопки второй слушатель не вешают.
let shareBound = false;

function initShare() {
  if (typeof document === 'undefined' || shareBound) return;
  shareBound = true;
  document.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-role="share-btn"]');
    if (btn) shareSnapshot();
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShare);
  } else {
    initShare();
  }
}

exports["CARD_W"] = CARD_W;
exports["CARD_H"] = CARD_H;
exports["cardColors"] = cardColors;
exports["cardLayout"] = cardLayout;
exports["shareFileName"] = shareFileName;
exports["drawCard"] = drawCard;
exports["buildCard"] = buildCard;
exports["shareSnapshot"] = shareSnapshot;
exports["initShare"] = initShare;
return exports;
}]);
for (const [name, factory] of factories) {
  const exports = {};
  modules[name] = { exports };
  modules[name].exports = factory(exports) || exports;
}
window.CI = {};
for (const name of Object.keys(modules)) window.CI[name] = modules[name].exports;
})();
