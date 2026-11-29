window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-29"] = window.CI_DATA.snapshots["2026-11-29"] || {};
  s.sources = [
  {
    "id": "ap-blockade-ship",
    "title": {
      "ru": "Военные США сообщили о выводе из строя ещё одного судна, пытавшегося прорвать морскую блокаду иранских портов",
      "en": "US military says it disabled another ship that tried to breach naval blockade on Iranian ports"
    },
    "domain": "apnews.com",
    "url": "https://apnews.com/article/iran-naval-blockade-us-military-disabled-ship-800620518a351282f098faa9381b3375",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "almon-us-disables",
    "title": {
      "ru": "США вывели из строя судно, покидавшее Иран, Тегеран обещает противодействовать блокаде",
      "en": "US disables ship trying to leave Iran, as Tehran vows to confront blockade"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/us-disables-ship-trying-leave-iran-tehran-vows-confront-blockade",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "almon-us-fires",
    "title": {
      "ru": "Американские военные открыли огонь по судну, нарушившему блокаду Ирана",
      "en": "US military fires on ship violating Iran blockade"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/us-military-fires-ship-violating-iran-blockade",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "mediaite-centcom",
    "title": {
      "ru": "CENTCOM нанесла удар по судну, «попытавшемуся прорвать» морскую блокаду США",
      "en": "CENTCOM Strikes Vessel That ‘Attempted To Run’ The US Naval Blockade"
    },
    "domain": "mediaite.com",
    "url": "https://www.mediaite.com/media/news/centcom-strikes-iranian-vessel-that-attempted-to-run-the-us-naval-blockade/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "marineinsight-hormuz-offer",
    "title": {
      "ru": "Иран предложил открыть Ормузский пролив за два дня в обмен на снятие морской блокады США",
      "en": "Iran Offers To Reopen Strait Of Hormuz In 2 Days If US Lifts Naval Blockade"
    },
    "domain": "marineinsight.com",
    "url": "https://www.marineinsight.com/iran-reopen-strait-of-hormuz-us-lifts-naval-blockade/",
    "publication_date": "2026-11-24",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "iranwire-military-option",
    "title": {
      "ru": "Тегеран сигнализирует о военном варианте на фоне продолжающейся морской блокады Ирана",
      "en": "Tehran signals military option as naval blockade of Iran continues"
    },
    "domain": "iranwire.com",
    "url": "https://iranwire.com/en/news/160719-tehran-signals-military-option-as-naval-blockade-of-iran-continues/",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "yahoo-iran-alltools",
    "title": {
      "ru": "Иран пригрозил применить «все инструменты» против морской блокады США и отверг инспекции ООН повреждённых ядерных объектов",
      "en": "Iran Threatens to Use 'All Tools' Against US Naval Blockade, Rejects UN Nuclear Inspection of Damaged Sites: 'There is no Protocol'"
    },
    "domain": "yahoo.com",
    "url": "https://www.yahoo.com/news/politics/articles/iran-threatens-tools-against-us-190005149.html",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "etnow-hormuz-vessel",
    "title": {
      "ru": "Глава ВМС Ирана: «прорыв блокады противника продолжается»; США вывели из строя судно у Ормузского пролива",
      "en": "US-Iran war news: 'Breaking through enemy blockade is underway,' says Navy chief; US disables vessel near Strait of Hormuz - Top developments"
    },
    "domain": "etnownews.com",
    "url": "https://www.etnownews.com/news/us-iran-war-news-breaking-through-enemy-blockade-is-underway-says-navy-chief-us-disables-vessel-near-strait-of-hormuz-top-developments-article-156577489",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-iran-live",
    "title": {
      "ru": "Иран, онлайн: Тегеран заявляет об ударе американского дрона по судну, в Ормузе горит танкер, боевые действия в Йемене продолжаются",
      "en": "Iran war live: Iran says US drone struck boat as fighting rages in Yemen"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/liveblog/2026/11/29/iran-war-live-tanker-on-fire-in-hormuz-as-fighting-in-yemen-continues",
    "publication_date": "2026-11-29",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hindustantimes-iran-navy",
    "title": {
      "ru": "Глава ВМС Ирана заявил, что морская блокада США показывает: Америка проиграла войну",
      "en": "‘It makes no sense’: Iran Navy chief claims US naval blockade shows America has lost the war"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/world-news/it-makes-no-sense-iran-navy-chief-claims-us-naval-blockade-shows-america-has-lost-the-war-101795821086369.html",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "timesofindia-iran-threat",
    "title": {
      "ru": "Иран пригрозил «сокрушительным» ответом в случае ударов по ядерным объектам и предупредил, что следующая война выйдет за пределы региона",
      "en": "Iran Threatens ‘Deadly’ Retaliation If Nuclear Sites Are Hit, Warns Next War Will Be Beyond Region"
    },
    "domain": "timesofindia.indiatimes.com",
    "url": "https://timesofindia.indiatimes.com/videos/international/iran-threatens-deadly-retaliation-if-nuclear-sites-are-hit-warns-next-war-will-be-beyond-region/videoshow/136159697.cms",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "fakti-iran-npt",
    "title": {
      "ru": "Иран заявляет, что пока не принял решения о выходе из Договора о нераспространении ядерного оружия",
      "en": "Iran Has Not Decided to Withdraw from the Nuclear Non-Proliferation Treaty"
    },
    "domain": "fakti.bg",
    "url": "https://fakti.bg/en/world/1103709-iran-has-not-decided-to-withdraw-from-the-nuclear-non-proliferation-treaty",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "iranintl-npt",
    "title": {
      "ru": "Iran International: Тегеран «кричит о волке» на фоне разговоров о выходе из ядерного договора",
      "en": "Iran cries wolf over nuclear treaty withdrawal"
    },
    "domain": "iranintl.com",
    "url": "https://www.iranintl.com/en/202611283226",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "eadaily-rosatom",
    "title": {
      "ru": "Росатом перезапустил иранскую атомную электростанцию",
      "en": "Rosatom rebooted the Iranian nuclear power plant"
    },
    "domain": "eadaily.com",
    "url": "https://eadaily.com/en/news/2026/11/28/rosatom-rebooted-the-iranian-nuclear-power-plant",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-iran-starlink",
    "title": {
      "ru": "SCMP: Иран использовал Starlink Маска при атаках на американские войска",
      "en": "Iran used Musk’s Starlink in attacks on US forces, report says"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/world/middle-east/article/3376159/iran-used-musks-starlink-attacks-us-forces-report-says",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "forbes-iran-kuwait",
    "title": {
      "ru": "Глава МИД Ирана допустил, что смертельный удар дрона по двум итальянцам — инсценировка",
      "en": "Iranian Foreign Minister Suggests Fatal Drone Strike On Two Italians Is A Set Up"
    },
    "domain": "forbes.com",
    "url": "https://www.forbes.com/sites/antoniopequenoiv/2026/11/26/iranian-foreign-minister-suggests-fatal-drone-strike-on-two-italians-is-a-set-up/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "nypost-iran-falseflag",
    "title": {
      "ru": "Иран обвинил Зеленского в операции под «ложным флагом» с ударом дрона по Кувейту ради внимания Трампа",
      "en": "Iran accuses Zelensky of ‘false flag’ Kuwait drone strike op to get Trump’s attention"
    },
    "domain": "nypost.com",
    "url": "https://nypost.com/2026/11/27/world-news/iran-accuses-zelensky-of-false-flag-kuwait-drone-strike-op-to-get-trumps-attention/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-iran-kuwait",
    "title": {
      "ru": "Иран отрицает причастность к удару по Кувейту, в котором погибли два итальянца",
      "en": "Iran denies involvement in Kuwait strike that killed two Italians"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/27/iran-denies-involvement-in-kuwait-strike-that-killed-two-italians/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-iran-iraq",
    "title": {
      "ru": "Иран предупредил Ирак против роли «инструмента» Трампа на фоне приграничной операции",
      "en": "Iran warns Iraq against becoming Trump’s ‘instrument’ amid border crackdown"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/11/28/iran-warns-iraq-against-becoming-trumps-instrument-amid-border-crackdown",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "reuters-eu22",
    "title": {
      "ru": "Еврокомиссия предложила запрет на российских спортсменов и бывших бойцов в новом пакете санкций против России",
      "en": "EU Commission proposes ban on Russian athletes, ex-fighters in new Russia sanctions package"
    },
    "domain": "reuters.com",
    "url": "https://www.reuters.com/business/finance/eu-commission-proposes-22nd-sanctions-package-russia-2026-11-23/",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "upi-eu22",
    "title": {
      "ru": "ЕС представил 22-й пакет санкций против России на фоне приближения войны к шестому году",
      "en": "EU unveils 22nd Russia sanctions package as war nears sixth year"
    },
    "domain": "upi.com",
    "url": "https://www.upi.com/Top_News/World-News/2026/11/24/belgium-EU-Russia-sanctions/6711795493121/",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "greekcitytimes-eu22",
    "title": {
      "ru": "ЕС представил 22-й пакет санкций: ещё 60 банков отключаются от SWIFT, российские команды отстраняются от европейского спорта",
      "en": "EU Unveils 22nd Russia Sanctions Package: 60 More Banks Cut From SWIFT, Russian Teams Barred From European Sport"
    },
    "domain": "greekcitytimes.com",
    "url": "https://greekcitytimes.com/2026/11/24/eu-22nd-russia-sanctions-package-swift-banks-shadow-fleet-sports-ban/",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "bairdmaritime-tanker-ban",
    "title": {
      "ru": "Новый пакет санкций ЕС включает запрет на танкеры, застрахованные в России",
      "en": "EU's latest sanctions package includes ban on tankers insured in Russia"
    },
    "domain": "bairdmaritime.com",
    "url": "https://www.bairdmaritime.com/security/incidents/piracy/eu-proposes-tanker-insurance-ban",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "bairdmaritime-canadian-sub",
    "title": {
      "ru": "Канадская подлодка Corner Brook вернулась домой после шестимесячного развёртывания в Индо-Тихоокеанском регионе и Арктике",
      "en": "Canadian submarine Corner Brook returns home following six-month Indo-Pacific and Arctic deployment"
    },
    "domain": "bairdmaritime.com",
    "url": "https://www.bairdmaritime.com/security/naval/naval-submersibles/canadian-submarine-corner-brook-returns-home-following-six-month-indo-pacific-and-arctic-deployment",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "iz-zakharova",
    "title": {
      "ru": "Захарова призвала ЕС назвать стоимость каждого пакета санкций для европейцев",
      "en": "Zakharova called on the EU to specify the cost of each package of sanctions for Europeans"
    },
    "domain": "iz.ru",
    "url": "https://iz.ru/en/node/2207924",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "nv-neptune-airfield",
    "title": {
      "ru": "Украинские ракеты «Нептун» ударили по российскому аэродрому с истребителями-бомбардировщиками Су-34 — Генштаб",
      "en": "Ukrainian Neptune missiles strike Russian airfield housing Su-34 bombers — General Staff"
    },
    "domain": "english.nv.ua",
    "url": "https://english.nv.ua/russian-war/ukraine-strikes-marinovka-airfield-and-transneft-station-general-staff-says-50662819.html",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "kyivpost-refinery",
    "title": {
      "ru": "Дроны ударили по Новошахтинскому НПЗ и нефтяному хабу в Самаре",
      "en": "Drones Strike Russia’s Novoshakhtinsk Refinery and Samara Oil Hub"
    },
    "domain": "kyivpost.com",
    "url": "https://www.kyivpost.com/post/91472",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "nrk-ukraine-oil",
    "title": {
      "ru": "Украинские атаки на российские нефтяные объекты",
      "en": "Ukrainske angrep mot russiske oljeanlegg"
    },
    "domain": "nrk.no",
    "url": "https://www.nrk.no/nyheter/ukrainske-angrep-mot-russiske-oljeanlegg-1.18090221",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "euronews-ukraine-strikes",
    "title": {
      "ru": "Российские удары дронов по энергетике, железной дороге и гражданской инфраструктуре Украины привели к гибели людей",
      "en": "Russian drone strikes hit Ukraine's energy, rail and civilian infrastructure, causing deaths"
    },
    "domain": "euronews.com",
    "url": "https://www.euronews.com/2026/11/27/russian-drone-strikes-hit-ukraines-energy-rail-and-civilian-infrastructure-causing-deaths",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "nrk-ukraine-nine",
    "title": {
      "ru": "Как минимум девять мирных жителей погибли при ударах дронов по Украине",
      "en": "Minst ni sivile drept i droneangrep i Ukraina"
    },
    "domain": "nrk.no",
    "url": "https://www.nrk.no/nyheter/minst-ni-sivile-drept-i-droneangrep-i-ukraina-1.18090209",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-ukraine-1200",
    "title": {
      "ru": "Украина сообщает о минимум девяти погибших, Россия заявляет о сбитии более 1200 дронов",
      "en": "Ukraine reports at least 9 killed, Russia shoots down over 1200 drones"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/world/russia-central-asia/article/3376148/ukraine-reports-least-9-killed-russia-shoots-down-over-1200-drones",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tv24-strike-tactics",
    "title": {
      "ru": "Мосты, энергетика и дефицит ракет: к чему Россия подталкивает Украину новой тактикой ударов",
      "en": "Bridges, Energy, and a Missile Shortage: What Is Russia Pushing Ukraine Toward with Its New Strike Tactics?"
    },
    "domain": "24tv.ua",
    "url": "https://24tv.ua/en/russia-is-changing-its-airstrike-tactics-what-threats-await-ukraine_n3214703",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-ukraine-media",
    "title": {
      "ru": "Украина ограничивает освещение последствий российских ударов",
      "en": "Ukraine restricts reporting on impact of Russian strikes"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/ukraine-restricts-reporting-on-impact-of-russian-strikes",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "nrk-zelenskyj-media",
    "title": {
      "ru": "Зеленский хочет ограничить освещение российских атак в СМИ",
      "en": "Zelenskyj vil begrense medienes dekning av russiske angrep"
    },
    "domain": "nrk.no",
    "url": "https://www.nrk.no/nyheter/zelenskyj-vil-begrense-medienes-dekning-av-russiske-angrep-1.18090347",
    "publication_date": "2026-11-29",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-children-reunited",
    "title": {
      "ru": "Всё больше детей воссоединяются с семьями на фоне войны в Украине",
      "en": "More children reunited with their families amid war in Ukraine"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/more-children-reunited-with-their-families-amid-war-in-ukraine",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-zelensky-deal",
    "title": {
      "ru": "Зеленский отверг сделку Трампа, которая «заставляет Украину платить за войну»",
      "en": "Zelenskyy rejects Trump’s deal that ‘makes Ukraine pay for war’"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/11/29/zelenskyy-rejects-trumps-deal-that-makes-ukraine-pay-for",
    "publication_date": "2026-11-29",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-witkoff",
    "title": {
      "ru": "Уиткофф проведёт брифинг по Украине для комитета сената США",
      "en": "Уиткофф проведет брифинг по Украине для комитета сената США"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/uitkoff-provedet-brifing-po-ukraine-dlja-komiteta-senata-ssha-813100-2026/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "euronews-eu-budget",
    "title": {
      "ru": "Europe Tonight: бюджетная битва ЕС, помощь Украине на 45 млрд евро и напряжённость Сербия—Косово",
      "en": "Video. EU budget battle, €45B Ukraine aid, and Serbia-Kosovo tensions"
    },
    "domain": "euronews.com",
    "url": "https://www.euronews.com/video/2026/11/24/europe-tonight-eu-budget-battle-45b-ukraine-aid-and-serbia-kosovo-tensions",
    "publication_date": "2026-11-24",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "mezha-pow-camps",
    "title": {
      "ru": "Кабмин предусмотрел: лагеря для военнопленных станут исправительными учреждениями после военного положения",
      "en": "Cabinet of Ministers provides: prisoner-of-war camps to serve as penal institutions after martial law"
    },
    "domain": "mezha.net",
    "url": "https://mezha.net/eng/news/mezha-d212361b83617aadc2d1d9cf_cabinet_of_ministers/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "voennoedelo-strikes",
    "title": {
      "ru": "Российские войска нанесли удары по энергетической, топливной и транспортной инфраструктуре, используемой ВСУ",
      "en": "Russian Forces Strike Energy, Fuel and Transport Infrastructure Used by Ukrainian Military"
    },
    "domain": "voennoedelo.com",
    "url": "https://voennoedelo.com/en/posts/id22788-russian-drone-strikes-hit-infrastructure-used-by-ukrainian-forces",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-meloni-libya",
    "title": {
      "ru": "Мелони выразила обеспокоенность после атаки Украины на российское судно в Ливии",
      "en": "Italy's Meloni concerned after Ukraine attack on Russian ship in Libya"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/26/italys-meloni-concerned-after-ukraine-attack-on-russian-ship-in-libya/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-italy-libya",
    "title": {
      "ru": "Италия заявила, что её не уведомили об ударе украинских дронов по российским судам в Ливии",
      "en": "Italy says not informed about Ukraine drone strike on Russian ships in Libya"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/27/italy-not-informed-about-ukraine-drone-strike-on-russian-ships-in-libya/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-algeria-spillover",
    "title": {
      "ru": "Алжир осудил «перекидывание» украинской войны на Ливию",
      "en": "Algeria condemns 'spillover' of Ukraine war into Libya"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/27/algeria-condemns-spillover-of-ukraine-war-into-libya/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-flotilla",
    "title": {
      "ru": "Российская флотилия, направлявшаяся к Ливии, развернулась после потопления военного корабля в Бенгази",
      "en": "Russian flotilla heading to Libya turns around after warship sunk in Benghazi"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/28/russian-flotilla-heading-to-libya-turns-around-after-warship-sunk-in-benghazi/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "fakti-nk-pause",
    "title": {
      "ru": "Северная Корея притормозила военную помощь Путину: поставки ракет КН-23 остановлены",
      "en": "North Korea puts the brakes on military aid to Putin: halts KN-23 missile deliveries"
    },
    "domain": "fakti.bg",
    "url": "https://fakti.bg/en/world/1104771-north-korea-puts-the-brakes-on-military-aid-to-putin-halts-kn-23-missile-deliveries",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "foxnews-nk-pause",
    "title": {
      "ru": "Украинская разведка: Северная Корея приостановила поставки ракет России на фоне трений из-за Южной Кореи",
      "en": "Ukrainian intelligence says North Korea paused missile deliveries to Russia amid friction over South Korea"
    },
    "domain": "foxnews.com",
    "url": "https://www.foxnews.com/world/ukrainian-intelligence-north-korea-paused-missile-deliveries-russia-friction-south-korea",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oboronka-nk-pause",
    "title": {
      "ru": "Северная Корея приостановила поставки баллистических ракет и артиллерийских боеприпасов России — ГУР",
      "en": "North Korea suspends deliveries of ballistic missiles and artillery ammunition to Russia – HUR"
    },
    "domain": "oboronka.mezha.ua",
    "url": "https://oboronka.mezha.ua/en/kndr-prizupinila-postachannya-raket-kn-23-rf-317602/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hromadske-satellite",
    "title": {
      "ru": "Россия может запустить спутник с ядерным оружием к декабрю — предупреждение западной разведки, передаёт немецкая пресса",
      "en": "Russia could launch nuclear-armed satellite by December, Western intelligence warns - German media"
    },
    "domain": "hromadske.ua",
    "url": "https://hromadske.ua/en/war/274835-russia-could-launch-nuclear-armed-satellite-by-december-western-intelligence-warns-german-media",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thedefensepost-satellite",
    "title": {
      "ru": "Россия может запустить спутник с ядерным зарядом — сообщение",
      "en": "Russia Could Launch Nuclear-Armed Satellite: Report"
    },
    "domain": "thedefensepost.com",
    "url": "https://thedefensepost.com/2026/11/25/russia-nuclear-armed-satellite/",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "danas-nuclear-war",
    "title": {
      "ru": "Российский дипломат: мы всё ближе к ядерной войне, НАТО готовится",
      "en": "Ruski diplomata: Sve smo bliži nuklearnom ratu, NATO se priprema"
    },
    "domain": "danas.rs",
    "url": "https://www.danas.rs/svet/ruski-diplomata-sve-smo-blizi-nuklearnom-ratu-nato-se-priprema/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "uza-nato-space",
    "title": {
      "ru": "НАТО обеспокоено российским космическим оружием (+видео)",
      "en": "NATO Rossiya fazoviy qurolidan xavotirda (+video)"
    },
    "domain": "uza.uz",
    "url": "https://uza.uz/oz/posts/nato-rossiya-fazoviy-qurolidan-xavotirda-video_946360",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "ua-perm",
    "title": {
      "ru": "Путин ввёл в строй атомную подводную лодку «Пермь» — оружие глобального масштаба и значения",
      "en": "Last night, Putin deployed a weapon of global scale and significance—the nuclear-powered submarine Perm"
    },
    "domain": "ua.news",
    "url": "https://ua.news/en/world/vnochi-putin-zapustiv-zbroiu-globalnogo-rivnia-ta-znachennia-atomnii-pidvodnii-kreiser-perm",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "militarnyi-perm",
    "title": {
      "ru": "Россия получила атомную подлодку «Пермь» — первый штатный носитель ракет «Циркон»",
      "en": "Russia Receives Nuclear Submarine Perm, First Standard Carrier of Zircon Missiles"
    },
    "domain": "militarnyi.com",
    "url": "https://militarnyi.com/en/news/russia-receives-nuclear-submarine-perm-first-standard-carrier-of-zircon-missiles/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "sofx-dark-eagle",
    "title": {
      "ru": "Армия США объявила первую батарею гиперзвуковых Dark Eagle боеготовой",
      "en": "Army Declares First Dark Eagle Hypersonic Battery Ready for Combat"
    },
    "domain": "sofx.com",
    "url": "https://www.sofx.com/army-declares-first-dark-eagle-hypersonic-battery-ready-for-combat/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "armyrecognition-dark-eagle",
    "title": {
      "ru": "Армия США объявила первую батарею гиперзвуковых ракет Dark Eagle готовой к глобальному развёртыванию",
      "en": "US Army Declares First Dark Eagle Hypersonic Missile Battery Ready for Global Deployment."
    },
    "domain": "armyrecognition.com",
    "url": "https://www.armyrecognition.com/news/army-news/2026/us-army-declares-first-dark-eagle-hypersonic-missile-battery-ready-for-global-deployment",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "defenceua-japan-type25",
    "title": {
      "ru": "Японии негде испытывать ракеты Type 25 и HVGP дальностью 1000 км, поэтому она заключила необычную сделку о стрельбах в Индии",
      "en": "Japan Has Nowhere at Home to Test Its 1,000 km Type 25 and HVGP Missiles, So It Signs an Unusual Deal to Fire Them in India"
    },
    "domain": "en.defence-ua.com",
    "url": "https://en.defence-ua.com/industries/japan_has_nowhere_at_home_to_test_its_1000_km_type_25_and_hvgp_missiles_so_it_signs_an_unusual_deal_to_fire_them_in_india-20549.html",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "defenceua-japan-fareast",
    "title": {
      "ru": "Япония нацеливается на Дальний Восток России: развёртывание новых гиперзвуковых комплексов Type 25 идёт полным ходом",
      "en": "Japan Targets russia’s Far East: Deployment of New Type 25 NVGP Hypersonic Missile Systems Underway"
    },
    "domain": "en.defence-ua.com",
    "url": "https://en.defence-ua.com/news/japan_targets_russias_far_east_deployment_of_new_type_25_nvgp_hypersonic_missile_systems_underway-20575.html",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thedefensepost-degrasse",
    "title": {
      "ru": "Франция ввела в строй четвёртую атомную ударную подлодку типа «Сюффрен» — «Де Грасс»",
      "en": "France Puts Fourth Suffren-Class Nuclear Attack Submarine De Grasse Into Service"
    },
    "domain": "thedefensepost.com",
    "url": "https://thedefensepost.com/2026/11/28/france-nuclear-attack-submarine/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-slbm",
    "title": {
      "ru": "ВМС США продвигают программу ядерной крылатой ракеты, запускаемой с подводных лодок",
      "en": "US Navy pushes ahead with submarine-launched nuclear cruise missile programme"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/china/military/article/3376032/us-navy-pushes-ahead-submarine-launched-nuclear-cruise-missile-programme",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "defence24-britain",
    "title": {
      "ru": "Британия готовит к войне 100 тысяч бывших военнослужащих; учения НАТО запланированы на 2027 год",
      "en": "Britain prepares 100,000 former soldiers for war. NATO exercise planned for 2027"
    },
    "domain": "defence24.com",
    "url": "https://defence24.com/armed-forces/britain-prepares-100000-former-soldiers-for-war-nato-exercise-planned-for-2027",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "iz-nato-exercises",
    "title": {
      "ru": "Генерал объяснил новые учения НАТО у границ Украины",
      "en": "The general explained the new NATO exercises near the borders of Ukraine"
    },
    "domain": "iz.ru",
    "url": "https://iz.ru/en/node/2206696",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "iz-kaliningrad",
    "title": {
      "ru": "Политолог оценил вероятность морской блокады Калининградской области",
      "en": "The political scientist estimated the probability of a naval blockade of the Kaliningrad region"
    },
    "domain": "iz.ru",
    "url": "https://iz.ru/en/node/2207889",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-germany-baltics",
    "title": {
      "ru": "В Германии опасаются распространения украинского конфликта на Балтику — СМИ",
      "en": "В Германии опасаются распространения украинского конфликта на Балтику - СМИ"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/v-germanii-opasajutsja-rasprostranenija-ukrainskogo-konflikta-na-baltiku-smi-813113-2026/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "thediplomat-taiwan-interference",
    "title": {
      "ru": "Накануне местных выборов на Тайване нависает китайское вмешательство",
      "en": "Ahead of Taiwan’s Local Elections, China’s Interference Looms Large"
    },
    "domain": "thediplomat.com",
    "url": "https://thediplomat.com/2026/11/ahead-of-taiwans-local-elections-chinas-interference-looms-large/",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-taiwan-elections",
    "title": {
      "ru": "Тайвань выбирает мэров и местное руководство",
      "en": "Taiwan holds elections to choose mayors and other local leaders"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/taiwan-holds-elections-to-choose-mayors-and-other-local-leaders",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "asiaone-taiwan-taipei",
    "title": {
      "ru": "Оппозиция Тайваня сохранила контроль над Тайбэем на местных выборах, за которыми следит Китай",
      "en": "Taiwan's opposition keeps control of Taipei in local elections closely watched by China"
    },
    "domain": "asiaone.com",
    "url": "https://www.asiaone.com/asia/taiwans-opposition-keeps-control-taipei-local-elections-closely-watched-china",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "reuters-taiwan-reunification",
    "title": {
      "ru": "Китай ответил на местные выборы на Тайване новым призывом к «воссоединению»",
      "en": "China responds to Taiwan local elections with new call for 'reunification'"
    },
    "domain": "reuters.com",
    "url": "https://www.reuters.com/world/china/china-says-reunification-cannot-be-stopped-after-taiwan-election-2026-11-29/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-china-reunification",
    "title": {
      "ru": "Китай настаивает на «воссоединении» после успеха правящей партии Тайваня на выборах",
      "en": "China insists on ‘reunification’ after Taiwan governing party’s poll gains"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/11/29/china-insists-on-reunification-after-taiwan-governing-partys-poll-gains",
    "publication_date": "2026-11-29",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "counteroffensive-taiwan",
    "title": {
      "ru": "Как Китай преследует своих критиков внутри Тайваня",
      "en": "How China chases its critics inside Taiwan"
    },
    "domain": "counteroffensive.news",
    "url": "https://www.counteroffensive.news/p/how-china-chases-its-critics-inside",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thediplomat-uk-myanmar",
    "title": {
      "ru": "Великобритания объявила новые санкции против Мьянмы вслед за решением Международного суда ООН по делу о геноциде",
      "en": "UK Announces Fresh Myanmar Sanctions Following ICJ Genocide Ruling"
    },
    "domain": "thediplomat.com",
    "url": "https://thediplomat.com/2026/11/uk-announces-fresh-myanmar-sanctions-following-icj-genocide-ruling/",
    "publication_date": "2026-11-24",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thediplomat-asean-icj",
    "title": {
      "ru": "Как АСЕАН отреагировала на решение Международного суда ООН по Мьянме",
      "en": "How ASEAN Responded to the ICJ’s Myanmar Genocide Ruling"
    },
    "domain": "thediplomat.com",
    "url": "https://thediplomat.com/2026/11/how-asean-responded-to-the-icjs-myanmar-genocide-ruling/",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-myanmar-wedding",
    "title": {
      "ru": "Авиаудар Мьянмы по свадебному торжеству убил 20 человек, включая детей, — свидетели",
      "en": "Myanmar air strike on wedding venue kills 20, including children: witnesses"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/asia/southeast-asia/article/3376152/myanmar-air-strike-wedding-venue-kills-20-including-children-witnesses",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "danas-myanmar-school",
    "title": {
      "ru": "Не менее 30 погибших при нападении на школу в Мьянме",
      "en": "Najmanje 30 poginulih u napadu na školu u Mjanmaru"
    },
    "domain": "danas.rs",
    "url": "https://www.danas.rs/svet/najmanje-30-poginulih-u-napadu-na-skolu-u-mjanmaru/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "almon-afghan-school",
    "title": {
      "ru": "Взрыв в школе в Афганистане убил семь учеников, до 99 ранены",
      "en": "Afghanistan school blast kills 7 students, injures up to 99"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/afghanistan-school-blast-kills-7-students-injures-99",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "npr-afghan-school",
    "title": {
      "ru": "Взрыв в школе на востоке Афганистана убил десятерых, 110 ранены",
      "en": "An explosion at a school in eastern Afghanistan kills 10, wounds 110"
    },
    "domain": "npr.org",
    "url": "https://www.npr.org/2026/11/28/nx-s1-6056284/explosion-school-eastern-afghanistan",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "outlookindia-rohingya",
    "title": {
      "ru": "Почему Турция отвергла план Малайзии по переселению 10 тысяч беженцев-рохинджа",
      "en": "Why Turkey Rejected Malaysia’s Plan To Relocate 10,000 Rohingya Refugees"
    },
    "domain": "outlookindia.com",
    "url": "https://www.outlookindia.com/international/turkey-rejects-malaysia-rohingya-refugees-resettlement-plan-10000-refugees-myanmar-genocide-crisis",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "mathrubhumi-india-unsc",
    "title": {
      "ru": "Индия напомнила в ООН о голоде в Бенгалии 1943 года и предупредила о глобальном продовольственном кризисе",
      "en": "India invokes 1943 Bengal famine at UN, warns of global food crisis"
    },
    "domain": "english.mathrubhumi.com",
    "url": "https://english.mathrubhumi.com/news/world/india-invokes-bengal-famine-at-unsc-food-security-ptiff5k8m65",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "eastleighvoice-famine16",
    "title": {
      "ru": "ООН предупреждает: голод усилится в 16 мировых очагах, риски голода растут",
      "en": "Hunger expected to worsen across 16 global hotspots as UN warns of famine risks"
    },
    "domain": "eastleighvoice.co.ke",
    "url": "https://eastleighvoice.co.ke/world/428949/hunger-expected-to-worsen-across-16-global-hotspots-as-un-warns-of-famine-risks",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ftlsomalia-baidoa",
    "title": {
      "ru": "Риск голода в Байдоа удалось предотвратить, но 5,3 млн сомалийцев по-прежнему сталкиваются с острой продовольственной небезопасностью",
      "en": "Famine Risk in Baidoa Averted, but 5.3 Million Somalis Still Face Acute Food Insecurity"
    },
    "domain": "ftlsomalia.com",
    "url": "https://ftlsomalia.com/famine-risk-in-baidoa-averted-but-5-3-million-somalis-still-face-acute-food-insecurity/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "almon-yemen-starving",
    "title": {
      "ru": "«Миллионы голодают» на севере Йемена, заявил глава НКО AFP",
      "en": "'Millions starving' in Yemen's north, NGO head tells AFP"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/millions-starving-yemens-north-ngo-head-tells-afp",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "zamin-famine16",
    "title": {
      "ru": "16 стран рискуют столкнуться с голодом в ближайшие полгода — ООН",
      "en": "16 countries face risk of famine in the next six months — UN"
    },
    "domain": "zamin.uz",
    "url": "https://zamin.uz/en/world/228240-16-countries-face-risk-of-famine-in-the-next-six-months-un.html",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wion-hostage-swap",
    "title": {
      "ru": "«Начало нового пути»: обмен заложников на пленных между Израилем и ХАМАС состоится в понедельник",
      "en": "‘Beginning of a new path’: Hostage-prisoner swap between Israel, Hamas to take place Monday – All details inside"
    },
    "domain": "wionews.com",
    "url": "https://www.wionews.com/world/-beginning-of-a-new-path-hostage-prisoner-swap-between-israel-hamas-to-take-place-monday-all-details-inside-1760292971752",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-msf-gaza",
    "title": {
      "ru": "Израильский удар по Газе убил двух медиков «Врачей без границ»",
      "en": "Israeli strike on Gaza kills two medics from Doctors Without Borders"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/middle-east/20261128-israeli-strike-on-gaza-kills-two-medics-from-doctors-without-borders",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "almon-msf-gaza",
    "title": {
      "ru": "MSF осудила израильский удар дрона, убивший двух сотрудников у клиники в Газе",
      "en": "MSF charity condemns Israeli drone strike that killed two staff outside Gaza clinic"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/msf-charity-condemns-israeli-drone-strike-killed-two-staff-outside-gaza-clinic",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-westbank-violence",
    "title": {
      "ru": "Война на Ближнем Востоке: всплеск насилия на оккупированном Западном берегу",
      "en": "War in the Middle East: Surge of violence in occupied West Bank"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/middle-east-surge-of-violence-in-occupied-west-bank",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "almon-pa-elections",
    "title": {
      "ru": "Восемь стран призвали Палестинскую автономию провести выборы до начала 2027 года",
      "en": "Eight countries urge Palestinian Authority to hold elections by early 2027"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/eight-countries-urge-palestinian-authority-hold-elections-early-2027",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newarab-lebanon-ceasefire",
    "title": {
      "ru": "Два года после прекращения огня Израиль—«Хезболла»: что происходит на юге Ливана",
      "en": "Two years after Israel-Hezbollah ceasefire: What is happening in southern Lebanon?"
    },
    "domain": "newarab.com",
    "url": "https://www.newarab.com/analysis/lebanon-israel-ceasefire-two-years-what-happening",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "almon-costa-rica",
    "title": {
      "ru": "Коста-Рика не пустила докладчицу ООН по палестинским территориям, вызвав обеспокоенность главы правозащитного ведомства",
      "en": "Costa Rica bars UN rapporteur on Palestinian territories, drawing concern from rights chief"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/costa-rica-bars-un-rapporteur-palestinian-territories-drawing-concern-rights",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "cryptobriefing-houthi-riyadh",
    "title": {
      "ru": "Ракетный удар хуситов ранил 11 человек в деловом районе Эр-Рияда",
      "en": "Houthi missile strike injures 11 in Riyadh financial district"
    },
    "domain": "cryptobriefing.com",
    "url": "https://cryptobriefing.com/houthi-missile-strike-injures-11-in-riyadh-financial-district/",
    "publication_date": "2026-11-24",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-saudi-houthi",
    "title": {
      "ru": "Саудовская коалиция сбила крылатую ракету хуситов, выпущенную в сторону Эр-Рияда",
      "en": "Saudi coalition shoots down Houthi cruise missile fired toward Riyadh"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/28/saudi-coalition-shoots-down-houthi-cruise-missile-fired-toward-riyadh/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "danas-dwp-hack",
    "title": {
      "ru": "Британское министерство труда и пенсий подтвердило: выплаты были остановлены из-за хакерской атаки",
      "en": "Britansko Ministarstvo za rad i penzije potvrdilo da su isplate bile stopirane zbog hakerskog napada"
    },
    "domain": "danas.rs",
    "url": "https://www.danas.rs/svet/britansko-ministarstvo-za-rad-i-penzije-potvrdilo-da-su-isplate-bile-stopirane-zbog-hakerskog-napada/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "cyberpress-swiss-ai",
    "title": {
      "ru": "Швейцария подтвердила первые кибератаки ИИ-агентов, скомпрометировавшие деловые сети и критическую инфраструктуру",
      "en": "Switzerland Confirms First AI Agent Cyberattacks Compromising Business and Critical Infrastructure Networks"
    },
    "domain": "cyberpress.org",
    "url": "https://cyberpress.org/switzerland-confirms-first-ai-agent-cyberattacks/",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ednews-us-ports",
    "title": {
      "ru": "Американские порты ежедневно отражают тысячи попыток кибератак на фоне роста угроз от ИИ",
      "en": "US ports face thousands of cyberattack attempts daily as AI threat grows"
    },
    "domain": "ednews.net",
    "url": "https://ednews.net/en/us-ports-face-thousands-of-cyberattack-attempts-daily-as-ai/",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-korea-breach",
    "title": {
      "ru": "Данные более 113 тысяч клиентов почтовой службы утекли в Республике Корея",
      "en": "Данные более 113 тыс. клиентов почтовой службы утекли в Республике Корея"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/dannye-bolee-113-tys-klientov-pochtovoj-sluzhby-utekli-v-respublike-koreja-813120-2026/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "yahoo-dam-cyber",
    "title": {
      "ru": "Попытка кибератаки на дамбу в пригороде обострила опасения за безопасность инфраструктуры",
      "en": "Cyberattack attempt at suburban dam raises concerns about infrastructure security"
    },
    "domain": "yahoo.com",
    "url": "https://www.yahoo.com/news/us/articles/cyberattack-attempt-suburban-dam-raises-003728975.html",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "etnow-dwp",
    "title": {
      "ru": "Очередная кибератака в Британии? Пенсионное ведомство отключило часть онлайн-сервисов",
      "en": "Another cyberattack in Britain? Why pensions department took some of its online services offline - Here's the reason"
    },
    "domain": "etnownews.com",
    "url": "https://www.etnownews.com/news/another-cyberattack-in-britain-why-pensions-department-took-some-of-its-online-services-offline-heres-the-reason-behind-disruption-article-156579192",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-united-fidelity",
    "title": {
      "ru": "United Fidelity Bank изъят регуляторами — крупнейшее банкротство в США с 2024 года",
      "en": "United Fidelity Bank seized in biggest US bank failure since 2024"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/world/united-states-canada/article/3376157/united-fidelity-bank-seized-biggest-us-bank-failure-2024",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "npr-united-fidelity",
    "title": {
      "ru": "Федеральные регуляторы закрыли United Fidelity — крупнейшее банковское закрытие в США с 2024 года",
      "en": "Federal regulators close United Fidelity in biggest U.S. bank closure since 2024"
    },
    "domain": "npr.org",
    "url": "https://www.npr.org/2026/11/28/nx-s1-6056410/united-fidelity-bank-failure-first-citizens",
    "publication_date": "2026-11-29",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-paraguay-bank",
    "title": {
      "ru": "Бывший министр арестован на фоне последствий краха Ueno Bank в Парагвае",
      "en": "Former minister arrested in Paraguay’s latest Ueno Bank failure fallout"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/11/28/former-minister-arrested-in-paraguays-latest-ueno-bank-failure",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-sp-france",
    "title": {
      "ru": "Рейтинговое агентство S&P может понизить кредитный рейтинг Франции",
      "en": "Credit rating agency S&P may downgrade France's credit rating"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/credit-rating-agency-s-p-may-downgrade-france-s-credit-rating",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "tradingview-oil-surge",
    "title": {
      "ru": "Конфликт в Западной Азии вызвал скачок цен на нефть на 64 % против 29 % во время украинской войны — исследование РБИ",
      "en": "West Asia conflict triggered 64% crude oil price surge, compared with 29% during Ukraine war: RBI study"
    },
    "domain": "tradingview.com",
    "url": "https://www.tradingview.com/news/moneycontrol:3bdc28f62094b:0-west-asia-conflict-triggered-64-crude-oil-price-surge-compared-with-29-during-ukraine-war-rbi-study/",
    "publication_date": "2026-11-24",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "cbc-alberta-oil",
    "title": {
      "ru": "Скачок цен на нефть превратит прогнозируемый дефицит Альберты в 9,4 млрд долларов в профицит 8,5 млрд",
      "en": "Oil price surge expected to flip Alberta's projected $9.4B deficit into $8.5B surplus"
    },
    "domain": "cbc.ca",
    "url": "https://www.cbc.ca/news/canada/edmonton/q2-fiscal-update-alberta-9.7437528",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oilprice-indonesia",
    "title": {
      "ru": "Нефтяной скачок подталкивает Индонезию к первому за годы повышению цен на субсидируемое топливо",
      "en": "Oil Surge Pushes Indonesia to Mull First Subsidized Fuel Price Hike in Years"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Latest-Energy-News/World-News/Oil-Surge-Pushes-Indonesia-to-Mull-First-Subsidized-Fuel-Price-Hike-in-Years.html",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-germany-gas",
    "title": {
      "ru": "В Германии уровень заполнения газовых хранилищ упал до 54,5 %",
      "en": "В Германии уровень заполнения газовых хранилищ упал до 54,5%"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/v-germanii-uroven-zapolnenija-gazovyh-hranilisch-upal-do-545-protsenta-813118-2026/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-maritime-zero",
    "title": {
      "ru": "ООН: мировая морская торговля в 2026 году, по прогнозу, покажет нулевой рост",
      "en": "UN says global maritime trade projected to record zero growth in 2026"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/27/un-says-global-maritime-trade-projected-to-record-zero-growth-in-2026/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hindubusinessline-tariff",
    "title": {
      "ru": "Тарифная турбулентность: США привязали снижение пошлины для Индии до 17 % к двусторонней сделке, иначе предлагают до 25 %",
      "en": "Tariff Turmoil: US links lower 17% tariff for India to reciprocal trade deal, proposes up to 25% otherwise"
    },
    "domain": "thehindubusinessline.com",
    "url": "https://www.thehindubusinessline.com/economy/tariff-turmoil-us-links-lower-17-tariff-for-india-to-reciprocal-trade-deal-proposes-up-to-25-otherwise/article71743699.ece",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "indianexpress-us-deal",
    "title": {
      "ru": "Торговая сделка с США близка, финальный путь вырисовывается — Пиюш Гоял после нового тарифного плана Вашингтона",
      "en": "US trade deal close, final path emerging: Piyush Goyal after new US tariff plan"
    },
    "domain": "indianexpress.com",
    "url": "https://indianexpress.com/article/business/us-trade-deal-path-piyush-goyal-us-tariff-10980874/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "elpais-venezuela-law",
    "title": {
      "ru": "Венесуэла отменит закон, карающий тех, кто призывал к санкциям против страны",
      "en": "Venezuela derogar&#225; la ley que castiga a quienes pidieron sanciones contra el pa&#237;s"
    },
    "domain": "elpais.com",
    "url": "https://elpais.com/noticias/venezuela/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "infobae-venezuela-visa",
    "title": {
      "ru": "Венесуэла отменила визовый режим для граждан Панамы после лет дипломатических трений",
      "en": "Venezuela elimina el requisito de visa para los paname&#241;os tras a&#241;os de tensiones diplom&#225;ticas"
    },
    "domain": "infobae.com",
    "url": "https://www.infobae.com/panama/2026/11/27/venezuela-elimina-el-requisito-de-visa-para-los-panamenos-tras-anos-de-tensiones-diplomaticas/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "washingtonpost-cop31",
    "title": {
      "ru": "Крах климатического саммита ООН усилил призывы к новому подходу к климатическим переговорам",
      "en": "Collapse of U.N. summit intensifies calls for new approach to climate talks"
    },
    "domain": "washingtonpost.com",
    "url": "https://www.washingtonpost.com/world/2026/11/23/collapse-un-summit-intensifies-calls-new-approach-climate-talks/",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "npr-cop31",
    "title": {
      "ru": "Климатические переговоры COP31 завершились без соглашения о формулировках по ископаемому топливу",
      "en": "COP31 climate talks fail to reach an agreement on fossil fuel language"
    },
    "domain": "npr.org",
    "url": "https://www.npr.org/2026/11/28/nx-s1-6050187/cop31-talks-fall-apart",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-el-nino",
    "title": {
      "ru": "Наводнения Эль-Ниньо накрыли Перу и Эквадор, идут спасательные операции и эвакуация",
      "en": "El Nino floods hit Peru and Ecuador, forcing rescues and evacuations"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/11/28/el-nino-floods-hit-peru-and-ecuador-forcing-rescues-and-evacuations",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thediplomat-fiji",
    "title": {
      "ru": "Фиджи объявили общенациональное бедствие из-за засухи Эль-Ниньо",
      "en": "Fiji Declares Nationwide Disaster Amid El Nino Drought"
    },
    "domain": "thediplomat.com",
    "url": "https://thediplomat.com/2026/11/fiji-declares-nationwide-disaster-amid-el-nino-drought/",
    "publication_date": "2026-11-24",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "politico-albania",
    "title": {
      "ru": "День независимости Албании омрачён жёсткими протестами из-за коррупции",
      "en": "Albania’s Independence Day rocked by violent protests over corruption"
    },
    "domain": "politico.eu",
    "url": "https://www.politico.eu/article/albania-independence-day-rocked-by-violent-protests-over-corruption/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "danas-albania-protests",
    "title": {
      "ru": "На антиправительственных протестах в Тиране пострадали 47 человек",
      "en": "Na antivladinim protestima u Tirani povređeno 47 osoba"
    },
    "domain": "danas.rs",
    "url": "https://www.danas.rs/svet/na-antivladinim-protestima-u-tirani-povredjeno-47-osoba/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-albania-officer",
    "title": {
      "ru": "Полицейский подожжён во время протестов в Албании",
      "en": "Police officer set on fire during Albania protests"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/11/29/police-officer-set-on-fire-during-albania-protests",
    "publication_date": "2026-11-29",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "malaymail-georgia-eu",
    "title": {
      "ru": "Десятки тысяч вышли на митинг за ЕС в Грузии",
      "en": "Tens of thousands rally in Georgia for EU"
    },
    "domain": "malaymail.com",
    "url": "https://www.malaymail.com/news/world/2026/11/29/tens-of-thousands-rally-in-georgia-for-eu/245219",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "kavkaz-georgia-rally",
    "title": {
      "ru": "Участники митинга во вторую годовщину протестов в Грузии заявили о готовности бороться до конца",
      "en": "Participants of the rally on the second anniversary of the protests in Georgia declared their readiness to fight to the end."
    },
    "domain": "eng.kavkaz-uzel.eu",
    "url": "https://www.eng.kavkaz-uzel.eu/articles/80549",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "civil-eu-resolution",
    "title": {
      "ru": "Европарламент в новой резолюции по Грузии потребовал освободить Бурчуладзе и «всех политзаключённых»",
      "en": "EU Parliament Calls for Release of Burchuladze, &#8216;All Political Prisoners' in New Georgia Resolution"
    },
    "domain": "civil.ge",
    "url": "https://civil.ge/archives/761986",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "civil-ti-media",
    "title": {
      "ru": "TI Georgia зафиксировала более 600 нарушений против медиа за два года, почти 200 — в 2026-м",
      "en": "TI Georgia Says It Recorded Over 600 Breaches Against Media in Two Years, Nearly 200 in 2026"
    },
    "domain": "civil.ge",
    "url": "https://civil.ge/archives/762252",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "balkaninsight-serbia-election",
    "title": {
      "ru": "Новый спикер Сербии назначил президентские выборы на декабрь, Вучич намекает на бойкот",
      "en": "Serbia's New Speaker Sets December Presidential Election, Vucic Signals Boycott"
    },
    "domain": "balkaninsight.com",
    "url": "https://balkaninsight.com/2026/11/26/serbias-new-speaker-sets-december-presidential-election-vucic-signals-boycott/bi/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "balkaninsight-serbia-osce",
    "title": {
      "ru": "Сербские агенты следили за иностранными наблюдателями на выборах 2023 года и обыскивали их номера",
      "en": "Serbian Agents Tailed Foreign Election Observers in 2023, Searched Rooms"
    },
    "domain": "balkaninsight.com",
    "url": "https://balkaninsight.com/2026/11/27/serbian-agents-tailed-foreign-election-observers-in-2023-searched-rooms/bi/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "n1-karic",
    "title": {
      "ru": "Карич подтвердил N1: буду баллотироваться в президенты Сербии",
      "en": "Karić za N1 potvrdio: Kandidovaću se za predsednika Srbije"
    },
    "domain": "n1info.rs",
    "url": "https://n1info.rs/vesti/karic-izlazi-na-predsednicke-izbore/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-france-pyro",
    "title": {
      "ru": "Во Франции продлили запрет на продажу пиротехники из-за протестов учащихся",
      "en": "Во Франции продлили запрет на продажу пиротехники из-за протестов учащихся"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/vo-frantsii-prodlili-zapret-na-prodazhu-pirotehniki-iz-za-protestov-uchaschihsja-813110-2026/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "danas-france-protests",
    "title": {
      "ru": "Число участников сегодняшних протестов во Франции сократилось, утверждает полиция",
      "en": "Smanjen broj učesnika na današnjim protestima u Francuskoj, tvrdi policija"
    },
    "domain": "danas.rs",
    "url": "https://www.danas.rs/svet/smanjen-broj-ucesnika-na-danasnjim-protestima-u-francuskoj-tvrdi-policija/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-spain-votes",
    "title": {
      "ru": "Испания голосует: ультраправые впервые за полвека могут войти в правительство",
      "en": "Spain votes as far right eyes first government role in half a century"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/11/29/spain-votes-as-far-right-eyes-first-government-role-in-half-a-century",
    "publication_date": "2026-11-29",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-farmers-brussels",
    "title": {
      "ru": "Бельгия: фермеры и трактора вышли на Брюссель в защиту субсидий ЕС",
      "en": "Belgium: Farmers and tractors descend on Brussels to defend EU subsidies"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/26/belgium-farmers-and-tractors-descend-on-brussels-to-defend-eu-subsidies/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ap-armenia-constitution",
    "title": {
      "ru": "Премьер Армении предложил новую конституцию ради мира с Азербайджаном",
      "en": "Armenian prime minister proposes new constitution in bid for peace with Azerbaijan"
    },
    "domain": "apnews.com",
    "url": "https://apnews.com/article/armenia-new-constitution-azerbaijan-karabakh-f912a60316e544dbabfba9a1aef4e887",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "apa-pashinyan-peace",
    "title": {
      "ru": "Пашинян пообещал подписать мирное соглашение с Азербайджаном после принятия новой Конституции",
      "en": "Pashinyan promises to sign peace agreement with Azerbaijan after adoption of new Constitution"
    },
    "domain": "en.apa.az",
    "url": "https://en.apa.az/foreign-policy/pashinyan-promises-to-sign-peace-agreement-with-azerbaijan-after-adoption-of-new-constitution-537866",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "euronews-armenia-transit",
    "title": {
      "ru": "США и Армения запустили поддержанный Трампом региональный транзитный маршрут; Баку приветствует шаг",
      "en": "US and Armenia launch Trump-backed regional transit route as Baku welcomes move"
    },
    "domain": "euronews.com",
    "url": "https://www.euronews.com/2026/11/24/us-and-armenia-launch-trump-backed-regional-transit-route-as-baku-welcomes-move",
    "publication_date": "2026-11-24",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aol-armenia-talks",
    "title": {
      "ru": "Гражданские общества Азербайджана и Армении ищут «новую историю» в новом раунде мирных переговоров",
      "en": "Azerbaijani and Armenian civil societies seek 'new history' in new round of peace talks"
    },
    "domain": "aol.co.uk",
    "url": "https://www.aol.co.uk/articles/azerbaijani-armenian-civil-societies-seek-183653000.html",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "kyivpost-armenia-border",
    "title": {
      "ru": "Армения заменит российских пограничников по мере сближения с Европой",
      "en": "Armenia to Replace Russian Border Guards as It Builds Ties With Europe"
    },
    "domain": "kyivpost.com",
    "url": "https://www.kyivpost.com/post/91408",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thediplomat-central-asia-borders",
    "title": {
      "ru": "Как Центральная Азия урегулировала свои самые опасные границы",
      "en": "How Central Asia Fixed Its Most Dangerous Borders"
    },
    "domain": "thediplomat.com",
    "url": "https://thediplomat.com/2026/11/how-central-asia-fixed-its-most-dangerous-borders/",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thediplomat-tajikistan-icc",
    "title": {
      "ru": "Таджикистан выходит из Международного уголовного суда",
      "en": "Tajikistan Is Leaving the ICC"
    },
    "domain": "thediplomat.com",
    "url": "https://thediplomat.com/2026/11/tajikistan-is-leaving-the-icc/",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "civil-turkey-summons",
    "title": {
      "ru": "Турция, по сообщениям, вызвала посла Грузии после беспорядков на матче в Батуми",
      "en": "Turkey Reportedly Summons Georgian Ambassador as Batumi Match Unrest Triggers Unease"
    },
    "domain": "civil.ge",
    "url": "https://civil.ge/archives/762227",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ocmedia-deep-state",
    "title": {
      "ru": "«Грузинская мечта» допускает, что «глубокое государство» влияет и на Россию после контактов с Москвой",
      "en": "Georgian Dream suggests ‘deep state’ may also be influencing Russia after talking to Moscow"
    },
    "domain": "oc-media.org",
    "url": "https://oc-media.org/georgian-dream-suggests-deep-state-may-also-be-influencing-russia-after-talking-to-moscow/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ziare-moldova-mercenaries",
    "title": {
      "ru": "Россия ищет в Молдове наёмников для «пополнения» фронта",
      "en": "Rusia caută &#238;n Moldova mercenari pentru \"reaprovizionarea\" frontului"
    },
    "domain": "ziare.com",
    "url": "https://ziare.com/transnistria/rusia-cauta-in-moldova-mercenari-pentru-reaprovizionarea-frontului-2049886",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "digi24-moldova-eu",
    "title": {
      "ru": "Сможет ли Молдова войти в ЕС без Приднестровья? Сценарии, обсуждаемые на высшем уровне в Кишинёве",
      "en": "Exclusiv Va reuși Moldova să intre &#238;n UE fără Transnistria? Scenariile discutate la cel mai &#238;nalt nivel la Chișinău"
    },
    "domain": "digi24.ro",
    "url": "https://www.digi24.ro/stiri/externe/va-reusi-moldova-sa-intre-in-ue-fara-transnistria-scenariile-discutate-la-cel-mai-inalt-nivel-la-chisinau-4055709",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ap-bukele-haiti",
    "title": {
      "ru": "Букеле рассказал, как трое сальвадорских солдат погибли в боях с бандами на Гаити",
      "en": "El Salvador’s leader Bukele reveals how 3 Salvadoran soldiers died fighting gangs in Haiti"
    },
    "domain": "apnews.com",
    "url": "https://apnews.com/article/haiti-el-salvador-bukele-gangs-killed-a8e4b6c757733cc05d01a0f3809528b5",
    "publication_date": "2026-11-23",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-niger-attack",
    "title": {
      "ru": "Вооружённые люди убили 13 охранников при «террористической атаке» на западе Нигера",
      "en": "Armed men kill 13 guards in 'terrorist attack' in western Niger"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/27/armed-men-kill-13-guards-in-terrorist-attack-in-western-niger/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-drc-uganda",
    "title": {
      "ru": "Напряжённость между ДРК и Угандой растёт: Киншаса вызвала угандийского дипломата",
      "en": "DRC–Uganda tensions escalate as Kinshasa summons Ugandan diplomat"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/26/drcuganda-tensions-escalate-as-kinshasa-summons-ugandan-diplomat/",
    "publication_date": "2026-11-26",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-uganda-withdraw",
    "title": {
      "ru": "Уганда выведет войска из города на востоке ДР Конго на фоне дипломатической перепалки",
      "en": "Uganda to withdraw troops from eastern DR Congo town amid diplomatic spat"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/27/uganda-to-withdraw-troops-from-eastern-dr-congo-town-amid-diplomatic-spat/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "npr-sudan-generation",
    "title": {
      "ru": "Потерянное поколение Судана: война крадёт детство у миллионов",
      "en": "Sudan's lost generation: War is stealing the childhood of millions"
    },
    "domain": "npr.org",
    "url": "https://www.npr.org/2026/11/27/nx-s1-6053049/sudans-lost-generation-war-is-stealing-a-generation-of-childhood",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-south-sudan",
    "title": {
      "ru": "Президент Южного Судана отменил чрезвычайное положение в четырёх регионах в преддверии выборов",
      "en": "South Sudan's president lifts state of emergency in four regions ahead of polls"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/27/south-sudans-president-lifts-state-of-emergency-in-four-regions-ahead-of-polls/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-guinea-bissau",
    "title": {
      "ru": "Гвинея-Бисау отложила выборы на два года, до 2028-го",
      "en": "Guinea-Bissau delays elections for two years to 2028"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/26/guinea-bissau-delays-elections-for-two-years-to-2028/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-uganda-ebola",
    "title": {
      "ru": "Уганда запустила первые в Африке испытания мРНК-вакцины от Эболы Бундибугьо",
      "en": "Uganda launches first African trial of mRNA Bundibugyo Ebola vaccine"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/28/uganda-launches-first-african-trial-of-mrna-bundibugyo-ebola-vaccine/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ladbible-flu-uk",
    "title": {
      "ru": "Бывший глава здравоохранения Великобритании предупредила: новая пандемия «случится», госпитализации от гриппа почти удвоились",
      "en": "Former health chief warns another pandemic 'will happen' as hospital admissions for flu almost double"
    },
    "domain": "ladbible.com",
    "url": "https://www.ladbible.com/news/uk-news/flu-cases-uk-hospital-admissions-spike-jenny-harries-460871-20261127",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-greek-migrants",
    "title": {
      "ru": "Два человека погибли, сотни мигрантов достигли греческих островов за 48 часов",
      "en": "Two people die as hundreds of migrants reach Greek islands in 48 hours"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/11/28/two-people-die-as-hundreds-of-migrants-reach-greek-islands-in-48-hours",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-senegal-migrants",
    "title": {
      "ru": "Сенегальские мигранты рискуют гибелью при переходе Атлантики в поисках лучшей жизни",
      "en": "Senegalese migrants risk deadly Atlantic crossing in search of a better life"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/11/27/senegalese-migrants-risk-deadly-atlantic-crossing-in-search-of-a-better-life/",
    "publication_date": "2026-11-27",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "nrk-terror-germany",
    "title": {
      "ru": "Двое задержаны в Германии за планы террористических актов",
      "en": "To pågrepet for terrorplaner i Tyskland"
    },
    "domain": "nrk.no",
    "url": "https://www.nrk.no/nyheter/to-pagrepet-for-terrorplaner-i-tyskland-1.18090192",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "astanatimes-maslikhat",
    "title": {
      "ru": "В Казахстане открылись избирательные участки на выборах в маслихаты",
      "en": "Kazakhstan Opens Polling Stations for Maslikhat Elections"
    },
    "domain": "astanatimes.com",
    "url": "https://astanatimes.com/2026/11/kazakhstan-opens-polling-stations-for-maslikhat-elections/",
    "publication_date": "2026-11-29",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-syria-kurds",
    "title": {
      "ru": "Сирийские курды протестуют против шагов лидера в Багдаде по укреплению центральной власти",
      "en": "Syrian Kurds protest against Baghdad leader's moves to assert central control"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/syrian-kurds-protest-against-baghdad-leader-s-moves-to-assert-central-control",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "almon-uk-airbase",
    "title": {
      "ru": "Военные США в этом месяце отбивали дроны над британской авиабазой — FT",
      "en": "US military repelled drones at UK airbase this month, FT reports"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/11/us-military-repelled-drones-uk-airbase-month-ft-reports",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "uza-france-rare-earth",
    "title": {
      "ru": "Франция создала запас редкоземельных элементов",
      "en": "Fransiya nodir yer unsurlari zaxirasini yaratadi"
    },
    "domain": "uza.uz",
    "url": "https://uza.uz/oz/posts/fransiya-nodir-yer-unsurlari-zaxirasini-yaratadi_946357",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "balkaninsight-media-owner",
    "title": {
      "ru": "Сербский медиамагнат, ключевой союзник уходящей администрации, арестован",
      "en": "Serbian Media Owner, Key Ally of Outgoing Administration, Arrested"
    },
    "domain": "balkaninsight.com",
    "url": "https://balkaninsight.com/2026/11/25/serbian-media-owner-key-ally-of-outgoing-administration-arrested/bi/",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-czech-ukrainians",
    "title": {
      "ru": "В Чехии подготовлен законопроект об ужесточении условий пребывания украинцев и получения ими соцпомощи",
      "en": "В Чехии подготовлен законопроект об ужесточении условий пребывания украинцев и получения ими соцпомощи"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/v-chehii-podgotovlen-zakonoproekt-ob-uzhestochenii-uslovij-prebyvanija-ukraintsev-i-poluchenija-imi-813107-2026/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "belta-ai-labs",
    "title": {
      "ru": "Лаборатории ИИ скрывают сенсационные открытия, которые могут вызвать глобальный хаос — СМИ",
      "en": "Лаборатории ИИ скрывают сенсационные открытия, которые могут вызвать глобальный хаос - СМИ"
    },
    "domain": "belta.by",
    "url": "https://belta.by/world/view/laboratorii-ii-skryvajut-sensatsionnye-otkrytija-kotorye-mogut-vyzvat-globalnyj-haos-smi-813119-2026/",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "voennoedelo-france",
    "title": {
      "ru": "Развёртывание французских войск на Украине вызвало конституционный и политический скандал",
      "en": "French Troop Deployment in Ukraine Sparks Constitutional and Political Scandal"
    },
    "domain": "voennoedelo.com",
    "url": "https://voennoedelo.com/en/posts/id22692-france-faces-scandal-over-troop-deployment-in-ukraine",
    "publication_date": "2026-11-25",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "uza-drug-shortage",
    "title": {
      "ru": "Дефицит жизненно необходимых лекарств в Европе?",
      "en": "Yevropada zarur dorilar tanqismi?"
    },
    "domain": "uza.uz",
    "url": "https://uza.uz/oz/posts/yevropada-zarur-dorilar-tanqismi_946369",
    "publication_date": "2026-11-28",
    "accessed_date": "2026-11-29",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  }
];
})();
