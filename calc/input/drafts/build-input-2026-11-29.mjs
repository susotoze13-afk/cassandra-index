// Сборка входа недели 2026-11-29 (окно 2026-11-23…2026-11-29).
// Реальный прогон: кандидаты собраны в calc/input/drafts/candidates-2026-11-29.json
// (Bing News RSS + прямые фиды, 2026-11-29), критерии размечены редакторско-аналитически.
// Пишет фрагменты part-*.json по ADR 0074 и целый calc/input/2026-11-29.json.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = 'C:/Users/1/Projects/Cassandra Index';
const WEEK = '2026-11-29';
const ACCESSED = '2026-11-29';
const cand = JSON.parse(readFileSync(root + '/calc/input/drafts/candidates-2026-11-29.json', 'utf8'));

const clean = (s) => (s || '').replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&apos;|&#0?39;/g, "'")
  .replace(/&#8217;/g, "'").replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const dateOf = (x) => { const t = new Date(x); return Number.isNaN(t.getTime()) ? '' : t.toISOString().slice(0, 10); };

const sources = [];
const byId = new Map();

function resolve(def) {
  const hits = cand.items.filter((i) => hostOf(i.link) === def.host && def.re.test(clean(i.title)));
  if (!hits.length) throw new Error(`не найден кандидат: ${def.id} (${def.host} / ${def.re})`);
  const item = hits.sort((a, b) => (dateOf(a.date) < dateOf(b.date) ? 1 : -1))[0];
  const date = dateOf(item.date);
  if (!date || date < '2026-11-23' || date > '2026-11-29') throw new Error(`дата вне окна: ${def.id} ${date}`);
  let url = item.link.replace(/&#0?38;|&amp;/g, '&');
  if (/[?&](utm_|traffic_source=)/.test(url)) url = url.split('?')[0];
  return { url, date, titleEn: clean(item.title) };
}

function addSource(def) {
  const r = resolve(def);
  const rec = {
    id: def.id,
    title: { ru: def.ru, en: r.titleEn },
    domain: def.host,
    url: r.url,
    publication_date: r.date,
    accessed_date: ACCESSED,
    source_type: def.type || 'secondary',
    cluster_id: def.cluster,
    state_affiliated: def.affiliated === true,
    origin: 'collected-in-week',
  };
  sources.push(rec);
  byId.set(def.id, rec);
  return rec;
}

const A = (id, host, re, ru, extra = {}) => addSource({ id, host, re, ru, cluster: 'A-mainstream', affiliated: false, ...extra });
const B = (id, host, re, ru, extra = {}) => addSource({ id, host, re, ru, cluster: 'B-state-media', affiliated: true, ...extra });
const F = (id, host, re, ru, extra = {}) => addSource({ id, host, re, ru, cluster: 'F-financial', affiliated: false, ...extra });

// ============================================================================
// ИСТОЧНИКИ — по группам историй
// ============================================================================

// --- Иран / морская блокада США / Ормуз ---
const sApBlockade = A('ap-blockade-ship', 'apnews.com', /disabled another ship/i, 'Военные США сообщили о выводе из строя ещё одного судна, пытавшегося прорвать морскую блокаду иранских портов');
const sAlmonDisables = A('almon-us-disables', 'al-monitor.com', /US disables ship trying to leave Iran/i, 'США вывели из строя судно, покидавшее Иран, Тегеран обещает противодействовать блокаде');
const sAlmonFires = A('almon-us-fires', 'al-monitor.com', /fires on ship violating Iran blockade/i, 'Американские военные открыли огонь по судну, нарушившему блокаду Ирана');
const sMediaiteCentcom = A('mediaite-centcom', 'mediaite.com', /CENTCOM Strikes Vessel/i, 'CENTCOM нанесла удар по судну, «попытавшемуся прорвать» морскую блокаду США');
const sMarineHormuz = A('marineinsight-hormuz-offer', 'marineinsight.com', /Reopen Strait Of Hormuz In 2 Days/i, 'Иран предложил открыть Ормузский пролив за два дня в обмен на снятие морской блокады США');
const sIranwireBlockade = A('iranwire-military-option', 'iranwire.com', /signals military option/i, 'Тегеран сигнализирует о военном варианте на фоне продолжающейся морской блокады Ирана');
const sYahooAllTools = A('yahoo-iran-alltools', 'yahoo.com', /All Tools/i, 'Иран пригрозил применить «все инструменты» против морской блокады США и отверг инспекции ООН повреждённых ядерных объектов');
const sEtnowHormuz = A('etnow-hormuz-vessel', 'etnownews.com', /Breaking through enemy blockade/i, 'Глава ВМС Ирана: «прорыв блокады противника продолжается»; США вывели из строя судно у Ормузского пролива');
const sAljazeeraLive = A('aljazeera-iran-live', 'aljazeera.com', /Iran war live/i, 'Иран, онлайн: Тегеран заявляет об ударе американского дрона по судну, в Ормузе горит танкер, боевые действия в Йемене продолжаются');
const sHtIranNavy = A('hindustantimes-iran-navy', 'hindustantimes.com', /Iran Navy chief claims/i, 'Глава ВМС Ирана заявил, что морская блокада США показывает: Америка проиграла войну');
const sToiIranThreat = A('timesofindia-iran-threat', 'timesofindia.indiatimes.com', /Deadly.*Retaliation/i, 'Иран пригрозил «сокрушительным» ответом в случае ударов по ядерным объектам и предупредил, что следующая война выйдет за пределы региона');
const sFaktiIranNpt = A('fakti-iran-npt', 'fakti.bg', /Not Decided to Withdraw/i, 'Иран заявляет, что пока не принял решения о выходе из Договора о нераспространении ядерного оружия');
const sIranintlNpt = A('iranintl-npt', 'iranintl.com', /cries wolf/i, 'Iran International: Тегеран «кричит о волке» на фоне разговоров о выходе из ядерного договора');
const sEadailyRosatom = B('eadaily-rosatom', 'eadaily.com', /Rosatom rebooted/i, 'Росатом перезапустил иранскую атомную электростанцию');
const sScmpStarlink = A('scmp-iran-starlink', 'scmp.com', /Starlink in attacks on US forces/i, 'SCMP: Иран использовал Starlink Маска при атаках на американские войска');
const sForbesKuwait = A('forbes-iran-kuwait', 'forbes.com', /Fatal Drone Strike On Two Italians/i, 'Глава МИД Ирана допустил, что смертельный удар дрона по двум итальянцам — инсценировка');
const sNypostFalseFlag = A('nypost-iran-falseflag', 'nypost.com', /false flag/i, 'Иран обвинил Зеленского в операции под «ложным флагом» с ударом дрона по Кувейту ради внимания Трампа');
const sAfrIranKuwait = A('africanews-iran-kuwait', 'africanews.com', /denies involvement in Kuwait strike/i, 'Иран отрицает причастность к удару по Кувейту, в котором погибли два итальянца');
const sAljazeeraIraq = A('aljazeera-iran-iraq', 'aljazeera.com', /Iran warns Iraq/i, 'Иран предупредил Ирак против роли «инструмента» Трампа на фоне приграничной операции');

// --- 22-й пакет санкций ЕС ---
const sReutersEu22 = A('reuters-eu22', 'reuters.com', /ban on Russian athletes/i, 'Еврокомиссия предложила запрет на российских спортсменов и бывших бойцов в новом пакете санкций против России');
const sUpiEu22 = A('upi-eu22', 'upi.com', /22nd Russia sanctions package/i, 'ЕС представил 22-й пакет санкций против России на фоне приближения войны к шестому году');
const sGreekEu22 = A('greekcitytimes-eu22', 'greekcitytimes.com', /60 More Banks Cut From SWIFT/i, 'ЕС представил 22-й пакет санкций: ещё 60 банков отключаются от SWIFT, российские команды отстраняются от европейского спорта');
const sBairdTanker = A('bairdmaritime-tanker-ban', 'bairdmaritime.com', /ban on tankers insured/i, 'Новый пакет санкций ЕС включает запрет на танкеры, застрахованные в России');
const sBairdCanadianSub = A('bairdmaritime-canadian-sub', 'bairdmaritime.com', /Corner Brook returns home/i, 'Канадская подлодка Corner Brook вернулась домой после шестимесячного развёртывания в Индо-Тихоокеанском регионе и Арктике');
const sIzZakharova = B('iz-zakharova', 'iz.ru', /Zakharova called on the EU/i, 'Захарова призвала ЕС назвать стоимость каждого пакета санкций для европейцев');

// --- Украина: удары и контрудары ---
const sNvNeptune = A('nv-neptune-airfield', 'english.nv.ua', /Neptune missiles strike/i, 'Украинские ракеты «Нептун» ударили по российскому аэродрому с истребителями-бомбардировщиками Су-34 — Генштаб');
const sKyivpostRefinery = A('kyivpost-refinery', 'kyivpost.com', /Novoshakhtinsk Refinery/i, 'Дроны ударили по Новошахтинскому НПЗ и нефтяному хабу в Самаре');
const sNrkOil = A('nrk-ukraine-oil', 'nrk.no', /Ukrainske angrep mot russiske oljeanlegg/i, 'Украинские атаки на российские нефтяные объекты');
const sEuronewsStrikes = A('euronews-ukraine-strikes', 'euronews.com', /energy, rail and civilian infrastructure/i, 'Российские удары дронов по энергетике, железной дороге и гражданской инфраструктуре Украины привели к гибели людей');
const sNrkNine = A('nrk-ukraine-nine', 'nrk.no', /Minst ni sivile drept/i, 'Как минимум девять мирных жителей погибли при ударах дронов по Украине');
const sScmp1200 = A('scmp-ukraine-1200', 'scmp.com', /over 1200 drones/i, 'Украина сообщает о минимум девяти погибших, Россия заявляет о сбитии более 1200 дронов');
const sTv24Tactics = A('tv24-strike-tactics', '24tv.ua', /Missile Shortage/i, 'Мосты, энергетика и дефицит ракет: к чему Россия подталкивает Украину новой тактикой ударов');
const sFrance24Media = A('france24-ukraine-media', 'france24.com', /restricts reporting/i, 'Украина ограничивает освещение последствий российских ударов');
const sNrkZelMedia = A('nrk-zelenskyj-media', 'nrk.no', /begrense medienes dekning/i, 'Зеленский хочет ограничить освещение российских атак в СМИ');
const sFrance24Children = A('france24-children-reunited', 'france24.com', /children reunited with their families/i, 'Всё больше детей воссоединяются с семьями на фоне войны в Украине');
const sAljazeeraDeal = A('aljazeera-zelensky-deal', 'aljazeera.com', /makes Ukraine pay for war/i, 'Зеленский отверг сделку Трампа, которая «заставляет Украину платить за войну»');
const sBeltaWitkoff = B('belta-witkoff', 'belta.by', /Уиткофф/i, 'Уиткофф проведёт брифинг по Украине для комитета сената США');
const sEuronewsBudget = A('euronews-eu-budget', 'euronews.com', /45B Ukraine aid/i, 'Europe Tonight: бюджетная битва ЕС, помощь Украине на 45 млрд евро и напряжённость Сербия—Косово');
const sMezhaPow = A('mezha-pow-camps', 'mezha.net', /prisoner-of-war camps/i, 'Кабмин предусмотрел: лагеря для военнопленных станут исправительными учреждениями после военного положения');
const sVoennoeStrikes = B('voennoedelo-strikes', 'voennoedelo.com', /Strike Energy, Fuel and Transport/i, 'Российские войска нанесли удары по энергетической, топливной и транспортной инфраструктуре, используемой ВСУ');

// --- Ливия: удар Украины по российским судам ---
const sAfrMeloni = A('africanews-meloni-libya', 'africanews.com', /Meloni concerned/i, 'Мелони выразила обеспокоенность после атаки Украины на российское судно в Ливии');
const sAfrItalyLibya = A('africanews-italy-libya', 'africanews.com', /not informed about Ukraine drone strike/i, 'Италия заявила, что её не уведомили об ударе украинских дронов по российским судам в Ливии');
const sAfrAlgeria = A('africanews-algeria-spillover', 'africanews.com', /spillover/i, 'Алжир осудил «перекидывание» украинской войны на Ливию');
const sAfrFlotilla = A('africanews-flotilla', 'africanews.com', /flotilla heading to Libya/i, 'Российская флотилия, направлявшаяся к Ливии, развернулась после потопления военного корабля в Бенгази');

// --- Северная Корея приостановила поставки ракет ---
const sFaktiNk = A('fakti-nk-pause', 'fakti.bg', /halts KN-23/i, 'Северная Корея притормозила военную помощь Путину: поставки ракет КН-23 остановлены');
const sFoxNk = A('foxnews-nk-pause', 'foxnews.com', /paused missile deliveries/i, 'Украинская разведка: Северная Корея приостановила поставки ракет России на фоне трений из-за Южной Кореи');
const sOboronkaNk = A('oboronka-nk-pause', 'oboronka.mezha.ua', /suspends deliveries of ballistic missiles/i, 'Северная Корея приостановила поставки баллистических ракет и артиллерийских боеприпасов России — ГУР');

// --- Ядерный спутник, стратегические системы ---
const sHromadskeSat = A('hromadske-satellite', 'hromadske.ua', /nuclear-armed satellite by December/i, 'Россия может запустить спутник с ядерным оружием к декабрю — предупреждение западной разведки, передаёт немецкая пресса');
const sDefensePostSat = A('thedefensepost-satellite', 'thedefensepost.com', /Nuclear-Armed Satellite: Report/i, 'Россия может запустить спутник с ядерным зарядом — сообщение');
const sDanasNuclear = A('danas-nuclear-war', 'danas.rs', /bliži nuklearnom ratu/i, 'Российский дипломат: мы всё ближе к ядерной войне, НАТО готовится');
const sUzaNatoSpace = B('uza-nato-space', 'uza.uz', /fazoviy qurolidan/i, 'НАТО обеспокоено российским космическим оружием (+видео)');
const sUaPerm = A('ua-perm', 'ua.news', /nuclear-powered submarine Perm/i, 'Путин ввёл в строй атомную подводную лодку «Пермь» — оружие глобального масштаба и значения');
const sMilitarnyiPerm = A('militarnyi-perm', 'militarnyi.com', /First Standard Carrier of Zircon/i, 'Россия получила атомную подлодку «Пермь» — первый штатный носитель ракет «Циркон»');
const sSofxDarkEagle = A('sofx-dark-eagle', 'sofx.com', /Dark Eagle Hypersonic Battery Ready for Combat/i, 'Армия США объявила первую батарею гиперзвуковых Dark Eagle боеготовой');
const sArmyRecDarkEagle = A('armyrecognition-dark-eagle', 'armyrecognition.com', /Dark Eagle Hypersonic Missile Battery/i, 'Армия США объявила первую батарею гиперзвуковых ракет Dark Eagle готовой к глобальному развёртыванию');
const sDefUaJapan = A('defenceua-japan-type25', 'en.defence-ua.com', /Type 25 and HVGP/i, 'Японии негде испытывать ракеты Type 25 и HVGP дальностью 1000 км, поэтому она заключила необычную сделку о стрельбах в Индии');
const sDefUaJapanFarEast = A('defenceua-japan-fareast', 'en.defence-ua.com', /Japan Targets russia/i, 'Япония нацеливается на Дальний Восток России: развёртывание новых гиперзвуковых комплексов Type 25 идёт полным ходом');
const sDefensePostDeGrasse = A('thedefensepost-degrasse', 'thedefensepost.com', /De Grasse Into Service/i, 'Франция ввела в строй четвёртую атомную ударную подлодку типа «Сюффрен» — «Де Грасс»');
const sScmpSlbm = A('scmp-slbm', 'scmp.com', /submarine-launched nuclear cruise missile/i, 'ВМС США продвигают программу ядерной крылатой ракеты, запускаемой с подводных лодок');
const sDefence24Britain = A('defence24-britain', 'defence24.com', /100,000 former soldiers/i, 'Британия готовит к войне 100 тысяч бывших военнослужащих; учения НАТО запланированы на 2027 год');
const sIzNatoEx = B('iz-nato-exercises', 'iz.ru', /new NATO exercises/i, 'Генерал объяснил новые учения НАТО у границ Украины');
const sIzKaliningrad = B('iz-kaliningrad', 'iz.ru', /naval blockade of the Kaliningrad/i, 'Политолог оценил вероятность морской блокады Калининградской области');
const sBeltaBaltics = B('belta-germany-baltics', 'belta.by', /на Балтику/i, 'В Германии опасаются распространения украинского конфликта на Балтику — СМИ');

// --- Тайвань: местные выборы ---
const sDiplomatTaiwan = A('thediplomat-taiwan-interference', 'thediplomat.com', /Interference Looms Large/i, 'Накануне местных выборов на Тайване нависает китайское вмешательство');
const sFrance24Taiwan = A('france24-taiwan-elections', 'france24.com', /Taiwan holds elections/i, 'Тайвань выбирает мэров и местное руководство');
const sAsiaOneTaiwan = A('asiaone-taiwan-taipei', 'asiaone.com', /opposition keeps control of Taipei/i, 'Оппозиция Тайваня сохранила контроль над Тайбэем на местных выборах, за которыми следит Китай');
const sReutersReunification = A('reuters-taiwan-reunification', 'reuters.com', /reunification/i, 'Китай ответил на местные выборы на Тайване новым призывом к «воссоединению»');
const sAljazeeraReunification = A('aljazeera-china-reunification', 'aljazeera.com', /China insists on/i, 'Китай настаивает на «воссоединении» после успеха правящей партии Тайваня на выборах');
const sCounteroffensive = A('counteroffensive-taiwan', 'counteroffensive.news', /chases its critics/i, 'Как Китай преследует своих критиков внутри Тайваня');

// --- Мьянма / Афганистан / Рохинджа ---
const sDiplomatUkMyanmar = A('thediplomat-uk-myanmar', 'thediplomat.com', /Fresh Myanmar Sanctions/i, 'Великобритания объявила новые санкции против Мьянмы вслед за решением Международного суда ООН по делу о геноциде');
const sDiplomatAsean = A('thediplomat-asean-icj', 'thediplomat.com', /ASEAN Responded/i, 'Как АСЕАН отреагировала на решение Международного суда ООН по Мьянме');
const sScmpWedding = A('scmp-myanmar-wedding', 'scmp.com', /wedding venue kills 20/i, 'Авиаудар Мьянмы по свадебному торжеству убил 20 человек, включая детей, — свидетели');
const sDanasMyanmar = A('danas-myanmar-school', 'danas.rs', /napadu na školu u Mjanmaru/i, 'Не менее 30 погибших при нападении на школу в Мьянме');
const sAlmonAfghan = A('almon-afghan-school', 'al-monitor.com', /Afghanistan school blast/i, 'Взрыв в школе в Афганистане убил семь учеников, до 99 ранены');
const sNprAfghan = A('npr-afghan-school', 'npr.org', /school in eastern Afghanistan/i, 'Взрыв в школе на востоке Афганистана убил десятерых, 110 ранены');
const sOutlookRohingya = A('outlookindia-rohingya', 'outlookindia.com', /Relocate 10,000 Rohingya/i, 'Почему Турция отвергла план Малайзии по переселению 10 тысяч беженцев-рохинджа');

// --- Голод / продовольственная безопасность ---
const sMathrubhumiUnsc = A('mathrubhumi-india-unsc', 'english.mathrubhumi.com', /1943 Bengal famine at UN/i, 'Индия напомнила в ООН о голоде в Бенгалии 1943 года и предупредила о глобальном продовольственном кризисе');
const sEastleighFamine = A('eastleighvoice-famine16', 'eastleighvoice.co.ke', /16 global hotspots/i, 'ООН предупреждает: голод усилится в 16 мировых очагах, риски голода растут');
const sFtlaSomalia = A('ftlsomalia-baidoa', 'ftlsomalia.com', /Baidoa Averted/i, 'Риск голода в Байдоа удалось предотвратить, но 5,3 млн сомалийцев по-прежнему сталкиваются с острой продовольственной небезопасностью');
const sAlmonYemen = A('almon-yemen-starving', 'al-monitor.com', /Millions starving/i, '«Миллионы голодают» на севере Йемена, заявил глава НКО AFP');
const sZaminFamine = B('zamin-famine16', 'zamin.uz', /16 countries face risk of famine/i, '16 стран рискуют столкнуться с голодом в ближайшие полгода — ООН');

// --- Израиль / Палестина / Ливан / Йемен ---
const sWionHostage = A('wion-hostage-swap', 'wionews.com', /Hostage-prisoner swap/i, '«Начало нового пути»: обмен заложников на пленных между Израилем и ХАМАС состоится в понедельник');
const sFrance24Msf = A('france24-msf-gaza', 'france24.com', /kills two medics/i, 'Израильский удар по Газе убил двух медиков «Врачей без границ»');
const sAlmonMsf = A('almon-msf-gaza', 'al-monitor.com', /MSF charity condemns/i, 'MSF осудила израильский удар дрона, убивший двух сотрудников у клиники в Газе');
const sFrance24WestBank = A('france24-westbank-violence', 'france24.com', /Surge of violence in occupied West Bank/i, 'Война на Ближнем Востоке: всплеск насилия на оккупированном Западном берегу');
const sAlmonPaElections = A('almon-pa-elections', 'al-monitor.com', /urge Palestinian Authority/i, 'Восемь стран призвали Палестинскую автономию провести выборы до начала 2027 года');
const sNewarabLebanon = A('newarab-lebanon-ceasefire', 'newarab.com', /Israel-Hezbollah ceasefire/i, 'Два года после прекращения огня Израиль—«Хезболла»: что происходит на юге Ливана');
const sAlmonCostaRica = A('almon-costa-rica', 'al-monitor.com', /Costa Rica bars UN rapporteur/i, 'Коста-Рика не пустила докладчицу ООН по палестинским территориям, вызвав обеспокоенность главы правозащитного ведомства');
const sCryptoHouthi = A('cryptobriefing-houthi-riyadh', 'cryptobriefing.com', /Houthi missile strike injures 11/i, 'Ракетный удар хуситов ранил 11 человек в деловом районе Эр-Рияда');
const sAfrSaudiHouthi = A('africanews-saudi-houthi', 'africanews.com', /shoots down Houthi cruise missile/i, 'Саудовская коалиция сбила крылатую ракету хуситов, выпущенную в сторону Эр-Рияда');

// --- Кибер ---
const sDanasDwp = A('danas-dwp-hack', 'danas.rs', /hakerskog napada/i, 'Британское министерство труда и пенсий подтвердило: выплаты были остановлены из-за хакерской атаки');
const sCyberpressSwiss = A('cyberpress-swiss-ai', 'cyberpress.org', /AI Agent Cyberattacks/i, 'Швейцария подтвердила первые кибератаки ИИ-агентов, скомпрометировавшие деловые сети и критическую инфраструктуру');
const sEdnewsPorts = A('ednews-us-ports', 'ednews.net', /US ports face thousands/i, 'Американские порты ежедневно отражают тысячи попыток кибератак на фоне роста угроз от ИИ');
const sBeltaKoreaBreach = B('belta-korea-breach', 'belta.by', /113 тыс/i, 'Данные более 113 тысяч клиентов почтовой службы утекли в Республике Корея');
const sYahooDam = A('yahoo-dam-cyber', 'yahoo.com', /suburban dam/i, 'Попытка кибератаки на дамбу в пригороде обострила опасения за безопасность инфраструктуры');
const sEtnowDwp = A('etnow-dwp', 'etnownews.com', /pensions department took some of its online services offline/i, 'Очередная кибератака в Британии? Пенсионное ведомство отключило часть онлайн-сервисов');

// --- Финансы / банки ---
const sScmpUnitedFidelity = A('scmp-united-fidelity', 'scmp.com', /United Fidelity Bank seized/i, 'United Fidelity Bank изъят регуляторами — крупнейшее банкротство в США с 2024 года');
const sNprUnitedFidelity = A('npr-united-fidelity', 'npr.org', /Federal regulators close United Fidelity/i, 'Федеральные регуляторы закрыли United Fidelity — крупнейшее банковское закрытие в США с 2024 года');
const sAljazeeraParaguay = A('aljazeera-paraguay-bank', 'aljazeera.com', /Ueno Bank failure/i, 'Бывший министр арестован на фоне последствий краха Ueno Bank в Парагвае');
const sFrance24Sp = A('france24-sp-france', 'france24.com', /S&P may downgrade France/i, 'Рейтинговое агентство S&P может понизить кредитный рейтинг Франции');

// --- Нефть / торговля / тарифы ---
const sTradingviewOil = F('tradingview-oil-surge', 'tradingview.com', /64% crude oil price surge/i, 'Конфликт в Западной Азии вызвал скачок цен на нефть на 64 % против 29 % во время украинской войны — исследование РБИ');
const sCbcAlberta = A('cbc-alberta-oil', 'cbc.ca', /flip Alberta/i, 'Скачок цен на нефть превратит прогнозируемый дефицит Альберты в 9,4 млрд долларов в профицит 8,5 млрд');
const sOilpriceIndonesia = F('oilprice-indonesia', 'oilprice.com', /Indonesia to Mull/i, 'Нефтяной скачок подталкивает Индонезию к первому за годы повышению цен на субсидируемое топливо');
const sBeltaGas = B('belta-germany-gas', 'belta.by', /газовых хранилищ/i, 'В Германии уровень заполнения газовых хранилищ упал до 54,5 %');
const sAfrMaritime = A('africanews-maritime-zero', 'africanews.com', /maritime trade projected/i, 'ООН: мировая морская торговля в 2026 году, по прогнозу, покажет нулевой рост');
const sHblTariff = A('hindubusinessline-tariff', 'thehindubusinessline.com', /Tariff Turmoil/i, 'Тарифная турбулентность: США привязали снижение пошлины для Индии до 17 % к двусторонней сделке, иначе предлагают до 25 %');
const sIndianExpressDeal = A('indianexpress-us-deal', 'indianexpress.com', /Piyush Goyal/i, 'Торговая сделка с США близка, финальный путь вырисовывается — Пиюш Гоял после нового тарифного плана Вашингтона');
const sElPaisVenezuela = A('elpais-venezuela-law', 'elpais.com', /derogar/i, 'Венесуэла отменит закон, карающий тех, кто призывал к санкциям против страны');
const sInfobaeVenezuela = A('infobae-venezuela-visa', 'infobae.com', /requisito de visa para los paname/i, 'Венесуэла отменила визовый режим для граждан Панамы после лет дипломатических трений');

// --- Климат / COP31 ---
const sWaPoCop31 = A('washingtonpost-cop31', 'washingtonpost.com', /Collapse of U.N. summit/i, 'Крах климатического саммита ООН усилил призывы к новому подходу к климатическим переговорам');
const sNprCop31 = A('npr-cop31', 'npr.org', /COP31 climate talks fail/i, 'Климатические переговоры COP31 завершились без соглашения о формулировках по ископаемому топливу');
const sAljazeeraElNino = A('aljazeera-el-nino', 'aljazeera.com', /El Nino floods/i, 'Наводнения Эль-Ниньо накрыли Перу и Эквадор, идут спасательные операции и эвакуация');
const sDiplomatFiji = A('thediplomat-fiji', 'thediplomat.com', /Nationwide Disaster/i, 'Фиджи объявили общенациональное бедствие из-за засухи Эль-Ниньо');

// --- Протесты / политика ---
const sPoliticoAlbania = A('politico-albania', 'politico.eu', /Independence Day rocked/i, 'День независимости Албании омрачён жёсткими протестами из-за коррупции');
const sDanasAlbania = A('danas-albania-protests', 'danas.rs', /povređeno 47 osoba/i, 'На антиправительственных протестах в Тиране пострадали 47 человек');
const sAljazeeraAlbania = A('aljazeera-albania-officer', 'aljazeera.com', /Police officer set on fire/i, 'Полицейский подожжён во время протестов в Албании');
const sMalaymailGeorgia = A('malaymail-georgia-eu', 'malaymail.com', /rally in Georgia for EU/i, 'Десятки тысяч вышли на митинг за ЕС в Грузии');
const sKavkazGeorgia = A('kavkaz-georgia-rally', 'eng.kavkaz-uzel.eu', /second anniversary of the protests in Georgia/i, 'Участники митинга во вторую годовщину протестов в Грузии заявили о готовности бороться до конца');
const sCivilEuResolution = A('civil-eu-resolution', 'civil.ge', /Burchuladze/i, 'Европарламент в новой резолюции по Грузии потребовал освободить Бурчуладзе и «всех политзаключённых»');
const sCivilTiMedia = A('civil-ti-media', 'civil.ge', /600 Breaches Against Media/i, 'TI Georgia зафиксировала более 600 нарушений против медиа за два года, почти 200 — в 2026-м');
const sBiSerbiaElection = A('balkaninsight-serbia-election', 'balkaninsight.com', /December Presidential Election/i, 'Новый спикер Сербии назначил президентские выборы на декабрь, Вучич намекает на бойкот');
const sBiSerbiaOsce = A('balkaninsight-serbia-osce', 'balkaninsight.com', /Tailed Foreign Election Observers/i, 'Сербские агенты следили за иностранными наблюдателями на выборах 2023 года и обыскивали их номера');
const sN1Karic = A('n1-karic', 'n1info.rs', /Kandidovaću se za predsednika/i, 'Карич подтвердил N1: буду баллотироваться в президенты Сербии');
const sBeltaFrancePyro = B('belta-france-pyro', 'belta.by', /пиротехники/i, 'Во Франции продлили запрет на продажу пиротехники из-за протестов учащихся');
const sDanasFrance = A('danas-france-protests', 'danas.rs', /Smanjen broj učesnika/i, 'Число участников сегодняшних протестов во Франции сократилось, утверждает полиция');
const sAljazeeraSpain = A('aljazeera-spain-votes', 'aljazeera.com', /Spain votes as far right/i, 'Испания голосует: ультраправые впервые за полвека могут войти в правительство');
const sAfrFarmers = A('africanews-farmers-brussels', 'africanews.com', /Farmers and tractors/i, 'Бельгия: фермеры и трактора вышли на Брюссель в защиту субсидий ЕС');

// --- Армения / Азербайджан / Кавказ ---
const sApArmenia = A('ap-armenia-constitution', 'apnews.com', /new constitution in bid for peace/i, 'Премьер Армении предложил новую конституцию ради мира с Азербайджаном');
const sApaPashinyan = B('apa-pashinyan-peace', 'en.apa.az', /Pashinyan promises to sign peace/i, 'Пашинян пообещал подписать мирное соглашение с Азербайджаном после принятия новой Конституции');
const sEuronewsArmenia = A('euronews-armenia-transit', 'euronews.com', /Trump-backed regional transit route/i, 'США и Армения запустили поддержанный Трампом региональный транзитный маршрут; Баку приветствует шаг');
const sAolArmenia = A('aol-armenia-talks', 'aol.co.uk', /new round of peace talks/i, 'Гражданские общества Азербайджана и Армении ищут «новую историю» в новом раунде мирных переговоров');
const sKyivpostArmenia = A('kyivpost-armenia-border', 'kyivpost.com', /Replace Russian Border Guards/i, 'Армения заменит российских пограничников по мере сближения с Европой');
const sDiplomatCaBorders = A('thediplomat-central-asia-borders', 'thediplomat.com', /Most Dangerous Borders/i, 'Как Центральная Азия урегулировала свои самые опасные границы');
const sDiplomatTajikistan = A('thediplomat-tajikistan-icc', 'thediplomat.com', /Tajikistan Is Leaving the ICC/i, 'Таджикистан выходит из Международного уголовного суда');
const sCivilTurkeySummons = A('civil-turkey-summons', 'civil.ge', /Summons Georgian Ambassador/i, 'Турция, по сообщениям, вызвала посла Грузии после беспорядков на матче в Батуми');
const sOcMediaDeepState = A('ocmedia-deep-state', 'oc-media.org', /deep state/i, '«Грузинская мечта» допускает, что «глубокое государство» влияет и на Россию после контактов с Москвой');

// --- Молдова / Приднестровье ---
const sZiareMoldova = A('ziare-moldova-mercenaries', 'ziare.com', /mercenari/i, 'Россия ищет в Молдове наёмников для «пополнения» фронта');
const sDigi24Moldova = A('digi24-moldova-eu', 'digi24.ro', /fără Transnistria/i, 'Сможет ли Молдова войти в ЕС без Приднестровья? Сценарии, обсуждаемые на высшем уровне в Кишинёве');

// --- Гаити / Африка ---
const sApBukele = A('ap-bukele-haiti', 'apnews.com', /3 Salvadoran soldiers/i, 'Букеле рассказал, как трое сальвадорских солдат погибли в боях с бандами на Гаити');
const sAfrNiger = A('africanews-niger-attack', 'africanews.com', /kill 13 guards/i, 'Вооружённые люди убили 13 охранников при «террористической атаке» на западе Нигера');
const sAfrDrcUganda = A('africanews-drc-uganda', 'africanews.com', /Kinshasa summons Ugandan diplomat/i, 'Напряжённость между ДРК и Угандой растёт: Киншаса вызвала угандийского дипломата');
const sAfrUgandaWithdraw = A('africanews-uganda-withdraw', 'africanews.com', /withdraw troops from eastern DR Congo/i, 'Уганда выведет войска из города на востоке ДР Конго на фоне дипломатической перепалки');
const sNprSudan = A('npr-sudan-generation', 'npr.org', /lost generation/i, 'Потерянное поколение Судана: война крадёт детство у миллионов');
const sAfrSouthSudan = A('africanews-south-sudan', 'africanews.com', /lifts state of emergency/i, 'Президент Южного Судана отменил чрезвычайное положение в четырёх регионах в преддверии выборов');
const sAfrGuineaBissau = A('africanews-guinea-bissau', 'africanews.com', /delays elections for two years/i, 'Гвинея-Бисау отложила выборы на два года, до 2028-го');
const sAfrEbolaVaccine = A('africanews-uganda-ebola', 'africanews.com', /mRNA Bundibugyo Ebola vaccine/i, 'Уганда запустила первые в Африке испытания мРНК-вакцины от Эболы Бундибугьо');
const sLadbibleFlu = A('ladbible-flu-uk', 'ladbible.com', /another pandemic/i, 'Бывший глава здравоохранения Великобритании предупредила: новая пандемия «случится», госпитализации от гриппа почти удвоились');
const sAljazeeraMigrants = A('aljazeera-greek-migrants', 'aljazeera.com', /migrants reach Greek islands/i, 'Два человека погибли, сотни мигрантов достигли греческих островов за 48 часов');
const sAfrSenegalMigrants = A('africanews-senegal-migrants', 'africanews.com', /Senegalese migrants risk/i, 'Сенегальские мигранты рискуют гибелью при переходе Атлантики в поисках лучшей жизни');
const sNrkTerror = A('nrk-terror-germany', 'nrk.no', /terrorplaner i Tyskland/i, 'Двое задержаны в Германии за планы террористических актов');
const sAstanaMaslikhat = B('astanatimes-maslikhat', 'astanatimes.com', /Maslikhat Elections/i, 'В Казахстане открылись избирательные участки на выборах в маслихаты');
const sFrance24Syria = A('france24-syria-kurds', 'france24.com', /Syrian Kurds protest/i, 'Сирийские курды протестуют против шагов лидера в Багдаде по укреплению центральной власти');
const sAlmonUkAirbase = A('almon-uk-airbase', 'al-monitor.com', /repelled drones at UK airbase/i, 'Военные США в этом месяце отбивали дроны над британской авиабазой — FT');
const sUzaRareEarth = B('uza-france-rare-earth', 'uza.uz', /nodir yer unsurlari/i, 'Франция создала запас редкоземельных элементов');
const sBiMediaOwner = A('balkaninsight-media-owner', 'balkaninsight.com', /Key Ally of Outgoing Administration/i, 'Сербский медиамагнат, ключевой союзник уходящей администрации, арестован');
const sBeltaCzech = B('belta-czech-ukrainians', 'belta.by', /условий пребывания украинцев/i, 'В Чехии подготовлен законопроект об ужесточении условий пребывания украинцев и получения ими соцпомощи');
const sBeltaAiLabs = B('belta-ai-labs', 'belta.by', /Лаборатории ИИ скрывают/i, 'Лаборатории ИИ скрывают сенсационные открытия, которые могут вызвать глобальный хаос — СМИ');
const sVoennoeFrance = B('voennoedelo-france', 'voennoedelo.com', /French Troop Deployment/i, 'Развёртывание французских войск на Украине вызвало конституционный и политический скандал');
const sUzaDrugs = B('uza-drug-shortage', 'uza.uz', /zarur dorilar tanqismi/i, 'Дефицит жизненно необходимых лекарств в Европе?');

// ============================================================================
// КРИТЕРИИ — разметка по METHODOLOGY.md §4 (D1…D9), редакция 2.0.
// Событийные — events[severity] (0.2/0.5/1/2, CAP=5), порядковые —
// value ∈ {0, 0.33, 0.67, 1}, бинарные — 0/1. Измеренный ноль (value: 0 при
// минимум двух источниках) — легальное покрытие, когда сигнала в окне не было.
// ============================================================================
const C = {};
const put = (id, entry) => { C[id] = entry; };
const src = (rec, extra = {}) => ({ url: rec.url, date: rec.publication_date, cluster: rec.cluster_id, type: rec.source_type, state_affiliated: rec.state_affiliated, ...extra });
const primary = (rec) => src(rec, { type: 'primary' });

// --- D1: военная активность ---
// D1.1 перемещения войск/флота: операции США по блокаде иранских портов,
// разворот российской флотилии к Ливии, дискуссия о блокаде Калининграда.
put('D1.1', { events: [2, 1], covered: true,
  regions: ['middle-east', 'africa', 'russia-belarus'],
  sources: [sApBlockade, sAlmonDisables, sAfrFlotilla, sIzKaliningrad].map((s) => src(s)) });
// D1.2 учения необычного масштаба: Британия готовит 100 тыс. резервистов и учения
// НАТО-2027, учения НАТО у границ Украины.
put('D1.2', { value: 0.33, covered: true,
  regions: ['eu-north-europe', 'russia-belarus'],
  sources: [sDefence24Britain, sIzNatoEx].map((s) => src(s)) });
// D1.3 военная логистика: новая тактика ударов по мостам/энергетике, удары по
// энергетике и ж/д Украины, падение заполнения газовых хранилищ Германии.
put('D1.3', { value: 0.33, covered: true,
  regions: ['ukraine-moldova', 'russia-belarus', 'eu-north-europe'],
  sources: [sTv24Tactics, sEuronewsStrikes, sBeltaGas].map((s) => src(s)) });
// D1.4 активные боевые действия: «Нептуны» по аэродрому с Су-34, удары по
// энергетике/ж/д с погибшими, взрыв в школе в Афганистане, удар по свадьбе в
// Мьянме, НПЗ, Газа (MSF), Нигер, столкновения в Албании.
put('D1.4', { events: [2, 2, 2, 2, 1, 1, 1, 1], covered: true,
  regions: ['ukraine-moldova', 'russia-belarus', 'middle-east', 'south-asia', 'east-asia', 'africa', 'balkans'],
  sources: [sNvNeptune, sEuronewsStrikes, sNrkNine, sAlmonAfghan, sScmpWedding, sKyivpostRefinery, sFrance24Msf, sAfrNiger, sPoliticoAlbania, sVoennoeStrikes].map((s) => src(s)) });
// D1.5 развёртывание стратегических систем: АПЛ «Пермь» с «Цирконами», батарея
// Dark Eagle, японские Type 25/HVGP, французская «Де Грасс», SLCM ВМС США.
put('D1.5', { value: 0.67, covered: true,
  regions: ['russia-belarus', 'north-america', 'east-asia', 'eu-north-europe'],
  sources: [sUaPerm, sMilitarnyiPerm, sSofxDarkEagle, sDefUaJapan, sDefensePostDeGrasse, sUzaNatoSpace].map((s) => src(s)) });
// D1.6 подтверждённое снижение активности: вывод угандийских войск из ДРК,
// пауза поставок КНДР, мирные шаги Армении и Азербайджана, возвращение
// канадской подлодки Corner Brook из шестимесячного развёртывания.
put('D1.6', { value: 0.33, covered: true,
  regions: ['africa', 'east-asia', 'south-caucasus', 'north-america'],
  sources: [sAfrUgandaWithdraw, sFaktiNk, sApaPashinyan, sBairdCanadianSub].map((s) => src(s)) });

// --- D2: ядерная / стратегическая напряжённость ---
// D2.1 публичные ядерные угрозы: «всё ближе к ядерной войне» (российский
// дипломат), иранская угроза ответа за удары по ядерным объектам, тревога НАТО
// по космическому оружию.
put('D2.1', { value: 0.33, covered: true,
  regions: ['russia-belarus', 'middle-east'],
  sources: [sDanasNuclear, sToiIranThreat, sUzaNatoSpace].map((s) => src(s)) });
// D2.2 доктрина / выход из договоров: Иран отверг инспекции ООН повреждённых
// ядерных объектов («протокола нет»), разговоры о выходе из ДНЯО.
put('D2.2', { value: 1, covered: true,
  regions: ['middle-east'],
  sources: [sYahooAllTools, sFaktiIranNpt, sIranintlNpt, sEadailyRosatom].map((s) => src(s)) });
// D2.3 технические ядерные сигналы: предупреждение о ядерном спутнике, программа
// ядерной SLCM ВМС США, перезапуск иранской АЭС «Росатомом».
put('D2.3', { events: [2, 1, 1], covered: true,
  regions: ['russia-belarus', 'north-america', 'middle-east', 'east-asia'],
  sources: [sHromadskeSat, sDefensePostSat, sScmpSlbm, sEadailyRosatom].map((s) => src(s)) });
// D2.4 публичное повышение готовности ядерных сил: подтверждённых сигналов в окне
// не было — измеренный ноль (тревога по спутнику — разведоценка, не режим готовности).
put('D2.4', { value: 0, covered: true, regions: [],
  sources: [sHromadskeSat, sUzaNatoSpace].map((s) => src(s)),
  _measuredZero: true });
// D2.5 отступление от ядерной риторики: подтверждённого отступления нет —
// измеренный ноль (Тегеран продолжает качели по ДНЯО).
put('D2.5', { value: 0, covered: true, regions: [],
  sources: [sIranintlNpt, sYahooAllTools, sEadailyRosatom].map((s) => src(s)),
  _measuredZero: true });

// --- D3: дипломатическая активность / дезэскалация ---
// D3.1 разрывы отношений / вызовы послов: Турция вызвала посла Грузии, Киншаса —
// угандийского дипломата, Коста-Рика не пустила докладчицу ООН, Захарова об
// издержках санкций ЕС.
put('D3.1', { events: [1, 1, 1], covered: true,
  regions: ['south-caucasus', 'africa', 'north-america', 'eu-north-europe'],
  sources: [sCivilTurkeySummons, sAfrDrcUganda, sAlmonCostaRica, sIzZakharova].map((s) => src(s)) });
// D3.2 ультиматумы: Ормуз «за два дня» в обмен на снятие блокады, «все
// инструменты» против блокады, «сокрушительный» ответ за ядерные объекты.
put('D3.2', { value: 0.67, covered: true,
  regions: ['middle-east'],
  sources: [sMarineHormuz, sYahooAllTools, sToiIranThreat, sIzZakharova].map((s) => src(s)) });
// D3.3 санкционные и юридические меры: 22-й пакет ЕС, британские санкции по
// Мьянме после МС ООН, выход Таджикистана из МУС, реакция Захаровой.
put('D3.3', { events: [2, 1, 1], covered: true,
  regions: ['eu-north-europe', 'russia-belarus', 'east-asia', 'central-asia'],
  sources: [sReutersEu22, sDiplomatUkMyanmar, sDiplomatTajikistan, sIzZakharova].map((s) => src(s)) });
// D3.4 переговоры и посредничество: конституционная инициатива Пашиняна и раунд
// мирных переговоров, обмен заложниками Израиль—ХАМАС, брифинг Уиткоффа сенату.
put('D3.4', { value: 0.67, covered: true,
  regions: ['south-caucasus', 'middle-east', 'ukraine-moldova', 'north-america'],
  sources: [sApArmenia, sAolArmenia, sWionHostage, sBeltaWitkoff].map((s) => src(s)) });
// D3.5 гуманитарные договорённости: обмен заложниками, воссоединение детей в
// Украине, предотвращённый голод в Байдоа, призыв Индии в Совбезе, предупреждение
// ООН по 16 странам.
put('D3.5', { events: [2, 1, 1], covered: true,
  regions: ['middle-east', 'ukraine-moldova', 'africa', 'south-asia'],
  sources: [sWionHostage, sFrance24Children, sFtlaSomalia, sMathrubhumiUnsc, sZaminFamine].map((s) => src(s)) });

// --- D4: экономические индикаторы напряжения ---
// D4.1 новые санкции и контрсанкции: 22-й пакет ЕС (60 банков из SWIFT),
// британские санкции по Мьянме, тарифное предложение США Индии, реакция Захаровой.
put('D4.1', { events: [2, 1, 1], covered: true,
  regions: ['eu-north-europe', 'russia-belarus', 'east-asia', 'south-asia'],
  sources: [sReutersEu22, sGreekEu22, sDiplomatUkMyanmar, sHblTariff, sIzZakharova].map((s) => src(s)) });
// D4.2 военные расходы: помощь Украине на 45 млрд евро в бюджетной битве ЕС,
// программа ядерной SLCM, французский запас редкоземов для ОПК.
put('D4.2', { value: 0.33, covered: true,
  regions: ['eu-north-europe', 'north-america'],
  sources: [sEuronewsBudget, sScmpSlbm, sUzaRareEarth].map((s) => src(s)) });
// D4.3 разрыв цепочек поставок: горящий танкер в Ормузе, нефтяной скачок 64 %,
// нулевой рост мировой морской торговли, топливный кризис в Индонезии.
put('D4.3', { value: 0.67, covered: true,
  regions: ['middle-east', 'south-asia'],
  sources: [sAljazeeraLive, sTradingviewOil, sAfrMaritime, sOilpriceIndonesia].map((s) => src(s)) });
// D4.4 блокировка активов и торговли: вывод судов из строя при блокаде, изъятие
// United Fidelity, запрет на танкеры со страховкой РФ, санкционная перепалка ЕС—РФ.
put('D4.4', { events: [2, 1, 1], covered: true,
  regions: ['middle-east', 'north-america', 'eu-north-europe'],
  sources: [sApBlockade, sMediaiteCentcom, sScmpUnitedFidelity, sBairdTanker, sIzZakharova].map((s) => src(s)) });
// D4.5 смягчение ограничений: транзитный маршрут США—Армения, Венесуэла отменяет
// «санкционный» закон и визы для Панамы, сделка США—Индия близка.
put('D4.5', { events: [1, 1, 1], covered: true,
  regions: ['south-caucasus', 'north-america', 'south-asia'],
  sources: [sEuronewsArmenia, sElPaisVenezuela, sInfobaeVenezuela, sIndianExpressDeal, sApaPashinyan].map((s) => src(s)) });
// D4.6 стресс финансовых и сырьевых рынков: нефть +64 %, крах United Fidelity,
// S&P может понизить рейтинг Франции, профицит Альберты на нефтяном скачке.
put('D4.6', { value: 0.67, covered: true,
  regions: ['middle-east', 'north-america', 'eu-north-europe'],
  sources: [sTradingviewOil, sScmpUnitedFidelity, sFrance24Sp, sCbcAlberta].map((s) => src(s)) });

// --- D5: информационное и киберпространство ---
// D5.1 эскалация военной риторики: «Америка проиграла войну», «всё ближе к
// ядерной войне», «воссоединение не остановить», страхи распространения на Балтику.
put('D5.1', { value: 0.67, covered: true,
  regions: ['middle-east', 'russia-belarus', 'east-asia', 'baltic'],
  sources: [sHtIranNavy, sDanasNuclear, sReutersReunification, sBeltaBaltics].map((s) => src(s)) });
// D5.2 кибероперации: взлом британского DWP с остановкой выплат, первые атаки
// ИИ-агентов в Швейцарии, ежедневные атаки на порты США, попытка на дамбу, утечка
// в Корее.
put('D5.2', { events: [2, 1, 1, 1], covered: true,
  regions: ['eu-north-europe', 'north-america', 'east-asia'],
  sources: [sDanasDwp, sCyberpressSwiss, sEdnewsPorts, sYahooDam, sBeltaKoreaBreach].map((s) => src(s)) });
// D5.3 дезинформационные кампании: китайское вмешательство в выборы на Тайване и
// преследование критиков, взаимные обвинения в «ложном флаге» по Кувейту.
put('D5.3', { value: 0.33, covered: true,
  regions: ['east-asia', 'middle-east'],
  sources: [sDiplomatTaiwan, sCounteroffensive, sNypostFalseFlag, sBeltaAiLabs].map((s) => src(s)) });
// D5.4 смягчение пропаганды: подтверждённого смягчения нет — измеренный ноль
// (протесты во Франции продолжаются, запрет на пиротехнику продлён).
put('D5.4', { value: 0, covered: true, regions: [],
  sources: [sDanasFrance, sBeltaFrancePyro].map((s) => src(s)),
  _measuredZero: true });

// --- D6: социальные мобилизации ---
// D6.1 военное положение / мобилизационные меры: лагеря для военнопленных в
// Украине, подготовка 100 тыс. резервистов в Британии, скандал о французских
// войсках.
put('D6.1', { value: 0.33, covered: true,
  regions: ['ukraine-moldova', 'eu-north-europe'],
  sources: [sMezhaPow, sDefence24Britain, sVoennoeFrance, sZiareMoldova].map((s) => src(s)) });
// D6.2 эвакуация населения: наводнения Эль-Ниньо в Перу и Эквадоре, мигранты на
// греческих островах, ужесточение условий для украинцев в Чехии.
put('D6.2', { value: 0.33, covered: true,
  regions: ['eu-north-europe', 'africa'],
  sources: [sAljazeeraElNino, sAljazeeraMigrants, sBeltaCzech].map((s) => src(s)) });
// D6.3 военная переориентация экономики: подтверждённых шагов нет — измеренный
// ноль (подготовка резервистов и запас редкоземов — точечные меры, не переориентация).
put('D6.3', { value: 0, covered: true, regions: [],
  sources: [sDefence24Britain, sUzaRareEarth].map((s) => src(s)),
  _measuredZero: true });
// D6.4 откат мобилизационных мер: Южный Судан отменил ЧП в четырёх регионах,
// мирные шаги Армении—Азербайджана; контр-сигнал — перенос выборов в Гвинее-Бисау.
put('D6.4', { value: 1, covered: true,
  regions: ['africa', 'south-caucasus'],
  sources: [sAfrSouthSudan, sAfrGuineaBissau, sApaPashinyan].map((s) => src(s)) });

// --- D7: пространственное расширение театра войны ---
// D7.1 вход новых государств: удар Украины по российским судам в Ливии, скандал о
// французских войсках, сальвадорский контингент на Гаити.
put('D7.1', { events: [2, 1, 1], covered: true,
  regions: ['africa', 'eu-north-europe', 'north-america'],
  sources: [sAfrMeloni, sAfrItalyLibya, sVoennoeFrance, sApBukele].map((s) => src(s)) });
// D7.2 атаки вне театра: удары по судам в Ливии, ракета хуситов по Эр-Рияду,
// удар по Кувейту, дроны над британской авиабазой, страхи по Балтике.
put('D7.2', { events: [2, 1, 1, 1], covered: true,
  regions: ['africa', 'middle-east', 'eu-north-europe', 'baltic'],
  sources: [sAfrItalyLibya, sCryptoHouthi, sAfrIranKuwait, sAlmonUkAirbase, sBeltaBaltics].map((s) => src(s)) });
// D7.3 открытие нового фронта: Алжир осуждает «перекидывание» украинской войны в
// Ливию после потопления корабля; опасения по переносу конфликта на Балтику.
put('D7.3', { value: 1, covered: true,
  regions: ['africa', 'baltic'],
  sources: [sAfrAlgeria, sAfrFlotilla, sBeltaBaltics].map((s) => src(s)) });
// D7.4 выход третьих сторон из конфликта: пауза поставок КНДР, вывод войск Уганды
// из ДРК, замена российских пограничников в Армении.
put('D7.4', { value: 0.67, covered: true,
  regions: ['east-asia', 'africa', 'south-caucasus'],
  sources: [sFaktiNk, sFoxNk, sAfrUgandaWithdraw, sKyivpostArmenia, sApaPashinyan].map((s) => src(s)) });

// --- D8: подтверждённые дезэскалационные исходы ---
// D8.1 прекращение огня: нового подтверждённого прекращения огня нет — измеренный
// ноль (перемирие Израиль—«Хезболла» держится два года, обмен заложниками — гуманитарный шаг).
put('D8.1', { value: 0, covered: true, regions: [],
  sources: [sNewarabLebanon, sWionHostage, sApaPashinyan].map((s) => src(s)),
  _measuredZero: true });
// D8.2 политические рамки договорённостей: конституционная инициатива и транзитный
// маршрут Армения—Азербайджан, обмен заложниками, урегулирование границ в Центральной Азии.
put('D8.2', { value: 0.67, covered: true,
  regions: ['south-caucasus', 'middle-east', 'central-asia'],
  sources: [sApArmenia, sEuronewsArmenia, sAolArmenia, sDiplomatCaBorders, sApaPashinyan].map((s) => src(s)) });
// D8.3 мониторинг и верификация: подтверждённых новых механизмов нет — измеренный
// ноль (слежка за наблюдателями ОБСЕ в Сербии, отказ Ирана от инспекций).
put('D8.3', { value: 0, covered: true,
  regions: ['balkans', 'middle-east'],
  sources: [sBiSerbiaOsce, sYahooAllTools, sEadailyRosatom].map((s) => src(s)),
  _measuredZero: true });
// D8.4 устойчивое снижение интенсивности: протесты во Франции сдуваются, риск
// голода в Байдоа предотвращён; контр-сигнал — 16 стран под угрозой голода.
put('D8.4', { value: 0.33, covered: true,
  regions: ['eu-north-europe', 'africa'],
  sources: [sDanasFrance, sFtlaSomalia, sZaminFamine].map((s) => src(s)) });

// --- D9: тихие индикаторы подготовки ---
// D9.1 медицинская подготовка: первые испытания мРНК-вакцины от Эболы, всплеск
// госпитализаций от гриппа в Британии, дефицит лекарств в Европе.
put('D9.1', { value: 0.33, covered: true,
  regions: ['africa', 'eu-north-europe'],
  sources: [sAfrEbolaVaccine, sLadbibleFlu, sUzaDrugs].map((s) => src(s)) });
// D9.2 финансовая изоляция: 60 банков из SWIFT, крах United Fidelity и Ueno Bank,
// санкционная перепалка ЕС—РФ.
put('D9.2', { value: 0.67, covered: true,
  regions: ['eu-north-europe', 'russia-belarus', 'north-america'],
  sources: [sGreekEu22, sScmpUnitedFidelity, sAljazeeraParaguay, sIzZakharova].map((s) => src(s)) });
// D9.3 транспорт и страхование: запрет на танкеры со страховкой РФ, горящий
// танкер в Ормузе, нулевой рост морской торговли, газовые хранилища Германии.
put('D9.3', { value: 0.67, covered: true,
  regions: ['middle-east', 'eu-north-europe', 'south-asia'],
  sources: [sBairdTanker, sAljazeeraLive, sAfrMaritime, sBeltaGas, sOilpriceIndonesia].map((s) => src(s)) });
// D9.4 стратегические запасы: редкоземельный запас Франции, газовые хранилища
// Германии на 54,5 %, нефтяная рента Альберты.
put('D9.4', { value: 0.67, covered: true,
  regions: ['eu-north-europe', 'north-america'],
  sources: [sUzaRareEarth, sBeltaGas, sCbcAlberta].map((s) => src(s)) });
// D9.5 кадровые и мобилизационные меры: резервисты Британии, лагеря для
// военнопленных, вербовка наёмников в Молдове, французские войска.
put('D9.5', { value: 0.33, covered: true,
  regions: ['eu-north-europe', 'ukraine-moldova'],
  sources: [sDefence24Britain, sMezhaPow, sZiareMoldova, sVoennoeFrance].map((s) => src(s)) });
// D9.6a информационный суверенитет: Украина ограничивает освещение ударов, сотни
// нарушений против медиа в Грузии, «скрытые открытия» лабораторий ИИ в росСМИ.
put('D9.6a', { value: 0.67, covered: true,
  regions: ['ukraine-moldova', 'south-caucasus'],
  sources: [sFrance24Media, sNrkZelMedia, sCivilTiMedia, sVoennoeStrikes].map((s) => src(s)) });
// D9.6b бегство элит и активов: подтверждённого бегства нет — измеренный ноль
// (арест сербского медиамагната — давление на элиту, не эвакуация).
put('D9.6b', { value: 0, covered: true, regions: [],
  sources: [sBiMediaOwner, sBeltaFrancePyro].map((s) => src(s)),
  _measuredZero: true });
// D9.7 отмена «тихих» мер: визовая отмена Венесуэлы, отмена «санкционного»
// закона, снятие ЧП в Южном Судане, мирные шаги Армении—Азербайджана.
put('D9.7', { value: 0.33, covered: true,
  regions: ['north-america', 'africa', 'south-caucasus'],
  sources: [sInfobaeVenezuela, sElPaisVenezuela, sAfrSouthSudan, sApaPashinyan].map((s) => src(s)) });

// ============================================================================
// СБОРКА И ФРАГМЕНТЫ
// ============================================================================
const ids = ['D1.1','D1.2','D1.3','D1.4','D1.5','D1.6','D2.1','D2.2','D2.3','D2.4','D2.5','D3.1','D3.2','D3.3','D3.4','D3.5','D4.1','D4.2','D4.3','D4.4','D4.5','D4.6','D5.1','D5.2','D5.3','D5.4','D6.1','D6.2','D6.3','D6.4','D7.1','D7.2','D7.3','D7.4','D8.1','D8.2','D8.3','D8.4','D9.1','D9.2','D9.3','D9.4','D9.5','D9.6a','D9.6b','D9.7'];

const criteria = {};
const blindReasons = {};
for (const id of ids) {
  if (C[id]) { criteria[id] = C[id]; continue; }
  criteria[id] = null;
  blindReasons[id] = 'searched-none';
}

const driverConfidence = {
  D1: { level: 'medium', reason: 'Покрыто 6 из 6; удары по аэродрому, НПЗ и энергетике, ввод «Перми» и Dark Eagle подтверждены (D1.4, D1.5), по D1.2 и D1.6 — измеренные оценки, региональные ссылки только со стороны участников.' },
  D2: { level: 'medium', reason: 'Покрыто 5 из 5; отказ Ирана от инспекций (D2.2) подтверждён, по D2.3 — разведоценки о спутнике, D2.4–D2.5 — измеренные нули при противоречивых сигналах.' },
  D3: { level: 'medium', reason: 'Покрыто 5 из 5; 22-й пакет ЕС и вызовы послов подтверждены несколькими кластерами, мирный трек Армении—Азербайджана — со стороны обеих столиц.' },
  D4: { level: 'high', reason: 'Покрыто 6 из 6; санкции, блокада, нефтяной скачок и банковский стресс подтверждены независимыми кластерами A/B/F.' },
  D5: { level: 'medium', reason: 'Покрыто 4 из 4; кибероперации подтверждены (DWP, ИИ-агенты), по D5.3 и D5.4 — измеренные нули при активных кампаниях вокруг выборов на Тайване.' },
  D6: { level: 'medium', reason: 'Покрыто 4 из 4; откат ЧП в Южном Судане подтверждён, по D6.1–D6.3 — измеренные оценки и нули, часть источников — стороны конфликтов.' },
  D7: { level: 'medium', reason: 'Покрыто 4 из 4; ливийский эпизод и пауза КНДР подтверждены, D7.1 и D7.3 — один основной эпизод с реакциями третьих сторон.' },
  D8: { level: 'medium', reason: 'Покрыто 4 из 4; мирные рамки Армении—Азербайджана подтверждены, прекращения огня и новые механизмы верификации — измеренные нули.' },
  D9: { level: 'medium', reason: 'Покрыто 8 из 8; стратегические запасы и финансовая изоляция подтверждены, кадровые меры и информационный контур — измеренные оценки, зависимость D9 от выбора сторон подтверждена (§4.3.1).' },
};

const sourcesOut = sources.map((s) => ({ ...s, title: { ...s.title } }));
const fragments = {
  'part-d1-d5': ['D1.1','D1.2','D1.3','D1.4','D1.5','D1.6','D2.1','D2.2','D2.3','D2.4','D2.5','D3.1','D3.2','D3.3','D3.4','D3.5','D4.1','D4.2','D4.3','D4.4','D4.5','D4.6'],
  'part-d2-d3-d6': ['D2.1','D2.2','D2.3','D2.4','D2.5','D3.1','D3.2','D3.3','D3.4','D3.5','D6.1','D6.2','D6.3','D6.4'],
  'part-d4-d7-d8': ['D4.1','D4.2','D4.3','D4.4','D4.5','D4.6','D7.1','D7.2','D7.3','D7.4','D8.1','D8.2','D8.3','D8.4'],
  'part-d9': ['D9.1','D9.2','D9.3','D9.4','D9.5','D9.6a','D9.6b','D9.7'],
};

const srcForFragment = (rec) => ({ ...rec, title: { ...rec.title } });

mkdirSync(root + `/calc/input/drafts/${WEEK}`, { recursive: true });

for (const [name, list] of Object.entries(fragments)) {
  const crit = {};
  const blind = {};
  for (const id of list) { crit[id] = criteria[id]; if (!criteria[id]) blind[id] = blindReasons[id]; }
  const fUrls = new Set();
  for (const id of list) if (criteria[id]) for (const s of criteria[id].sources) fUrls.add(s.url);
  writeFileSync(root + `/calc/input/drafts/${WEEK}/${name}.json`, JSON.stringify({
    week: WEEK,
    criteria: crit,
    sources: sourcesOut.filter((s) => fUrls.has(s.url)).map(srcForFragment),
    blindReasons: blind,
    driverConfidence,
    rejected: [],
  }, null, 2), 'utf8');
}

// Целый вход недели (ADR 0074)
const merged = { week: WEEK, params: 'calc/params.js', criteria: {}, driverConfidence, blindReasons, sources: [], rejected: [] };
for (const id of ids) {
  const e = criteria[id];
  if (!e) { merged.criteria[id] = null; merged.blindReasons[id] = blindReasons[id]; continue; }
  merged.criteria[id] = e;
}
merged.sources = sourcesOut;
writeFileSync(root + `/calc/input/${WEEK}.json`, JSON.stringify(merged, null, 2), 'utf8');

const covered = ids.filter((id) => merged.criteria[id]);
console.log('Критерии покрыто:', covered.length, '/', ids.length);
console.log('Источников:', merged.sources.length);
if (covered.length < ids.length) {
  const blind = ids.filter((id) => !merged.criteria[id]);
  console.log('НЕ покрыты:', blind.join(', '));
}
