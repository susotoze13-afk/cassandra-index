window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-06"] = window.CI_DATA.snapshots["2026-12-06"] || {};
  s.global = {
  "index": 61,
  "delta": -3
};
  s.published = "2026-12-06";
  s.through = "2026-12-06";
  s.methodology = "4.0";
  s.regions_taxonomy = "2.0";
  s.dataState = "published";
  s.q = 1;
  s.nullWeight = 0;
  s.coverage = {
  "coveredDrivers": 9,
  "totalDrivers": 9
};
  s.confidence = "full";
  s.sensitivity = 0;
  s.precursor = {
  "value": 38,
  "signalingSubgroups": 7
};
  s.coverageCriteria = {
  "covered": 45,
  "total": 46,
  "uncovered": [
    "D9.6b"
  ]
};
  s.recalc = {
  "at": "2026-12-06T07:46:29.788Z",
  "reason": "Еженедельный пересчёт",
  "previous": 64,
  "methodologyBefore": "4.0",
  "methodologyAfter": "4.0",
  "approvedBy": "Editor-in-Chief"
};
  s.regions = {
  "russia-belarus": {
    "index": 59.5,
    "delta": -5.2,
    "status": "danger",
    "background": false,
    "signals": 15
  },
  "ukraine-moldova": {
    "index": 60.3,
    "delta": -5.9,
    "status": "very",
    "background": false,
    "signals": 12
  },
  "baltic": {
    "index": 60.3,
    "delta": -4.8,
    "status": "very",
    "background": false,
    "signals": 3
  },
  "balkans": {
    "index": 60.9,
    "delta": -3.9,
    "status": "very",
    "background": false,
    "signals": 3
  },
  "eu-north-europe": {
    "index": 60.8,
    "delta": -6.8,
    "status": "very",
    "background": false,
    "signals": 11
  },
  "south-caucasus": {
    "index": 59.8,
    "delta": -3.8,
    "status": "danger",
    "background": false,
    "signals": 5
  },
  "central-asia": {
    "index": 60.4,
    "delta": -4.7,
    "status": "very",
    "background": false,
    "signals": 2
  },
  "east-asia": {
    "index": 61.6,
    "delta": -3,
    "status": "very",
    "background": false,
    "signals": 5
  },
  "middle-east": {
    "index": 62.9,
    "delta": -2.1,
    "status": "very",
    "background": false,
    "signals": 15
  },
  "north-america": {
    "index": 60.7,
    "delta": -4.3,
    "status": "very",
    "background": false,
    "signals": 3
  },
  "south-asia": {
    "index": 61.3,
    "delta": -3.1,
    "status": "very",
    "background": false,
    "signals": 6
  },
  "africa": {
    "index": 61.4,
    "delta": -3.3,
    "status": "very",
    "background": false,
    "signals": 7
  }
};
  s.regions["russia-belarus"] = {
  "index": 59.5,
  "delta": -5.2,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Россия перестала передавать ООН данные о военных спутниках после сообщений о возможном запуске спутника с ядерной полезной нагрузкой; спустя 60 лет регистрация прекращена.",
        "en": "Russia stopped giving the UN data on its military satellites after reports of a possible nuclear-armed satellite launch; registration ended after 60 years."
      },
      "why": {
        "ru": "Стратегическая прозрачность и ядерный сигнал (D1.5, D2.3).",
        "en": "Strategic transparency and a nuclear signal (D1.5, D2.3)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "ukranews-12-06-1",
          "title": {
            "ru": "Россия перестала передавать ООН данные о своих военных спутниках после сообщений о возможном запуске спутника с ядерной полезной нагрузкой",
            "en": "Russia stops providing UN with information about its military satellites following reports of possible launch of satellite carrying nuclear payload"
          },
          "domain": "ukranews.com",
          "url": "https://ukranews.com/en/news/1192281-russia-has-stopped-providing-the-un-with-information-about-its-military-satellites-following",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "heise-12-06-1",
          "title": {
            "ru": "Спустя 60 лет Россия перестала регистрировать военные спутники в ООН",
            "en": "After 60 years, Russia stops registering military satellites with UN"
          },
          "domain": "heise.de",
          "url": "https://www.heise.de/en/news/After-60-years-Russia-stops-registering-military-satellites-with-UN-11549416.html",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Путин проигнорировал призыв к мирным переговорам и ударил по ключевой электростанции Украины; в Запорожье погибли шесть человек.",
        "en": "Putin ignored the call for peace talks and struck a key Ukrainian power plant; six people died in Zaporizhzhia."
      },
      "why": {
        "ru": "Отказ от переговоров и удары по инфраструктуре (D3.4, D1.4).",
        "en": "Refusal to negotiate and infrastructure strikes (D3.4, D1.4)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "thesun-12-06-1",
          "title": {
            "ru": "Путин проигнорировал срочный призыв Запада к мирным переговорам, а его войска ударили по ключевой электростанции Украины в ходе массированного ракетного обстрела",
            "en": "Putin snubs West’s urgent call for peace talks as despot strikes key Ukrainian electricity station in huge missile blitz"
          },
          "domain": "thesun.co.uk",
          "url": "https://www.thesun.co.uk/news/41272912/putin-snubs-peace-talks-missile-blitz/",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-3",
          "title": {
            "ru": "Шесть человек погибли, дети ранены при российских атаках на Запорожье в Украине",
            "en": "Six killed, children injured in Russian attacks on Ukraine's Zaporizhzhia"
          },
          "domain": "report.az",
          "url": "https://report.az/en/other-countries/six-killed-children-injured-in-russian-attacks-on-ukraine-s-zaporizhzhia",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["ukraine-moldova"] = {
  "index": 60.3,
  "delta": -5.9,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Массированный ракетный удар вынудил Украину срочно перебазировать боевую авиацию; внешнее питание Запорожской АЭС восстановлено.",
        "en": "A massive missile strike forced Ukraine to urgently redeploy combat aircraft; external power to the Zaporizhzhia nuclear plant was restored."
      },
      "why": {
        "ru": "Удары по авиации и ядерная безопасность станции (D1.3, D6.4).",
        "en": "Strikes on aviation and the plant’s nuclear safety (D1.3, D6.4)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "voennoedelo-12-06-1",
          "title": {
            "ru": "Массированный ракетный удар России заставил Украину срочно перебазировать боевую авиацию",
            "en": "Massive Russian missile attack forces Ukraine to urgently relocate combat aircraft"
          },
          "domain": "voennoedelo.com",
          "url": "https://voennoedelo.com/en/posts/id23089-ukrainian-air-force-urgently-redeploys-aircraft-amid-russian-missile-strikes",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-6",
          "title": {
            "ru": "Внешнее питание восстановлено на Запорожской АЭС",
            "en": "External power restored to Zaporizhzhia nuclear plant"
          },
          "domain": "report.az",
          "url": "https://report.az/en/region/external-power-restored-to-zaporizhzhia-nuclear-plant",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Гросси сообщил о вступлении в силу локального прекращения огня на Запорожской АЭС, пока Европа настаивает на мирных переговорах по Украине.",
        "en": "Grossi reported a local ceasefire taking effect at the Zaporizhzhia plant, as Europe insists on Ukraine peace talks."
      },
      "why": {
        "ru": "Локальное прекращение огня и переговорный трек (D8.1, D8.2).",
        "en": "A local ceasefire and the negotiating track (D8.1, D8.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "report-12-06-5",
          "title": {
            "ru": "Локальное прекращение огня вступило в силу на Запорожской АЭС, сообщил Гросси",
            "en": "Local ceasefire takes effect at Zaporizhzhia NPP, says Grossi"
          },
          "domain": "report.az",
          "url": "https://report.az/en/other-countries/local-ceasefire-takes-effect-at-zaporizhzhia-npp-says-grossi",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "france24-12-06-2",
          "title": {
            "ru": "Европа настаивает на мирных переговорах по Украине, пока Россия разжигает новый скандал",
            "en": "Europe pushes for Ukraine peace talks as Russia fuels new controversy"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/europe-pushes-for-ukraine-peace-talks-as-russia-fuels-new-controversy",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["baltic"] = {
  "index": 60.3,
  "delta": -4.8,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Литва приостановила дополнительное развёртывание войск на границе с Калининградом после предупреждения Москвы.",
        "en": "Lithuania suspended additional troop deployment on the Kaliningrad border after Moscow’s warning."
      },
      "why": {
        "ru": "Демонстрация силы и ответное развёртывание на фланге (D1.6, D7.4).",
        "en": "A show of force and counter-deployment on the flank (D1.6, D7.4)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "thedefensepost-12-06-1",
          "title": {
            "ru": "Литва приостановила дополнительное развёртывание войск на границе с Калининградом",
            "en": "Lithuania Suspends Extra Troop Deployment on Kaliningrad Border"
          },
          "domain": "thedefensepost.com",
          "url": "https://thedefensepost.com/2026/12/06/lithuania-suspends-extra-troop-deployment-on-kaliningrad-border/",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "voennoedelo-12-06-2",
          "title": {
            "ru": "Литва приостановила развёртывание войск у Калининграда после предупреждения России",
            "en": "Lithuania Suspends Troop Deployment Near Kaliningrad Following Russia’s Warning"
          },
          "domain": "voennoedelo.com",
          "url": "https://voennoedelo.com/en/posts/id23051-lithuania-halts-troop-deployment-along-kaliningrad-border-after-moscow-s-warning",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "kyivpost-12-06-1",
          "title": {
            "ru": "Литва остановила дополнительное развёртывание войск на границе с Калининградом",
            "en": "Lithuania Halts Extra Troop Deployment at Kaliningrad Border"
          },
          "domain": "kyivpost.com",
          "url": "https://www.kyivpost.com/post/92065",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Будущий военный глава НАТО предупредил о риске распространения войны в Европе; удар по Украине заставил Польшу закрыть воздушное пространство и поднять истребители.",
        "en": "NATO’s incoming military chief warned of the risk of war spreading in Europe; the strike on Ukraine made Poland close its airspace and scramble jets."
      },
      "why": {
        "ru": "Оценка расширения театра и реакция НАТО (D3.2, D1.2).",
        "en": "Assessment of theatre expansion and NATO’s reaction (D3.2, D1.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "report-12-06-10",
          "title": {
            "ru": "Будущий военный глава НАТО предупредил о риске распространения войны в Европе",
            "en": "Incoming NATO military chief warns of risk of war spreading in Europe"
          },
          "domain": "report.az",
          "url": "https://report.az/en/other-countries/incoming-nato-military-chief-warns-of-risk-of-war-spreading-in-europe",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "wionews-12-06-1",
          "title": {
            "ru": "Воздушное пространство закрыто, истребители подняты: удар российских дронов и ракет по Украине заставил Польшу и НАТО действовать",
            "en": "Airspace closed, jets scrambled: Russia's drone, missile strike on Ukraine prompts Poland, NATO to take action - What's happening"
          },
          "domain": "wionews.com",
          "url": "https://www.wionews.com/world/airspace-closed-jets-scrambled-russia-s-drone-missile-strike-on-ukraine-prompts-poland-nato-to-take-action-what-s-happening-1759038305001",
          "publication_date": "2026-12-01",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["balkans"] = {
  "index": 60.9,
  "delta": -3.9,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Косово объявило двух сотрудников МООНК «персонами нон грата», ООН выразила протест; Дэниел Сервер считает политическую нормализацию Белграда и Приштины далёкой.",
        "en": "Kosovo declared two UNMIK staff personae non gratae and the UN protested; Daniel Serwer sees political normalization between Belgrade and Pristina as distant."
      },
      "why": {
        "ru": "Дипломатический конфликт и замороженная нормализация (D3.1, D8.2).",
        "en": "A diplomatic clash and frozen normalization (D3.1, D8.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "balkaninsight-12-06-1",
          "title": {
            "ru": "ООН выразила протест после того, как Косово объявило двух сотрудников «персонами нон грата»",
            "en": "UN Protests After Kosovo Designates Two Employees ‘Personae Non Grata’"
          },
          "domain": "balkaninsight.com",
          "url": "https://balkaninsight.com/2026/12/03/un-protests-kosovos-designation-of-two-unmik-employees-as-personae-non-grata/bi/",
          "publication_date": "2026-12-03",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "albeu-12-06-1",
          "title": {
            "ru": "Дэниел Сервер: политическая нормализация между Косово и Сербией кажется далёкой; Приштина должна укреплять связи с США и ЕС",
            "en": "Daniel Serwer: Political normalization between Kosovo and Serbia seems distant; Pristina should strengthen ties with the US and EU"
          },
          "domain": "albeu.com",
          "url": "https://albeu.com/english/daniel-serwer-political-normalization-between-kosovo-and-serbia-seems-distant-pristina-should-strengthen-ties-with-the-us-and-eu/1127564/",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Европа настаивает на мирных переговорах по Украине, пока Россия разжигает новый скандал; в регионе следят за переговорным треком.",
        "en": "Europe insists on Ukraine peace talks as Russia fuels a new controversy; the region is watching the negotiating track."
      },
      "why": {
        "ru": "Переговорный контур и его пределы (D8.2).",
        "en": "The negotiating circuit and its limits (D8.2)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "france24-12-06-2",
          "title": {
            "ru": "Европа настаивает на мирных переговорах по Украине, пока Россия разжигает новый скандал",
            "en": "Europe pushes for Ukraine peace talks as Russia fuels new controversy"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/europe-pushes-for-ukraine-peace-talks-as-russia-fuels-new-controversy",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "thesun-12-06-1",
          "title": {
            "ru": "Путин проигнорировал срочный призыв Запада к мирным переговорам, а его войска ударили по ключевой электростанции Украины в ходе массированного ракетного обстрела",
            "en": "Putin snubs West’s urgent call for peace talks as despot strikes key Ukrainian electricity station in huge missile blitz"
          },
          "domain": "thesun.co.uk",
          "url": "https://www.thesun.co.uk/news/41272912/putin-snubs-peace-talks-missile-blitz/",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["eu-north-europe"] = {
  "index": 60.8,
  "delta": -6.8,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Кибератаки с участием ИИ затронули Manulife, 300 организаций запросили проверку; иранские хакеры встроили ИИ в атаки на критическую инфраструктуру; Британия запретит выплату выкупа и ужесточит отчётность.",
        "en": "AI-assisted cyberattacks hit Manulife and 300 institutions sought scans; Iranian hackers embedded AI in attacks on critical infrastructure; Britain will ban ransom payments and tighten reporting."
      },
      "why": {
        "ru": "Кибероперации против инфраструктуры и ответная политика (D5.2).",
        "en": "Cyber operations against infrastructure and the policy response (D5.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "scmp-12-06-7",
          "title": {
            "ru": "Manulife стала очередной жертвой кибератак с участием ИИ: 300 организаций запросили проверку",
            "en": "Manulife latest victim in AI-driven cyberattacks as 300 institutions seek scans"
          },
          "domain": "scmp.com",
          "url": "https://www.scmp.com/news/hong-kong/article/3377007/manulife-latest-victim-ai-driven-cyberattacks-300-institutions-seek-scans",
          "publication_date": "2026-12-06",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "ynetnews-12-06-1",
          "title": {
            "ru": "Иранские хакеры встроили ИИ в кибератаки на критическую инфраструктуру Запада",
            "en": "Iranian hackers integrate AI into cyberattacks targeting critical infrastructure in the West"
          },
          "domain": "ynetnews.com",
          "url": "https://www.ynetnews.com/tech-and-digital/article/rk7qg4ml7e",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "channelnewsasia-12-06-1",
          "title": {
            "ru": "Британия запретит выплату выкупа и ужесточит правила сообщения о кибератаках",
            "en": "Britain to ban ransom payments, tighten cyberattack reporting rules"
          },
          "domain": "channelnewsasia.com",
          "url": "https://www.channelnewsasia.com/business/britain-ban-ransom-payments-tighten-cyberattack-reporting-rules-6602231",
          "publication_date": "2026-12-03",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Франция вдвое сократит туристические визы для россиян из-за опасений вмешательства; будущий военный глава НАТО предупредил о риске распространения войны в Европе.",
        "en": "France will halve tourist visas for Russians over interference fears; NATO’s incoming military chief warned of the risk of war spreading in Europe."
      },
      "why": {
        "ru": "Контрмеры против вмешательства и оценка военного риска (D5.3, D3.2).",
        "en": "Countermeasures against interference and a military-risk assessment (D5.3, D3.2)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "france24-12-06-4",
          "title": {
            "ru": "Франция вдвое сократит число туристических виз для россиян на фоне опасений иностранного вмешательства",
            "en": "France to halve number of tourist visas to Russians amid growing fears of foreign interference"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/europe/20261205-france-to-halve-number-of-tourist-visas-to-russians-amid-fears-of-foreign-interference",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-10",
          "title": {
            "ru": "Будущий военный глава НАТО предупредил о риске распространения войны в Европе",
            "en": "Incoming NATO military chief warns of risk of war spreading in Europe"
          },
          "domain": "report.az",
          "url": "https://report.az/en/other-countries/incoming-nato-military-chief-warns-of-risk-of-war-spreading-in-europe",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["south-caucasus"] = {
  "index": 59.8,
  "delta": -3.8,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Хаджиев и Симонян осмотрели Гянджу после переговоров по мирной повестке; мандат мониторинговой миссии ЕС в Грузии продлён на два года.",
        "en": "Hajiyev and Simonyan toured Ganja after peace-agenda talks; the EU monitoring mission in Georgia had its mandate extended by two years."
      },
      "why": {
        "ru": "Мирная повестка и мониторинг (D3.4, D8.3).",
        "en": "The peace agenda and monitoring (D3.4, D8.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "report-12-06-12",
          "title": {
            "ru": "Хаджиев и Симонян осмотрели Гянджу после переговоров по мирной повестке",
            "en": "Hajiyev, Simonyan tour Ganja after talks on peace agenda"
          },
          "domain": "report.az",
          "url": "https://report.az/en/foreign-politics/hajiyev-simonyan-tour-ganja-after-talks-on-peace-agenda",
          "publication_date": "2026-12-06",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "civil-12-06-3",
          "title": {
            "ru": "Мандат мониторинговой миссии ЕС в Грузии продлён на два года",
            "en": "EU Monitoring Mission Mandate in Georgia Extended for Two Years"
          },
          "domain": "civil.ge",
          "url": "https://civil.ge/archives/762935",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Ещё одна группа проевропейских протестующих вышла из тюрьмы в Грузии, пока украинцев отправили в изолятор.",
        "en": "Another group of pro-European protesters left prison in Georgia, while Ukrainians were sent to a detention facility."
      },
      "why": {
        "ru": "Политические задержания и освобождения (D6.4).",
        "en": "Political detentions and releases (D6.4)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "civil-12-06-2",
          "title": {
            "ru": "Ещё одна группа проевропейских протестующих и участников демонстраций 4 октября вышли из тюрьмы",
            "en": "Another Group of Pro-EU Protesters, October 4 Demonstrators Leave Prison"
          },
          "domain": "civil.ge",
          "url": "https://civil.ge/archives/762790",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "oc-media-12-06-1",
          "title": {
            "ru": "Часть проевропейских протестующих вышли из тюрьмы, пока украинцев отправили в изолятор",
            "en": "Some pro-European protesters leave prison while Ukrainians sent to detention facility"
          },
          "domain": "oc-media.org",
          "url": "https://oc-media.org/some-pro-european-protesters-leave-prison-while-ukrainians-sent-to-detention-facility/",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["central-asia"] = {
  "index": 60.4,
  "delta": -4.7,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Узбекистан предложил разработать соглашение о правовой помощи по коммерческим вопросам между странами ОТГ; Казахстан призвал ускорить формирование портфеля проектов Тюркского инвестиционного фонда.",
        "en": "Uzbekistan proposed drafting a commercial legal-assistance agreement among OTS states; Kazakhstan urged speeding up the Turkic Investment Fund’s project pipeline."
      },
      "why": {
        "ru": "Региональная интеграция и институты (D6.1, D3.4).",
        "en": "Regional integration and institutions (D6.1, D3.4)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "report-12-06-22",
          "title": {
            "ru": "Узбекистан предложил разработать соглашение о правовой помощи по коммерческим вопросам между странами-членами ОТГ",
            "en": "Uzbekistan proposes drafting agreement on legal assistance in commercial matters among OTS member countries"
          },
          "domain": "report.az",
          "url": "https://report.az/en/business/uzbekistan-proposes-drafting-agreement-on-legal-assistance-in-commercial-matters-among-ots-member-countries",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-38",
          "title": {
            "ru": "Казахстан призвал ускорить формирование портфеля проектов Тюркского инвестиционного фонда",
            "en": "Kazakhstan calls for accelerating formation of project pipeline for Turkic Investment Fund"
          },
          "domain": "report.az",
          "url": "https://report.az/en/finance/kazakhstan-calls-for-accelerating-formation-of-project-pipeline-for-turkic-investment-fund",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Центробанк Казахстана сохранил базовую ставку; нефть Azeri Light подешевела ниже 106 долларов за баррель на фоне решений мировых центробанков.",
        "en": "Kazakhstan’s central bank held its base rate; Azeri Light crude fell below $106 a barrel ahead of global central-bank decisions."
      },
      "why": {
        "ru": "Экономический фон региона (D9.2, D4.6).",
        "en": "The region’s economic backdrop (D9.2, D4.6)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "kz-12-06-1",
          "title": {
            "ru": "Центробанк Казахстана сохранил базовую ставку без изменений",
            "en": "Kazakhstan’s central bank holds base rate steady"
          },
          "domain": "kz.kursiv.media",
          "url": "https://kz.kursiv.media/en/2026-12-04/engk-nknk-kazakhstans-central-bank-holds-base-rate-steady/",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-17",
          "title": {
            "ru": "Нефть Azeri Light подешевела ниже 106 долларов за баррель",
            "en": "Azeri Light crude falls below $106 per barrel"
          },
          "domain": "report.az",
          "url": "https://report.az/en/energy/azeri-light-crude-falls-below-106-per-barrel",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        },
        {
          "id": "kucoin-12-06-1",
          "title": {
            "ru": "Мировые центробанки объявят о решениях на следующей неделе; в центре внимания — данные ФРС по потребительским ценам",
            "en": "Global central banks to announce policy decisions next week, with focus on the Fed's CPI data"
          },
          "domain": "kucoin.com",
          "url": "https://www.kucoin.com/news/flash/global-central-banks-to-announce-policy-decisions-next-week-focusing-on-fed-s-cpi-data",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["east-asia"] = {
  "index": 61.6,
  "delta": -3,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Первая атомная подводная лодка Северной Кореи с баллистическими ракетами близка к развёртыванию; Япония обсуждает собственные атомные подлодки.",
        "en": "North Korea’s first ballistic-missile nuclear submarine nears deployment; Japan is debating its own nuclear submarines."
      },
      "why": {
        "ru": "Стратегические системы региона (D2.3, D1.5).",
        "en": "The region’s strategic systems (D2.3, D1.5)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "yahoo-12-06-1",
          "title": {
            "ru": "Первая атомная подводная лодка Северной Кореи близка к развёртыванию",
            "en": "North Korea’s first nuclear submarine nears deployment"
          },
          "domain": "yahoo.com",
          "url": "https://www.yahoo.com/news/world/articles/north-korea-first-nuclear-submarine-112359683.html",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "armyrecognition-12-06-1",
          "title": {
            "ru": "Северная Корея завершает первую стратегическую атомную подлодку водоизмещением 8700 тонн с ракетами",
            "en": "North Korea nears completion of its first 8700-ton nuclear-powered strategic missile submarine."
          },
          "domain": "armyrecognition.com",
          "url": "https://www.armyrecognition.com/news/navy-news/2026/north-korea-nears-completion-of-its-first-8700-ton-nuclear-powered-strategic-missile-submarine",
          "publication_date": "2026-12-03",
          "accessed_date": "2026-12-06",
          "source_type": "OSINT",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Высокопоставленный дипломат в Тайбэе заявил, что отношения Германии с Тайванем решает не Китай.",
        "en": "A senior diplomat in Taipei said Germany’s ties with Taiwan are not for China to decide."
      },
      "why": {
        "ru": "Дипломатическое давление и суверенитет (D3.1).",
        "en": "Diplomatic pressure and sovereignty (D3.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "straitstimes-12-06-1",
          "title": {
            "ru": "Отношения Германии с Тайванем не решает Китай, заявил высокопоставленный дипломат в Тайбэе",
            "en": "Germany’s ties with Taiwan are not up to China, top diplomat in Taipei says"
          },
          "domain": "straitstimes.com",
          "url": "https://www.straitstimes.com/asia/east-asia/germanys-ties-with-taiwan-are-not-up-to-china-top-diplomat-in-taipei-says",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "taipeitimes-12-06-1",
          "title": {
            "ru": "Дипломат: отношения Тайваня и Германии решает не Китай",
            "en": "Taiwan and Germany ties not up to China: diplomat"
          },
          "domain": "taipeitimes.com",
          "url": "https://www.taipeitimes.com/News/taiwan/archives/2026/12/05/2003868919",
          "publication_date": "2026-12-04",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["middle-east"] = {
  "index": 62.9,
  "delta": -2.1,
  "status": "very",
  "background": false,
  "confidence": "high",
  "drivers": [
    {
      "observation": {
        "ru": "Пять нефтяных танкеров загорелись в Ормузском проливе после подрыва на минах, заявили ВМС КСИР; Тегеран угрожает «сетевым» ответом странам, помогающим блокаде США.",
        "en": "Five oil tankers caught fire in the Strait of Hormuz after hitting mines, the IRGC Navy said; Tehran threatens a \"networked\" response to countries assisting the US blockade."
      },
      "why": {
        "ru": "Блокада, мины и торговый шантаж (D4.4, D9.3, D7.2).",
        "en": "Blockade, mines and trade blackmail (D4.4, D9.3, D7.2)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "thedefensepost-12-06-3",
          "title": {
            "ru": "Иран заявил, что пять танкеров загорелись на «несанкционированном» маршруте в Ормузе",
            "en": "Iran Says Five Tankers Caught Fire on ‘Unauthorized’ Hormuz Route"
          },
          "domain": "thedefensepost.com",
          "url": "https://thedefensepost.com/2026/12/06/iran-says-five-tankers-caught-fire-on-unauthorized-hormuz-route/",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeera-12-06-5",
          "title": {
            "ru": "Иран заявил, что пять нефтяных танкеров загорелись в Ормузском проливе",
            "en": "Five oil tankers catch fire in Strait of Hormuz, Iran says"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/5/five-oil-tankers-catch-fire-in-strait-of-hormuz-irgc-navy-says",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "report-12-06-16",
          "title": {
            "ru": "Иран заявил, что пять нефтяных танкеров загорелись после подрыва на минах близ Ормуза",
            "en": "Iran says five oil tankers caught fire after striking mines near Hormuz"
          },
          "domain": "report.az",
          "url": "https://report.az/en/other-countries/iran-says-five-oil-tankers-caught-fire-after-striking-mines-near-hormuz",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Израиль заявил об убийстве военного главы ХАМАС Нафеза Сабиха в ударе по Газе.",
        "en": "Israel said it killed Hamas military chief Nafeh Sabih in a strike on Gaza."
      },
      "why": {
        "ru": "Продолжающиеся боевые действия (D1.4).",
        "en": "Ongoing hostilities (D1.4)."
      },
      "contribution": "high",
      "confidence": "high",
      "sources": [
        {
          "id": "france24-12-06-1",
          "title": {
            "ru": "Ближний Восток онлайн: Израиль заявил об убийстве военного главы ХАМАС в ударе по Газе",
            "en": "Middle East live: Israel says it killed Hamas military chief in Gaza strike"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/live/20261206-middle-east-live-israel-says-it-killed-hamas-military-chief-in-gaza-strike",
          "publication_date": "2026-12-06",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeera-12-06-1",
          "title": {
            "ru": "Израиль заявил об убийстве командира ХАМАС Нафеза Сабиха в атаке на Газу",
            "en": "Israel says it killed Hamas commander Nafez Sabih in Gaza attack"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/6/israel-says-it-killed-hamas-commander-nafez-sabih-in-gaza-attack",
          "publication_date": "2026-12-06",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["north-america"] = {
  "index": 60.7,
  "delta": -4.3,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Хегсет просит «как минимум» 1,5 трлн долларов на наращивание арсенала; аналитики фиксируют, что все стороны войны с Ираном находят стимулы к эскалации.",
        "en": "Hegseth seeks \"at bare minimum\" $1.5 trillion to expand the arsenal; analysts note all parties in the Iran war find incentives to escalate."
      },
      "why": {
        "ru": "Наращивание арсенала и эскалационные стимулы (D1.3, D5.1).",
        "en": "Arsenal expansion and escalation incentives (D1.3, D5.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "scmp-12-06-2",
          "title": {
            "ru": "Хегсет просит «как минимум» 1,5 трлн долларов на наращивание арсенала вооружений",
            "en": "Hegseth seeks ‘bare minimum’ of US$1.5 trillion to ‌boost weapons stockpile"
          },
          "domain": "scmp.com",
          "url": "https://www.scmp.com/news/world/united-states-canada/article/3376996/hegseth-seeks-bare-minimum-us15-trillion-boost-weapons-stockpile",
          "publication_date": "2026-12-06",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "thehill-12-06-1",
          "title": {
            "ru": "Все стороны войны с Ираном находят стимулы к эскалации",
            "en": "All sides of the Iran War are finding incentives to escalate"
          },
          "domain": "thehill.com",
          "url": "https://thehill.com/opinion/national-security/6259597-iran-war-escalation-incentives/",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Хегсет заявил, что операции США не позволят Тегерану получить ядерное оружие, а Саудовская Аравия, Иран, Катар, Турция, Пакистан и Египет призвали к дипломатии.",
        "en": "Hegseth said US operations will keep Tehran from getting nuclear weapons, while Saudi Arabia, Iran, Qatar, Turkey, Pakistan and Egypt called for diplomacy."
      },
      "why": {
        "ru": "Ядерная риторика и дипломатический контур (D5.1).",
        "en": "Nuclear rhetoric and the diplomatic circuit (D5.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "republicworld-12-06-1",
          "title": {
            "ru": "«Иран военно уничтожен»: Пит Хегсет заявил, что операции США не позволят Тегерану получить ядерное оружие",
            "en": "'Iran Has Been Militarily Destroyed': Pete Hegseth Says US Operations Will Ensure Tehran Never Gets Nuclear Weapons"
          },
          "domain": "republicworld.com",
          "url": "https://www.republicworld.com/global-news/iran-has-been-militarily-destroyed-pete-hegseth-says-us-operations-will-ensure-tehran-never-gets-nuclear-weapons-2026-12-06-142632",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "aljazeera-12-06-2",
          "title": {
            "ru": "Война с Ираном онлайн: Саудовская Аравия, Иран, Катар, Турция, Пакистан и Египет призывают к дипломатии",
            "en": "Iran war live: Saudi, Iran, Qatar, Turkiye, Pakistan, Egypt urge diplomacy"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/liveblog/2026/12/6/iran-war-live-irgc-says-5-ships-on-fire-hezbollah-protests-in-beirut",
          "publication_date": "2026-12-06",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["south-asia"] = {
  "index": 61.3,
  "delta": -3.1,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "При нападении на шахтёрский лагерь в Белуджистане погибли не менее пяти человек, десятки захвачены в заложники; Пакистан заявил, что все террористы убиты после гибели восьми заложников.",
        "en": "At least five were killed and dozens taken hostage in an attack on a mining camp in Balochistan; Pakistan said all terrorists were killed after eight hostages died."
      },
      "why": {
        "ru": "Вооружённое насилие и захват заложников (D3.5).",
        "en": "Armed violence and hostage-taking (D3.5)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "france24-12-06-3",
          "title": {
            "ru": "Не менее пяти человек погибли при нападении на шахту в Пакистане, десятки остаются в заложниках",
            "en": "At least five killed in Pakistan mine attack, dozens still held hostage"
          },
          "domain": "france24.com",
          "url": "https://www.france24.com/en/at-least-five-killed-in-pakistan-mine-attack-dozens-still-held-hostage",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "npr-12-06-1",
          "title": {
            "ru": "Пакистанский чиновник: 5 погибших при нападении на лагерь шахты в Белуджистане, многие захвачены в заложники",
            "en": "Pakistani official says 5 killed in Balochistan mine camp attack and many held hostage"
          },
          "domain": "npr.org",
          "url": "https://www.npr.org/2026/12/05/g-s1-157664/pakistani-official-says-5-killed-in-balochistan-mine-camp-attack-and-many-held-hostage",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "scmp-12-06-5",
          "title": {
            "ru": "Пакистан заявил, что все террористы убиты, после гибели 8 заложников при нападении на шахтёрский лагерь",
            "en": "Pakistan says all terrorists killed after 8 hostages die in mining camp attack"
          },
          "domain": "scmp.com",
          "url": "https://www.scmp.com/news/asia/south-asia/article/3376991/pakistan-says-all-terrorists-killed-after-8-hostages-die-mining-camp-attack",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Индийские правила в сфере ИТ открывают дорогу алгоритмической цензуре; GTRI предостерегает от поспешной торговой сделки с США, где пошлина в 17 % может ударить по экспортёрам.",
        "en": "India’s IT rules open the way to algorithmic censorship; GTRI warns against rushing a US trade deal where a 17% tariff could hurt exporters."
      },
      "why": {
        "ru": "Информационный контроль и торговый риск (D5.4, D3.3).",
        "en": "Information control and trade risk (D5.4, D3.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "thediplomat-12-06-2",
          "title": {
            "ru": "Как индийские правила в сфере ИТ открывают дорогу алгоритмической цензуре",
            "en": "How India’s IT Rules Enable Algorithmic Censorship"
          },
          "domain": "thediplomat.com",
          "url": "https://thediplomat.com/2026/12/how-indias-it-rules-enable-algorithmic-censorship/",
          "publication_date": "2026-12-03",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "cnbctv18-12-06-1",
          "title": {
            "ru": "GTRI предостерегает от поспешной торговой сделки с США: пошлина в 17 % может поставить индийских экспортёров в невыгодное положение",
            "en": "GTRI warns against rushing into US trade deal, says 17% tariff could leave Indian exporters at disadvantage"
          },
          "domain": "cnbctv18.com",
          "url": "https://www.cnbctv18.com/business/gtri-warns-against-rushing-into-us-trade-deal-says-17-pc-tariff-could-leave-indian-exporters-at-disadvantage-20047418.htm",
          "publication_date": "2026-12-03",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.regions["africa"] = {
  "index": 61.4,
  "delta": -3.3,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Удары дронов убили 35 мирных жителей в Западном Кордофане; в Голубом Ниле погибли семь перемещённых лиц, повреждён дом гуманитарных сотрудников ООН в Южном Дарфуре.",
        "en": "Drone strikes killed 35 civilians in West Kordofan; seven displaced people died in Blue Nile and a UN humanitarian staff house in South Darfur was damaged."
      },
      "why": {
        "ru": "Удары по гражданским объектам (D1.4).",
        "en": "Strikes on civilian objects (D1.4)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "radiotamazuj-12-06-1",
          "title": {
            "ru": "Удары дронов убили 35 мирных жителей в Западном Кордофане",
            "en": "Drone strikes kill 35 civilians in West Kordofan"
          },
          "domain": "radiotamazuj.org",
          "url": "https://www.radiotamazuj.org/en/news/article/drone-strikes-kill-35-civilians-in-west-kordofan",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "allafrica-12-06-1",
          "title": {
            "ru": "Судан: удары дронов убили семь перемещённых мирных жителей в Голубом Ниле и повредили дом для гуманитарных сотрудников ООН в Южном Дарфуре",
            "en": "Sudan: Drone Strikes Kill Seven Displaced Civilians in Blue Nile and Damage UN Aid Workers' Guest House in South Darfur"
          },
          "domain": "allafrica.com",
          "url": "https://allafrica.com/stories/202612050099.html",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Генсек ООН осудил удар дрона по гуманитарному объекту в Судане; Южный Судан отправит 750 военных в ДР Конго для борьбы с повстанцами.",
        "en": "The UN chief condemned a drone strike on a humanitarian site in Sudan; South Sudan will send 750 troops to DR Congo to fight insurgents."
      },
      "why": {
        "ru": "Нарушения гуманитарного права и вход третьей стороны (D8.3, D7.1).",
        "en": "Violations of humanitarian law and third-party entry (D8.3, D7.1)."
      },
      "contribution": "high",
      "confidence": "medium",
      "sources": [
        {
          "id": "aljazeera-12-06-6",
          "title": {
            "ru": "Генсек ООН осудил удар дрона по гуманитарному объекту в Судане",
            "en": "UN chief condemns drone strike on humanitarian site in Sudan"
          },
          "domain": "aljazeera.com",
          "url": "https://www.aljazeera.com/news/2026/12/3/un-chief-condemns-drone-strike-on-humanitarian-site-in-sudan",
          "publication_date": "2026-12-03",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "english-12-06-2",
          "title": {
            "ru": "Южный Судан отправит 750 военных в ДР Конго для борьбы с повстанцами",
            "en": "S. Sudan to send 750 troops to DR Congo to fight rebels"
          },
          "domain": "english.ahram.org.eg",
          "url": "https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=483353",
          "publication_date": "2026-12-01",
          "accessed_date": "2026-12-06",
          "source_type": "secondary",
          "cluster_id": "B-state-media",
          "state_affiliated": true,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
  s.trend = [
  {
    "date": "2026-09-20",
    "value": 56,
    "methodology": "4.0"
  },
  {
    "date": "2026-09-27",
    "value": 47,
    "methodology": "4.0"
  },
  {
    "date": "2026-10-04",
    "value": 46,
    "methodology": "4.0"
  },
  {
    "date": "2026-10-11",
    "value": 56,
    "methodology": "4.0"
  },
  {
    "date": "2026-10-18",
    "value": 64,
    "methodology": "4.0"
  },
  {
    "date": "2026-10-25",
    "value": 68,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-01",
    "value": 72,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-08",
    "value": 69,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-15",
    "value": 64,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-22",
    "value": 66,
    "methodology": "4.0"
  },
  {
    "date": "2026-11-29",
    "value": 64,
    "methodology": "4.0"
  },
  {
    "date": "2026-12-06",
    "value": 61,
    "methodology": "4.0"
  }
];
  s.drivers = [
  {
    "label": {
      "ru": "Ормуз: пять танкеров горят, Иран угрожает «сетевым» ответом желающим присоединиться к блокаде",
      "en": "Hormuz: five tankers ablaze as Iran threatens a \"networked\" response to those joining the blockade"
    },
    "observation": {
      "ru": "ВМС КСИР заявили, что пять нефтяных танкеров загорелись в Ормузском проливе на «несанкционированном» маршруте после подрыва на минах; Тегеран предупредил страны, помогающие морской блокаде США, что будет считать их противниками, а иранский чиновник пообещал «сетевой» ответ всем, кто присоединится к ней. Шафаг оценивает, что блокада сводит нефтяные доходы Ирана к нулю.",
      "en": "The IRGC Navy said five oil tankers caught fire on an \"unauthorized\" route in the Strait of Hormuz after hitting mines; Tehran warned countries assisting the US naval blockade that it will treat them as adversaries, and an Iranian officer promised a \"networked\" response to everyone who joins it. Shafaq estimates the blockade is driving Iran’s oil income to zero."
    },
    "why": {
      "ru": "Военное давление и торговый шантаж в ключевой нефтяной точке (D4.4, D9.3, D7.2, D1.4).",
      "en": "Military pressure and trade blackmail at a key oil chokepoint (D4.4, D9.3, D7.2, D1.4)."
    },
    "contribution": "high",
    "confidence": "high",
    "sources": [
      {
        "id": "thedefensepost-12-06-3",
        "title": {
          "ru": "Иран заявил, что пять танкеров загорелись на «несанкционированном» маршруте в Ормузе",
          "en": "Iran Says Five Tankers Caught Fire on ‘Unauthorized’ Hormuz Route"
        },
        "domain": "thedefensepost.com",
        "url": "https://thedefensepost.com/2026/12/06/iran-says-five-tankers-caught-fire-on-unauthorized-hormuz-route/",
        "publication_date": "2026-12-05",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "aljazeera-12-06-5",
        "title": {
          "ru": "Иран заявил, что пять нефтяных танкеров загорелись в Ормузском проливе",
          "en": "Five oil tankers catch fire in Strait of Hormuz, Iran says"
        },
        "domain": "aljazeera.com",
        "url": "https://www.aljazeera.com/news/2026/12/5/five-oil-tankers-catch-fire-in-strait-of-hormuz-irgc-navy-says",
        "publication_date": "2026-12-05",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "report-12-06-16",
        "title": {
          "ru": "Иран заявил, что пять нефтяных танкеров загорелись после подрыва на минах близ Ормуза",
          "en": "Iran says five oil tankers caught fire after striking mines near Hormuz"
        },
        "domain": "report.az",
        "url": "https://report.az/en/other-countries/iran-says-five-oil-tankers-caught-fire-after-striking-mines-near-hormuz",
        "publication_date": "2026-12-05",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "B-state-media",
        "state_affiliated": true,
        "origin": "collected-in-week"
      },
      {
        "id": "tbsnews-12-06-1",
        "title": {
          "ru": "Иран предупредил страны, помогающие морской блокаде США, что будет считать их противниками",
          "en": "Iran warns nations assisting US naval blockade they will be treated as adversaries"
        },
        "domain": "tbsnews.net",
        "url": "https://www.tbsnews.net/worldbiz/middle-east/iran-warns-nations-assisting-us-naval-blockade-they-will-be-treated-adversaries",
        "publication_date": "2026-12-05",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "iranwire-12-06-1",
        "title": {
          "ru": "Офицер ВМС КСИР предупредил страны, присоединяющиеся к блокаде США, что получат «сетевой» ответ",
          "en": "IRGC Navy Official Warns Countries Joining US Blockade Will Face Networked Response"
        },
        "domain": "iranwire.com",
        "url": "https://iranwire.com/en/news/161136-irgc-navy-official-warns-countries-joining-us-blockade-will-face-networked-response/",
        "publication_date": "2026-12-04",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      }
    ]
  },
  {
    "label": {
      "ru": "Путин отверг призыв к переговорам и ударил по электростанции; Польша подняла истребители",
      "en": "Putin spurned a call for talks and struck a power plant; Poland scrambled jets"
    },
    "observation": {
      "ru": "Пока Европа настаивала на мирных переговорах по Украине, Путин проигнорировал призыв Запада и его войска ударили по ключевой электростанции в ходе массированного ракетного обстрела; в Запорожье погибли шесть человек, в том числе ранены дети, а закрытое воздушное пространство заставило Польшу и НАТО поднимать истребители. Евросоюз при этом готовит 22-й пакет санкций против финансовой инфраструктуры России.",
      "en": "As Europe pushed for Ukraine peace talks, Putin ignored the West’s call and his forces hit a key power plant in a massive missile strike; six people were killed in Zaporizhzhia, children among the wounded, and closed airspace forced Poland and NATO to scramble jets. The EU is meanwhile preparing a 22nd sanctions package against Russia’s financial infrastructure."
    },
    "why": {
      "ru": "Война, отказ от переговоров и санкционное давление недели (D1.2, D1.4, D3.4, D3.3).",
      "en": "War, refusal to negotiate and the week’s sanctions pressure (D1.2, D1.4, D3.4, D3.3)."
    },
    "contribution": "high",
    "confidence": "high",
    "sources": [
      {
        "id": "wionews-12-06-1",
        "title": {
          "ru": "Воздушное пространство закрыто, истребители подняты: удар российских дронов и ракет по Украине заставил Польшу и НАТО действовать",
          "en": "Airspace closed, jets scrambled: Russia's drone, missile strike on Ukraine prompts Poland, NATO to take action - What's happening"
        },
        "domain": "wionews.com",
        "url": "https://www.wionews.com/world/airspace-closed-jets-scrambled-russia-s-drone-missile-strike-on-ukraine-prompts-poland-nato-to-take-action-what-s-happening-1759038305001",
        "publication_date": "2026-12-01",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "thesun-12-06-1",
        "title": {
          "ru": "Путин проигнорировал срочный призыв Запада к мирным переговорам, а его войска ударили по ключевой электростанции Украины в ходе массированного ракетного обстрела",
          "en": "Putin snubs West’s urgent call for peace talks as despot strikes key Ukrainian electricity station in huge missile blitz"
        },
        "domain": "thesun.co.uk",
        "url": "https://www.thesun.co.uk/news/41272912/putin-snubs-peace-talks-missile-blitz/",
        "publication_date": "2026-12-05",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "report-12-06-3",
        "title": {
          "ru": "Шесть человек погибли, дети ранены при российских атаках на Запорожье в Украине",
          "en": "Six killed, children injured in Russian attacks on Ukraine's Zaporizhzhia"
        },
        "domain": "report.az",
        "url": "https://report.az/en/other-countries/six-killed-children-injured-in-russian-attacks-on-ukraine-s-zaporizhzhia",
        "publication_date": "2026-12-05",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "B-state-media",
        "state_affiliated": true,
        "origin": "collected-in-week"
      },
      {
        "id": "theguardian-12-06-1",
        "title": {
          "ru": "Камеры показали удар российского дрона по людям у рождественской ёлки в Украине — видео",
          "en": "CCTV shows Russian drone strike on people next to Christmas tree in Ukraine – video"
        },
        "domain": "theguardian.com",
        "url": "https://www.theguardian.com/world/video/2026/dec/05/cctv-shows-russian-drone-strike-on-people-next-to-christmas-tree-in-ukraine-video",
        "publication_date": "2026-12-05",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "ukranews-12-06-3",
        "title": {
          "ru": "22-й пакет санкций: как отсечь финансовую инфраструктуру России, обслуживающую войну",
          "en": "The 22nd Sanctions Package: How to Cut Off Russia’s Financial Infrastructure for War"
        },
        "domain": "ukranews.com",
        "url": "https://ukranews.com/en/publication/4837-the-22nd-round-of-sanctions-how-to-disrupt-russias-financial-infrastructure-for-war",
        "publication_date": "2026-12-04",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      }
    ]
  },
  {
    "label": {
      "ru": "Стратегические системы: атомная подлодка КНДР и выход России из регистрации военных спутников в ООН",
      "en": "Strategic systems: North Korea’s nuclear submarine and Russia quitting UN military-satellite registration"
    },
    "observation": {
      "ru": "Первая атомная подводная лодка Северной Кореи водоизмещением около 8700 тонн с баллистическими ракетами близка к развёртыванию; Россия спустя 60 лет перестала передавать ООН данные о своих военных спутниках на фоне сообщений о возможном запуске спутника с ядерной полезной нагрузкой; Япония обсуждает собственные атомные подлодки.",
      "en": "North Korea’s first nuclear-powered strategic submarine, about 8,700 tonnes with ballistic missiles, is nearing deployment; Russia, after 60 years, stopped giving the UN data on its military satellites amid reports of a possible nuclear-armed satellite launch; Japan is debating its own nuclear submarines."
    },
    "why": {
      "ru": "Стратегические системы и прозрачность ядерных программ (D2.3, D1.5).",
      "en": "Strategic systems and nuclear-programme transparency (D2.3, D1.5)."
    },
    "contribution": "high",
    "confidence": "medium",
    "sources": [
      {
        "id": "yahoo-12-06-1",
        "title": {
          "ru": "Первая атомная подводная лодка Северной Кореи близка к развёртыванию",
          "en": "North Korea’s first nuclear submarine nears deployment"
        },
        "domain": "yahoo.com",
        "url": "https://www.yahoo.com/news/world/articles/north-korea-first-nuclear-submarine-112359683.html",
        "publication_date": "2026-12-04",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "armyrecognition-12-06-1",
        "title": {
          "ru": "Северная Корея завершает первую стратегическую атомную подлодку водоизмещением 8700 тонн с ракетами",
          "en": "North Korea nears completion of its first 8700-ton nuclear-powered strategic missile submarine."
        },
        "domain": "armyrecognition.com",
        "url": "https://www.armyrecognition.com/news/navy-news/2026/north-korea-nears-completion-of-its-first-8700-ton-nuclear-powered-strategic-missile-submarine",
        "publication_date": "2026-12-03",
        "accessed_date": "2026-12-06",
        "source_type": "OSINT",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "heise-12-06-1",
        "title": {
          "ru": "Спустя 60 лет Россия перестала регистрировать военные спутники в ООН",
          "en": "After 60 years, Russia stops registering military satellites with UN"
        },
        "domain": "heise.de",
        "url": "https://www.heise.de/en/news/After-60-years-Russia-stops-registering-military-satellites-with-UN-11549416.html",
        "publication_date": "2026-12-04",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "ukranews-12-06-1",
        "title": {
          "ru": "Россия перестала передавать ООН данные о своих военных спутниках после сообщений о возможном запуске спутника с ядерной полезной нагрузкой",
          "en": "Russia stops providing UN with information about its military satellites following reports of possible launch of satellite carrying nuclear payload"
        },
        "domain": "ukranews.com",
        "url": "https://ukranews.com/en/news/1192281-russia-has-stopped-providing-the-un-with-information-about-its-military-satellites-following",
        "publication_date": "2026-12-05",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      },
      {
        "id": "europesays-12-06-1",
        "title": {
          "ru": "Почему Япония рассматривает атомные подводные лодки",
          "en": "Why Japan Is Weighing Nuclear Submarines"
        },
        "domain": "europesays.com",
        "url": "https://www.europesays.com/3422999/",
        "publication_date": "2026-12-05",
        "accessed_date": "2026-12-06",
        "source_type": "secondary",
        "cluster_id": "A-mainstream",
        "state_affiliated": false,
        "origin": "collected-in-week"
      }
    ]
  }
];
  s.sources = [
  {
    "id": "tbsnews-12-06-1",
    "title": {
      "ru": "Иран предупредил страны, помогающие морской блокаде США, что будет считать их противниками",
      "en": "Iran warns nations assisting US naval blockade they will be treated as adversaries"
    },
    "domain": "tbsnews.net",
    "url": "https://www.tbsnews.net/worldbiz/middle-east/iran-warns-nations-assisting-us-naval-blockade-they-will-be-treated-adversaries",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "shafaq-12-06-1",
    "title": {
      "ru": "Блокада США ведёт Иран к нулевым доходам от нефти",
      "en": "US blockade pushes Iran toward zero oil income"
    },
    "domain": "shafaq.com",
    "url": "https://shafaq.com/en/World/US-blockade-pushes-Iran-toward-zero-oil-income",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "thedefensepost-12-06-1",
    "title": {
      "ru": "Литва приостановила дополнительное развёртывание войск на границе с Калининградом",
      "en": "Lithuania Suspends Extra Troop Deployment on Kaliningrad Border"
    },
    "domain": "thedefensepost.com",
    "url": "https://thedefensepost.com/2026/12/06/lithuania-suspends-extra-troop-deployment-on-kaliningrad-border/",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-12-06-1",
    "title": {
      "ru": "Интерес Китая к тримаранным боевым кораблям растёт: спутник заметил новое судно",
      "en": "China’s interest in trimaran warships deepens as satellite spots new vessel"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/china/military/article/3376969/chinas-interest-trimaran-warships-deepens-satellite-spots-new-vessel",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wionews-12-06-1",
    "title": {
      "ru": "Воздушное пространство закрыто, истребители подняты: удар российских дронов и ракет по Украине заставил Польшу и НАТО действовать",
      "en": "Airspace closed, jets scrambled: Russia's drone, missile strike on Ukraine prompts Poland, NATO to take action - What's happening"
    },
    "domain": "wionews.com",
    "url": "https://www.wionews.com/world/airspace-closed-jets-scrambled-russia-s-drone-missile-strike-on-ukraine-prompts-poland-nato-to-take-action-what-s-happening-1759038305001",
    "publication_date": "2026-12-01",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-1",
    "title": {
      "ru": "Коалиция во главе с Саудовской Аравией объявила военную операцию против хуситов",
      "en": "Saudi-led coalition announces military operation against Houthis"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/saudi-led-coalition-announces-military-operation-against-houthis",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-12-06-2",
    "title": {
      "ru": "Хегсет просит «как минимум» 1,5 трлн долларов на наращивание арсенала вооружений",
      "en": "Hegseth seeks ‘bare minimum’ of US$1.5 trillion to ‌boost weapons stockpile"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/world/united-states-canada/article/3376996/hegseth-seeks-bare-minimum-us15-trillion-boost-weapons-stockpile",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "voennoedelo-12-06-1",
    "title": {
      "ru": "Массированный ракетный удар России заставил Украину срочно перебазировать боевую авиацию",
      "en": "Massive Russian missile attack forces Ukraine to urgently relocate combat aircraft"
    },
    "domain": "voennoedelo.com",
    "url": "https://voennoedelo.com/en/posts/id23089-ukrainian-air-force-urgently-redeploys-aircraft-amid-russian-missile-strikes",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-2",
    "title": {
      "ru": "АБР одобрил кредит на 219,2 млн евро на модернизацию железных дорог Грузии",
      "en": "ADB approves €219.2M loan to modernize Georgia's railways"
    },
    "domain": "report.az",
    "url": "https://report.az/en/region/adb-approves-219-2m-loan-to-modernize-georgia-s-railways",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-12-06-1",
    "title": {
      "ru": "Ближний Восток онлайн: Израиль заявил об убийстве военного главы ХАМАС в ударе по Газе",
      "en": "Middle East live: Israel says it killed Hamas military chief in Gaza strike"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/live/20261206-middle-east-live-israel-says-it-killed-hamas-military-chief-in-gaza-strike",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-12-06-1",
    "title": {
      "ru": "Израиль заявил об убийстве командира ХАМАС Нафеза Сабиха в атаке на Газу",
      "en": "Israel says it killed Hamas commander Nafez Sabih in Gaza attack"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/6/israel-says-it-killed-hamas-commander-nafez-sabih-in-gaza-attack",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-12-06-3",
    "title": {
      "ru": "«Терпеливый» Путин рассчитывает на новое зимнее наступление, чтобы сломить Украину, считает глава ЦРУ",
      "en": "‘Patient’ Putin banking on another winter offensive to break Ukraine: CIA chief"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/world/russia-central-asia/article/3377000/patient-putin-banking-another-winter-offensive-break-ukraine-cia-chief",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "theguardian-12-06-1",
    "title": {
      "ru": "Камеры показали удар российского дрона по людям у рождественской ёлки в Украине — видео",
      "en": "CCTV shows Russian drone strike on people next to Christmas tree in Ukraine – video"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/world/video/2026/dec/05/cctv-shows-russian-drone-strike-on-people-next-to-christmas-tree-in-ukraine-video",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "allafrica-12-06-1",
    "title": {
      "ru": "Судан: удары дронов убили семь перемещённых мирных жителей в Голубом Ниле и повредили дом для гуманитарных сотрудников ООН в Южном Дарфуре",
      "en": "Sudan: Drone Strikes Kill Seven Displaced Civilians in Blue Nile and Damage UN Aid Workers' Guest House in South Darfur"
    },
    "domain": "allafrica.com",
    "url": "https://allafrica.com/stories/202612050099.html",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "radiotamazuj-12-06-1",
    "title": {
      "ru": "Удары дронов убили 35 мирных жителей в Западном Кордофане",
      "en": "Drone strikes kill 35 civilians in West Kordofan"
    },
    "domain": "radiotamazuj.org",
    "url": "https://www.radiotamazuj.org/en/news/article/drone-strikes-kill-35-civilians-in-west-kordofan",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-3",
    "title": {
      "ru": "Шесть человек погибли, дети ранены при российских атаках на Запорожье в Украине",
      "en": "Six killed, children injured in Russian attacks on Ukraine's Zaporizhzhia"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/six-killed-children-injured-in-russian-attacks-on-ukraine-s-zaporizhzhia",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "ukranews-12-06-1",
    "title": {
      "ru": "Россия перестала передавать ООН данные о своих военных спутниках после сообщений о возможном запуске спутника с ядерной полезной нагрузкой",
      "en": "Russia stops providing UN with information about its military satellites following reports of possible launch of satellite carrying nuclear payload"
    },
    "domain": "ukranews.com",
    "url": "https://ukranews.com/en/news/1192281-russia-has-stopped-providing-the-un-with-information-about-its-military-satellites-following",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "europesays-12-06-1",
    "title": {
      "ru": "Почему Япония рассматривает атомные подводные лодки",
      "en": "Why Japan Is Weighing Nuclear Submarines"
    },
    "domain": "europesays.com",
    "url": "https://www.europesays.com/3422999/",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "heise-12-06-1",
    "title": {
      "ru": "Спустя 60 лет Россия перестала регистрировать военные спутники в ООН",
      "en": "After 60 years, Russia stops registering military satellites with UN"
    },
    "domain": "heise.de",
    "url": "https://www.heise.de/en/news/After-60-years-Russia-stops-registering-military-satellites-with-UN-11549416.html",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "yahoo-12-06-1",
    "title": {
      "ru": "Первая атомная подводная лодка Северной Кореи близка к развёртыванию",
      "en": "North Korea’s first nuclear submarine nears deployment"
    },
    "domain": "yahoo.com",
    "url": "https://www.yahoo.com/news/world/articles/north-korea-first-nuclear-submarine-112359683.html",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-4",
    "title": {
      "ru": "Еврокомиссия выделила Украине 1,79 млрд евро на дроны, боеприпасы и системы ПВО",
      "en": "European Commission disburses €1.79B to Ukraine for drones, ammunition, air defense systems"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/european-commission-disburses-1-79b-to-ukraine-for-drones-ammunition-air-defense-systems",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-5",
    "title": {
      "ru": "Локальное прекращение огня вступило в силу на Запорожской АЭС, сообщил Гросси",
      "en": "Local ceasefire takes effect at Zaporizhzhia NPP, says Grossi"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/local-ceasefire-takes-effect-at-zaporizhzhia-npp-says-grossi",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "voennoedelo-12-06-2",
    "title": {
      "ru": "Литва приостановила развёртывание войск у Калининграда после предупреждения России",
      "en": "Lithuania Suspends Troop Deployment Near Kaliningrad Following Russia’s Warning"
    },
    "domain": "voennoedelo.com",
    "url": "https://voennoedelo.com/en/posts/id23051-lithuania-halts-troop-deployment-along-kaliningrad-border-after-moscow-s-warning",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "kyivpost-12-06-1",
    "title": {
      "ru": "Литва остановила дополнительное развёртывание войск на границе с Калининградом",
      "en": "Lithuania Halts Extra Troop Deployment at Kaliningrad Border"
    },
    "domain": "kyivpost.com",
    "url": "https://www.kyivpost.com/post/92065",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "timesofindia-12-06-1",
    "title": {
      "ru": "На камеру: последнее ядерное предупреждение Арагчи Трампу; глава МИД Ирана сделал заявление о фетве Хаменеи по ядерному оружию",
      "en": "On Cam: Araghchi's Final Nuclear Warning To Trump; Iran FM Drops Khamenei's Nuke Fatwa Bombshell"
    },
    "domain": "timesofindia.indiatimes.com",
    "url": "https://timesofindia.indiatimes.com/videos/international/on-cam-araghchis-final-nuclear-warning-to-trump-iran-fm-drops-khameneis-nuke-fatwa-bombshell/videoshow/136488912.cms",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "theweek-12-06-1",
    "title": {
      "ru": "«Если Иран снова будет стремиться к ядерному оружию, мы будем действовать»: Реувен Азар",
      "en": "‘If Iran pursues nuclear weapons again, we will act’: Reuven Azar"
    },
    "domain": "theweek.in",
    "url": "https://www.theweek.in/magazine/theweek/more/2026/12/04/if-iran-pursues-nuclear-weapons-again-we-will-act-reuven-azar.html",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "israelnationalnews-12-06-1",
    "title": {
      "ru": "Хегсет: операции США гарантируют, что Иран никогда не получит ядерное оружие",
      "en": "Hegseth: US operations will guarantee Iran never acquires nuclear weapons"
    },
    "domain": "israelnationalnews.com",
    "url": "https://www.israelnationalnews.com/news/437920",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "republicworld-12-06-1",
    "title": {
      "ru": "«Иран военно уничтожен»: Пит Хегсет заявил, что операции США не позволят Тегерану получить ядерное оружие",
      "en": "'Iran Has Been Militarily Destroyed': Pete Hegseth Says US Operations Will Ensure Tehran Never Gets Nuclear Weapons"
    },
    "domain": "republicworld.com",
    "url": "https://www.republicworld.com/global-news/iran-has-been-militarily-destroyed-pete-hegseth-says-us-operations-will-ensure-tehran-never-gets-nuclear-weapons-2026-12-06-142632",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-6",
    "title": {
      "ru": "Внешнее питание восстановлено на Запорожской АЭС",
      "en": "External power restored to Zaporizhzhia nuclear plant"
    },
    "domain": "report.az",
    "url": "https://report.az/en/region/external-power-restored-to-zaporizhzhia-nuclear-plant",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "ua-12-06-1",
    "title": {
      "ru": "Глава МИД Ирана говорит, что ядерная доктрина обсуждается — The National",
      "en": "Iran’s foreign minister says nuclear doctrine is being debated — The National"
    },
    "domain": "ua.news",
    "url": "https://ua.news/en/dovkolo-svitu/glava-mzs-iranu-zaiaviv-pro-debati-shchodo-iadernoyi-doktrini-the-national",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "theguardian-12-06-2",
    "title": {
      "ru": "Иран может вновь открыть Ормузский пролив, если США признают его ядерные права, заявил генсек ООН",
      "en": "Iran may reopen strait of Hormuz if US accepts its nuclear rights, says UN secretary general"
    },
    "domain": "theguardian.com",
    "url": "https://www.theguardian.com/world/2026/dec/05/iran-reopen-strait-of-hormuz-us-accepts-nuclear-rights-says-un-secretary-general",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "armscontrol-12-06-1",
    "title": {
      "ru": "Почему демократы пытаются заблокировать ядерную сделку Трампа с Саудовской Аравией?",
      "en": "Why are Democrats seeking to block Trump’s nuclear deal with Saudi Arabia?"
    },
    "domain": "armscontrol.org",
    "url": "https://www.armscontrol.org/media-citations/al-jazeera/2026-12-03",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "armyrecognition-12-06-1",
    "title": {
      "ru": "Северная Корея завершает первую стратегическую атомную подлодку водоизмещением 8700 тонн с ракетами",
      "en": "North Korea nears completion of its first 8700-ton nuclear-powered strategic missile submarine."
    },
    "domain": "armyrecognition.com",
    "url": "https://www.armyrecognition.com/news/navy-news/2026/north-korea-nears-completion-of-its-first-8700-ton-nuclear-powered-strategic-missile-submarine",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "OSINT",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "straitstimes-12-06-1",
    "title": {
      "ru": "Отношения Германии с Тайванем не решает Китай, заявил высокопоставленный дипломат в Тайбэе",
      "en": "Germany’s ties with Taiwan are not up to China, top diplomat in Taipei says"
    },
    "domain": "straitstimes.com",
    "url": "https://www.straitstimes.com/asia/east-asia/germanys-ties-with-taiwan-are-not-up-to-china-top-diplomat-in-taipei-says",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "taipeitimes-12-06-1",
    "title": {
      "ru": "Дипломат: отношения Тайваня и Германии решает не Китай",
      "en": "Taiwan and Germany ties not up to China: diplomat"
    },
    "domain": "taipeitimes.com",
    "url": "https://www.taipeitimes.com/News/taiwan/archives/2026/12/05/2003868919",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-9",
    "title": {
      "ru": "Посольство Украины в Баку приспустило флаг в память о жертвах российских ракетных ударов",
      "en": "Ukraine's Embassy in Baku lowers flag to half-mast in memory of victims of Russian missile strikes"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/ukraine-s-embassy-in-baku-lowers-flag-to-half-mast-in-memory-of-victims-of-russian-missile-strikes",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "euronews-12-06-1",
    "title": {
      "ru": "Видео: кадры показывают повреждённое российским ударом дрона посольство Германии в Киеве",
      "en": "Video. Footage shows German embassy in Kyiv damaged by Russian drone strike"
    },
    "domain": "euronews.com",
    "url": "https://www.euronews.com/video/2026/12/03/footage-shows-german-embassy-in-kyiv-damaged-by-russian-drone-strike",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "balkaninsight-12-06-1",
    "title": {
      "ru": "ООН выразила протест после того, как Косово объявило двух сотрудников «персонами нон грата»",
      "en": "UN Protests After Kosovo Designates Two Employees ‘Personae Non Grata’"
    },
    "domain": "balkaninsight.com",
    "url": "https://balkaninsight.com/2026/12/03/un-protests-kosovos-designation-of-two-unmik-employees-as-personae-non-grata/bi/",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "al-monitor-12-06-1",
    "title": {
      "ru": "Глава «Хезболлы» обещает новые протесты против правительства Ливана",
      "en": "Hezbollah chief vows more protests against Lebanese government"
    },
    "domain": "al-monitor.com",
    "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-chief-vows-more-protests-against-lebanese-government",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-10",
    "title": {
      "ru": "Будущий военный глава НАТО предупредил о риске распространения войны в Европе",
      "en": "Incoming NATO military chief warns of risk of war spreading in Europe"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/incoming-nato-military-chief-warns-of-risk-of-war-spreading-in-europe",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "iranwire-12-06-1",
    "title": {
      "ru": "Офицер ВМС КСИР предупредил страны, присоединяющиеся к блокаде США, что получат «сетевой» ответ",
      "en": "IRGC Navy Official Warns Countries Joining US Blockade Will Face Networked Response"
    },
    "domain": "iranwire.com",
    "url": "https://iranwire.com/en/news/161136-irgc-navy-official-warns-countries-joining-us-blockade-will-face-networked-response/",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-12-06-4",
    "title": {
      "ru": "Китай поддержал призыв Африки к усилению влияния в Совете Безопасности ООН",
      "en": "China backs Africa’s call for greater influence on UN Security Council"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/china/diplomacy/article/3377006/china-backs-africas-call-greater-influence-un-security-council",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "theconversation-12-06-1",
    "title": {
      "ru": "Вывод ООН о вероятных военных преступлениях Израиля в Ливане может быть необязательным к исполнению, но это не значит, что он не важен",
      "en": "UN finding of likely Israeli war crimes in Lebanon may be non‑binding – but that doesn’t mean it isn’t important"
    },
    "domain": "theconversation.com",
    "url": "https://theconversation.com/un-finding-of-likely-israeli-war-crimes-in-lebanon-may-be-non-binding-but-that-doesnt-mean-it-isnt-important-298121",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "ukranews-12-06-3",
    "title": {
      "ru": "22-й пакет санкций: как отсечь финансовую инфраструктуру России, обслуживающую войну",
      "en": "The 22nd Sanctions Package: How to Cut Off Russia’s Financial Infrastructure for War"
    },
    "domain": "ukranews.com",
    "url": "https://ukranews.com/en/publication/4837-the-22nd-round-of-sanctions-how-to-disrupt-russias-financial-infrastructure-for-war",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-11",
    "title": {
      "ru": "Иран заявляет, что санкции США мешают пациентам получать лекарства",
      "en": "Iran says US sanctions affect patients' access to medicines"
    },
    "domain": "report.az",
    "url": "https://report.az/en/region/iran-says-us-sanctions-affect-patients-access-to-medicines",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "cnbctv18-12-06-1",
    "title": {
      "ru": "GTRI предостерегает от поспешной торговой сделки с США: пошлина в 17 % может поставить индийских экспортёров в невыгодное положение",
      "en": "GTRI warns against rushing into US trade deal, says 17% tariff could leave Indian exporters at disadvantage"
    },
    "domain": "cnbctv18.com",
    "url": "https://www.cnbctv18.com/business/gtri-warns-against-rushing-into-us-trade-deal-says-17-pc-tariff-could-leave-indian-exporters-at-disadvantage-20047418.htm",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-12",
    "title": {
      "ru": "Хаджиев и Симонян осмотрели Гянджу после переговоров по мирной повестке",
      "en": "Hajiyev, Simonyan tour Ganja after talks on peace agenda"
    },
    "domain": "report.az",
    "url": "https://report.az/en/foreign-politics/hajiyev-simonyan-tour-ganja-after-talks-on-peace-agenda",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "thenationalnews-12-06-1",
    "title": {
      "ru": "Политика Израиля на Ближнем Востоке стала предметом разбора на форуме в Дохе",
      "en": "Israel’s Middle East policies come under scrutiny at Doha Forum"
    },
    "domain": "thenationalnews.com",
    "url": "https://www.thenationalnews.com/news/mena/2026/12/05/israels-middle-east-policies-come-under-scrutiny-at-doha-forum/",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thesun-12-06-1",
    "title": {
      "ru": "Путин проигнорировал срочный призыв Запада к мирным переговорам, а его войска ударили по ключевой электростанции Украины в ходе массированного ракетного обстрела",
      "en": "Putin snubs West’s urgent call for peace talks as despot strikes key Ukrainian electricity station in huge missile blitz"
    },
    "domain": "thesun.co.uk",
    "url": "https://www.thesun.co.uk/news/41272912/putin-snubs-peace-talks-missile-blitz/",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-12-06-2",
    "title": {
      "ru": "Европа настаивает на мирных переговорах по Украине, пока Россия разжигает новый скандал",
      "en": "Europe pushes for Ukraine peace talks as Russia fuels new controversy"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/europe-pushes-for-ukraine-peace-talks-as-russia-fuels-new-controversy",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thediplomat-12-06-1",
    "title": {
      "ru": "Ключевые интересы Пакистана нашли место на переговорах в Москве",
      "en": "Pakistan’s Core Interests Find Space in Moscow Talks"
    },
    "domain": "thediplomat.com",
    "url": "https://thediplomat.com/2026/12/pakistans-core-interests-find-space-in-moscow-talks/",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-38",
    "title": {
      "ru": "Казахстан призвал ускорить формирование портфеля проектов Тюркского инвестиционного фонда",
      "en": "Kazakhstan calls for accelerating formation of project pipeline for Turkic Investment Fund"
    },
    "domain": "report.az",
    "url": "https://report.az/en/finance/kazakhstan-calls-for-accelerating-formation-of-project-pipeline-for-turkic-investment-fund",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "eng-12-06-1",
    "title": {
      "ru": "Освобождённые сторонники евроинтеграции присоединились к субботнему маршу в Тбилиси",
      "en": "Released supporters of Eurointegration joined the Saturday march in Tbilisi."
    },
    "domain": "eng.kavkaz-uzel.eu",
    "url": "https://www.eng.kavkaz-uzel.eu/articles/80739",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-12-06-3",
    "title": {
      "ru": "Не менее пяти человек погибли при нападении на шахту в Пакистане, десятки остаются в заложниках",
      "en": "At least five killed in Pakistan mine attack, dozens still held hostage"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/at-least-five-killed-in-pakistan-mine-attack-dozens-still-held-hostage",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "npr-12-06-1",
    "title": {
      "ru": "Пакистанский чиновник: 5 погибших при нападении на лагерь шахты в Белуджистане, многие захвачены в заложники",
      "en": "Pakistani official says 5 killed in Balochistan mine camp attack and many held hostage"
    },
    "domain": "npr.org",
    "url": "https://www.npr.org/2026/12/05/g-s1-157664/pakistani-official-says-5-killed-in-balochistan-mine-camp-attack-and-many-held-hostage",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-12-06-5",
    "title": {
      "ru": "Пакистан заявил, что все террористы убиты, после гибели 8 заложников при нападении на шахтёрский лагерь",
      "en": "Pakistan says all terrorists killed after 8 hostages die in mining camp attack"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/asia/south-asia/article/3376991/pakistan-says-all-terrorists-killed-after-8-hostages-die-mining-camp-attack",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-13",
    "title": {
      "ru": "Сеймур Мардалиев: гуманитарная помощь Азербайджана Украине достигла 55 млн долларов",
      "en": "Seymur Mardaliyev: Azerbaijan's humanitarian aid to Ukraine reaches $55 million"
    },
    "domain": "report.az",
    "url": "https://report.az/en/foreign-politics/seymur-mardaliyev-azerbaijan-s-humanitarian-aid-to-ukraine-reaches-55-million",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "scotsman-12-06-1",
    "title": {
      "ru": "Пошлины и блокады: как развалилась торговая сделка Великобритании с Индией по виски",
      "en": "Tariffs and blockades: How the UK’s whisky trade deal with India unravelled"
    },
    "domain": "scotsman.com",
    "url": "https://www.scotsman.com/business/scotch-whisky-india-tariffs-uk-trade-deal-9487715",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "indiaweekly-12-06-1",
    "title": {
      "ru": "Индийско-американские торговые переговоры завершились: тарифное давление повышает ставки для экспортёров",
      "en": "India-US trade talks end as tariff pressure raises stakes for exporters"
    },
    "domain": "indiaweekly.biz",
    "url": "https://www.indiaweekly.biz/india-us-trade-talks-end-as-tariff-pressure-raises-stakes-for-exporters/",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-15",
    "title": {
      "ru": "Арагчи и Гутерриш обсудили ситуацию в Ормузском проливе в Дохе",
      "en": "Araghchi, Guterres discuss Strait of Hormuz situation in Doha"
    },
    "domain": "report.az",
    "url": "https://report.az/en/region/araghchi-guterres-discuss-strait-of-hormuz-situation-in-doha",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "thedefensepost-12-06-3",
    "title": {
      "ru": "Иран заявил, что пять танкеров загорелись на «несанкционированном» маршруте в Ормузе",
      "en": "Iran Says Five Tankers Caught Fire on ‘Unauthorized’ Hormuz Route"
    },
    "domain": "thedefensepost.com",
    "url": "https://thedefensepost.com/2026/12/06/iran-says-five-tankers-caught-fire-on-unauthorized-hormuz-route/",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "nationthailand-12-06-1",
    "title": {
      "ru": "Иран заявил о пяти взрывах на танкерах в Ормузе, пока США расследуют крушение F-16",
      "en": "Iran claims five tanker explosions in Hormuz as US probes F-16 crash"
    },
    "domain": "nationthailand.com",
    "url": "https://www.nationthailand.com/news/world/40074334",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "beninwebtv-12-06-1",
    "title": {
      "ru": "Ормузский пролив: по данным Тегерана, пять танкеров пострадали от взрывов",
      "en": "Strait of Hormuz: Five Tankers Hit by Explosions, According to Tehran"
    },
    "domain": "beninwebtv.bj",
    "url": "https://beninwebtv.bj/en/strait-of-hormuz-five-tankers-hit-by-explosions-according-to-tehran/",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-16",
    "title": {
      "ru": "Иран заявил, что пять нефтяных танкеров загорелись после подрыва на минах близ Ормуза",
      "en": "Iran says five oil tankers caught fire after striking mines near Hormuz"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/iran-says-five-oil-tankers-caught-fire-after-striking-mines-near-hormuz",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "albeu-12-06-1",
    "title": {
      "ru": "Дэниел Сервер: политическая нормализация между Косово и Сербией кажется далёкой; Приштина должна укреплять связи с США и ЕС",
      "en": "Daniel Serwer: Political normalization between Kosovo and Serbia seems distant; Pristina should strengthen ties with the US and EU"
    },
    "domain": "albeu.com",
    "url": "https://albeu.com/english/daniel-serwer-political-normalization-between-kosovo-and-serbia-seems-distant-pristina-should-strengthen-ties-with-the-us-and-eu/1127564/",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newindianexpress-12-06-1",
    "title": {
      "ru": "США в основном создали тарифную базу, заявил Гойял; он надеется преодолеть препятствие в торговой сделке в ближайшем будущем",
      "en": "US largely puts tariff framework in place, says Goyal; hopeful of crossing hump on trade deal in near future"
    },
    "domain": "newindianexpress.com",
    "url": "https://www.newindianexpress.com/business/2026/Dec/03/us-largely-puts-tariff-framework-in-place-says-goyal-hopeful-of-crossing-hump-on-trade-deal-in-near-future-2",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-17",
    "title": {
      "ru": "Нефть Azeri Light подешевела ниже 106 долларов за баррель",
      "en": "Azeri Light crude falls below $106 per barrel"
    },
    "domain": "report.az",
    "url": "https://report.az/en/energy/azeri-light-crude-falls-below-106-per-barrel",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "kz-12-06-1",
    "title": {
      "ru": "Центробанк Казахстана сохранил базовую ставку без изменений",
      "en": "Kazakhstan’s central bank holds base rate steady"
    },
    "domain": "kz.kursiv.media",
    "url": "https://kz.kursiv.media/en/2026-12-04/engk-nknk-kazakhstans-central-bank-holds-base-rate-steady/",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "kucoin-12-06-1",
    "title": {
      "ru": "Мировые центробанки объявят о решениях на следующей неделе; в центре внимания — данные ФРС по потребительским ценам",
      "en": "Global central banks to announce policy decisions next week, with focus on the Fed's CPI data"
    },
    "domain": "kucoin.com",
    "url": "https://www.kucoin.com/news/flash/global-central-banks-to-announce-policy-decisions-next-week-focusing-on-fed-s-cpi-data",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "civil-12-06-1",
    "title": {
      "ru": "Годовая инфляция в Грузии в ноябре 2026 года осталась на уровне 5,9 %",
      "en": "Georgia’s Annual Inflation Remains 5.9% in November 2026"
    },
    "domain": "civil.ge",
    "url": "https://civil.ge/archives/762812",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "note-12-06-1",
    "title": {
      "ru": "Цены на нефть взлетели! Как это отразится на акциях и дивидендах? Связь высоких цен на нефть и инвестиций в акции, о которой важно знать новичкам",
      "en": "Crude Oil Prices Surge! How Will Stock Prices and Dividends Be Affected? The Relationship Between High Oil Prices and Stock Investing That Beginners Should Know"
    },
    "domain": "note.com",
    "url": "https://note.com/limber_nerine545/n/n6027a2ed9605?hl=en",
    "publication_date": "2026-12-02",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-12-06-2",
    "title": {
      "ru": "Война с Ираном онлайн: Саудовская Аравия, Иран, Катар, Турция, Пакистан и Египет призывают к дипломатии",
      "en": "Iran war live: Saudi, Iran, Qatar, Turkiye, Pakistan, Egypt urge diplomacy"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/liveblog/2026/12/6/iran-war-live-irgc-says-5-ships-on-fire-hezbollah-protests-in-beirut",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "thehill-12-06-1",
    "title": {
      "ru": "Все стороны войны с Ираном находят стимулы к эскалации",
      "en": "All sides of the Iran War are finding incentives to escalate"
    },
    "domain": "thehill.com",
    "url": "https://thehill.com/opinion/national-security/6259597-iran-war-escalation-incentives/",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-12-06-7",
    "title": {
      "ru": "Manulife стала очередной жертвой кибератак с участием ИИ: 300 организаций запросили проверку",
      "en": "Manulife latest victim in AI-driven cyberattacks as 300 institutions seek scans"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/hong-kong/article/3377007/manulife-latest-victim-ai-driven-cyberattacks-300-institutions-seek-scans",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-19",
    "title": {
      "ru": "ФБР предупреждает: хакеры всё чаще используют ИИ против государств и компаний",
      "en": "FBI warns hackers increasingly use AI to target governments and companies"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/fbi-warns-hackers-increasingly-use-ai-to-target-governments-and-companies",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "ynetnews-12-06-1",
    "title": {
      "ru": "Иранские хакеры встроили ИИ в кибератаки на критическую инфраструктуру Запада",
      "en": "Iranian hackers integrate AI into cyberattacks targeting critical infrastructure in the West"
    },
    "domain": "ynetnews.com",
    "url": "https://www.ynetnews.com/tech-and-digital/article/rk7qg4ml7e",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "channelnewsasia-12-06-1",
    "title": {
      "ru": "Британия запретит выплату выкупа и ужесточит правила сообщения о кибератаках",
      "en": "Britain to ban ransom payments, tighten cyberattack reporting rules"
    },
    "domain": "channelnewsasia.com",
    "url": "https://www.channelnewsasia.com/business/britain-ban-ransom-payments-tighten-cyberattack-reporting-rules-6602231",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "france24-12-06-4",
    "title": {
      "ru": "Франция вдвое сократит число туристических виз для россиян на фоне опасений иностранного вмешательства",
      "en": "France to halve number of tourist visas to Russians amid growing fears of foreign interference"
    },
    "domain": "france24.com",
    "url": "https://www.france24.com/en/europe/20261205-france-to-halve-number-of-tourist-visas-to-russians-amid-fears-of-foreign-interference",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-20",
    "title": {
      "ru": "CCTV+: участники Всемирного видео-медиафорума посетили музеи и технопарки Чанша",
      "en": "CCTV+: Global Video Media Forum participants visit museums and technology parks in Changsha"
    },
    "domain": "report.az",
    "url": "https://report.az/en/media/cctv-global-video-media-forum-participants-visit-museums-and-technology-parks-in-changsha",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-39",
    "title": {
      "ru": "Участники диалога СМИ Глобального Юга обсудили ответственное использование ИИ",
      "en": "Participants in Global South Media Dialogue discuss responsible use of AI"
    },
    "domain": "report.az",
    "url": "https://report.az/en/media/participants-in-global-south-media-dialogue-discuss-responsible-use-of-ai",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "thediplomat-12-06-2",
    "title": {
      "ru": "Как индийские правила в сфере ИТ открывают дорогу алгоритмической цензуре",
      "en": "How India’s IT Rules Enable Algorithmic Censorship"
    },
    "domain": "thediplomat.com",
    "url": "https://thediplomat.com/2026/12/how-indias-it-rules-enable-algorithmic-censorship/",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-22",
    "title": {
      "ru": "Узбекистан предложил разработать соглашение о правовой помощи по коммерческим вопросам между странами-членами ОТГ",
      "en": "Uzbekistan proposes drafting agreement on legal assistance in commercial matters among OTS member countries"
    },
    "domain": "report.az",
    "url": "https://report.az/en/business/uzbekistan-proposes-drafting-agreement-on-legal-assistance-in-commercial-matters-among-ots-member-countries",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "biz-12-06-1",
    "title": {
      "ru": "Два года после военного положения: как политика расколола повседневную жизнь",
      "en": "Two years after martial law: How politics tore apart everyday life"
    },
    "domain": "biz.heraldcorp.com",
    "url": "https://biz.heraldcorp.com/article/10958244",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "en-12-06-1",
    "title": {
      "ru": "Правящая и оппозиционная партии обменялись упрёками к второй годовщине введения военного положения",
      "en": "Rival parties trade barbs on 2nd anniv. of martial law declaration"
    },
    "domain": "en.yna.co.kr",
    "url": "https://en.yna.co.kr/view/AEN20261203009000315",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "kmib-12-06-1",
    "title": {
      "ru": "[Редакционная статья] Правящая и оппозиционная партии забыли уроки военного положения. Что изменилось за два года?",
      "en": "[Editorial] Ruling and Opposition Parties Have Forgotten Martial Law's Lessons. What Has Changed in Two Years?"
    },
    "domain": "kmib.co.kr",
    "url": "https://www.kmib.co.kr/en/article/20261202502358",
    "publication_date": "2026-12-02",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-12-06-3",
    "title": {
      "ru": "Машины смыло потоками: наводнения опустошили Азорские острова Португалии",
      "en": "Cars swept away as floods devastate Portugal’s Azores"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/12/6/cars-swept-away-as-floods-devastate-portugals-azores",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "npr-12-06-2",
    "title": {
      "ru": "Жители Атланты всё ещё восстанавливаются после шторма, обрушившегося на побережье Флориды",
      "en": "Communities in Atlanta are still recovering from the storm that hit Florida's coast"
    },
    "domain": "npr.org",
    "url": "https://www.npr.org/2026/12/05/nx-s1-5078415/communities-in-atlanta-are-still-recovering-from-the-storm-that-hit-floridas-coast",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-12-06-8",
    "title": {
      "ru": "Наводнения в Газе усиливают риски для здоровья семей в палатках",
      "en": "Gaza floods increase health risks for tent families"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/news/world/middle-east/article/3376988/gaza-floods-increase-health-risks-tent-families",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "en-12-06-2",
    "title": {
      "ru": "Даже Северная Корея модернизировала свои Су-25 для носителей копий крылатых ракет Storm Shadow, а России это не удалось",
      "en": "Even North Korea Has Upgraded Its Su-25s to Carry Storm Shadow Clone Cruise Missile, While russia Has Failed to Do the Same"
    },
    "domain": "en.defence-ua.com",
    "url": "https://en.defence-ua.com/news/even_north_korea_has_upgraded_its_su_25s_to_carry_storm_shadow_clone_cruise_missile_while_russia_has_failed_to_do_the_same-20598.html",
    "publication_date": "2026-11-30",
    "accessed_date": "2026-12-06",
    "source_type": "OSINT",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "civil-12-06-2",
    "title": {
      "ru": "Ещё одна группа проевропейских протестующих и участников демонстраций 4 октября вышли из тюрьмы",
      "en": "Another Group of Pro-EU Protesters, October 4 Demonstrators Leave Prison"
    },
    "domain": "civil.ge",
    "url": "https://civil.ge/archives/762790",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oc-media-12-06-1",
    "title": {
      "ru": "Часть проевропейских протестующих вышли из тюрьмы, пока украинцев отправили в изолятор",
      "en": "Some pro-European protesters leave prison while Ukrainians sent to detention facility"
    },
    "domain": "oc-media.org",
    "url": "https://oc-media.org/some-pro-european-protesters-leave-prison-while-ukrainians-sent-to-detention-facility/",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-12-06-4",
    "title": {
      "ru": "Лидеры ультраортодоксов Израиля обсуждают коалиционное предложение Эйзенкота",
      "en": "Israeli ultra-Orthodox leaders discuss Eisenkot’s coalition proposal"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/6/israeli-ultra-orthodox-leaders-discuss-eisenkots-coalition-proposal",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "english-12-06-1",
    "title": {
      "ru": "Развёртывание войск Пакистана в Саудовской Аравии: что это значит для региональной безопасности",
      "en": "Pakistan’s troop deployment to Saudi Arabia: What it means for regional security"
    },
    "domain": "english.alarabiya.net",
    "url": "https://english.alarabiya.net/features/2026/12/02/pakistan-s-troop-deployment-to-saudi-arabia-what-it-means-for-regional-security",
    "publication_date": "2026-12-02",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "english-12-06-2",
    "title": {
      "ru": "Южный Судан отправит 750 военных в ДР Конго для борьбы с повстанцами",
      "en": "S. Sudan to send 750 troops to DR Congo to fight rebels"
    },
    "domain": "english.ahram.org.eg",
    "url": "https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=483353",
    "publication_date": "2026-12-01",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-12-06-5",
    "title": {
      "ru": "Иран заявил, что пять нефтяных танкеров загорелись в Ормузском проливе",
      "en": "Five oil tankers catch fire in Strait of Hormuz, Iran says"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/5/five-oil-tankers-catch-fire-in-strait-of-hormuz-irgc-navy-says",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-12-06-1",
    "title": {
      "ru": "Миграционное агентство ООН прекращает поддержку депортированных США в Камерун",
      "en": "UN migration agency ends support for US deportees to Cameroon"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/12/03/un-migration-agency-ends-support-for-us-deportees-to-cameroon/",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "timesofisrael-12-06-1",
    "title": {
      "ru": "Генсек ООН: Израиль стремится максимально дестабилизировать регион",
      "en": "UN chief: Israel seeking to destabilize the region as much as possible"
    },
    "domain": "timesofisrael.com",
    "url": "https://www.timesofisrael.com/liveblog_entry/un-chief-israel-seeking-to-destabilize-the-region-as-much-as-possible/",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "civil-12-06-3",
    "title": {
      "ru": "Мандат мониторинговой миссии ЕС в Грузии продлён на два года",
      "en": "EU Monitoring Mission Mandate in Georgia Extended for Two Years"
    },
    "domain": "civil.ge",
    "url": "https://civil.ge/archives/762935",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeera-12-06-6",
    "title": {
      "ru": "Генсек ООН осудил удар дрона по гуманитарному объекту в Судане",
      "en": "UN chief condemns drone strike on humanitarian site in Sudan"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/3/un-chief-condemns-drone-strike-on-humanitarian-site-in-sudan",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-31",
    "title": {
      "ru": "Эмир Катара и президент США обсудили деэскалацию на Ближнем Востоке",
      "en": "Qatar's Amir, US president discuss de-escalation in Middle East"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/qatar-s-amir-us-president-discuss-de-escalation-in-middle-east",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-12-06-10",
    "title": {
      "ru": "Шивон Хоги оправилась от гриппа и вышла в финал на 200 м вольным стилем среди женщин в Пекине",
      "en": "Siobhan Haughey shakes off flu, qualifies for women’s 200m freestyle final in Beijing"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/sport/hong-kong/article/3377001/siobhan-haughey-shakes-flu-qualifies-womens-200m-freestyle-final-beijing",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "yahoo-12-06-3",
    "title": {
      "ru": "«Тяжёлые потери»: украинские дроны в третий раз ударили по российской базе «Рубикон» — видео",
      "en": "\"Heavy casualties\": Ukrainian drones strike Russian Rubicon base for third time – video"
    },
    "domain": "yahoo.com",
    "url": "https://www.yahoo.com/news/world/articles/heavy-casualties-ukrainian-drones-strike-161400141.html",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "africanews-12-06-2",
    "title": {
      "ru": "Атаки дронов перегрузили больницу на фоне обострения боёв на востоке ДР Конго",
      "en": "Drone attacks overwhelm hospital as fighting intensifies in eastern DR Congo"
    },
    "domain": "africanews.com",
    "url": "http://www.africanews.com/2026/12/03/drone-attacks-overwhelm-hospital-as-fighting-intensifies-in-eastern-dr-congo/",
    "publication_date": "2026-12-04",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scmp-12-06-11",
    "title": {
      "ru": "Рост внутри страны или зарубежная доходность? Индонезийский Danantara гонится за обоими",
      "en": "Local growth or foreign yields? Indonesia’s Danantara chases both"
    },
    "domain": "scmp.com",
    "url": "https://www.scmp.com/week-asia/economics/article/3376829/local-growth-or-foreign-yields-indonesias-danantara-chases-both",
    "publication_date": "2026-12-06",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-33",
    "title": {
      "ru": "Ключевые индикаторы мировых сырьевых, фондовых и валютных рынков (05.12.2026)",
      "en": "Key indicators of world commodity, stock, and currency markets (05.12.2026)"
    },
    "domain": "report.az",
    "url": "https://report.az/en/finance/key-indicators-of-world-commodity-stock-and-currency-markets-05-12-2026",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "report-12-06-35",
    "title": {
      "ru": "Германия обратилась к резервным электростанциям из-за падения выработки ветра и солнца",
      "en": "Germany turns to reserve power plants as wind and solar output falls"
    },
    "domain": "report.az",
    "url": "https://report.az/en/other-countries/germany-turns-to-reserve-power-plants-as-wind-and-solar-output-falls",
    "publication_date": "2026-12-05",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "thediplomat-12-06-3",
    "title": {
      "ru": "Узбекистан принял первый самостоятельный закон о мобилизации",
      "en": "Uzbekistan Passes Its First Standalone Mobilization Law"
    },
    "domain": "thediplomat.com",
    "url": "https://thediplomat.com/2026/11/uzbekistan-passes-its-first-standalone-mobilization-law/",
    "publication_date": "2026-11-30",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "restofworld-12-06-1",
    "title": {
      "ru": "Миф о спутниковой сети, устойчивой к отключениям",
      "en": "The myth of the shutdown-proof satellite network"
    },
    "domain": "restofworld.org",
    "url": "https://restofworld.org/2026/satellite-internet-starlink-shutdown/",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hromadske-12-06-1",
    "title": {
      "ru": "Британия в новом пакете санкций нацелилась на разработчиков российского конкурента Starlink",
      "en": "UK targets developers of Russia’s Starlink rival in new sanctions package"
    },
    "domain": "hromadske.ua",
    "url": "https://hromadske.ua/en/heopolityka/275373-uk-targets-developers-of-russias-starlink-rival-in-new-sanctions-package",
    "publication_date": "2026-12-02",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "civil-12-06-4",
    "title": {
      "ru": "Ещё четверых осуждённых за проевропейские протесты освободили после двухлетнего заключения",
      "en": "Four More Jailed Over Pro-EU Protests Released After Serving Two-Year Prison Sentences"
    },
    "domain": "civil.ge",
    "url": "https://civil.ge/archives/762752",
    "publication_date": "2026-12-03",
    "accessed_date": "2026-12-06",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  }
];
  s.countries = {
  "total": 152,
  "published": 32,
  "rows": {
    "AZ": {
      "index": 60.3,
      "delta": -4.1,
      "background": false,
      "region": "south-caucasus",
      "signals": 2,
      "name": {
        "ru": "Азербайджан",
        "en": "Azerbaijan"
      }
    },
    "CD": {
      "index": 60.6,
      "delta": -2.9,
      "background": false,
      "region": "africa",
      "signals": 1,
      "name": {
        "ru": "ДР Конго",
        "en": "Democratic Republic of the Congo"
      }
    },
    "CN": {
      "index": 61.1,
      "delta": -2.8,
      "background": false,
      "region": "east-asia",
      "signals": 3,
      "name": {
        "ru": "Китай",
        "en": "China"
      }
    },
    "DE": {
      "index": 60.6,
      "delta": -3.6,
      "background": false,
      "region": "eu-north-europe",
      "signals": 1,
      "name": {
        "ru": "Германия",
        "en": "Germany"
      }
    },
    "EG": {
      "index": 60.6,
      "delta": -4.1,
      "background": false,
      "region": "africa",
      "signals": 1,
      "name": {
        "ru": "Египет",
        "en": "Egypt"
      }
    },
    "FR": {
      "index": 60.3,
      "delta": -4.8,
      "background": false,
      "region": "eu-north-europe",
      "signals": 1,
      "name": {
        "ru": "Франция",
        "en": "France"
      }
    },
    "GB": {
      "index": 60.7,
      "delta": -5.2,
      "background": false,
      "region": "eu-north-europe",
      "signals": 1,
      "name": {
        "ru": "Великобритания",
        "en": "United Kingdom"
      }
    },
    "GE": {
      "index": 59.8,
      "delta": -4.7,
      "background": false,
      "region": "south-caucasus",
      "signals": 4,
      "name": {
        "ru": "Грузия",
        "en": "Georgia"
      }
    },
    "ID": {
      "index": 60.7,
      "delta": -3.5,
      "background": true,
      "region": "east-asia",
      "signals": 0,
      "name": {
        "ru": "Индонезия",
        "en": "Indonesia"
      }
    },
    "IL": {
      "index": 61.1,
      "delta": -3.1,
      "background": false,
      "region": "middle-east",
      "signals": 5,
      "name": {
        "ru": "Израиль",
        "en": "Israel"
      }
    },
    "IN": {
      "index": 60.3,
      "delta": -3.7,
      "background": false,
      "region": "south-asia",
      "signals": 2,
      "name": {
        "ru": "Индия",
        "en": "India"
      }
    },
    "IR": {
      "index": 62.4,
      "delta": -1.9,
      "background": false,
      "region": "middle-east",
      "signals": 7,
      "name": {
        "ru": "Иран",
        "en": "Iran"
      }
    },
    "JP": {
      "index": 60.7,
      "delta": -3.7,
      "background": false,
      "region": "east-asia",
      "signals": 1,
      "name": {
        "ru": "Япония",
        "en": "Japan"
      }
    },
    "KP": {
      "index": 60.9,
      "delta": -2.4,
      "background": false,
      "region": "east-asia",
      "signals": 2,
      "name": {
        "ru": "КНДР",
        "en": "North Korea"
      }
    },
    "KR": {
      "index": 60.9,
      "delta": -3.7,
      "background": false,
      "region": "east-asia",
      "signals": 2,
      "name": {
        "ru": "Республика Корея",
        "en": "South Korea"
      }
    },
    "KZ": {
      "index": 60.3,
      "delta": -4.8,
      "background": false,
      "region": "central-asia",
      "signals": 1,
      "name": {
        "ru": "Казахстан",
        "en": "Kazakhstan"
      }
    },
    "LB": {
      "index": 61,
      "delta": -4,
      "background": false,
      "region": "middle-east",
      "signals": 3,
      "name": {
        "ru": "Ливан",
        "en": "Lebanon"
      }
    },
    "LT": {
      "index": 60.3,
      "delta": -4.8,
      "background": false,
      "region": "baltic",
      "signals": 3,
      "name": {
        "ru": "Литва",
        "en": "Lithuania"
      }
    },
    "PK": {
      "index": 60,
      "delta": -4.4,
      "background": false,
      "region": "south-asia",
      "signals": 4,
      "name": {
        "ru": "Пакистан",
        "en": "Pakistan"
      }
    },
    "PL": {
      "index": 60.5,
      "delta": -7.1,
      "background": false,
      "region": "eu-north-europe",
      "signals": 2,
      "name": {
        "ru": "Польша",
        "en": "Poland"
      }
    },
    "PS": {
      "index": 61.1,
      "delta": -3.5,
      "background": false,
      "region": "middle-east",
      "signals": 2,
      "name": {
        "ru": "Палестина",
        "en": "Palestinian Territory"
      }
    },
    "PT": {
      "index": 60.7,
      "delta": -6.9,
      "background": false,
      "region": "eu-north-europe",
      "signals": 1,
      "name": {
        "ru": "Португалия",
        "en": "Portugal"
      }
    },
    "QA": {
      "index": 60.5,
      "delta": -4.5,
      "background": false,
      "region": "middle-east",
      "signals": 3,
      "name": {
        "ru": "Катар",
        "en": "Qatar"
      }
    },
    "RS": {
      "index": 60.7,
      "delta": -4.1,
      "background": false,
      "region": "balkans",
      "signals": 1,
      "name": {
        "ru": "Сербия",
        "en": "Serbia"
      }
    },
    "RU": {
      "index": 59.4,
      "delta": -5.3,
      "background": false,
      "region": "russia-belarus",
      "signals": 14,
      "name": {
        "ru": "Россия",
        "en": "Russia"
      }
    },
    "SA": {
      "index": 60.6,
      "delta": -4.1,
      "background": false,
      "region": "middle-east",
      "signals": 4,
      "name": {
        "ru": "Саудовская Аравия",
        "en": "Saudi Arabia"
      }
    },
    "SD": {
      "index": 61.6,
      "delta": -3.1,
      "background": false,
      "region": "africa",
      "signals": 5,
      "name": {
        "ru": "Судан",
        "en": "Sudan"
      }
    },
    "TR": {
      "index": 60.6,
      "delta": -3.9,
      "background": false,
      "region": "middle-east",
      "signals": 1,
      "name": {
        "ru": "Турция",
        "en": "Turkey"
      }
    },
    "TW": {
      "index": 60.6,
      "delta": -3.3,
      "background": false,
      "region": "east-asia",
      "signals": 1,
      "name": {
        "ru": "Тайвань",
        "en": "Taiwan"
      }
    },
    "UA": {
      "index": 60.3,
      "delta": -5.9,
      "background": false,
      "region": "ukraine-moldova",
      "signals": 12,
      "name": {
        "ru": "Украина",
        "en": "Ukraine"
      }
    },
    "US": {
      "index": 60.7,
      "delta": -4.3,
      "background": false,
      "region": "north-america",
      "signals": 3,
      "name": {
        "ru": "США",
        "en": "United States"
      }
    },
    "UZ": {
      "index": 60.7,
      "delta": -4.4,
      "background": false,
      "region": "central-asia",
      "signals": 1,
      "name": {
        "ru": "Узбекистан",
        "en": "Uzbekistan"
      }
    },
    "YE": {
      "index": 60.5,
      "delta": -4.2,
      "background": false,
      "region": "middle-east",
      "signals": 3,
      "name": {
        "ru": "Йемен",
        "en": "Yemen"
      }
    }
  }
};
  s.regions["russia-belarus"].signals = 15;
  s.regions["ukraine-moldova"].signals = 12;
  s.regions["baltic"].signals = 3;
  s.regions["balkans"].signals = 3;
  s.regions["eu-north-europe"].signals = 11;
  s.regions["south-caucasus"].signals = 5;
  s.regions["central-asia"].signals = 2;
  s.regions["east-asia"].signals = 5;
  s.regions["middle-east"].signals = 15;
  s.regions["north-america"].signals = 3;
  s.regions["south-asia"].signals = 6;
  s.regions["africa"].signals = 7;
})();
