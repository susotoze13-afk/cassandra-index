window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-13"] = window.CI_DATA.snapshots["2026-12-13"] || {};
  s.global = {
  "index": 56,
  "delta": -5
};
  s.published = "2026-12-13";
  s.through = "2026-12-13";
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
  "value": 36,
  "signalingSubgroups": 8
};
  s.coverageCriteria = {
  "covered": 46,
  "total": 46,
  "uncovered": []
};
  s.recalc = {
  "at": "2026-12-13T13:20:11.305Z",
  "reason": "Еженедельный пересчёт",
  "previous": 56,
  "methodologyBefore": "4.0",
  "methodologyAfter": "4.0",
  "approvedBy": "Editor-in-Chief"
};
  s.regions = {
  "russia-belarus": {
    "index": 57.4,
    "delta": -1.8,
    "status": "danger",
    "background": false,
    "signals": 10
  },
  "ukraine-moldova": {
    "index": 56.9,
    "delta": -3.4,
    "status": "danger",
    "background": false,
    "signals": 11
  },
  "baltic": {
    "index": 56.4,
    "delta": -3.9,
    "status": "danger",
    "background": false,
    "signals": 7
  },
  "balkans": {
    "index": 56.2,
    "delta": -4.7,
    "status": "danger",
    "background": false,
    "signals": 4
  },
  "eu-north-europe": {
    "index": 57,
    "delta": -3.5,
    "status": "danger",
    "background": false,
    "signals": 9
  },
  "south-caucasus": {
    "index": 55,
    "delta": -4.7,
    "status": "danger",
    "background": false,
    "signals": 4
  },
  "central-asia": {
    "index": 55,
    "delta": -5.5,
    "status": "danger",
    "background": false,
    "signals": 2
  },
  "east-asia": {
    "index": 57.1,
    "delta": -4.2,
    "status": "danger",
    "background": false,
    "signals": 12
  },
  "middle-east": {
    "index": 56.1,
    "delta": -6.5,
    "status": "danger",
    "background": false,
    "signals": 19
  },
  "north-america": {
    "index": 55.9,
    "delta": -4.9,
    "status": "danger",
    "background": false,
    "signals": 19
  },
  "south-asia": {
    "index": 55,
    "delta": -6.3,
    "status": "danger",
    "background": false,
    "signals": 6
  },
  "africa": {
    "index": 56.7,
    "delta": -4.5,
    "status": "danger",
    "background": false,
    "signals": 4
  }
};
  s.regions["russia-belarus"] = {
  "index": 57.4,
  "delta": -1.8,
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  "index": 56.9,
  "delta": -3.4,
  "status": "danger",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  "index": 56.4,
  "delta": -3.9,
  "status": "danger",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  "index": 56.2,
  "delta": -4.7,
  "status": "danger",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  "index": 57,
  "delta": -3.5,
  "status": "danger",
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
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  "index": 55,
  "delta": -4.7,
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
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  "index": 55,
  "delta": -5.5,
  "status": "danger",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  "index": 57.1,
  "delta": -4.2,
  "status": "danger",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  "index": 56.1,
  "delta": -6.5,
  "status": "danger",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-13",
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
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-13",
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
  "index": 55.9,
  "delta": -4.9,
  "status": "danger",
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
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "url": "https://www.republicworld.com/global-news/iran-has-been-militarily-destroyed-pete-hegseth-says-us-operations-will-ensure-tehran-never-gets-nuclear-weapons-2026-12-13-142632",
          "publication_date": "2026-12-05",
          "accessed_date": "2026-12-13",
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
          "publication_date": "2026-12-13",
          "accessed_date": "2026-12-13",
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
  "index": 55,
  "delta": -6.3,
  "status": "danger",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  "index": 56.7,
  "delta": -4.5,
  "status": "danger",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
          "accessed_date": "2026-12-13",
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
  },
  {
    "date": "2026-12-13",
    "value": 56,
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
        "accessed_date": "2026-12-13",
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
    "id": "wwwaljazeeraco-1213-1",
    "title": {
      "ru": "Iran war updates: US unveils new sanctions on Iran",
      "en": "Iran war updates: US unveils new sanctions on Iran"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/liveblog/2026/12/8/iran-war-live-tehran-wants-real-peace-deal-missile-downed-over-riyadh",
    "publication_date": "2026-12-08",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwweurasiarevi-1213-2",
    "title": {
      "ru": "France’s UN Ambassador Says Iran Has No Right To Control Hormuz, Backs Efforts For Just Peace In Ukraine",
      "en": "France’s UN Ambassador Says Iran Has No Right To Control Hormuz, Backs Efforts For Just Peace In Ukraine"
    },
    "domain": "eurasiareview.com",
    "url": "https://www.eurasiareview.com/12122026-frances-un-ambassador-says-iran-has-no-right-to-control-hormuz-backs-efforts-for-just-peace-in-ukraine/",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "englishahramor-1213-3",
    "title": {
      "ru": "Iran links Hormuz reopening to US steps, insists war deal include Lebanon",
      "en": "Iran links Hormuz reopening to US steps, insists war deal include Lebanon"
    },
    "domain": "english.ahram.org.eg",
    "url": "https://english.ahram.org.eg/News/585333.aspx",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwyahoocom-1213-4",
    "title": {
      "ru": "Iran’s 24-month Hormuz ban on ships visiting Israeli ports: What we know",
      "en": "Iran’s 24-month Hormuz ban on ships visiting Israeli ports: What we know"
    },
    "domain": "yahoo.com",
    "url": "https://www.yahoo.com/news/world/articles/iran-24-month-hormuz-ban-110538644.html",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwwargov-1213-5",
    "title": {
      "ru": "Readout of December 2026 U.S.-China Defense Policy Coordination Talks",
      "en": "Readout of December 2026 U.S.-China Defense Policy Coordination Talks"
    },
    "domain": "war.gov",
    "url": "https://www.war.gov/News/Releases/Release/Article/4674361/readout-of-december-2026-us-china-defense-policy-coordination-talks/",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwyahoocom-1213-6",
    "title": {
      "ru": "Would Russia overrun the Baltic states in days? Two war games give opposite answers",
      "en": "Would Russia overrun the Baltic states in days? Two war games give opposite answers"
    },
    "domain": "yahoo.com",
    "url": "https://www.yahoo.com/news/world/articles/russia-overrun-baltic-states-days-070613095.html",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwkyivpostcom-1213-7",
    "title": {
      "ru": "NATO Simulates Europe-Wide Cyberattack in Largest-Ever Digital Defense Drills",
      "en": "NATO Simulates Europe-Wide Cyberattack in Largest-Ever Digital Defense Drills"
    },
    "domain": "kyivpost.com",
    "url": "https://www.kyivpost.com/post/92244",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "reportaz-1213-8",
    "title": {
      "ru": "Pashinyan: Azerbaijan-Armenia peace opens new chapter in South Caucasus",
      "en": "Pashinyan: Azerbaijan-Armenia peace opens new chapter in South Caucasus"
    },
    "domain": "report.az",
    "url": "https://report.az/en/region/pashinyan-azerbaijan-armenia-peace-opens-new-chapter-in-south-caucasus",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwwebtech360c-1213-115",
    "title": {
      "ru": "U.S.–Canada Military Exercises: What Officials Say About Reported Exclusions | Dec. 9, 2026",
      "en": "U.S.–Canada Military Exercises: What Officials Say About Reported Exclusions | Dec. 9, 2026"
    },
    "domain": "webtech360.com",
    "url": "https://www.webtech360.com/detail/u-s-canada-military-exercise-exclusion-what-it-en-trend-hp2-99929629.html",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwaerotimeaer-1213-9",
    "title": {
      "ru": "Ukraine reports sixfold rise in interceptions of Russia’s Kh-101 missiles",
      "en": "Ukraine reports sixfold rise in interceptions of Russia’s Kh-101 missiles"
    },
    "domain": "aerotime.aero",
    "url": "https://www.aerotime.aero/articles/ukraine-russia-kh101-cruise-missile-interceptions-november",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "uanews-1213-10",
    "title": {
      "ru": "Russia has begun attacking Ukraine with an upgraded Geran jet-powered drone-missile",
      "en": "Russia has begun attacking Ukraine with an upgraded Geran jet-powered drone-missile"
    },
    "domain": "ua.news",
    "url": "https://ua.news/en/war-vs-rf/rf-pochala-atakuvati-ukrayinu-onovlenim-reaktivnim-dronom-raketoiu-geran",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "englishnvua-1213-11",
    "title": {
      "ru": "Russia aims to launch 200 jet-powered attack drones daily — HUR",
      "en": "Russia aims to launch 200 jet-powered attack drones daily — HUR"
    },
    "domain": "english.nv.ua",
    "url": "https://english.nv.ua/russian-war/russia-aims-to-use-at-least-200-jet-powered-drones-a-day-ukraine-s-hur-says-50667321.html",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "englishahramor-1213-12",
    "title": {
      "ru": "Who holds the nuclear powers accountable?",
      "en": "Who holds the nuclear powers accountable?"
    },
    "domain": "english.ahram.org.eg",
    "url": "https://english.ahram.org.eg/News/585111.aspx",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1213-126",
    "title": {
      "ru": "Iran war live: Tehran says air defences rebuilt; fighting rages in Yemen",
      "en": "Iran war live: Tehran says air defences rebuilt; fighting rages in Yemen"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/liveblog/2026/12/13/iran-war-live-tehran-says-air-defences-rebuilt-israel-kills-9-in-gaza?traffic_source=rss",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwlemondefr-1213-13",
    "title": {
      "ru": "War in Ukraine: In Zaporizhzhia, 'we realize just how much the Russians want to destroy us'",
      "en": "War in Ukraine: In Zaporizhzhia, 'we realize just how much the Russians want to destroy us'"
    },
    "domain": "lemonde.fr",
    "url": "https://www.lemonde.fr/en/international/article/2026/12/12/war-in-ukraine-in-zaporizhzhia-we-realize-just-how-much-the-russians-want-to-destroy-us_6802039_4.html",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwmercurynews-1213-14",
    "title": {
      "ru": "4 dead after Gaza buildings partially collapse, and more Mideast news",
      "en": "4 dead after Gaza buildings partially collapse, and more Mideast news"
    },
    "domain": "mercurynews.com",
    "url": "https://www.mercurynews.com/2026/12/10/gaza-building-collapse-mideast-news/",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "eadailycom-1213-15",
    "title": {
      "ru": "The threat of a major war in Africa — Ethiopia, Sudan and Egypt are under attack",
      "en": "The threat of a major war in Africa — Ethiopia, Sudan and Egypt are under attack"
    },
    "domain": "eadaily.com",
    "url": "https://eadaily.com/en/news/2026/12/09/the-threat-of-a-major-war-in-africa-ethiopia-sudan-and-egypt-are-under-attack",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "allafricacom-1213-16",
    "title": {
      "ru": "Sudan Takes RSF Buildup Allegations in Ethiopia to UN, Warns of Wider Regional Conflict",
      "en": "Sudan Takes RSF Buildup Allegations in Ethiopia to UN, Warns of Wider Regional Conflict"
    },
    "domain": "allafrica.com",
    "url": "https://allafrica.com/stories/202612100306.html",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "sudantribuneco-1213-17",
    "title": {
      "ru": "Sudan welcomes two-month sanctions extension, criticizes weak enforcement",
      "en": "Sudan welcomes two-month sanctions extension, criticizes weak enforcement"
    },
    "domain": "sudantribune.com",
    "url": "https://sudantribune.com/article/322261",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "financeyahooco-1213-18",
    "title": {
      "ru": "Two Six Technologies’ Sentr Supports Disinformation Defense at NATO AI Exercise",
      "en": "Two Six Technologies’ Sentr Supports Disinformation Defense at NATO AI Exercise"
    },
    "domain": "finance.yahoo.com",
    "url": "https://finance.yahoo.com/technology/ai/articles/two-six-technologies-sentr-supports-133000893.html",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-128",
    "title": {
      "ru": "Ukraine: WHO delivers trauma kits amid spike in casualties",
      "en": "Ukraine: WHO delivers trauma kits amid spike in casualties"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168984",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwaerotimeaer-1213-19",
    "title": {
      "ru": "North Korea fires ballistic missiles for second consecutive day",
      "en": "North Korea fires ballistic missiles for second consecutive day"
    },
    "domain": "aerotime.aero",
    "url": "https://www.aerotime.aero/articles/north-korea-ballistic-missile-launches-december-2026",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwusnewscom-1213-20",
    "title": {
      "ru": "North Korea Fires Ballistic Missiles Into Sea for Second Straight Day",
      "en": "North Korea Fires Ballistic Missiles Into Sea for Second Straight Day"
    },
    "domain": "usnews.com",
    "url": "https://www.usnews.com/news/world/articles/2026-12-10/north-korea-fires-ballistic-missiles-into-sea-for-second-straight-day",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwmalaymailco-1213-21",
    "title": {
      "ru": "N. Korea to designate Japan’s long-range weapons sites as ‘major targets’",
      "en": "N. Korea to designate Japan’s long-range weapons sites as ‘major targets’"
    },
    "domain": "malaymail.com",
    "url": "https://www.malaymail.com/news/world/2026/12/13/n-korea-to-designate-japans-long-range-weapons-sites-as-major-targets/247033",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwupicom-1213-22",
    "title": {
      "ru": "North Korea fires multiple short-range ballistic missiles",
      "en": "North Korea fires multiple short-range ballistic missiles"
    },
    "domain": "upi.com",
    "url": "https://www.upi.com/Top_News/World-News/2026/12/09/North-Korea-fires-ballistic-missiles-JCS-East-Sea-Japan/3161796804661/",
    "publication_date": "2026-12-08",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "englishnewscn-1213-23",
    "title": {
      "ru": "IAEA to assess damage at key substations after Zaporizhzhia nuclear plant outage",
      "en": "IAEA to assess damage at key substations after Zaporizhzhia nuclear plant outage"
    },
    "domain": "english.news.cn",
    "url": "https://english.news.cn/20261212/1c9fc3e8801745d19cf6dee990819c04/c.html",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-138",
    "title": {
      "ru": "Saudi-led coalition says Houthi drone intercepted over Riyadh",
      "en": "Saudi-led coalition says Houthi drone intercepted over Riyadh"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/middle-east/saudi-led-coalition-says-houthi-drone-intercepted-over-riyadh/4157161",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwgulftimesco-1213-24",
    "title": {
      "ru": "Israel’s new leader offers Trump openings on Gaza, Iran diplomacy",
      "en": "Israel’s new leader offers Trump openings on Gaza, Iran diplomacy"
    },
    "domain": "gulf-times.com",
    "url": "https://www.gulf-times.com/article/740129/opinion/israels-new-leader-offers-trump-openings-on-gaza-iran-diplomacy",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwaolcom-1213-25",
    "title": {
      "ru": "Analysis-Israel's new leader offers Trump openings on Gaza, Iran diplomacy",
      "en": "Analysis-Israel's new leader offers Trump openings on Gaza, Iran diplomacy"
    },
    "domain": "aol.com",
    "url": "https://www.aol.com/articles/analysis-israels-leader-offers-trump-224629000.html",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "canewsyahoocom-1213-26",
    "title": {
      "ru": "Iran reaffirms nuclear red lines amid calls for diplomacy",
      "en": "Iran reaffirms nuclear red lines amid calls for diplomacy"
    },
    "domain": "ca.news.yahoo.com",
    "url": "https://ca.news.yahoo.com/iran-reaffirms-nuclear-red-lines-143338969.html",
    "publication_date": "2026-12-08",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "coinpapercom-1213-27",
    "title": {
      "ru": "Oil Price Forecast 2027: Could Crude Oil Hit New 2026 Lows Before Christmas?",
      "en": "Oil Price Forecast 2027: Could Crude Oil Hit New 2026 Lows Before Christmas?"
    },
    "domain": "coinpaper.com",
    "url": "https://coinpaper.com/40265/oil-price-forecast-2027-could-crude-oil-hit-new-2026-lows-before-christmas",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-145",
    "title": {
      "ru": "Draft US initiative proposes international effort to disarm Hezbollah, support Lebanon: Report",
      "en": "Draft US initiative proposes international effort to disarm Hezbollah, support Lebanon: Report"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/middle-east/draft-us-initiative-proposes-international-effort-to-disarm-hezbollah-support-lebanon-report/4157151",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "manaramagazine-1213-28",
    "title": {
      "ru": "The Growing Debate over Iran’s Withdrawal from the NPT",
      "en": "The Growing Debate over Iran’s Withdrawal from the NPT"
    },
    "domain": "manaramagazine.org",
    "url": "https://manaramagazine.org/2026/12/debate-irans-withdrawal-from-the-npt/",
    "publication_date": "2026-12-08",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "faktibg-1213-29",
    "title": {
      "ru": "North Korea once again rejects abandoning nuclear weapons",
      "en": "North Korea once again rejects abandoning nuclear weapons"
    },
    "domain": "fakti.bg",
    "url": "https://fakti.bg/en/world/1109827-north-korea-once-again-rejects-abandoning-nuclear-weapons",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "enwebangahir-1213-30",
    "title": {
      "ru": "IAEA Chief Warns Nuclear Arms Control Framework Nears Collapse Amidst Tripartite Summit",
      "en": "IAEA Chief Warns Nuclear Arms Control Framework Nears Collapse Amidst Tripartite Summit"
    },
    "domain": "en.webangah.ir",
    "url": "https://en.webangah.ir/2026-12-12/news=411330/",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "financeyahooco-1213-31",
    "title": {
      "ru": "Fuel costs and conflict weigh on Myanmar as World Bank cuts growth forecast",
      "en": "Fuel costs and conflict weigh on Myanmar as World Bank cuts growth forecast"
    },
    "domain": "finance.yahoo.com",
    "url": "https://finance.yahoo.com/economy/articles/fuel-costs-conflict-weigh-myanmar-033449779.html",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwajupresscom-1213-32",
    "title": {
      "ru": "North Korea's nuclear arsenal close to 100: IAEA chief",
      "en": "North Korea's nuclear arsenal close to 100: IAEA chief"
    },
    "domain": "ajupress.com",
    "url": "https://www.ajupress.com/view/20261211092907054",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwibtimessg-1213-33",
    "title": {
      "ru": "Could Saudi Arabia Build a Nuclear Bomb? Trump's Deal Clears Key Senate Hurdle",
      "en": "Could Saudi Arabia Build a Nuclear Bomb? Trump's Deal Clears Key Senate Hurdle"
    },
    "domain": "ibtimes.sg",
    "url": "https://www.ibtimes.sg/could-saudi-arabia-build-nuclear-bomb-trumps-deal-clears-key-senate-hurdle-97291",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "qazinformcom-1213-34",
    "title": {
      "ru": "Foreign media on Kazakhstan: Kazakhstan backs civilian protection declaration in Jordan; construction of 1st nuclear plant to begin in summe",
      "en": "Foreign media on Kazakhstan: Kazakhstan backs civilian protection declaration in Jordan; construction of 1st nuclear plant to begin in summe"
    },
    "domain": "qazinform.com",
    "url": "https://qazinform.com/news/foreign-media-on-kazakhstan-kazakhstan-backs-civilian-protection-declaration-in-jordan-construction-of-1st-nuclear-plant-to-begin-in-summer-2027-386998",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwnewcivileng-1213-35",
    "title": {
      "ru": "Nuclear ban treaty declaration condemns attacks on nuclear power plants",
      "en": "Nuclear ban treaty declaration condemns attacks on nuclear power plants"
    },
    "domain": "newcivilengineer.com",
    "url": "https://www.newcivilengineer.com/latest/nuclear-ban-treaty-declaration-condemns-attacks-on-nuclear-power-plants-07-12-2026/",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwworldnuclea-1213-36",
    "title": {
      "ru": "Zaporizhzhia's external power supply restored",
      "en": "Zaporizhzhia's external power supply restored"
    },
    "domain": "world-nuclear-news.org",
    "url": "https://www.world-nuclear-news.org/articles/zaporizhzhias-external-power-supply-restored",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "uanews-1213-37",
    "title": {
      "ru": "Another blackout occurred at the Zaporizhzhia Nuclear Power Plant",
      "en": "Another blackout occurred at the Zaporizhzhia Nuclear Power Plant"
    },
    "domain": "ua.news",
    "url": "https://ua.news/en/ukraine/na-zaporizkii-aes-znovu-stavsia-blekaut-1",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-127",
    "title": {
      "ru": "Civilian harm in Ukraine at highest level since early 2022, new report finds",
      "en": "Civilian harm in Ukraine at highest level since early 2022, new report finds"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168969",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwforbescom-1213-39",
    "title": {
      "ru": "Friday, December 11. Russia’s War On Ukraine: News And Information From Ukraine",
      "en": "Friday, December 11. Russia’s War On Ukraine: News And Information From Ukraine"
    },
    "domain": "forbes.com",
    "url": "https://www.forbes.com/sites/katyasoldak/2026/12/11/friday-december-11-russias-war-on-ukraine-news-and-information-from-ukraine/",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwforbescom-1213-40",
    "title": {
      "ru": "Russia-Ukraine War Persists Despite Nearly Two Years Of U.S.-Led Talks",
      "en": "Russia-Ukraine War Persists Despite Nearly Two Years Of U.S.-Led Talks"
    },
    "domain": "forbes.com",
    "url": "https://www.forbes.com/sites/marktemnycky/2026/12/12/russia-ukraine-war-persists-despite-nearly-two-years-of-us-led-talks/",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwaljazeeraco-1213-41",
    "title": {
      "ru": "Putin claims Ukraine conquests as CIA chief says ‘Russia’s not doing well’",
      "en": "Putin claims Ukraine conquests as CIA chief says ‘Russia’s not doing well’"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/11/putin-claims-ukraine-conquests-as-cia-chief-says-russias-not-doing-well",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "oilpricecom-1213-129",
    "title": {
      "ru": "Iran’s Oil Trade Faces a Fresh Wave of U.S. Sanctions",
      "en": "Iran’s Oil Trade Faces a Fresh Wave of U.S. Sanctions"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Energy/Crude-Oil/Irans-Oil-Trade-Faces-a-Fresh-Wave-of-US-Sanctions.html",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwwhmicom-1213-42",
    "title": {
      "ru": "Inside Israel’s diplomatic reset: Eisenkot government looks to rebuild US ties, reshape Middle East alliances",
      "en": "Inside Israel’s diplomatic reset: Eisenkot government looks to rebuild US ties, reshape Middle East alliances"
    },
    "domain": "whmi.com",
    "url": "https://www.whmi.com/news/fox/inside-israels-diplomatic-reset-eisenkot-government-looks-rebuild-us-ties-reshape-middle-east-alliances",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "apnewscom-1213-43",
    "title": {
      "ru": "Trump invites Israel’s Eisenkot to the White House as both sides seek to mend ties",
      "en": "Trump invites Israel’s Eisenkot to the White House as both sides seek to mend ties"
    },
    "domain": "apnews.com",
    "url": "https://apnews.com/article/eisenkot-knesset-israel-netanyahu-gaza-iran-hamas-98f50807e9e2bd59c347516d4854ce88",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwibtimessg-1213-44",
    "title": {
      "ru": "Netanyahu Ousted: What Israel's New Prime Minister Gadi Eisenkot Could Change in the Middle East",
      "en": "Netanyahu Ousted: What Israel's New Prime Minister Gadi Eisenkot Could Change in the Middle East"
    },
    "domain": "ibtimes.sg",
    "url": "https://www.ibtimes.sg/netanyahu-ousted-what-israels-new-prime-minister-gadi-eisenkot-could-change-middle-east-97383",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1213-130",
    "title": {
      "ru": "Protests in Israel as Netanyahu rallies supporters against Eisenkot",
      "en": "Protests in Israel as Netanyahu rallies supporters against Eisenkot"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/12/13/protests-in-israel-as-netanyahu-rallies-supporters-against-eisenkot?traffic_source=rss",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwtwzcom-1213-45",
    "title": {
      "ru": "China’s Confidence It Can Take Taiwan Is Growing, Top U.S. Commander In The Pacific Warns",
      "en": "China’s Confidence It Can Take Taiwan Is Growing, Top U.S. Commander In The Pacific Warns"
    },
    "domain": "twz.com",
    "url": "https://www.twz.com/news-features/chinas-confidence-it-can-take-taiwan-is-growing-top-u-s-commander-in-the-pacific-warns",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwoneindiacom-1213-46",
    "title": {
      "ru": "North Korea's Back-To-Back Missile Tests Raise Tensions, Japan Warns Ships After Fresh Launch",
      "en": "North Korea's Back-To-Back Missile Tests Raise Tensions, Japan Warns Ships After Fresh Launch"
    },
    "domain": "oneindia.com",
    "url": "https://www.oneindia.com/international/north-korea-back-to-back-missile-tests-raise-tensions-japan-warns-ships-after-fresh-launch-8284997.html",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwradiotamazu-1213-47",
    "title": {
      "ru": "US warns foreign backing fuels Sudan conflict",
      "en": "US warns foreign backing fuels Sudan conflict"
    },
    "domain": "radiotamazuj.org",
    "url": "https://www.radiotamazuj.org/en/news/article/us-warns-foreign-backing-fuels-sudan-conflict",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-131",
    "title": {
      "ru": "UN rights chief warns of worsening conflicts, shrinking freedoms",
      "en": "UN rights chief warns of worsening conflicts, shrinking freedoms"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168967",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "scheerpostcom-1213-48",
    "title": {
      "ru": "Why Economic Sanctions are just As Ugly As War",
      "en": "Why Economic Sanctions are just As Ugly As War"
    },
    "domain": "scheerpost.com",
    "url": "https://scheerpost.com/2026/12/09/why-economic-sanctions-are-just-as-ugly-as-war/",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "apnewscom-1213-49",
    "title": {
      "ru": "Britain to give Ukraine more long-range missiles, Burnham says as Zelenskyy visits",
      "en": "Britain to give Ukraine more long-range missiles, Burnham says as Zelenskyy visits"
    },
    "domain": "apnews.com",
    "url": "https://apnews.com/article/ukraine-russia-zelenskyy-uk-hybrid-war-2f0247d2509be9571da8c6d4e2fa473c",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-132",
    "title": {
      "ru": "Security Council LIVE: Afghanistan in the spotlight",
      "en": "Security Council LIVE: Afghanistan in the spotlight"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168975",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwtrendaz-1213-50",
    "title": {
      "ru": "Trump to host leaders of Azerbaijan, Armenia, Kazakhstan and Uzbekistan on December 15",
      "en": "Trump to host leaders of Azerbaijan, Armenia, Kazakhstan and Uzbekistan on December 15"
    },
    "domain": "trend.az",
    "url": "https://www.trend.az/azerbaijan/4256980.html",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "horizonweeklyc-1213-51",
    "title": {
      "ru": "Trump to host leaders of Armenia, Azerbaijan, Kazakhstan and Uzbekistan for multilateral TRIPP signing ceremony",
      "en": "Trump to host leaders of Armenia, Azerbaijan, Kazakhstan and Uzbekistan for multilateral TRIPP signing ceremony"
    },
    "domain": "horizonweekly.ca",
    "url": "https://horizonweekly.ca/en/trump-to-host-leaders-of-armenia-azerbaijan-kazakhstan-and-uzbekistan-for-multilateral-tripp-signing-ceremony/",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "massispostcom-1213-52",
    "title": {
      "ru": "Peace Between Armenia and Azerbaijan Opens a New Chapter in South Caucasus History: Pashinyan",
      "en": "Peace Between Armenia and Azerbaijan Opens a New Chapter in South Caucasus History: Pashinyan"
    },
    "domain": "massispost.com",
    "url": "https://massispost.com/2026/12/peace-between-armenia-and-azerbaijan-opens-a-new-chapter-in-south-caucasus-history-pashinyan/",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwaljazeeraco-1213-53",
    "title": {
      "ru": "Fifth round of US-backed talks begin in Venezuela but no elections in sight",
      "en": "Fifth round of US-backed talks begin in Venezuela but no elections in sight"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/10/fifth-round-of-us-backed-talks-begin-in-venezuela-but-no-elections-in-sight",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1213-133",
    "title": {
      "ru": "Trump urges Zelenskyy to make deal to end Ukraine war",
      "en": "Trump urges Zelenskyy to make deal to end Ukraine war"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/12-12-clip-trump-zelenskyy-ukraine-war-peace-deal?traffic_source=rss",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "seenewscom-1213-54",
    "title": {
      "ru": "ANALYSIS - Anti-government protests make Albania's EU bid a three-party cause",
      "en": "ANALYSIS - Anti-government protests make Albania's EU bid a three-party cause"
    },
    "domain": "seenews.com",
    "url": "https://seenews.com/news/analysis-anti-government-protests-make-albanias-eu-bid-a-three-party-cause-1306260",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwriotimesonl-1213-55",
    "title": {
      "ru": "Brazil Unions to Protest High Interest Rates",
      "en": "Brazil Unions to Protest High Interest Rates"
    },
    "domain": "riotimesonline.com",
    "url": "https://www.riotimesonline.com/brazil-unions-protest-high-interest-rates-copom/",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "brusselssignal-1213-56",
    "title": {
      "ru": "Moldova’s defence minister resigns amid €3 million military procurement fraud probe",
      "en": "Moldova’s defence minister resigns amid €3 million military procurement fraud probe"
    },
    "domain": "brusselssignal.eu",
    "url": "https://brusselssignal.eu/2026/12/moldovas-defence-minister-resigns-amid-e3-million-military-procurement-fraud-probe/",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1213-134",
    "title": {
      "ru": "Protests in Italy call for Meloni’s resignation over high cost of living",
      "en": "Protests in Italy call for Meloni’s resignation over high cost of living"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/12/13/protests-in-italy-call-for-melonis-resignation-over-high-cost-of-living?traffic_source=rss",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwcourantcom-1213-57",
    "title": {
      "ru": "Israeli parliament set to vote on Eisenkot coalition government, and other Mideast news",
      "en": "Israeli parliament set to vote on Eisenkot coalition government, and other Mideast news"
    },
    "domain": "courant.com",
    "url": "https://www.courant.com/2026/12/10/gaza-building-collapse-mideast-news/",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwnprorg-1213-58",
    "title": {
      "ru": "In the Middle East, leaders watch what a new Israeli government could mean for them",
      "en": "In the Middle East, leaders watch what a new Israeli government could mean for them"
    },
    "domain": "npr.org",
    "url": "https://www.npr.org/2026/12/07/nx-s1-6067981/in-the-middle-east-leaders-watch-what-a-new-israeli-government-could-mean-for-them",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-135",
    "title": {
      "ru": "Canada, India conclude free trade talks to cut tariffs on over 95% of trade",
      "en": "Canada, India conclude free trade talks to cut tariffs on over 95% of trade"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/americas/canada-india-conclude-free-trade-talks-to-cut-tariffs-on-over-95-of-trade/4157155",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwstraitstime-1213-59",
    "title": {
      "ru": "North Korea says it will keep nuclear weapons ‘under any circumstances’",
      "en": "North Korea says it will keep nuclear weapons ‘under any circumstances’"
    },
    "domain": "straitstimes.com",
    "url": "https://www.straitstimes.com/asia/east-asia/north-korea-says-it-will-keep-nuclear-weapons-under-any-circumstances",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "militarnyicom-1213-60",
    "title": {
      "ru": "UK Soldiers on Russia’s Border Build NATO’s First Line of Defense",
      "en": "UK Soldiers on Russia’s Border Build NATO’s First Line of Defense"
    },
    "domain": "militarnyi.com",
    "url": "https://militarnyi.com/en/news/uk-soldiers-on-russia-s-border-build-nato-s-first-line-of-defense/",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwbaltimoresu-1213-61",
    "title": {
      "ru": "US Army reassigns missile battalion once destined for Germany to Pacific command",
      "en": "US Army reassigns missile battalion once destined for Germany to Pacific command"
    },
    "domain": "baltimoresun.com",
    "url": "https://www.baltimoresun.com/2026/12/11/us-army-reassigns-missile-battalion-once-destined-for-germany-to-pacific-command/",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-136",
    "title": {
      "ru": "Cuba declares national defense top priority amid reports of possible US military intervention",
      "en": "Cuba declares national defense top priority amid reports of possible US military intervention"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/americas/cuba-declares-national-defense-top-priority-amid-reports-of-possible-us-military-intervention/4157157",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "timecom-1213-62",
    "title": {
      "ru": "Red Sea Rising: The Houthi Challenge to Saudi Arabia, the Gulf, and Global Shipping",
      "en": "Red Sea Rising: The Houthi Challenge to Saudi Arabia, the Gulf, and Global Shipping"
    },
    "domain": "time.com",
    "url": "https://time.com/article/2026/12/12/red-sea-rising-the-houthi-challenge-to-saudi-arabia-the-gulf-and-global-shipping/",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwchemanalyst-1213-63",
    "title": {
      "ru": "New Direct India–Jeddah Shipping Services Announced Amid Rising Red Sea Port Threats",
      "en": "New Direct India–Jeddah Shipping Services Announced Amid Rising Red Sea Port Threats"
    },
    "domain": "chemanalyst.com",
    "url": "https://www.chemanalyst.com/NewsAndDeals/NewsDetails/new-direct-india-jeddah-shipping-services-announced-45897",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "theglobalfilip-1213-64",
    "title": {
      "ru": "Six Filipino crew members turn down Red Sea trip over fears of attacks",
      "en": "Six Filipino crew members turn down Red Sea trip over fears of attacks"
    },
    "domain": "theglobalfilipinomagazine.com",
    "url": "https://theglobalfilipinomagazine.com/six-filipino-crew-members-turn-down-red-sea-trip-over-fears-of-attacks/",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-137",
    "title": {
      "ru": "Houthis claim attacks on Saudi oil pipeline, Riyadh financial district, Jeddah Port",
      "en": "Houthis claim attacks on Saudi oil pipeline, Riyadh financial district, Jeddah Port"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/middle-east/houthis-claim-attacks-on-saudi-oil-pipeline-riyadh-financial-district-jeddah-port/4157143",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "eastleighvoice-1213-65",
    "title": {
      "ru": "Ethiopia reportedly seeks US, European support for Red Sea access talks with Eritrea",
      "en": "Ethiopia reportedly seeks US, European support for Red Sea access talks with Eritrea"
    },
    "domain": "eastleighvoice.co.ke",
    "url": "https://eastleighvoice.co.ke/regional/433676/ethiopia-reportedly-seeks-us-european-support-for-red-sea-access-talks-with-eritrea",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwaacomtr-1213-66",
    "title": {
      "ru": "Ethiopia seeks negotiations with Eritrea over Red Sea access, alleged diplomatic letter reveals",
      "en": "Ethiopia seeks negotiations with Eritrea over Red Sea access, alleged diplomatic letter reveals"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/africa/ethiopia-seeks-negotiations-with-eritrea-over-red-sea-access-alleged-diplomatic-letter-reveals/4154133",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwtrendaz-1213-67",
    "title": {
      "ru": "Azerbaijan's G20 invitation highlights South Caucasus' strategic importance - professor of King’s College London",
      "en": "Azerbaijan's G20 invitation highlights South Caucasus' strategic importance - professor of King’s College London"
    },
    "domain": "trend.az",
    "url": "https://www.trend.az/azerbaijan/4256946.html",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwbernamacom-1213-68",
    "title": {
      "ru": "Trump To Join Armenia, Azerbaijan, Central Asian Leaders For Peace Declaration Signing At G20 Summit",
      "en": "Trump To Join Armenia, Azerbaijan, Central Asian Leaders For Peace Declaration Signing At G20 Summit"
    },
    "domain": "bernama.com",
    "url": "https://www.bernama.com/tv/news.php?id=2647425",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwweurasiarevi-1213-69",
    "title": {
      "ru": "G20 Summit In Miami Offers Spotlight For South Caucasus, Central Asia – Analysis",
      "en": "G20 Summit In Miami Offers Spotlight For South Caucasus, Central Asia – Analysis"
    },
    "domain": "eurasiareview.com",
    "url": "https://www.eurasiareview.com/13122026-g20-summit-in-miami-offers-spotlight-for-south-caucasus-central-asia-analysis/",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-139",
    "title": {
      "ru": "US vice president declares ‘era of globalism is over,’ urges firms to prioritize American workers",
      "en": "US vice president declares ‘era of globalism is over,’ urges firms to prioritize American workers"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/americas/us-vice-president-declares-era-of-globalism-is-over-urges-firms-to-prioritize-american-workers/4157148",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwweuropesaysc-1213-70",
    "title": {
      "ru": "Crude Oil Prices Fall Globally, 12 Dec 2026 — CMB News",
      "en": "Crude Oil Prices Fall Globally, 12 Dec 2026 — CMB News"
    },
    "domain": "europesays.com",
    "url": "https://www.europesays.com/3437483/",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwwebtech360c-1213-72",
    "title": {
      "ru": "Why WTI crude oil is down today — December 11, 2026: causes and next-session outlook",
      "en": "Why WTI crude oil is down today — December 11, 2026: causes and next-session outlook"
    },
    "domain": "webtech360.com",
    "url": "https://www.webtech360.com/detail/why-wti-crude-oil-is-down-today-december-11-2026-hp2-99931126.html",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-140",
    "title": {
      "ru": "Bringing war-torn Gaza’s historic Firas Market back to life",
      "en": "Bringing war-torn Gaza’s historic Firas Market back to life"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168987",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwinsurancebu-1213-73",
    "title": {
      "ru": "AI cyberattack could paralyse Britain in seven minutes, MoD technology chief warns",
      "en": "AI cyberattack could paralyse Britain in seven minutes, MoD technology chief warns"
    },
    "domain": "insurancebusinessmag.com",
    "url": "https://www.insurancebusinessmag.com/uk/news/cyber/ai-cyberattack-could-paralyse-britain-in-seven-minutes-mod-technology-chief-warns-600667.aspx",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwtradingview-1213-74",
    "title": {
      "ru": "In Next 60 Days AI-Related Cyberattack Could Hit Critical Infrastructure, Microsoft's Brad Smith Warns: 'We're Living on Borrowed Time,' as ",
      "en": "In Next 60 Days AI-Related Cyberattack Could Hit Critical Infrastructure, Microsoft's Brad Smith Warns: 'We're Living on Borrowed Time,' as "
    },
    "domain": "tradingview.com",
    "url": "https://www.tradingview.com/news/benzinga:4493ec0f5094b:0-in-next-60-days-ai-related-cyberattack-could-hit-critical-infrastructure-microsoft-s-brad-smith-warns-we-re-living-on-borrowed-time-as-jamie-dimon-urges-congress-to-act/",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-141",
    "title": {
      "ru": "Chinese-speaking hackers breach 81 US government servers using AI tools: Study",
      "en": "Chinese-speaking hackers breach 81 US government servers using AI tools: Study"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/americas/chinese-speaking-hackers-breach-81-us-government-servers-using-ai-tools-study/4157154",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "inspenetcom-1213-75",
    "title": {
      "ru": "Cyberattack on Changi airport exposes data of 1.7 million passengers",
      "en": "Cyberattack on Changi airport exposes data of 1.7 million passengers"
    },
    "domain": "inspenet.com",
    "url": "https://inspenet.com/en/news/changi-airport-cyberattack-exposes-data/",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwandroidauth-1213-76",
    "title": {
      "ru": "LG halts global battery production after cyberattack, suspects a wider breach",
      "en": "LG halts global battery production after cyberattack, suspects a wider breach"
    },
    "domain": "androidauthority.com",
    "url": "https://www.androidauthority.com/lg-cyberattack-3743402/",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "plusrtlde-1213-77",
    "title": {
      "ru": "Tuesday 8th December 2026. Nigeria Plateau conflict. S Africa cash shortage, logistics cyberattack. Europe drug restrictions...",
      "en": "Tuesday 8th December 2026. Nigeria Plateau conflict. S Africa cash shortage, logistics cyberattack. Europe drug restrictions..."
    },
    "domain": "plus.rtl.de",
    "url": "https://plus.rtl.de/simple-english-news-daily-p_16268/audio/tuesday-8th-december-2026-nigeria-plateau-conflict-s-africa-cash-shortage-logistics-cyberattack-europe-drug-restrictions-c_2239715",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-142",
    "title": {
      "ru": "World News in Brief: Deadly floods in Gaza, human rights under attack, famine risk in Yemen",
      "en": "World News in Brief: Deadly floods in Gaza, human rights under attack, famine risk in Yemen"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168981",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "englsmlv-1213-78",
    "title": {
      "ru": "France and Baltics team up to counter Russia's increasingly gonzo hybrid efforts",
      "en": "France and Baltics team up to counter Russia's increasingly gonzo hybrid efforts"
    },
    "domain": "eng.lsm.lv",
    "url": "https://eng.lsm.lv/article/politics/diplomacy/07.12.2026-france-and-baltics-team-up-to-counter-russias-increasingly-gonzo-hybrid-efforts.a675010/",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwtimesnownew-1213-79",
    "title": {
      "ru": "Israel's New PM Gadi Eisenkot Faces Gaza War On Day One, Plans IDF Expansion",
      "en": "Israel's New PM Gadi Eisenkot Faces Gaza War On Day One, Plans IDF Expansion"
    },
    "domain": "timesnownews.com",
    "url": "https://www.timesnownews.com/world/middle-east/israels-new-pm-gadi-eisenkot-faces-gaza-war-on-day-one-plans-idf-expansion-article-156660442",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "crisisgrouporg-1213-143",
    "title": {
      "ru": "Decoding the Political Logic of Mass Starvation in South Sudan",
      "en": "Decoding the Political Logic of Mass Starvation in South Sudan"
    },
    "domain": "crisisgroup.org",
    "url": "https://www.crisisgroup.org/cmt/africa/south-sudan/decoding-political-logic-mass-starvation-south-sudan",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "mezhanet-1213-80",
    "title": {
      "ru": "China-Taiwan Update, December 8, 2026: Cyberespionage, Philippine Sea Confrontation and New Drones",
      "en": "China-Taiwan Update, December 8, 2026: Cyberespionage, Philippine Sea Confrontation and New Drones"
    },
    "domain": "mezha.net",
    "url": "https://mezha.net/eng/news/mezha-3e9686aea19ddbbe0d117745_china-taiwan_update-_december/",
    "publication_date": "2026-12-08",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "itwirecom-1213-81",
    "title": {
      "ru": "Australia's December cyber incidents: key learnings for OT/CPS operators",
      "en": "Australia's December cyber incidents: key learnings for OT/CPS operators"
    },
    "domain": "itwire.com",
    "url": "https://itwire.com/guest-articles/guest-opinion/australias-december-cyber-incidents-key-learnings-for-ot-cps-operators",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oilpricecom-1213-144",
    "title": {
      "ru": "China and Europe Lead a Global Push for Electrification",
      "en": "China and Europe Lead a Global Push for Electrification"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Energy/Energy-General/China-and-Europe-Lead-a-Global-Push-for-Electrification.html",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwcnncom-1213-82",
    "title": {
      "ru": "Trump embraces new Israeli leadership after growing tired of Netanyahu",
      "en": "Trump embraces new Israeli leadership after growing tired of Netanyahu"
    },
    "domain": "cnn.com",
    "url": "https://www.cnn.com/2026/12/11/politics/trump-israel-eisenkot-netanyahu",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "indianexpressc-1213-83",
    "title": {
      "ru": "A world at war: From Iran to Ukraine, the conflicts that shaped 2026 | Interactive",
      "en": "A world at war: From Iran to Ukraine, the conflicts that shaped 2026 | Interactive"
    },
    "domain": "indianexpress.com",
    "url": "https://indianexpress.com/article/world/global-conflicts-2026-year-ender-iran-ukraine-sudan-strait-of-hormuz-indian-seafarers-11000052/",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "indiapostcom-1213-84",
    "title": {
      "ru": "AAPI Presents $60,000 for Nepal Flood Relief",
      "en": "AAPI Presents $60,000 for Nepal Flood Relief"
    },
    "domain": "indiapost.com",
    "url": "https://indiapost.com/aapi-presents-60000-for-nepal-flood-relief/",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1213-146",
    "title": {
      "ru": "Haiti evacuates thousands from city near capital as forces battle gangs",
      "en": "Haiti evacuates thousands from city near capital as forces battle gangs"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/13/haiti-evacuates-thousands-from-city-near-capital-as-forces-battle-gangs?traffic_source=rss",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwhindustanti-1213-86",
    "title": {
      "ru": "US-Iran war, at 2026-end: Trump’s wait-and-watch strategy and the year ahead",
      "en": "US-Iran war, at 2026-end: Trump’s wait-and-watch strategy and the year ahead"
    },
    "domain": "hindustantimes.com",
    "url": "https://www.hindustantimes.com/ht-explainers/us-iran-war-2026-trump-strategy-blockade-2027-outlook-101796644255402.html",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwndtvcom-1213-87",
    "title": {
      "ru": "Year-Ender 2026: From US-Iran War To Ukraine And Gaza, Why Global Peace Remains Elusive",
      "en": "Year-Ender 2026: From US-Iran War To Ukraine And Gaza, Why Global Peace Remains Elusive"
    },
    "domain": "ndtv.com",
    "url": "https://www.ndtv.com/video/year-ender-2026-from-us-iran-war-to-ukraine-and-gaza-why-global-peace-remains-elusive-1207860",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-147",
    "title": {
      "ru": "Israeli defense minister, US vice president discuss deepening bilateral cooperation by phone",
      "en": "Israeli defense minister, US vice president discuss deepening bilateral cooperation by phone"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/middle-east/israeli-defense-minister-us-vice-president-discuss-deepening-bilateral-cooperation-by-phone/4157134",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "entempoco-1213-88",
    "title": {
      "ru": "Serbia Factory Blasts: Death Toll Rises to 11, More Than 1,600 Injured",
      "en": "Serbia Factory Blasts: Death Toll Rises to 11, More Than 1,600 Injured"
    },
    "domain": "en.tempo.co",
    "url": "https://en.tempo.co/read/2125540/serbia-factory-blasts-death-toll-rises-to-11-more-than-1600-injured",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "uknewsyahoocom-1213-89",
    "title": {
      "ru": "China flexes military muscle at Zhuhai air show as US rivalry intensifies",
      "en": "China flexes military muscle at Zhuhai air show as US rivalry intensifies"
    },
    "domain": "uk.news.yahoo.com",
    "url": "https://uk.news.yahoo.com/china-flexes-military-muscle-zhuhai-054839561.html",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1213-148",
    "title": {
      "ru": "Belgrade rallies to help victims of deadly factory explosions",
      "en": "Belgrade rallies to help victims of deadly factory explosions"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/video/newsfeed/2026/12/12/belgrade-rallies-to-help-victims-of-deadly-factory-explosions?traffic_source=rss",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "nordicmonitorc-1213-90",
    "title": {
      "ru": "Turkey revives military pact with Serbia despite warnings over Kosovo and Bosnia",
      "en": "Turkey revives military pact with Serbia despite warnings over Kosovo and Bosnia"
    },
    "domain": "nordicmonitor.com",
    "url": "https://nordicmonitor.com/2026/12/turkey-revives-military-intelligence-pact-with-serbia-despite-warnings-over-kosovo-and-bosnia/",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "theasialivecom-1213-91",
    "title": {
      "ru": "China’s Aircraft Carrier Liaoning Sets New Record With 60-Day Deployment, Expanding Far Seas Operational Capabilities",
      "en": "China’s Aircraft Carrier Liaoning Sets New Record With 60-Day Deployment, Expanding Far Seas Operational Capabilities"
    },
    "domain": "theasialive.com",
    "url": "https://theasialive.com/chinas-aircraft-carrier-liaoning-sets-new-record-with-60-day-deployment-expanding-far-seas-operational-capabilities/",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-149",
    "title": {
      "ru": "Humanitarian truce needed in DRC to contain Ebola, WHO warns",
      "en": "Humanitarian truce needed in DRC to contain Ebola, WHO warns"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168970",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "gazettengrcom-1213-92",
    "title": {
      "ru": "Fresh fighting in DR Congo raises fears of civilian attacks after M23 launches new offensive",
      "en": "Fresh fighting in DR Congo raises fears of civilian attacks after M23 launches new offensive"
    },
    "domain": "gazettengr.com",
    "url": "https://gazettengr.com/fresh-fighting-in-dr-congo-raises-fears-of-civilian-attacks-after-m23-launches-new-offensive/",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "japanforwardco-1213-93",
    "title": {
      "ru": "The 2027 Taiwan Question: Is China Moving Closer to Military Action?",
      "en": "The 2027 Taiwan Question: Is China Moving Closer to Military Action?"
    },
    "domain": "japan-forward.com",
    "url": "https://japan-forward.com/2027-taiwan-question-china-military-action/",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-150",
    "title": {
      "ru": "Ex-Palestinian national basketball team player killed in Israeli strike in Gaza",
      "en": "Ex-Palestinian national basketball team player killed in Israeli strike in Gaza"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/middle-east/ex-palestinian-national-basketball-team-player-killed-in-israeli-strike-in-gaza/4157147",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "sudantribuneco-1213-94",
    "title": {
      "ru": "Sudan alerts U.N. rights chief to RSF troop buildup on Ethiopian border",
      "en": "Sudan alerts U.N. rights chief to RSF troop buildup on Ethiopian border"
    },
    "domain": "sudantribune.com",
    "url": "https://sudantribune.com/article/322188",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "etbusinessview-1213-95",
    "title": {
      "ru": "US Urges Ethiopia and Eritrea to Begin Border Demarcation on 26th Anniversary of Algiers Peace Agreement",
      "en": "US Urges Ethiopia and Eritrea to Begin Border Demarcation on 26th Anniversary of Algiers Peace Agreement"
    },
    "domain": "etbusinessview.com",
    "url": "https://etbusinessview.com/2026/12/12/us-urges-ethiopia-and-eritrea-to-begin-border-demarcation-on-26th-anniversary-of-algiers-peace-agreement/",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-151",
    "title": {
      "ru": "World News in Brief: $2 billion appeal for Myanmar, Blue Nile displacement doubles in Sudan, pregnant women at risk in Yemen",
      "en": "World News in Brief: $2 billion appeal for Myanmar, Blue Nile displacement doubles in Sudan, pregnant women at risk in Yemen"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168971",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwarmyrecogni-1213-96",
    "title": {
      "ru": "U.S. Company Kratos and Taiwan Advance Affordable Mass Deterrence With Mighty Hornet IV Attack Drone.",
      "en": "U.S. Company Kratos and Taiwan Advance Affordable Mass Deterrence With Mighty Hornet IV Attack Drone."
    },
    "domain": "armyrecognition.com",
    "url": "https://www.armyrecognition.com/news/aerospace-news/2026/u-s-company-kratos-and-taiwan-advance-affordable-mass-deterrence-with-mighty-hornet-iv-attack-drone",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "mezhanet-1213-97",
    "title": {
      "ru": "Korean Peninsula Update, December 9, 2026",
      "en": "Korean Peninsula Update, December 9, 2026"
    },
    "domain": "mezha.net",
    "url": "https://mezha.net/eng/news/mezha-35f570ddd5f178422955313e_korean_peninsula_update/",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-152",
    "title": {
      "ru": "‘The issue is political’: UN ready to help move critical goods across Black Sea, says UNOPS chief",
      "en": "‘The issue is political’: UN ready to help move critical goods across Black Sea, says UNOPS chief"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168983",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwweurasiarevi-1213-98",
    "title": {
      "ru": "Azerbaijan’s Peace Mission: The Rising Star Of The South Caucasus – OpEd",
      "en": "Azerbaijan’s Peace Mission: The Rising Star Of The South Caucasus – OpEd"
    },
    "domain": "eurasiareview.com",
    "url": "https://www.eurasiareview.com/10122026-azerbaijans-peace-mission-the-rising-star-of-the-south-caucasus-oped/",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "operativmmaz-1213-99",
    "title": {
      "ru": "Pashinyan says Armenia-Azerbaijan peace opens new chapter",
      "en": "Pashinyan says Armenia-Azerbaijan peace opens new chapter"
    },
    "domain": "operativmm.az",
    "url": "https://operativmm.az/en/post/pashinyan-says-armenia-azerbaijan-peace-opens-new-chapter/91677",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwpanam-1213-100",
    "title": {
      "ru": "Pashinyan: Armenia-Azerbaijan peace opens new chapter in South Caucasus",
      "en": "Pashinyan: Armenia-Azerbaijan peace opens new chapter in South Caucasus"
    },
    "domain": "pan.am",
    "url": "https://www.pan.am/en/628689",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oilpricecom-1213-153",
    "title": {
      "ru": "Oil Prices Slide 7% as Peace Hopes Outrun Gulf Risks",
      "en": "Oil Prices Slide 7% as Peace Hopes Outrun Gulf Risks"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Energy/Energy-General/Oil-Prices-Slide-7-as-Peace-Hopes-Outrun-Gulf-Risks.html",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwoutlookindi-1213-101",
    "title": {
      "ru": "North Korea Fires Missiles As South Korea Sounds Alarm: Why Kim Jong Un Is Defying Trump",
      "en": "North Korea Fires Missiles As South Korea Sounds Alarm: Why Kim Jong Un Is Defying Trump"
    },
    "domain": "outlookindia.com",
    "url": "https://www.outlookindia.com/international/north-korea-missile-launches-kim-jong-un-trump-nuclear-weapons-talks",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "apnewscom-1213-102",
    "title": {
      "ru": "North Korea resumes missile tests, days after leader Kim’s visit to China",
      "en": "North Korea resumes missile tests, days after leader Kim’s visit to China"
    },
    "domain": "apnews.com",
    "url": "https://apnews.com/article/korea-south-north-launch-projectile-65dd6b7732aff84d1dcbe4ee7421bd8f",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-154",
    "title": {
      "ru": "‘You can be anyone you want to be’: Forced to marry at 14, Malawian woman reclaims her future",
      "en": "‘You can be anyone you want to be’: Forced to marry at 14, Malawian woman reclaims her future"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168960",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwchannelafri-1213-103",
    "title": {
      "ru": "Conflict, hunger overshadow International Human Rights Day across Africa",
      "en": "Conflict, hunger overshadow International Human Rights Day across Africa"
    },
    "domain": "channelafrica.co.za",
    "url": "https://www.channelafrica.co.za/channelafrica/news/conflict-hunger-overshadow-international-human-rights-day-across-africa/",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwthestarcomm-1213-104",
    "title": {
      "ru": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027",
      "en": "Hunger monitor says eight areas in South Sudan face risk of famine in April-July 2027"
    },
    "domain": "thestar.com.my",
    "url": "https://www.thestar.com.my/news/world/2026/12/10/hunger-monitor-says-eight-areas-in-south-sudan-face-risk-of-famine-in-april-july-2027",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "eurasianetorg-1213-105",
    "title": {
      "ru": "Chinese tungsten mine in Kazakhstan grapples with toxic waste challenge",
      "en": "Chinese tungsten mine in Kazakhstan grapples with toxic waste challenge"
    },
    "domain": "eurasianet.org",
    "url": "https://eurasianet.org/chinese-tungsten-mine-in-kazakhstan-grapples-with-toxic-waste-challenge",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-155",
    "title": {
      "ru": "‘A minister of water without water’: UN conference closes with call for action, not just talk",
      "en": "‘A minister of water without water’: UN conference closes with call for action, not just talk"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168977",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwkohanet-1213-106",
    "title": {
      "ru": "Gjinali: Kosovo should use Serbia's new reality to recover strategic dialogue with the US",
      "en": "Gjinali: Kosovo should use Serbia's new reality to recover strategic dialogue with the US"
    },
    "domain": "koha.net",
    "url": "https://www.koha.net/en/arberi/gjinali-kosova-ta-shfrytezoje-realitetin-e-ri-te-serbise-per-te-rikuperuar-dialogun-strategjik-me-shba-ne",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "endefenceuacom-1213-107",
    "title": {
      "ru": "North Korea's First Nuclear-Powered Submarine Resembles Soviet Delta-Class Design, But Carries Just 10 Missiles",
      "en": "North Korea's First Nuclear-Powered Submarine Resembles Soviet Delta-Class Design, But Carries Just 10 Missiles"
    },
    "domain": "en.defence-ua.com",
    "url": "https://en.defence-ua.com/news/north_koreas_first_nuclear_powered_submarine_resembles_soviet_delta_class_design_but_carries_just_10_missiles-20683.html",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-156",
    "title": {
      "ru": "‘Stand with children’: UNICEF launches $7.63 billion appeal for 2027",
      "en": "‘Stand with children’: UNICEF launches $7.63 billion appeal for 2027"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168972",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwnews18com-1213-108",
    "title": {
      "ru": "Myanmar's Opium Nightmare: War, Hunger Fuel 21-Year High In Poppy Cultivation, Reveals UN Report",
      "en": "Myanmar's Opium Nightmare: War, Hunger Fuel 21-Year High In Poppy Cultivation, Reveals UN Report"
    },
    "domain": "news18.com",
    "url": "https://www.news18.com/world/myanmars-opium-nightmare-war-hunger-fuel-21-year-high-in-poppy-cultivation-reveals-un-report-ws-kl-10462138.html",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-109",
    "title": {
      "ru": "DR Congo: UN Commission calls for urgent action to protect civilians amid renewed violence",
      "en": "DR Congo: UN Commission calls for urgent action to protect civilians amid renewed violence"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/en/story/2026/12/1168945",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-157",
    "title": {
      "ru": "South Sudan: Record 8.7 million face severe hunger as famine risk looms in five counties",
      "en": "South Sudan: Record 8.7 million face severe hunger as famine risk looms in five counties"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168980",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwtrendaz-1213-110",
    "title": {
      "ru": "ING forecasts Brent crude oil decline to $77, European gas drop to €48 in 2027",
      "en": "ING forecasts Brent crude oil decline to $77, European gas drop to €48 in 2027"
    },
    "domain": "trend.az",
    "url": "https://www.trend.az/world/4256341.html",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "economictimesi-1213-111",
    "title": {
      "ru": "FII sell Rs 1,500 crore worth of Indian shares last week. Will falling oil prices offer a year-end reprieve?",
      "en": "FII sell Rs 1,500 crore worth of Indian shares last week. Will falling oil prices offer a year-end reprieve?"
    },
    "domain": "economictimes.indiatimes.com",
    "url": "https://economictimes.indiatimes.com/markets/stocks/news/fii-sell-rs-1500-crore-worth-of-indian-shares-last-week-will-falling-oil-prices-offer-a-year-end-reprieve/articleshow/136694678.cms",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwwamae-1213-112",
    "title": {
      "ru": "Malaysia’s crude palm oil production iup 2.3% to 16.90 million tonnes in first 10 months of 2026",
      "en": "Malaysia’s crude palm oil production iup 2.3% to 16.90 million tonnes in first 10 months of 2026"
    },
    "domain": "wam.ae",
    "url": "https://www.wam.ae/en/article/17kmt4x-malaysia’s-crude-palm-oil-production-iup-23-1690",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oilpricecom-1213-158",
    "title": {
      "ru": "U.S. Oil Drilling Inches Up Just as Prices Crash",
      "en": "U.S. Oil Drilling Inches Up Just as Prices Crash"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Latest-Energy-News/World-News/US-Oil-Drilling-Inches-Up-Just-as-Prices-Crash.html",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "hiiraancom-1213-113",
    "title": {
      "ru": "Ports, gold and power: Inside the UAE’s expanding role in Africa",
      "en": "Ports, gold and power: Inside the UAE’s expanding role in Africa"
    },
    "domain": "hiiraan.com",
    "url": "https://hiiraan.com/news4/2026/Dec/206970/ports_gold_and_power_inside_the_uaes_expanding_role_in_africa.aspx",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwintellinews-1213-114",
    "title": {
      "ru": "Reuters reports IDB approved $2.87bn Venezuela loan, but public record conflicts",
      "en": "Reuters reports IDB approved $2.87bn Venezuela loan, but public record conflicts"
    },
    "domain": "intellinews.com",
    "url": "https://www.intellinews.com/reuters-reports-idb-approved-2-87bn-venezuela-loan-but-public-record-conflicts/",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aacomtr-1213-159",
    "title": {
      "ru": "Netanyahu supporters block Tel Aviv highway in protest against Eisenkot’s new government",
      "en": "Netanyahu supporters block Tel Aviv highway in protest against Eisenkot’s new government"
    },
    "domain": "aa.com.tr",
    "url": "https://www.aa.com.tr/en/world/netanyahu-supporters-block-tel-aviv-highway-in-protest-against-eisenkot-s-new-government/4157141",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwkyivpostcom-1213-116",
    "title": {
      "ru": "‘Extremely Vulnerable’: Zaporizhzhia Nuclear Plant in Occupied Ukraine Loses Power Again",
      "en": "‘Extremely Vulnerable’: Zaporizhzhia Nuclear Plant in Occupied Ukraine Loses Power Again"
    },
    "domain": "kyivpost.com",
    "url": "https://www.kyivpost.com/post/92670",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwriotimesonl-1213-117",
    "title": {
      "ru": "Africa Intelligence Brief — Tuesday, December 8, 2026",
      "en": "Africa Intelligence Brief — Tuesday, December 8, 2026"
    },
    "domain": "riotimesonline.com",
    "url": "https://www.riotimesonline.com/africa-intelligence-brief-tuesday-december-8-2026/",
    "publication_date": "2026-12-08",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "oilpricecom-1213-160",
    "title": {
      "ru": "Spain’s Shift to the Right Could Transform Its Energy Future",
      "en": "Spain’s Shift to the Right Could Transform Its Energy Future"
    },
    "domain": "oilprice.com",
    "url": "https://oilprice.com/Energy/Energy-General/Spains-Shift-to-the-Right-Could-Transform-Its-Energy-Future.html",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "F-financial",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwbssnewsnet-1213-118",
    "title": {
      "ru": "Central African Republic confronts Sudan war fallout",
      "en": "Central African Republic confronts Sudan war fallout"
    },
    "domain": "bssnews.net",
    "url": "https://www.bssnews.net/international/455736",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "auroranewsam-1213-119",
    "title": {
      "ru": "Trump to Meet with Leaders of Armenia and Azerbaijan in Miami",
      "en": "Trump to Meet with Leaders of Armenia and Azerbaijan in Miami"
    },
    "domain": "auroranews.am",
    "url": "https://auroranews.am/en/news/2026-12-12-trump-to-meet-with-leaders-of-armenia-and-azerbaijan-in-miami",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-161",
    "title": {
      "ru": "Myanmar: Families turn to opium cultivation as poverty and displacement deepen",
      "en": "Myanmar: Families turn to opium cultivation as poverty and displacement deepen"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168973",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "enapaaz-1213-120",
    "title": {
      "ru": "Trump to receive leaders of Azerbaijan, Armenia, Kazakhstan and Uzbekistan, documents to be signed",
      "en": "Trump to receive leaders of Azerbaijan, Armenia, Kazakhstan and Uzbekistan, documents to be signed"
    },
    "domain": "en.apa.az",
    "url": "https://en.apa.az/america/trump-to-receive-leaders-of-azerbaijan-armenia-kazakhstan-and-uzbekistan-documents-to-be-signed-541880",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwforbescom-1213-121",
    "title": {
      "ru": "What The U.S.-Azerbaijan Charter Means For Russia And Ukraine",
      "en": "What The U.S.-Azerbaijan Charter Means For Russia And Ukraine"
    },
    "domain": "forbes.com",
    "url": "https://www.forbes.com/sites/marktemnycky/2026/12/07/what-the-us-azerbaijan-charter-means-for-russia-and-ukraine/",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-162",
    "title": {
      "ru": "Genocide prevention needs greater investment as new risks emerge, UN adviser warns",
      "en": "Genocide prevention needs greater investment as new risks emerge, UN adviser warns"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168982",
    "publication_date": "2026-12-10",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "eadailycom-1213-122",
    "title": {
      "ru": "Drone hell and a bridgehead beyond Narva: how Western experts &quot;lost&quot; Estonia to Russia",
      "en": "Drone hell and a bridgehead beyond Narva: how Western experts &quot;lost&quot; Estonia to Russia"
    },
    "domain": "eadaily.com",
    "url": "https://eadaily.com/en/news/2026/12/11/drone-hell-and-a-bridgehead-beyond-narva-how-western-experts-lost-estonia-to-russia",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "europeanwester-1213-123",
    "title": {
      "ru": "Kos: It is time to discuss Kosovo’s EU candidate status with member states",
      "en": "Kos: It is time to discuss Kosovo’s EU candidate status with member states"
    },
    "domain": "europeanwesternbalkans.com",
    "url": "https://europeanwesternbalkans.com/2026/12/07/kos-it-is-time-to-discuss-kosovos-eu-candidate-status-with-member-states/",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "aljazeeracom-1213-163",
    "title": {
      "ru": "Israelis hold rival rallies for and against Eisenkot’s new government",
      "en": "Israelis hold rival rallies for and against Eisenkot’s new government"
    },
    "domain": "aljazeera.com",
    "url": "https://www.aljazeera.com/news/2026/12/13/israelis-hold-rival-rallies-for-and-against-eisenkots-new-government?traffic_source=rss",
    "publication_date": "2026-12-13",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "B-state-media",
    "state_affiliated": true,
    "origin": "collected-in-week"
  },
  {
    "id": "wwwtrendaz-1213-124",
    "title": {
      "ru": "Turkmenistan joins IAEA agreement on privileges and immunities",
      "en": "Turkmenistan joins IAEA agreement on privileges and immunities"
    },
    "domain": "trend.az",
    "url": "https://www.trend.az/casia/turkmenistan/4254654.html",
    "publication_date": "2026-12-07",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "capitalethiopi-1213-125",
    "title": {
      "ru": "U.S. urges Ethiopia and Eritrea to implement Algiers agreement amid rising tensions",
      "en": "U.S. urges Ethiopia and Eritrea to implement Algiers agreement amid rising tensions"
    },
    "domain": "capitalethiopia.com",
    "url": "https://capitalethiopia.com/2026/12/12/u-s-urges-ethiopia-and-eritrea-to-implement-algiers-agreement-amid-rising-tensions/",
    "publication_date": "2026-12-12",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "newsunorg-1213-164",
    "title": {
      "ru": "Security Council LIVE: Armed violence wreaking havoc in Central Africa",
      "en": "Security Council LIVE: Armed violence wreaking havoc in Central Africa"
    },
    "domain": "news.un.org",
    "url": "https://news.un.org/feed/view/en/story/2026/12/1168985",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "C-registries",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "src-1213-restore-d24",
    "title": {
      "ru": "North Korea fires multiple ballistic missiles: Seoul",
      "en": "North Korea fires multiple ballistic missiles: Seoul"
    },
    "domain": "thestar.com.my",
    "url": "https://www.thestar.com.my/aseanplus/2026/12/09/north-korea-fires-multiple-ballistic-missiles-seoul",
    "publication_date": "2026-12-09",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  },
  {
    "id": "src-1213-restore-brent",
    "title": {
      "ru": "Why is Brent oil down today (11 Dec 2026)",
      "en": "Why is Brent oil down today (11 Dec 2026)"
    },
    "domain": "webtech360.com",
    "url": "https://www.webtech360.com/detail/why-is-brent-oil-down-today-december-11-2026-6-hp2-99931127.html",
    "publication_date": "2026-12-11",
    "accessed_date": "2026-12-13",
    "source_type": "secondary",
    "cluster_id": "A-mainstream",
    "state_affiliated": false,
    "origin": "collected-in-week"
  }
];
  s.countries = {
  "total": 152,
  "published": 31,
  "rows": {
    "AF": {
      "index": 55.6,
      "delta": -5.7,
      "background": false,
      "region": "south-asia",
      "signals": 1,
      "name": {
        "ru": "Афганистан",
        "en": "Afghanistan"
      }
    },
    "AM": {
      "index": 55.3,
      "delta": -4.4,
      "background": false,
      "region": "south-caucasus",
      "signals": 1,
      "name": {
        "ru": "Армения",
        "en": "Armenia"
      }
    },
    "AZ": {
      "index": 55.3,
      "delta": -5,
      "background": false,
      "region": "south-caucasus",
      "signals": 1,
      "name": {
        "ru": "Азербайджан",
        "en": "Azerbaijan"
      }
    },
    "CA": {
      "index": 55.5,
      "delta": -5.3,
      "background": false,
      "region": "north-america",
      "signals": 1,
      "name": {
        "ru": "Канада",
        "en": "Canada"
      }
    },
    "CD": {
      "index": 56.5,
      "delta": -4.1,
      "background": false,
      "region": "africa",
      "signals": 2,
      "name": {
        "ru": "ДР Конго",
        "en": "Democratic Republic of the Congo"
      }
    },
    "CN": {
      "index": 55.9,
      "delta": -5.2,
      "background": false,
      "region": "east-asia",
      "signals": 5,
      "name": {
        "ru": "Китай",
        "en": "China"
      }
    },
    "DE": {
      "index": 55.2,
      "delta": -5.4,
      "background": false,
      "region": "eu-north-europe",
      "signals": 2,
      "name": {
        "ru": "Германия",
        "en": "Germany"
      }
    },
    "EE": {
      "index": 55.5,
      "delta": -4.8,
      "background": false,
      "region": "baltic",
      "signals": 1,
      "name": {
        "ru": "Эстония",
        "en": "Estonia"
      }
    },
    "GB": {
      "index": 55.8,
      "delta": -4.9,
      "background": false,
      "region": "eu-north-europe",
      "signals": 1,
      "name": {
        "ru": "Великобритания",
        "en": "United Kingdom"
      }
    },
    "IL": {
      "index": 56.8,
      "delta": -4.3,
      "background": false,
      "region": "middle-east",
      "signals": 11,
      "name": {
        "ru": "Израиль",
        "en": "Israel"
      }
    },
    "IN": {
      "index": 55.5,
      "delta": -4.8,
      "background": false,
      "region": "south-asia",
      "signals": 1,
      "name": {
        "ru": "Индия",
        "en": "India"
      }
    },
    "IR": {
      "index": 56.1,
      "delta": -6.3,
      "background": false,
      "region": "middle-east",
      "signals": 4,
      "name": {
        "ru": "Иран",
        "en": "Iran"
      }
    },
    "IT": {
      "index": 55.2,
      "delta": -5.3,
      "background": false,
      "region": "eu-north-europe",
      "signals": 2,
      "name": {
        "ru": "Италия",
        "en": "Italy"
      }
    },
    "KP": {
      "index": 55.6,
      "delta": -5.1,
      "background": false,
      "region": "east-asia",
      "signals": 2,
      "name": {
        "ru": "КНДР",
        "en": "North Korea"
      }
    },
    "KZ": {
      "index": 55.3,
      "delta": -5,
      "background": false,
      "region": "central-asia",
      "signals": 1,
      "name": {
        "ru": "Казахстан",
        "en": "Kazakhstan"
      }
    },
    "LB": {
      "index": 55.4,
      "delta": -5.6,
      "background": false,
      "region": "middle-east",
      "signals": 3,
      "name": {
        "ru": "Ливан",
        "en": "Lebanon"
      }
    },
    "LT": {
      "index": 55.9,
      "delta": -4.4,
      "background": false,
      "region": "baltic",
      "signals": 3,
      "name": {
        "ru": "Литва",
        "en": "Lithuania"
      }
    },
    "LV": {
      "index": 55.5,
      "delta": -4.8,
      "background": false,
      "region": "baltic",
      "signals": 1,
      "name": {
        "ru": "Латвия",
        "en": "Latvia"
      }
    },
    "PS": {
      "index": 56.5,
      "delta": -4.4,
      "background": false,
      "region": "middle-east",
      "signals": 2,
      "name": {
        "ru": "Палестина",
        "en": "Palestinian Territory"
      }
    },
    "RS": {
      "index": 55.6,
      "delta": -5.1,
      "background": false,
      "region": "balkans",
      "signals": 3,
      "name": {
        "ru": "Сербия",
        "en": "Serbia"
      }
    },
    "RU": {
      "index": 57.4,
      "delta": -1.8,
      "background": false,
      "region": "russia-belarus",
      "signals": 10,
      "name": {
        "ru": "Россия",
        "en": "Russia"
      }
    },
    "SA": {
      "index": 55.5,
      "delta": -5.1,
      "background": false,
      "region": "middle-east",
      "signals": 5,
      "name": {
        "ru": "Саудовская Аравия",
        "en": "Saudi Arabia"
      }
    },
    "SD": {
      "index": 56.7,
      "delta": -4.7,
      "background": false,
      "region": "africa",
      "signals": 4,
      "name": {
        "ru": "Судан",
        "en": "Sudan"
      }
    },
    "SG": {
      "index": 55.6,
      "delta": -5.7,
      "background": false,
      "region": "east-asia",
      "signals": 1,
      "name": {
        "ru": "Сингапур",
        "en": "Singapore"
      }
    },
    "SS": {
      "index": 55.6,
      "delta": -5.6,
      "background": false,
      "region": "africa",
      "signals": 1,
      "name": {
        "ru": "Южный Судан",
        "en": "South Sudan"
      }
    },
    "SY": {
      "index": 55.6,
      "delta": -7,
      "background": false,
      "region": "middle-east",
      "signals": 2,
      "name": {
        "ru": "Сирия",
        "en": "Syria"
      }
    },
    "TW": {
      "index": 55.6,
      "delta": -5,
      "background": false,
      "region": "east-asia",
      "signals": 2,
      "name": {
        "ru": "Тайвань",
        "en": "Taiwan"
      }
    },
    "UA": {
      "index": 57,
      "delta": -3.3,
      "background": false,
      "region": "ukraine-moldova",
      "signals": 9,
      "name": {
        "ru": "Украина",
        "en": "Ukraine"
      }
    },
    "US": {
      "index": 55.7,
      "delta": -5.1,
      "background": false,
      "region": "north-america",
      "signals": 18,
      "name": {
        "ru": "США",
        "en": "United States"
      }
    },
    "UZ": {
      "index": 55.3,
      "delta": -5.5,
      "background": false,
      "region": "central-asia",
      "signals": 1,
      "name": {
        "ru": "Узбекистан",
        "en": "Uzbekistan"
      }
    },
    "YE": {
      "index": 55.3,
      "delta": -5.2,
      "background": false,
      "region": "middle-east",
      "signals": 4,
      "name": {
        "ru": "Йемен",
        "en": "Yemen"
      }
    }
  }
};
  s.regions["russia-belarus"].signals = 10;
  s.regions["ukraine-moldova"].signals = 11;
  s.regions["baltic"].signals = 7;
  s.regions["balkans"].signals = 4;
  s.regions["eu-north-europe"].signals = 9;
  s.regions["south-caucasus"].signals = 4;
  s.regions["central-asia"].signals = 2;
  s.regions["east-asia"].signals = 12;
  s.regions["middle-east"].signals = 19;
  s.regions["north-america"].signals = 19;
  s.regions["south-asia"].signals = 6;
  s.regions["africa"].signals = 4;
})();
