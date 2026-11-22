window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.sources = [
  {
    "id": "aa-apec-peace",
    "title": {
      "ru": "Новая эра дипломатии великих держав: что раскрыл саммит Трамп—Си—Путин",
      "en": "A new era of great-power diplomacy? What Trump-Xi-Putin summit reveals"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/world/a-new-era-of-great-power-diplomacy-what-trump-xi-putin-summit-reveals/4132268",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-apec-xi-speech",
    "title": {
      "ru": "Речь Си на саммите APEC — призыв к сотрудничеству",
      "en": "Xi’s Apec summit speech is a call to cooperation suited to the times"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/opinion/china-opinion/article/3375061/xis-apec-summit-speech-call-cooperation-suited-times",
    "publication_date": "2026-11-22",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-apec-un-reforms",
    "title": {
      "ru": "Путин, Трамп и Си заложили основу реформ ООН в Шэньчжэне",
      "en": "Putin, Trump and Xi laid basis for UN reforms in Shenzhen — expert"
    },
    "domain": "tass.com",
    "url": "https://tass.com/world/2222979",
    "publication_date": "2026-11-22",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "japantimes-apec-court",
    "title": {
      "ru": "Трамп ухаживает за Си и Путиным, средние державы делают свои ставки",
      "en": "As Trump courts Xi and Putin, middle powers make their own moves"
    },
    "domain": "japantimes.co.jp",
    "url": "https://www.japantimes.co.jp/news/2026/11/21/japan/politics/trump-xi-putin-middle-powers-analysis/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-apec-energy",
    "title": {
      "ru": "Си призвал Трампа и Путина избежать конфликта и защитить энергобезопасность",
      "en": "Xi calls on Trump and Putin to avoid conflict, protect energy security in 3-way talks"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/china/diplomacy/article/3375055/xi-trump-and-putin-meet-landmark-trilateral-talks-apec",
    "publication_date": "2026-11-19",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-myanmar-icj",
    "title": {
      "ru": "Решение по Мьянме придало новую актуальность конвенции о геноциде",
      "en": "Myanmar ruling gives new relevance to genocide convention and is ‘full of messages’ for Israel"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/law/2026/nov/19/myanmar-ruling-new-relevance-genocide-convention-messages-israel",
    "publication_date": "2026-11-19",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-myanmar-reject",
    "title": {
      "ru": "Мьянма отвергла решение ИСС по рохинджи как «несправедливое»",
      "en": "Myanmar rejects ICJ Rohingya genocide ruling as 'unfair'"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/myanmar-rejects-icj-rohingya-genocide-ruling-as-unfair/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-myanmar-judge-sanctions",
    "title": {
      "ru": "Опасения, что США введут санкции против судьи Нобелевской премии после решения по Мьянме",
      "en": "Fears grow that US will put Nobel-winning judge under sanctions after Myanmar genocide ruling"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/world/2026/nov/18/us-sanctions-icj-judges-myanmar-genocide-ruling-israel-gaza-court",
    "publication_date": "2026-11-18",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "un-rohingya-refugees",
    "title": {
      "ru": "Президент ГА ООН обратился к беженцам-рохинджи после геноцида",
      "en": "‘You will not be alone’: General Assembly President tells Rohingya refugees after genocide ruling"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/11/1168853",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-nasdaq-erase",
    "title": {
      "ru": "Nasdaq стёр все прибыли 2026 года на фоне распродажи ИИ-акций",
      "en": "Nasdaq erases all 2026 gains as AI sell-off dampens Anthropic’s second day of trading"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/business/2026/nov/20/global-stock-markets-slump-anthropic-ipo-ai-sell-off",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-nvidia-drop",
    "title": {
      "ru": "Nvidia вышла из тройки самых дорогих компаний мира",
      "en": "Nvidia drops out of world’s top three most valuable companies"
    },
    "domain": "tass.com",
    "url": "https://tass.com/economy/2222895",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-anthropic-ipo",
    "title": {
      "ru": "Протестующие предупреждают о пузыре ИИ, Anthropic делает историю на бирже",
      "en": "US: Protesters warn of AI bubble as Anthropic makes stock market history"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/19/us-protesters-warn-of-ai-bubble-as-anthropic-makes-stock-market-history/",
    "publication_date": "2026-11-19",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-nvidia-probe",
    "title": {
      "ru": "Калифорния расследует Nvidia: чипы могли попасть в Китай",
      "en": "California investigates Nvidia over whether chip exports ended up in China"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/technology/2026/nov/20/california-investigates-nvidia-over-whether-chip-exports-ended-up-in-china",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "straitstimes-nvidia-accounting",
    "title": {
      "ru": "Nvidia столкнулась с расследованием бухгалтерии в США",
      "en": "Nvidia faces US accounting probe amid deepening turmoil: Media"
    },
    "domain": "straitstimes.com",
    "url": "https://www.straitstimes.com/world/united-states/nvidia-faces-us-accounting-probe-amid-deepening-turmoil-media",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-embassies-kyiv",
    "title": {
      "ru": "Российские удары повредили посольства Австрии и Нидерландов в Киеве",
      "en": "Ukraine: Russian strikes damage Austrian and Dutch embassies in Kyiv"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/ukraine-russian-strikes-damage-austrian-and-dutch-embassies-in-kyiv/",
    "publication_date": "2026-11-19",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-kyiv-rescue",
    "title": {
      "ru": "Спасатели ищут в завалах после смертельного российского удара по Киеву",
      "en": "Ukraine: Rescue teams search wreckage after deadly Russian strike on Kyiv"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/ukraine-rescue-teams-search-wreckage-after-deadly-russian-strike-on-kyiv/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-crimea-bridge",
    "title": {
      "ru": "Россия полностью восстановила движение поездов через Крымский мост",
      "en": "Russia fully restores train traffic across Crimean Bridge after Ukrainian strikes"
    },
    "domain": "tass.com",
    "url": "https://tass.com/society/2222879",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "japantimes-crimea-logistics",
    "title": {
      "ru": "Украина затрудняет российскую логистику ударами по Крымскому мосту",
      "en": "Ukraine strains Russian logistics with Crimean bridge strikes"
    },
    "domain": "japantimes.co.jp",
    "url": "https://www.japantimes.co.jp/news/2026/11/22/world/ukraine-russia-logistics-crimean-bridge-strikes/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-kyiv-energy",
    "title": {
      "ru": "Российские войска ударили по энергообъекту",
      "en": "Russian forces strike energy site, dry cargo ship used by Ukrainian military"
    },
    "domain": "tass.com",
    "url": "https://tass.com/defense/2222907",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-lviv-explosion",
    "title": {
      "ru": "Дашкам зафиксировала мощный взрыв на улице Львова",
      "en": "Ukraine: Dashcam captures massive explosion on Lviv street"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/22/ukraine-dashcam-captures-massive-explosion-on-lviv-street/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-bahrain-iran",
    "title": {
      "ru": "Бахрейн: иранский атака поразила промышленный объект",
      "en": "Bahrain says Iranian attack hits industrial facility"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/11/21/bahrain-says-iranian-attack-hits-industrial-facility?traffic_source=rss",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-bahrain-patriot",
    "title": {
      "ru": "ИКГС атаковала два радара Patriot США в Бахрейне",
      "en": "IRGC attacked two US Patriot radars in Bahrain"
    },
    "domain": "tass.com",
    "url": "https://tass.com/world/2222947",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "al-monitor-hormuz-tanker",
    "title": {
      "ru": "Танкеры поражены в Ормузском проливе",
      "en": "Bahrain says Iran struck industrial site as tankers hit in Hormuz"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/bahrain-says-iran-struck-industrial-site-tankers-hit-hormuz",
    "publication_date": "2026-11-22",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-hormuz-operations",
    "title": {
      "ru": "Иран провёл одну из самых интенсивных операций в Ормузском проливе",
      "en": "Iran conducts one of its most intense operations in Strait of Hormuz — IRIB"
    },
    "domain": "tass.com",
    "url": "https://tass.com/world/2222889",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-hormuz-reopen",
    "title": {
      "ru": "Открытие Ормуза не обсуждается, пока требования Ирана не выполнены",
      "en": "Reopening Strait of Hormuz off table until Iran’s demands are met — foreign minister"
    },
    "domain": "tass.com",
    "url": "https://tass.com/world/2222921",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "al-monitor-hormuz-env",
    "title": {
      "ru": "Британец переплыл Ормузский пролив, чтобы привлечь внимание к экологии",
      "en": "UK man swims in Strait of Hormuz to highlight environmental damage"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/uk-man-swims-strait-hormuz-highlight-environmental-damage",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "washingtonpost-poland-missiles",
    "title": {
      "ru": "Польша: российские ракеты попали на её территорию, Трамп назвал это ошибкой",
      "en": "Poland says Russian missiles hit its territory; Trump calls it a mistake"
    },
    "domain": "washingtonpost.com",
    "url": "https://www.washingtonpost.com/world/2026/11/21/poland-says-russian-missiles-hit-its-territory-trump-calls-it-mistake/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "straitstimes-nato-poland",
    "title": {
      "ru": "Глава НАТО пообещал защищать Польшу после ракетного прорыва",
      "en": "NATO chief pledges to defend Poland after Russian missile incursion"
    },
    "domain": "straitstimes.com",
    "url": "https://www.straitstimes.com/world/europe/nato-will-defend-every-inch-of-polish-territory-rutte-says",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hindustantimes-nato-rutte",
    "title": {
      "ru": "НАТО защитит каждый дюйм польской территории — Рютте",
      "en": "NATO will defend every inch of Polish territory, Rutte says"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/world-news/us-news/nato-will-defend-every-inch-of-polish-territory-rutte-says-101795288086921.html",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aa-nato-allies-poland",
    "title": {
      "ru": "Союзники поддерживают Польшу после нарушения воздушного пространства Россией",
      "en": "Allies stand with Poland after airspace breach by Russia: NATO chief"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/world/allies-stand-with-poland-after-airspace-breach-by-russia-nato-chief/4133047",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-fbi-ncic",
    "title": {
      "ru": "Национальная база данных ФБР пострадала от предполагаемого взлома",
      "en": "FBI national crime database suffers suspected breach: Reports"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/11/21/fbi-national-crime-database-suffers-suspected-breach-reports?traffic_source=rss",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aa-uk-cyber-offensive",
    "title": {
      "ru": "Великобритания подтвердила наступательные кибероперации против России, Китая, Ирана и КНДР",
      "en": "UK confirms offensive cyber operations targeting Russia, China, Iran, North Korea"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/middle-east/uk-confirms-offensive-cyber-operations-targeting-russia-china-iran-north-korea/4132616",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "iranintl-iran-hackers",
    "title": {
      "ru": "Хакеры, связанные с Ираном, выдавали себя за эксперта США для атаки на австралийский вещатель",
      "en": "Iran-linked hackers posed as US expert to target Australian broadcaster"
    },
    "domain": "iranintl.com",
    "url": "https://www.iranintl.com/en/202611204601",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hindustantimes-carnegie-hack",
    "title": {
      "ru": "Фонд Карнеги пострадал от кибератаки, раскрывшей доноров",
      "en": "US think tank Carnegie Endowment hit by cyberattack exposing donor contact information: Report"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/world-news/us-news/us-think-tank-carnegie-endowment-hit-by-cyberattack-exposing-donor-contact-information-report-101795237647065.html",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-cyber-director",
    "title": {
      "ru": "Национальный кибердиректор США уволен после волны сбоев",
      "en": "US national cyber director ousted following wave of tech outages"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/us-national-cyber-director-ousted-following-wave-of-tech-outages/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hindustantimes-algonquin-hack",
    "title": {
      "ru": "Иллинойс расследует кибератаку на плотину Алгонквин",
      "en": "Illinois investigates apparent cyberattack on Algonquin Dam on Fox River"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/world-news/us-news/illinois-investigates-apparent-cyberattack-on-algonquin-dam-on-fox-river-101795231315136.html",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-killer-robots",
    "title": {
      "ru": "Международные переговоры ООН по контролю автономного оружия сорвались",
      "en": "International UN talks on controlling use of autonomous weapons collapse"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/technology/2026/nov/21/international-talks-control-ai-autonomous-weapons-collapse",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "npr-killer-robots",
    "title": {
      "ru": "Киллер-роботы: переговоры ООН не оправдали надежд на обязательные правила",
      "en": "Killer robots: U.N. talks fall short of hopes for legally binding rules"
    },
    "domain": "npr.org",
    "url": "https://www.npr.org/2026/11/21/nx-s1-6047916/killer-robots-un-drones",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "japantimes-killer-robots",
    "title": {
      "ru": "Страны открыли путь к пакту по «киллер-роботам»",
      "en": "Countries open path towards ‘killer robots’ pact"
    },
    "domain": "japantimes.co.jp",
    "url": "https://www.japantimes.co.jp/news/2026/11/21/world/science-health/killer-robots-pact/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aa-killer-robots-progress",
    "title": {
      "ru": "ООН видит прогресс в регулировании автономного оружия",
      "en": "UN sees progress on autonomous weapons regulation despite lack of binding treaty mandate"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/world/un-sees-progress-on-autonomous-weapons-regulation-despite-lack-of-binding-treaty-mandate/4133032",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "washingtonpost-zelensky-g20",
    "title": {
      "ru": "Зеленский: новый раунд мирных переговоров может пройти на G-20",
      "en": "Zelensky suggests new round of peace talks could happen during G-20 summit"
    },
    "domain": "washingtonpost.com",
    "url": "https://www.washingtonpost.com/world/2026/11/21/zelensky-suggests-new-round-peace-talks-could-happen-during-g-20-summit/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-gaza-displaced",
    "title": {
      "ru": "Перемещённые семьи в Газе готовятся к новому испытанию",
      "en": "‘We ​are tired from all this suffering’: displaced families in Gaza brace for another winter of misery"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/world/2026/nov/21/displaced-families-gaza-winter-misery",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-ethiopia-displaced",
    "title": {
      "ru": "Около 700 тыс. перемещены конфликтом на юге Эфиопии",
      "en": "Around 700,000 displaced by volatile conflict in southern Ethiopia"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/21/around-700000-displaced-by-volatile-conflict-in-southern-ethiopia/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-kyiv-shelters",
    "title": {
      "ru": "Станции киевского метро стали ночлежками",
      "en": "Ukraine: Kyiv metro stations become overnight shelters amid air raids"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/ukraine-kyiv-metro-stations-become-overnight-shelters-amid-air-raids/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-iran-npt",
    "title": {
      "ru": "Иран фактически больше не член ДНЯО после ударов по ядерным объектам",
      "en": "Iran actually no longer NPT member after strikes on its nuclear facilities — MP"
    },
    "domain": "tass.com",
    "url": "https://tass.com/world/2222845",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "hindustantimes-trump-nuclear",
    "title": {
      "ru": "Трамп ищет «постоянную» сделку для блокировки ядерных амбиций Ирана",
      "en": "Trump seeks ‘permanent’ deal to block Iran’s nuclear ambitions; says regime change was never a goal"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/world-news/trump-seeks-permanent-deal-to-block-iran-s-nuclear-ambitions-says-regime-change-was-never-a-goal-101795277905457.html",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-vance-nuclear",
    "title": {
      "ru": "Вэнс не поддержал заявление Трампа о том, что Иран был близок к ядерному оружию",
      "en": "Vance stops short of endorsing Trump’s claim that Iran was close to nuclear weapon"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/us-news/2026/nov/21/vance-trump-iran-nuclear-weapon",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hindustantimes-iran-deadlock",
    "title": {
      "ru": "Ядерные переговоры США—Иран упёрлись в тупик",
      "en": "US-Iran nuclear talks hit deadlock over enriched uranium stockpile, military escalation feared"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/world-news/usiran-nuclear-talks-hit-deadlock-over-enriched-uranium-stockpile-military-escalation-feared-101795265100861.html",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-france-protest",
    "title": {
      "ru": "Столкновения по всей Франции в очередную ночь протестов",
      "en": "Clashes erupt across France in another night of protest"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/11/22/clashes-erupt-across-france-in-another-night-of-protest?traffic_source=rss",
    "publication_date": "2026-11-22",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-france-detained",
    "title": {
      "ru": "Не менее 144 задержаны во Франции во время протестов",
      "en": "At least 144 detained across France during protests against rising prices — ministry"
    },
    "domain": "tass.com",
    "url": "https://tass.com/world/2222941",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "n1info-lisbon-protest",
    "title": {
      "ru": "Тысячи протестовали в Лиссабоне из-за роста стоимости жизни",
      "en": "(FOTO) Hiljade ljudi protestovalo u Lisabonu zbog rasta troškova života, niskih plata i stambene krize"
    },
    "domain": "n1info.rs",
    "url": "https://n1info.rs/svet/hiljade-ljudi-protestovalo-u-lisabonu-zbog-rasta-troskova/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "balkan-czech-protest",
    "title": {
      "ru": "Сотни тысяч протестовали против реформ чешского правительства",
      "en": "Hundreds of Thousands Protest Czech Government Reforms to Public Media"
    },
    "domain": "balkaninsight.com",
    "url": "https://balkaninsight.com/2026/11/16/hundreds-of-thousands-protest-czech-government-reforms-to-public-media/rd/",
    "publication_date": "2026-11-16",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "balkan-albania-protest",
    "title": {
      "ru": "Протесты в Албании бросают вызов двухпартийной системе",
      "en": "Albania Protests Challenge Traditional Party Duopoly Ahead of Elections"
    },
    "domain": "balkaninsight.com",
    "url": "https://balkaninsight.com/2026/11/17/albania-protests-challenge-traditional-party-duopoly-ahead-of-elections/bi/",
    "publication_date": "2026-11-17",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-haiti-fight",
    "title": {
      "ru": "Тяжёлые бои на Гаити: военные сражаются с бандами",
      "en": "Heavy fighting in Haiti as armed forces battle gangs in capital"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/heavy-fighting-in-haiti-as-armed-forces-battle-gangs-in-capital/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "un-haiti-abuses",
    "title": {
      "ru": "ООН предупреждает: жестокие насилия продолжаются, антибандитские операции должны защищать гражданских",
      "en": "Haiti: ‘Atrocious abuses’ continue as UN warns anti-gang operations must priortise civilian protection"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/11/1168823",
    "publication_date": "2026-11-17",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-haiti-troops",
    "title": {
      "ru": "Гаитяне встревожены: войска Сальвадора воюют с бандами",
      "en": "Haitians excited but uneasy as El Salvador troops fight gangs"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/world/2026/nov/21/excitement-unease-haiti-el-salvador-troops-gangs-war-bukele",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "al-monitor-gaza-strike",
    "title": {
      "ru": "Израильский удар по автомобилю в Газе: трое погибли",
      "en": "Israeli strike on vehicle in Gaza kills three, Gaza Health Ministry says"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/israeli-strike-vehicle-gaza-kills-three-gaza-health-ministry-says",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-gaza-tanks",
    "title": {
      "ru": "Израильские танки пересекли «жёлтую линию» в центральную Газу",
      "en": "Israeli tanks cross ‘yellow line’ boundary into Hamas-controlled central Gaza"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/world/2026/nov/18/israeli-tanks-cross-yellow-line-boundary-into-hamas-controlled-central-gaza",
    "publication_date": "2026-11-19",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-gaza-protest",
    "title": {
      "ru": "Перемещённые палестинцы протестуют на фоне продолжения авиаударов",
      "en": "Displaced Palestinians protest as Israeli air strikes continue in Gaza"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/11/22/displaced-palestinians-protest-as-israeli-air-strikes-continue-in-gaza?traffic_source=rss",
    "publication_date": "2026-11-22",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "al-monitor-cop31-deal",
    "title": {
      "ru": "Переговоры COP31 близки к финальной сделке",
      "en": "COP31 climate talks close to final deal, says summit president"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/cop31-climate-talks-close-final-deal-says-summit-president",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-cop31-risk",
    "title": {
      "ru": "Переговоры по климату зашли в тупик: страны обсуждают конфронтацию с Саудовской Аравией",
      "en": "Climate talks stall as countries mull showdown with Saudi Arabia over fossil fuel phaseout"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/environment/2026/nov/21/climate-talks-stall-countries-mull-showdown-saudi-arabia-over-fossil-fuels",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-cop31-africa",
    "title": {
      "ru": "Африканские переговорщики на COP31 требуют конкретных мер по климатической справедливости",
      "en": "African negotiators at COP31 demand concrete measures on climate justice"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/african-negotiators-at-cop31-demand-concrete-measures-on-climate-justice/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-cop31-protest",
    "title": {
      "ru": "Активисты протестуют из-за неспособности COP31 продвинуться по ископаемому топливу",
      "en": "Activists protest failure of COP31 to advance on moving away from fossil fuels"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/activists-protest-failure-of-cop31-to-advance-on-moving-away-from-fossil-fuels/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oilprice-oil-glut",
    "title": {
      "ru": "Цены на нефть между грядущим избытком и потрясениями на Ближнем Востоке",
      "en": "Oil Prices Caught Between a Looming Glut and Middle East Turmoil"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Energy/Energy-General/Oil-Prices-Caught-Between-a-Looming-Glut-and-Middle-East-Turmoil.html",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oilprice-drillers",
    "title": {
      "ru": "Американские нефтяники ускоряются, когда цены падают",
      "en": "U.S. Oil Drillers Pick Up the Pace Just as Oil Prices Fall"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Energy/Energy-General/US-Oil-Drillers-Pick-Up-the-Pace-Just-as-Oil-Prices-Fall.html",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oilprice-power-grid",
    "title": {
      "ru": "Бум ИИ требует масштабных инвестиций в электросети",
      "en": "AI Boom Forces Massive Investment in Power Grids Worldwide"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Energy/Crude-Oil/AI-Boom-Forces-Massive-Investment-in-Power-Grids-Worldwide.html",
    "publication_date": "2026-11-22",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aa-venezuela-icj",
    "title": {
      "ru": "Венесуэла отвергла юрисдикцию ИСС по Эссекибо",
      "en": "Venezuela rejects ICJ jurisdiction over Essequibo dispute, calls for talks with Guyana"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/americas/venezuela-rejects-icj-jurisdiction-over-essequibo-dispute-calls-for-talks-with-guyana/4132557",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "straitstimes-wildberries",
    "title": {
      "ru": "CEO Wildberries ушёл в отставку через несколько дней после санкций ЕС",
      "en": "Russia's Wildberries CEO steps down days after EU sanctions, media report"
    },
    "domain": "straitstimes.com",
    "url": "https://www.straitstimes.com/world/europe/russias-wildberries-ceo-steps-down-days-after-eu-sanctions-media-report",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "guardian-uk-israel-sanctions",
    "title": {
      "ru": "Израиль отложил контракты на строительство после санкций Великобритании",
      "en": "Israel delays building contracts for West Bank settlement after UK sanctions"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/world/2026/nov/18/israel-construction-contracts-e1-west-bank-settlement-uk-sanctions",
    "publication_date": "2026-11-18",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hindustantimes-tariff-refunds",
    "title": {
      "ru": "Компании используют возвраты по тарифам Трампа для премий",
      "en": "Companies use Trump tariff refunds for bonuses instead of paying back consumers: Report"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/world-news/us-news/companies-use-trump-tariff-refunds-for-bonuses-instead-of-paying-back-consumers-report-101795310765409.html",
    "publication_date": "2026-11-22",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "al-monitor-iran-diplomacy",
    "title": {
      "ru": "Арачи: Иран хочет дипломатии для завершения войны",
      "en": "Araqchi says Iran wants diplomacy to end war, Trump says terms unacceptable"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/araqchi-says-iran-wants-diplomacy-end-war-trump-says-terms-unacceptable",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "al-monitor-trump-putin",
    "title": {
      "ru": "Трамп: хорошие переговоры с Путиным по Украине",
      "en": "Trump cites good talks with Putin on Ukraine, holds back on security guarantees"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/trump-cites-good-talks-putin-ukraine-holds-back-security-guarantees",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-trade-war",
    "title": {
      "ru": "США поняли, что не могут выиграть торговую или горячую войну с Китаем",
      "en": "US learned it cannot win trade or hot war with China — expert"
    },
    "domain": "tass.com",
    "url": "https://tass.com/world/2222951",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "aa-peru-quake",
    "title": {
      "ru": "Землетрясение магнитудой 6,7 в Перу",
      "en": "Magnitude 6.7 earthquake strikes Peru's Junin region"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/world/magnitude-67-earthquake-strikes-perus-junin-region/4132653",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "hindustantimes-peru-quake",
    "title": {
      "ru": "Землетрясение магнитудой 6,9 потрясло Перу",
      "en": "Magnitude 6.9 earthquake jolts Peru's Andean region, residents rush to the streets"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/world-news/peru-andean-region-hit-by-6-9-magnitude-earthquake-residents-rush-to-the-streets-casualties-damage-latest-news-101795225507008.html",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "straitstimes-brazil-storm",
    "title": {
      "ru": "Городок на юге Бразилии ошеломлён суперячейковым штормом",
      "en": "Town in southern Brazil left reeling by supercell storm"
    },
    "domain": "straitstimes.com",
    "url": "https://www.straitstimes.com/world/town-in-southern-brazil-left-reeling-by-supercell-storm",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "npr-us-storms",
    "title": {
      "ru": "Штормы на обоих побережьях угрожают благодарению",
      "en": "Storms expected on both coasts threatens Thanksgiving travel"
    },
    "domain": "npr.org",
    "url": "https://www.npr.org/2026/11/21/nx-s1-6047508/weather-thanksgiving-storm-elnino",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "civil-georgia-tbilisi-blast",
    "title": {
      "ru": "Смертельный взрыв в жилом доме Тбилиси",
      "en": "Deadly Blast in Tbilisi's Residential Building Claims Six Lives"
    },
    "domain": "civil.ge",
    "url": "https://civil.ge/archives/761224",
    "publication_date": "2026-11-19",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "civil-georgia-mourning",
    "title": {
      "ru": "Грузия объявила 22 ноября днём траура после взрыва в Тбилиси",
      "en": "Georgia Declares November 22 Day of Mourning After Tbilisi Blast Kills Six, Including Two Minors"
    },
    "domain": "civil.ge",
    "url": "https://civil.ge/archives/761520",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ocmedia-tbilisi-gas",
    "title": {
      "ru": "Число погибших от взрыва газа в Тбилиси выросло до шести",
      "en": "Tbilisi gas explosion death toll rises to six, including two children"
    },
    "domain": "oc-media.org",
    "url": "https://oc-media.org/tbilisi-gas-explosion-death-toll-rises-to-six-including-two-children/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-canary-migrants",
    "title": {
      "ru": "На Канарских островах построили полевой госпиталь на фоне потока мигрантов",
      "en": "Canary island erects field hospital amid migrant influx"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/19/canary-island-erects-field-hospital-amid-migrant-influx/",
    "publication_date": "2026-11-19",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-senegal-traffickers",
    "title": {
      "ru": "ООН и Сенегал призывают к региональным действиям против торговцев мигрантами",
      "en": "UN, Senegal urge regional action to stop migrant traffickers"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/un-senegal-urge-regional-action-to-stop-migrant-traffickers/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "un-wfp-hunger",
    "title": {
      "ru": "ВПП планирует помочь 91 млн человек в 2027 году, пока голод углубляется",
      "en": "WFP plans to assist 91 million in 2027 as hunger crisis deepens"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/11/1168846",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-tunis-activist",
    "title": {
      "ru": "Тунисская правозащитница Сихем Бенседрин осуждена на 5 лет",
      "en": "Tunisian rights activist Sihem Bensedrine sentenced to 5 years in prison"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/20/tunisian-rights-activist-sihem-bensedrine-sentenced-to-5-years-in-prison/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "balkan-serbia-case",
    "title": {
      "ru": "Сербия официально закрыла дело о «насильственном перевороте» против студентов",
      "en": "Serbia Formally Drops &#8216;Violent Overthrow' Case Against Student Protesters"
    },
    "domain": "balkaninsight.com",
    "url": "https://balkaninsight.com/2026/11/20/serbia-formally-drops-violent-overthrow-case-against-student-protesters/bi/",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-france-protest",
    "title": {
      "ru": "Во Франции в акциях протеста 21 ноября приняли участие более 80 тыс. человек",
      "en": "Во Франции в акциях протеста 21 ноября приняли участие более 80 тыс. человек"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/vo-frantsii-v-aktsijah-protesta-21-nojabrja-prinjali-uchastie-bolee-80-tys-chelovek-812022-2026/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-austria-cyber",
    "title": {
      "ru": "МИД Австрии сообщил об утечке контактных данных сотрудников после кибератаки",
      "en": "МИД Австрии сообщил об утечке контактных данных сотрудников после кибератаки"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/mid-avstrii-soobschil-ob-utechke-kontaktnyh-dannyh-sotrudnikov-posle-kiberataki-812012-2026/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-bahrain-strike",
    "title": {
      "ru": "КСИР атаковал две американские базы в Бахрейне",
      "en": "КСИР атаковал две американские базы в Бахрейне"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/ksir-atakoval-dve-amerikanskie-bazy-v-bahrejne-812025-2026/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-slovakia-credit",
    "title": {
      "ru": "Фицо заявил об отказе Словакии участвовать в кредите ЕС для Украины",
      "en": "Фицо заявил об отказе Словакии участвовать в кредите ЕС для Украины"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/fitso-zajavil-ob-otkaze-slovakii-uchastvovat-v-kredite-es-dlja-ukrainy-812026-2026/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-eu-budget",
    "title": {
      "ru": "ЕС планирует сократить расходы на развитие, сохранив финансирование для Украины",
      "en": "ЕС планирует сократить расходы на развитие, сохранив финансирование для Украины"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/es-planiruet-sokratit-rashody-na-razvitie-sohraniv-finansirovanie-dlja-ukrainy-812003-2026/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-debt-ceiling",
    "title": {
      "ru": "Трамп предупредил об угрозе банкротства США из-за потолка госдолга",
      "en": "Трамп предупредил об угрозе банкротства США из-за потолка госдолга"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/tramp-predupredil-ob-ugroze-bankrotstva-ssha-iz-za-potolka-gosdolga-812020-2026/",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "tass-baltic-ship",
    "title": {
      "ru": "Финские военные видят вероятную причастность Украины к атаке на российское судно в Балтийском море",
      "en": "Finnish military sees likely Ukrainian involvement in attack on Russian ship in Baltic Sea"
    },
    "domain": "tass.com",
    "url": "https://tass.com/world/2222939",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "cnbc-nvidia-plunge",
    "title": {
      "ru": "Nvidia: акции рухнули на 14 % за неделю",
      "en": "Nvidia stock plunges 14%, wraps up longest weekly losing streak since 2008 financial crisis"
    },
    "domain": "cnbc.com",
    "url": "https://www.cnbc.com/2026/11/20/nvidias-7-week-losing-streak-is-longest-since-2008-financial-crisis.html",
    "publication_date": "2026-11-20",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "cnbc-anthropic-ipo",
    "title": {
      "ru": "Рекордное IPO Anthropic совпало с худшей неделей Уолл-стрит с 2020 года",
      "en": "Anthropic’s record IPO collides with tech’s worst week on Wall Street since 2020"
    },
    "domain": "cnbc.com",
    "url": "https://www.cnbc.com/2026/11/21/anthropic-ipo-tech-selloff.html",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "cnbc-gas-stocks",
    "title": {
      "ru": "Разрушение полярного вихря угрожает истощённым запасам газа",
      "en": "An early breakdown in the polar vortex is threatening already depleted gas stocks"
    },
    "domain": "cnbc.com",
    "url": "https://www.cnbc.com/2026/11/21/polar-vortex-europe-gas-prices.html",
    "publication_date": "2026-11-21",
    "accessed_date": "2026-11-22",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  }
];
})();
