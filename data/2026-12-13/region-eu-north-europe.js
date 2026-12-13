window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-13"] = window.CI_DATA.snapshots["2026-12-13"] || {};
  s.regions["eu-north-europe"] = {
  "index": 56.6,
  "delta": -3.9,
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
})();
