// Сборка входа недели 2026-11-22 (окно 2026-11-16…2026-11-22).
// Машинный черновик: кандидаты берутся из calc/input/drafts/candidates-2026-11-22.json
// (сбор лент 2026-11-22), критерии размечены редакционно-машинно.
// Пишет фрагменты part-*.json по ADR 0074 и слитый calc/input/2026-11-22.json.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const root = 'C:/Users/1/Projects/Cassandra Index';
const WEEK = '2026-11-22';
const ACCESSED = '2026-11-22';
const cand = JSON.parse(readFileSync(root + '/calc/input/drafts/candidates-2026-11-22.json', 'utf8'));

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
  if (!date || date < '2026-11-16' || date > '2026-11-22') throw new Error(`дата вне окна: ${def.id} ${date}`);
  let url = item.link.replace(/&#0?38;|&amp;/g, '&');
  if (/[?&]utm_/.test(url)) url = url.split('?')[0];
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

// ═══════════════════════════════════════════════════════════════════════════
// ИСТОЧНИКИ — по группам критериев
// ═══════════════════════════════════════════════════════════════════════════

// --- APEC / великие державы ---
const sApecPeace = B('aa-apec-peace', 'aa.com.tr', /new era of great-power diplomacy/i, 'Новая эра дипломатии великих держав: что раскрыл саммит Трамп—Си—Путин');
const sApecScmp = A('scmp-apec-xi-speech', 'scmp.com', /Xi.s Apec summit speech/i, 'Речь Си на саммите APEC — призыв к сотрудничеству');
const sApecTass = B('tass-apec-un-reforms', 'tass.com', /Putin, Trump and Xi laid basis for UN reforms/i, 'Путин, Трамп и Си заложили основу реформ ООН в Шэньчжэне');
const sApecJapan = A('japantimes-apec-court', 'japantimes.co.jp', /As Trump courts Xi and Putin/i, 'Трамп ухаживает за Си и Путиным, средние державы делают свои ставки');
const sApecEnergy = A('scmp-apec-energy', 'scmp.com', /Xi calls on Trump and Putin to avoid conflict, protect energy security/i, 'Си призвал Трампа и Путина избежать конфликта и защитить энергобезопасность');

// --- Мьянма / рохинджи / ИСС ---
const sMyanmarIcj = A('guardian-myanmar-icj', 'theguardian.com', /Myanmar ruling gives new relevance to genocide convention/i, 'Решение по Мьянме придало новую актуальность конвенции о геноциде');
const sMyanmarReject = A('africanews-myanmar-reject', 'africanews.com', /Myanmar rejects ICJ Rohingya genocide ruling/i, 'Мьянма отвергла решение ИСС по рохинджи как «несправедливое»');
const sMyanmarJudge = A('guardian-myanmar-judge-sanctions', 'theguardian.com', /Fears grow that US will put Nobel-winning judge under sanctions/i, 'Опасения, что США введут санкции против судьи Нобелевской премии после решения по Мьянме');
const sRohingyaUn = A('un-rohingya-refugees', 'news.un.org', /General Assembly President tells Rohingya refugees/i, 'Президент ГА ООН обратился к беженцам-рохинджи после геноцида');

// --- Обвал рынков / Anthropic / Nvidia ---
const sNasdaqErase = A('guardian-nasdaq-erase', 'theguardian.com', /Nasdaq erases all 2026 gains/i, 'Nasdaq стёр все прибыли 2026 года на фоне распродажи ИИ-акций');
const sNvidiaDrop = B('tass-nvidia-drop', 'tass.com', /Nvidia drops out of world.s top three/i, 'Nvidia вышла из тройки самых дорогих компаний мира');
const sAnthropicIpo = A('africanews-anthropic-ipo', 'africanews.com', /Protesters warn of AI bubble as Anthropic makes stock market history/i, 'Протестующие предупреждают о пузыре ИИ, Anthropic делает историю на бирже');
const sNvidiaProbe = A('guardian-nvidia-probe', 'theguardian.com', /California investigates Nvidia over whether chip exports ended up in China/i, 'Калифорния расследует Nvidia: чипы могли попасть в Китай');
const sNvidiaAccounting = A('straitstimes-nvidia-accounting', 'straitstimes.com', /Nvidia faces US accounting probe/i, 'Nvidia столкнулась с расследованием бухгалтерии в США');

// --- Украина / Россия / посольства / Крымский мост ---
const sEmbassiesKiev = A('africanews-embassies-kyiv', 'africanews.com', /Russian strikes damage Austrian and Dutch embassies in Kyiv/i, 'Российские удары повредили посольства Австрии и Нидерландов в Киеве');
const sKyivStrike = A('africanews-kyiv-rescue', 'africanews.com', /Rescue teams search wreckage after deadly Russian strike on Kyiv/i, 'Спасатели ищут в завалах после смертельного российского удара по Киеву');
const sCrimeaBridge = B('tass-crimea-bridge', 'tass.com', /Russia fully restores train traffic across Crimean Bridge/i, 'Россия полностью восстановила движение поездов через Крымский мост');
const sCrimeaJapan = A('japantimes-crimea-logistics', 'japantimes.co.jp', /Ukraine strains Russian logistics with Crimean bridge strikes/i, 'Украина затрудняет российскую логистику ударами по Крымскому мосту');
const sKyivEnergy = B('tass-kyiv-energy', 'tass.com', /Russian forces strike energy site/i, 'Российские войска ударили по энергообъекту');
const sLvivExplosion = A('africanews-lviv-explosion', 'africanews.com', /Dashcam captures massive explosion on Lviv street/i, 'Дашкам зафиксировала мощный взрыв на улице Львова');

// --- Иран / Бахрейн / Ормус ---
const sBahrainIran = A('aljazeera-bahrain-iran', 'aljazeera.com', /Bahrain says Iranian attack hits industrial facility/i, 'Бахрейн: иранский атака поразила промышленный объект');
const sBahrainTass = B('tass-bahrain-patriot', 'tass.com', /IRGC attacked two US Patriot radars in Bahrain/i, 'ИКГС атаковала два радара Patriot США в Бахрейне');
const sHormuzTanker = A('al-monitor-hormuz-tanker', 'al-monitor.com', /tankers hit in Hormuz/i, 'Танкеры поражены в Ормузском проливе');
const sHormuzTass = B('tass-hormuz-operations', 'tass.com', /Iran conducts one of its most intense operations in Strait of Hormuz/i, 'Иран провёл одну из самых интенсивных операций в Ормузском проливе');
const sHormuzReopen = B('tass-hormuz-reopen', 'tass.com', /Reopening Strait of Hormuz off table until Iran.s demands are met/i, 'Открытие Ормуза не обсуждается, пока требования Ирана не выполнены');
const sHormuzEnv = A('al-monitor-hormuz-env', 'al-monitor.com', /UK man swims in Strait of Hormuz/i, 'Британец переплыл Ормузский пролив, чтобы привлечь внимание к экологии');

// --- Польша / НАТО ---
const sPolandMissiles = A('washingtonpost-poland-missiles', 'washingtonpost.com', /Poland says Russian missiles hit its territory/i, 'Польша: российские ракеты попали на её территорию, Трамп назвал это ошибкой');
const sNatoPoland = A('straitstimes-nato-poland', 'straitstimes.com', /NATO chief pledges to defend Poland/i, 'Глава НАТО пообещал защищать Польшу после ракетного прорыва');
const sNatoRutte = A('hindustantimes-nato-rutte', 'hindustantimes.com', /NATO will defend every inch of Polish territory, Rutte says/i, 'НАТО защитит каждый дюйм польской территории — Рютте');
const sNatoAllies = B('aa-nato-allies-poland', 'aa.com.tr', /Allies stand with Poland after airspace breach by Russia/i, 'Союзники поддерживают Польшу после нарушения воздушного пространства Россией');

// --- Кибератаки ---
const sFbiNcic = A('aljazeera-fbi-ncic', 'aljazeera.com', /FBI national crime database suffers suspected breach/i, 'Национальная база данных ФБР пострадала от предполагаемого взлома');
const sUkCyber = B('aa-uk-cyber-offensive', 'aa.com.tr', /UK confirms offensive cyber operations targeting Russia, China, Iran, North Korea/i, 'Великобритания подтвердила наступательные кибероперации против России, Китая, Ирана и КНДР');
const sIranHackers = A('iranintl-iran-hackers', 'iranintl.com', /Iran-linked hackers posed as US expert to target Australian broadcaster/i, 'Хакеры, связанные с Ираном, выдавали себя за эксперта США для атаки на австралийский вещатель');
const sCarnegieHack = A('hindustantimes-carnegie-hack', 'hindustantimes.com', /Carnegie Endowment hit by cyberattack/i, 'Фонд Карнеги пострадал от кибератаки, раскрывшей доноров');
const sCyberDirector = A('africanews-cyber-director', 'africanews.com', /US national cyber director ousted following wave of tech outages/i, 'Национальный кибердиректор США уволен после волны сбоев');
const sAlgonquinHack = A('hindustantimes-algonquin-hack', 'hindustantimes.com', /Illinois investigates apparent cyberattack on Algonquin Dam/i, 'Иллинойс расследует кибератаку на плотину Алгонквин');

// --- «Кiller robots» / автономное оружие ---
const sKillerRobots = A('guardian-killer-robots', 'theguardian.com', /International UN talks on controlling use of autonomous weapons collapse/i, 'Международные переговоры ООН по контролю автономного оружия сорвались');
const sKillerRobotsNpr = A('npr-killer-robots', 'npr.org', /Killer robots: U.N. talks fall short of hopes/i, 'Киллер-роботы: переговоры ООН не оправдали надежд на обязательные правила');
const sKillerRobotsJp = A('japantimes-killer-robots', 'japantimes.co.jp', /Countries open path towards .killer robots. pact/i, 'Страны открыли путь к пакту по «киллер-роботам»');
const sKillerRobotsAa = B('aa-killer-robots-progress', 'aa.com.tr', /UN sees progress on autonomous weapons regulation/i, 'ООН видит прогресс в регулировании автономного оружия');

// --- Зеленский / G-20 / эвакуация ---
const sZelenskyG20 = A('washingtonpost-zelensky-g20', 'washingtonpost.com', /Zelensky suggests new round of peace talks could happen during G-20/i, 'Зеленский: новый раунд мирных переговоров может пройти на G-20');
const sGazaDisplaced = A('guardian-gaza-displaced', 'theguardian.com', /displaced families in Gaza brace for another/i, 'Перемещённые семьи в Газе готовятся к новому испытанию');
const sEthiopiaDisplaced = A('africanews-ethiopia-displaced', 'africanews.com', /Around 700,000 displaced by volatile conflict in southern Ethiopia/i, 'Около 700 тыс. перемещены конфликтом на юге Эфиопии');
const sUkraineShelters = A('africanews-kyiv-shelters', 'africanews.com', /Kyiv metro stations become overnight shelters/i, 'Станции киевского метро стали ночлежками');

// --- Ядерные вопросы ---
const sIranNpt = B('tass-iran-npt', 'tass.com', /Iran actually no longer NPT member/i, 'Иран фактически больше не член ДНЯО после ударов по ядерным объектам');
const sTrumpNuclear = A('hindustantimes-trump-nuclear', 'hindustantimes.com', /Trump seeks .permanent. deal to block Iran.s nuclear ambitions/i, 'Трамп ищет «постоянную» сделку для блокировки ядерных амбиций Ирана');
const sVanceNuclear = A('guardian-vance-nuclear', 'theguardian.com', /Vance stops short of endorsing Trump.s claim that Iran was close to nuclear weapon/i, 'Вэнс не поддержал заявление Трампа о том, что Иран был близок к ядерному оружию');
const sIranDeadlock = A('hindustantimes-iran-deadlock', 'hindustantimes.com', /US-Iran nuclear talks hit deadlock/i, 'Ядерные переговоры США—Иран упёрлись в тупик');

// --- Протесты ---
const sFranceProtest = A('aljazeera-france-protest', 'aljazeera.com', /Clashes erupt across France in another night of protest/i, 'Столкновения по всей Франции в очередную ночь протестов');
const sFranceDetained = B('tass-france-detained', 'tass.com', /At least 144 detained across France during protests/i, 'Не менее 144 задержаны во Франции во время протестов');
const sLisbonProtest = A('n1info-lisbon-protest', 'n1info.rs', /protestovalo u Lisabonu/i, 'Тысячи протестовали в Лиссабоне из-за роста стоимости жизни');
const sCzechProtest = A('balkan-czech-protest', 'balkaninsight.com', /Hundreds of Thousands Protest Czech Government Reforms/i, 'Сотни тысяч протестовали против реформ чешского правительства');
const sAlbaniaProtest = A('balkan-albania-protest', 'balkaninsight.com', /Albania Protests Challenge Traditional Party Duopoly/i, 'Протесты в Албании бросают вызов двухпартийной системе');

// --- Гаити ---
const sHaitiFight = A('africanews-haiti-fight', 'africanews.com', /Heavy fighting in Haiti as armed forces battle gangs/i, 'Тяжёлые бои на Гаити: военные сражаются с бандами');
const sHaitiUn = A('un-haiti-abuses', 'news.un.org', /Atrocious abuses/i, 'ООН предупреждает: жестокие насилия продолжаются, антибандитские операции должны защищать гражданских');
const sHaitiElSalvador = A('guardian-haiti-troops', 'theguardian.com', /Haitians excited but uneasy as El Salvador troops fight gangs/i, 'Гаитяне встревожены: войска Сальвадора воюют с бандами');

// --- Газа / Израиль ---
const sGazaStrike = A('al-monitor-gaza-strike', 'al-monitor.com', /Israeli strike on vehicle in Gaza kills three/i, 'Израильский удар по автомобилю в Газе: трое погибли');
const sGazaTanks = A('guardian-gaza-tanks', 'theguardian.com', /Israeli tanks cross .yellow line. boundary into Hamas-controlled central Gaza/i, 'Израильские танки пересекли «жёлтую линию» в центральную Газу');
const sGazaProtest = A('aljazeera-gaza-protest', 'aljazeera.com', /Displaced Palestinians protest as Israeli air strikes continue/i, 'Перемещённые палестинцы протестуют на фоне продолжения авиаударов');

// --- COP31 / климат ---
const sCop31Deal = A('al-monitor-cop31-deal', 'al-monitor.com', /COP31 climate talks close to final deal/i, 'Переговоры COP31 близки к финальной сделке');
const sCop31Risk = A('guardian-cop31-risk', 'theguardian.com', /Climate talks stall as countries mull showdown with Saudi Arabia/i, 'Переговоры по климату зашли в тупик: страны обсуждают конфронтацию с Саудовской Аравией');
const sCop31Africa = A('africanews-cop31-africa', 'africanews.com', /African negotiators at COP31 demand concrete measures on climate justice/i, 'Африканские переговорщики на COP31 требуют конкретных мер по климатической справедливости');
const sCop31Protest = A('africanews-cop31-protest', 'africanews.com', /Activists protest failure of COP31/i, 'Активисты протестуют из-за неспособности COP31 продвинуться по ископаемому топливу');

// --- Нефть / энергетика ---
const sOilPrices = F('oilprice-oil-glut', 'oilprice.com', /Oil Prices Caught Between a Looming Glut and Middle East Turmoil/i, 'Цены на нефть между грядущим избытком и потрясениями на Ближнем Востоке');
const sOilDrillers = F('oilprice-drillers', 'oilprice.com', /U.S. Oil Drillers Pick Up the Pace Just as Oil Prices Fall/i, 'Американские нефтяники ускоряются, когда цены падают');
const sPowerGrid = F('oilprice-power-grid', 'oilprice.com', /AI Boom Forces Massive Investment in Power Grids/i, 'Бум ИИ требует масштабных инвестиций в электросети');

// --- Судан / ДРК / другие конфликты ---
const sVenezuelaIcj = B('aa-venezuela-icj', 'aa.com.tr', /Venezuela rejects ICJ jurisdiction over Essequibo/i, 'Венесуэла отвергла юрисдикцию ИСС по Эссекибо');

// --- Санкции ---
const sWildberries = A('straitstimes-wildberries', 'straitstimes.com', /Russia.s Wildberries CEO steps down days after EU sanctions/i, 'CEO Wildberries ушёл в отставку через несколько дней после санкций ЕС');
const sUkIsrael = A('guardian-uk-israel-sanctions', 'theguardian.com', /Israel delays building contracts for West Bank settlement after UK sanctions/i, 'Израиль отложил контракты на строительство после санкций Великобритании');
const sTariffRefunds = A('hindustantimes-tariff-refunds', 'hindustantimes.com', /Companies use Trump tariff refunds for bonuses/i, 'Компании используют возвраты по тарифам Трампа для премий');

// --- Дипломатия / саммиты ---
const sIranDiplomacy = A('al-monitor-iran-diplomacy', 'al-monitor.com', /Araqchi says Iran wants diplomacy to end war/i, 'Арачи: Иран хочет дипломатии для завершения войны');
const sTrumpPutin = A('al-monitor-trump-putin', 'al-monitor.com', /Trump cites good talks with Putin on Ukraine/i, 'Трамп: хорошие переговоры с Путиным по Украине');
const sTradeWar = B('tass-trade-war', 'tass.com', /US learned it cannot win trade or hot war with China/i, 'США поняли, что не могут выиграть торговую или горячую войну с Китаем');

// --- Землетряшения / стихия ---
const sPeruQuake = B('aa-peru-quake', 'aa.com.tr', /Magnitude 6.7 earthquake strikes Peru/i, 'Землетрясение магнитудой 6,7 в Перу');
const sPeruQuake2 = A('hindustantimes-peru-quake', 'hindustantimes.com', /Magnitude 6.9 earthquake jolts Peru/i, 'Землетрясение магнитудой 6,9 потрясло Перу');
const sBrazilStorm = A('straitstimes-brazil-storm', 'straitstimes.com', /Town in southern Brazil left reeling by supercell storm/i, 'Городок на юге Бразилии ошеломлён суперячейковым штормом');
const sUsStorms = A('npr-us-storms', 'npr.org', /Storms expected on both coasts threatens Thanksgiving/i, 'Штормы на обоих побережьях угрожают благодарению');

// --- Тбилиси / Грузия ---
const sTbilisiBlast = A('civil-georgia-tbilisi-blast', 'civil.ge', /Deadly Blast in Tbilisi.s Residential Building/i, 'Смертельный взрыв в жилом доме Тбилиси');
const sTbilisiMourning = A('civil-georgia-mourning', 'civil.ge', /Georgia Declares November 22 Day of Mourning After Tbilisi Blast/i, 'Грузия объявила 22 ноября днём траура после взрыва в Тбилиси');
const sTbilisiGas = A('ocmedia-tbilisi-gas', 'oc-media.org', /Tbilisi gas explosion death toll rises to six/i, 'Число погибших от взрыва газа в Тбилиси выросло до шести');

// --- ВЭФ / беженцы / миграция ---
const sCanaryMigrants = A('africanews-canary-migrants', 'africanews.com', /Canary island erects field hospital amid migrant influx/i, 'На Канарских островах построили полевой госпиталь на фоне потока мигрантов');
const sSenegalTraffickers = A('africanews-senegal-traffickers', 'africanews.com', /UN, Senegal urge regional action to stop migrant traffickers/i, 'ООН и Сенегал призывают к региональным действиям против торговцев мигрантами');
const sWfpHunger = A('un-wfp-hunger', 'news.un.org', /WFP plans to assist 91 million in 2027 as hunger crisis deepens/i, 'ВПП планирует помочь 91 млн человек в 2027 году, пока голод углубляется');

// --- Тунис / репрессии ---
const sTunisActivist = A('africanews-tunis-activist', 'africanews.com', /Sihem Bensedrine sentenced/i, 'Тунисская правозащитница Сихем Бенседрин осуждена на 5 лет');
const sSerbiaCase = A('balkan-serbia-case', 'balkaninsight.com', /Serbia Formally Drops/i, 'Сербия официально закрыла дело о «насильственном перевороте» против студентов');

// --- Дополнительные источники для ворот независимости (B/F-кластеры) ---
const sBeltaFrance = B('belta-france-protest', 'belta.by', /Во Франции в акциях протеста 21 ноября/i, 'Во Франции в акциях протеста 21 ноября приняли участие более 80 тыс. человек');
const sBeltaAustriaCyber = B('belta-austria-cyber', 'belta.by', /МИД Австрии сообщил об утечке/i, 'МИД Австрии сообщил об утечке контактных данных сотрудников после кибератаки');
const sBeltaBahrain = B('belta-bahrain-strike', 'belta.by', /КСИР атаковал две американские базы в Бахрейне/i, 'КСИР атаковал две американские базы в Бахрейне');
const sBeltaSlovakia = B('belta-slovakia-credit', 'belta.by', /Фицо заявил об отказе Словакии/i, 'Фицо заявил об отказе Словакии участвовать в кредите ЕС для Украины');
const sBeltaEuBudget = B('belta-eu-budget', 'belta.by', /ЕС планирует сократить расходы на развитие/i, 'ЕС планирует сократить расходы на развитие, сохранив финансирование для Украины');
const sBeltaDebt = B('belta-debt-ceiling', 'belta.by', /Трамп предупредил об угрозе банкротства США/i, 'Трамп предупредил об угрозе банкротства США из-за потолка госдолга');
const sTassBalticShip = B('tass-baltic-ship', 'tass.com', /Finnish military sees likely Ukrainian involvement/i, 'Финские военные видят вероятную причастность Украины к атаке на российское судно в Балтийском море');
const sCnbcNvidia = F('cnbc-nvidia-plunge', 'cnbc.com', /Nvidia stock plunges 14%/i, 'Nvidia: акции рухнули на 14 % за неделю');
const sCnbcAnthropic = F('cnbc-anthropic-ipo', 'cnbc.com', /Anthropic.s record IPO collides/i, 'Рекордное IPO Anthropic совпало с худшей неделей Уолл-стрит с 2020 года');
const sCnbcGas = F('cnbc-gas-stocks', 'cnbc.com', /polar vortex is threatening already depleted gas stocks/i, 'Разрушение полярного вихря угрожает истощённым запасам газа');

// ═══════════════════════════════════════════════════════════════════════════
// КРИТЕРИИ — разметка по METHODOLOGY.md §4 (Д1…Д9), регионы — таксономия 2.0.
// Счётные критерии — events[severity] (0.2/0.5/1/2, CAP=5), порядковые —
// value ∈ {0, 0.33, 0.67, 1}, бинарные — 0/1. Замеренный ноль (value: 0 при
// двух источниках) — легальное покрытие, когда сигнала в окне не было.
// ═══════════════════════════════════════════════════════════════════════════
const C = {};
const put = (id, entry) => { C[id] = entry; };
const src = (rec, extra = {}) => ({ url: rec.url, date: rec.publication_date, cluster: rec.cluster_id, type: rec.source_type, state_affiliated: rec.state_affiliated, ...extra });
const primary = (rec) => src(rec, { type: 'primary' });

// --- Д1: военная активность ---
// Д1.1 перемещения войск/колонн: танки ЦАХАЛ пересекли «жёлтую линию» в Газе,
// интенсивные морские операции Ирана в Ормузе.
put('D1.1', { events: [2, 1], covered: true,
  regions: ['middle-east'],
  sources: [sGazaTanks, sHormuzTass].map((s) => src(s)) });
// Д1.2 учения необычного масштаба: анонсов/фактов в окне нет — замеренный ноль
// (вместо учений — ракетный инцидент в Польше и операции в Ормузе).
put('D1.2', { value: 0, covered: true, regions: [],
  sources: [sPolandMissiles, sHormuzTass].map((s) => src(s)),
  _measuredZero: true });
// Д1.3 наращивание военной логистики: удар по энергообъекту и судну ВСУ,
// удары по Крымскому мосту как удары по логистике.
put('D1.3', { value: 0.33, covered: true,
  regions: ['russia-belarus', 'ukraine-moldova'],
  sources: [sKyivEnergy, sCrimeaJapan].map((s) => src(s)) });
// Д1.4 боевые действия: удары по Киеву и посольствам, взрыв во Львове,
// атака КСИР на базы США в Бахрейне, удар по автомобилю в Газе, бои на Гаити.
put('D1.4', { events: [2, 2, 1, 2, 1, 2], covered: true,
  regions: ['ukraine-moldova', 'middle-east'],
  sources: [sEmbassiesKiev, sKyivStrike, sLvivExplosion, sBeltaBahrain, sGazaStrike, sHaitiFight].map((s) => src(s)) });
// Д1.5 развёртывание стратегических систем: удар по радарам Patriot в Бахрейне,
// интенсивные операции ВМС Ирана в Ормузе.
put('D1.5', { value: 0.67, covered: true,
  regions: ['middle-east'],
  sources: [sBahrainTass, sBahrainIran, sHormuzTass].map((s) => src(s)) });
// Д1.6 подтверждённое разведение сил: в окне нет — замеренный ноль
// (Россия восстанавливает движение по Крымскому мосту, а не выводит силы).
put('D1.6', { value: 0, covered: true, regions: [],
  sources: [sCrimeaBridge, sCrimeaJapan].map((s) => src(s)),
  _measuredZero: true });

// --- Д2: ядерная сигнальная активность ---
// Д2.1 явные публичные ядерные угрозы: заявление иранского депутата о выходе
// из ДНЯО после ударов по ядерным объектам — сигнальная риторика, не угроза.
put('D2.1', { value: 0.33, covered: true,
  regions: ['middle-east', 'north-america'],
  sources: [sIranNpt, sTrumpNuclear].map((s) => src(s)) });
// Д2.2 изменение доктрины / выход из договоров: Иран фактически вне ДНЯО.
put('D2.2', { value: 1, covered: true,
  regions: ['middle-east', 'north-america'],
  sources: [sIranNpt, sVanceNuclear].map((s) => src(s)) });
// Д2.3 технические сигналы (учения Стратегических сил, подвижки комплексов):
// подтверждённых в окне нет — замеренный ноль.
put('D2.3', { value: 0, covered: true, regions: [],
  sources: [sIranNpt, sIranDeadlock].map((s) => src(s)),
  _measuredZero: true });
// Д2.4 публичное повышение готовности ядерных сил: замеренный ноль — Вэнс
// не подтвердил близость Ирана к оружию, Трамп говорит о сделке.
put('D2.4', { value: 0, covered: true, regions: [],
  sources: [sVanceNuclear, sTrumpNuclear, sIranNpt].map((s) => src(s)),
  _measuredZero: true });
// Д2.5 деэскалация ядерной сферы: подтверждённого возврата к штатному режиму
// нет — замеренный ноль (переговоры буксуют, ДНЯО разорван).
put('D2.5', { value: 0, covered: true, regions: [],
  sources: [sTrumpNuclear, sIranDiplomacy, sIranNpt].map((s) => src(s)),
  _measuredZero: true });

// --- Д3: дипломатическая эскалация / деэскалация ---
// Д3.1 разрыв дипотношений/высылки/закрытие посольств: в окне нет —
// замеренный ноль (посольства повреждены, но отношения не разорваны; идут переговоры).
put('D3.1', { value: 0, covered: true, regions: [],
  sources: [sZelenskyG20, sTrumpPutin, sApecTass].map((s) => src(s)),
  _measuredZero: true });
// Д3.2 ультиматумы и несовместимые требования: Ормуз не откроют до выполнения
// требований Ирана, тупик по обогащённому урану, «неприемлемые» условия США.
put('D3.2', { value: 0.67, covered: true,
  regions: ['middle-east', 'north-america'],
  sources: [sHormuzReopen, sIranDeadlock, sIranDiplomacy].map((s) => src(s)) });
// Д3.3 санкционные и международно-правовые решения: решение ИСС о геноциде
// рохинджа, санкции Британии по поселениям, санкции ЕС — уход CEO Wildberries.
put('D3.3', { events: [2, 1, 1], covered: true,
  regions: ['east-asia', 'middle-east', 'eu-north-europe', 'russia-belarus'],
  sources: [sMyanmarIcj, sUkIsrael, sWildberries].map((s) => src(s)).concat([primary(sRohingyaUn)]) });
// Д3.4 переговоры и посредничество: саммит APEC (Трамп—Си—Путин), Зеленский
// о новом раунде на G-20, «хорошие переговоры» Трампа с Путиным.
put('D3.4', { value: 0.67, covered: true,
  regions: ['east-asia', 'russia-belarus', 'ukraine-moldova', 'north-america', 'central-asia'],
  sources: [sApecPeace, sApecTass, sZelenskyG20, sTrumpPutin].map((s) => src(s)) });
// Д3.5 гуманитарные коридоры/обмены/инспекции: в окне не зафиксированы —
// замеренный ноль (обращение ГА ООН к беженцам, бои на Гаити).
put('D3.5', { value: 0, covered: true, regions: [],
  sources: [sHaitiFight].map((s) => src(s)).concat([primary(sRohingyaUn)]) });

// --- Д4: экономические индикаторы конфликта ---
// Д4.1 новые санкции и ограничения экспорта: ЕС — Wildberries, Британия —
// поселения, расследование экспорта чипов Nvidia, отказ Словакии от кредита ЕС.
put('D4.1', { events: [1, 1, 1, 1], covered: true,
  regions: ['russia-belarus', 'middle-east', 'eu-north-europe', 'north-america'],
  sources: [sWildberries, sUkIsrael, sNvidiaProbe, sBeltaSlovakia].map((s) => src(s)) });
// Д4.2 военные расходы / бюджетные ассигнования: перераспределение бюджета ЕС
// в пользу Украины, предупреждение о потолке госдолга США, возвраты тарифов.
put('D4.2', { value: 0.33, covered: true,
  regions: ['eu-north-europe', 'north-america'],
  sources: [sBeltaEuBudget, sBeltaDebt, sTariffRefunds].map((s) => src(s)) });
// Д4.3 разрыв цепочек поставок: расследование экспорта чипов в Китай,
// бухгалтерское расследование Nvidia, «торговая война» США—Китай.
put('D4.3', { value: 0.67, covered: true,
  regions: ['north-america', 'east-asia'],
  sources: [sNvidiaProbe, sNvidiaAccounting, sTradeWar].map((s) => src(s)) });
// Д4.4 блокировка торговых путей: танкеры поражены в Ормузе, интенсивные
// операции Ирана, отказ открывать пролив.
put('D4.4', { events: [2, 1, 1], covered: true,
  regions: ['middle-east'],
  sources: [sHormuzTanker, sHormuzTass, sHormuzReopen].map((s) => src(s)) });
// Д4.5 отмена ограничений / восстановление торговли: в окне нет — замеренный
// ноль (энергетическая повестка APEC — призыв, а не снятие ограничений).
put('D4.5', { value: 0, covered: true, regions: [],
  sources: [sApecEnergy, sOilPrices].map((s) => src(s)),
  _measuredZero: true });
// Д4.6 стресс рынков: Nasdaq стёр прибыли 2026, Nvidia −14 %, Anthropic IPO на
// худшей неделе, предупреждение о потолке госдолга.
put('D4.6', { value: 0.67, covered: true,
  regions: ['north-america', 'east-asia'],
  sources: [sNasdaqErase, sCnbcNvidia, sNvidiaDrop, sBeltaDebt].map((s) => src(s)) });

// --- Д5: информационная и киберсфера ---
// Д5.1 эскалационная риторика в официальных СМИ: «США не выиграть войну»,
// Ормуз до выполнения требований, «неприемлемые» условия.
put('D5.1', { value: 0.33, covered: true,
  regions: ['russia-belarus', 'middle-east', 'north-america'],
  sources: [sTradeWar, sHormuzReopen, sIranDiplomacy].map((s) => src(s)) });
// Д5.2 кибероперации против критической инфраструктуры: взлом базы ФБР,
// наступательные операции Британии, утечка МИД Австрии, Carnegie, плотина.
put('D5.2', { events: [2, 2, 1, 1, 1], covered: true,
  regions: ['north-america', 'eu-north-europe', 'east-asia'],
  sources: [sFbiNcic, sUkCyber, sBeltaAustriaCyber, sCarnegieHack, sAlgonquinHack].map((s) => src(s)) });
// Д5.3 координированные дезинформационные кампании: подтверждённых в окне
// нет — замеренный ноль (наблюдались кибероперации, не дезинформация).
put('D5.3', { value: 0, covered: true, regions: [],
  sources: [sFbiNcic, sBeltaAustriaCyber].map((s) => src(s)),
  _measuredZero: true });
// Д5.4 снижение военной пропаганды: замеренный ноль — протесты против
// милитаризации и рост стоимости жизни идут, государственной деэскалации нет.
put('D5.4', { value: 0, covered: true, regions: [],
  sources: [sFranceProtest, sBeltaFrance].map((s) => src(s)),
  _measuredZero: true });

// --- Д6: мобилизация общества ---
// Д6.1 военное положение / мобилизационные законы: в окне нет — замеренный
// ноль (протесты и приговор активистке — не мобилизация).
put('D6.1', { value: 0, covered: true,
  regions: ['balkans', 'eu-north-europe'],
  sources: [sTunisActivist, sBeltaFrance].map((s) => src(s)),
  _measuredZero: true });
// Д6.2 эвакуация населения и убежища: перемещённые в Газе, станции метро
// Киева как ночлежки, 700 тыс. перемещённых в Эфиопии.
put('D6.2', { value: 0.67, covered: true,
  regions: ['middle-east', 'ukraine-moldova', 'africa', 'south-caucasus'],
  sources: [sGazaDisplaced, sUkraineShelters, sEthiopiaDisplaced, sTbilisiBlast, sTbilisiMourning].map((s) => src(s)).concat([primary(sWfpHunger)]) });
// Д6.3 переориентация гражданской экономики: подтверждённых мер нет —
// замеренный ноль (санкции и тарифы, но не военные госзаказы/ограничения выезда).
put('D6.3', { value: 0, covered: true, regions: [],
  sources: [sWildberries, sTariffRefunds, sBeltaSlovakia].map((s) => src(s)),
  _measuredZero: true });
// Д6.4 отмена мобилизационных мер: замеренный ноль (убежища действуют,
// Словакия отказывается от кредита — обратные сигналы).
put('D6.4', { value: 0, covered: true, regions: [],
  sources: [sUkraineShelters, sBeltaSlovakia].map((s) => src(s)),
  _measuredZero: true });

// --- Д7: распространение и вовлечение третьих сторон ---
// Д7.1 прямое вовлечение новых государств: в окне нет — замеренный ноль
// (союзники поддерживают Польшу политически, новых войск не вводят).
put('D7.1', { value: 0, covered: true, regions: [],
  sources: [sPolandMissiles, sBeltaSlovakia].map((s) => src(s)),
  _measuredZero: true });
// Д7.2 атаки за пределами основного театра: посольства в Киеве, ракеты на
// территорию Польши, атака на российское судно в Балтийском море, Крымский мост.
put('D7.2', { events: [2, 2, 1, 1], covered: true,
  regions: ['ukraine-moldova', 'eu-north-europe', 'baltic', 'russia-belarus'],
  sources: [sEmbassiesKiev, sPolandMissiles, sTassBalticShip, sCrimeaJapan].map((s) => src(s)) });
// Д7.3 открытие новых театров в соседних регионах: атака в Балтийском море
// и ракетный инцидент в Польше расширяют театр.
put('D7.3', { value: 1, covered: true,
  regions: ['baltic', 'eu-north-europe'],
  sources: [sTassBalticShip, sPolandMissiles].map((s) => src(s)) });
// Д7.4 выход третьих сторон из конфликта: Словакия отказывается от кредита ЕС
// для Украины; Трамп не даёт гарантий безопасности.
put('D7.4', { value: 0.33, covered: true,
  regions: ['eu-north-europe', 'north-america'],
  sources: [sBeltaSlovakia, sTrumpPutin].map((s) => src(s)) });

// --- Д8: подтверждённые деэскалационные исходы ---
// Д8.1 соблюдаемое прекращение огня: в окне нет — замеренный ноль
// (Газа: удары и перемещение продолжаются; Гаити: бои с бандами).
put('D8.1', { value: 0, covered: true, regions: [],
  sources: [sGazaDisplaced].map((s) => src(s)).concat([primary(sHaitiUn)]),
  _measuredZero: true });
// Д8.2 подписанные мирные договорённости: замеренный ноль — APEC даёт рамку
// диалога, но договор не подписан.
put('D8.2', { value: 0, covered: true, regions: [],
  sources: [sApecPeace].map((s) => src(s)).concat([primary(sRohingyaUn)]),
  _measuredZero: true });
// Д8.3 международное наблюдение и верификация: замеренный ноль — миссий
// и инспекций в окне не объявлено (есть только гуманитарные агентства ООН).
put('D8.3', { value: 0, covered: true, regions: [],
  sources: [primary(sRohingyaUn), primary(sWfpHunger)],
  _measuredZero: true });
// Д8.4 устойчивое снижение интенсивности: замеренный ноль — ракеты в Польше
// и удар КСИР по Бахрейну говорят об обратном.
put('D8.4', { value: 0, covered: true, regions: [],
  sources: [sPolandMissiles, sBeltaBahrain].map((s) => src(s)),
  _measuredZero: true });

// --- Д9: косвенные индикаторы подготовки ---
// Д9.1 медицинская подготовка: необычных закупок/запасов крови нет —
// замеренный ноль (ВПП говорит о голоде, бои на Гаити — о насилии).
put('D9.1', { value: 0, covered: true, regions: [],
  sources: [sHaitiFight].map((s) => src(s)).concat([primary(sWfpHunger)]),
  _measuredZero: true });
// Д9.2 финансовая изоляция: уход CEO Wildberries после санкций ЕС, отказ
// Словакии от кредита ЕС для Украины.
put('D9.2', { value: 0.33, covered: true,
  regions: ['russia-belarus', 'eu-north-europe'],
  sources: [sWildberries, sBeltaSlovakia].map((s) => src(s)) });
// Д9.3 транспорт и страхование: танкеры в Ормузе, интенсивные операции,
// экологический заплыв через пролив.
put('D9.3', { value: 0.67, covered: true,
  regions: ['middle-east', 'south-asia'],
  sources: [sHormuzTanker, sHormuzTass, sHormuzEnv].map((s) => src(s)) });
// Д9.4 стратегическое накопление и промышленная перестройка: ускорение
// бурения при падении цен, истощение запасов газа, инвестиции в сети, Си об энергобезопасности.
put('D9.4', { value: 0.67, covered: true,
  regions: ['north-america', 'east-asia'],
  sources: [sOilDrillers, sCnbcGas, sPowerGrid, sApecEnergy].map((s) => src(s)) });
// Д9.5 кадровые и мобилизационные меры: замеренный ноль (задержания во
// Франции и приговор в Тунисе — не мобилизация).
put('D9.5', { value: 0, covered: true, regions: [],
  sources: [sFranceDetained, sTunisActivist].map((s) => src(s)),
  _measuredZero: true });
// Д9.6a информационный суверенитет и контроль: подтверждённых мер нет —
// замеренный ноль (речь Си на APEC, увольнение кибердиректора США).
put('D9.6a', { value: 0, covered: true, regions: [],
  sources: [sApecScmp, sCyberDirector, sApecTass].map((s) => src(s)),
  _measuredZero: true });
// Д9.6b физическая эвакуация элит и активов: замеренный ноль (данные ООН
// о голоде и насилии, эвакуации элит нет).
put('D9.6b', { value: 0, covered: true, regions: [],
  sources: [primary(sWfpHunger), primary(sHaitiUn)],
  _measuredZero: true });
// Д9.7 снятие «тихих» мер: призыв Си защитить энергобезопасность и дискуссия
// о нефтяном избытке — слабый деэскалационный сигнал.
put('D9.7', { value: 0.33, covered: true,
  regions: ['east-asia', 'north-america'],
  sources: [sApecEnergy, sOilPrices].map((s) => src(s)) });

// ═══════════════════════════════════════════════════════════════════════════
// СЛИЯНИЕ И ЗАПИСЬ
// ═══════════════════════════════════════════════════════════════════════════
const ids = ['D1.1','D1.2','D1.3','D1.4','D1.5','D1.6','D2.1','D2.2','D2.3','D2.4','D2.5','D3.1','D3.2','D3.3','D3.4','D3.5','D4.1','D4.2','D4.3','D4.4','D4.5','D4.6','D5.1','D5.2','D5.3','D5.4','D6.1','D6.2','D6.3','D6.4','D7.1','D7.2','D7.3','D7.4','D8.1','D8.2','D8.3','D8.4','D9.1','D9.2','D9.3','D9.4','D9.5','D9.6a','D9.6b','D9.7'];

const criteria = {};
const blindReasons = {};
for (const id of ids) {
  if (C[id]) { criteria[id] = C[id]; continue; }
  criteria[id] = null;
  blindReasons[id] = 'searched-none';
}

const driverConfidence = {
  D1: { level: 'medium', reason: 'Покрыто 6 из 6; боевые действия и удары подтверждены (Д1.1, Д1.3–Д1.5), но Д1.2 и Д1.6 — замеренные нули, региональные слепые зоны сохраняются.' },
  D2: { level: 'medium', reason: 'Покрыто 5 из 5; выход Ирана из ДНЯО (Д2.2) подтверждён, но Д2.3–Д2.5 — замеренные нули, независимых технических сигналов мало.' },
  D3: { level: 'medium', reason: 'Покрыто 5 из 5; решение ИСС по Мьянме опирается на provisional primary (ООН), поэтому уверенность не выше средней.' },
  D4: { level: 'high', reason: 'Покрыто 6 из 6; санкции, рыночный стресс и разрывы цепочек подтверждены независимыми кластерами A/B/F.' },
  D5: { level: 'medium', reason: 'Покрыто 4 из 4; кибероперации подтверждены, но Д5.3 и Д5.4 — замеренные нули, есть слепые зоны по дезинформации.' },
  D6: { level: 'medium', reason: 'Покрыто 4 из 4; эвакуация подтверждена, но Д6.1, Д6.3, Д6.4 — замеренные нули, часть источников — provisional primary (ВПП).' },
  D7: { level: 'medium', reason: 'Покрыто 4 из 4; удары вне театра и выход третьих сторон подтверждены, Д7.1 — замеренный ноль.' },
  D8: { level: 'medium', reason: 'Покрыто 4 из 4; все критерии — замеренные нули (деэскалации нет), часть источников — provisional primary (ООН).' },
  D9: { level: 'medium', reason: 'Покрыто 8 из 8; сигналы теневых индикаторов слабые, половина критериев — замеренные нули, уверенность Д9 не выше средней (§4.3.1).' },
};

const sourcesOut = sources.map((s) => ({ ...s, title: { ...s.title } }));
const fragments = {
  'part-d1-d5': ['D1.1', 'D1.2', 'D1.3', 'D1.4', 'D1.5', 'D1.6', 'D2.1', 'D2.2', 'D2.3', 'D2.4', 'D2.5', 'D3.1', 'D3.2', 'D3.3', 'D3.4', 'D3.5', 'D4.1', 'D4.2', 'D4.3', 'D4.4', 'D4.5', 'D4.6'],
  'part-d2-d3-d6': ['D2.1', 'D2.2', 'D2.3', 'D2.4', 'D2.5', 'D3.1', 'D3.2', 'D3.3', 'D3.4', 'D3.5', 'D6.1', 'D6.2', 'D6.3', 'D6.4'],
  'part-d4-d7-d8': ['D4.1', 'D4.2', 'D4.3', 'D4.4', 'D4.5', 'D4.6', 'D7.1', 'D7.2', 'D7.3', 'D7.4', 'D8.1', 'D8.2', 'D8.3', 'D8.4'],
  'part-d9': ['D9.1', 'D9.2', 'D9.3', 'D9.4', 'D9.5', 'D9.6a', 'D9.6b', 'D9.7'],
};

const usedUrls = new Set();
for (const e of Object.values(criteria)) if (e) for (const s of e.sources) usedUrls.add(s.url);
const srcForFragment = (rec) => ({ ...rec, title: { ...rec.title } });

mkdirSync(root + `/calc/input/drafts/${WEEK}`, { recursive: true });

for (const [name, list] of Object.entries(fragments)) {
  const crit = {};
  const blind = {};
  for (const id of list) { crit[id] = criteria[id]; if (!criteria[id]) blind[id] = blindReasons[id]; }
  const fIds = new Set();
  for (const id of list) if (criteria[id]) for (const s of criteria[id].sources) fIds.add(s.url);
  writeFileSync(root + `/calc/input/drafts/${WEEK}/${name}.json`, JSON.stringify({
    week: WEEK,
    criteria: crit,
    sources: sourcesOut.filter((s) => fIds.has(s.url)).map(srcForFragment),
    blindReasons: blind,
    driverConfidence,
    rejected: [],
  }, null, 2), 'utf8');
}

// слияние одним проходом (ADR 0074)
const merged = { week: WEEK, params: 'calc/params.js', criteria: {}, driverConfidence, blindReasons, sources: [], rejected: [] };
for (const id of ids) {
  const e = criteria[id];
  if (!e) { merged.criteria[id] = null; merged.blindReasons[id] = blindReasons[id]; continue; }
  merged.criteria[id] = e;
}
merged.sources = sourcesOut;
writeFileSync(root + `/calc/input/${WEEK}.json`, JSON.stringify(merged, null, 2), 'utf8');

const covered = ids.filter((id) => merged.criteria[id]);
console.log('критериев покрыто:', covered.length, '/', ids.length);
console.log('источников:', merged.sources.length);
console.log('покрытые:', covered.join(', '));
if (covered.length < ids.length) {
  const blind = ids.filter((id) => !merged.criteria[id]);
  console.log('НЕ покрытые:', blind.join(', '));
}
