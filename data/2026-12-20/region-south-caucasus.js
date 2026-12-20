window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-20"] = window.CI_DATA.snapshots["2026-12-20"] || {};
  s.regions["south-caucasus"] = {
  "index": 52.5,
  "delta": -2.5,
  "status": "danger",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Армения и Азербайджан заявляют о новой главе мирного процесса.",
        "en": "Armenia and Azerbaijan announce a new chapter in the peace process."
      },
      "why": {
        "ru": "Переговоры и мониторинг (D3.4, D8.3).",
        "en": "Talks and monitoring (D3.4, D8.3)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
        {
          "id": "brookingsedu-1220-40",
          "title": {
            "ru": "Initial Thoughts on the North Korean Missile Test",
            "en": "Initial Thoughts on the North Korean Missile Test"
          },
          "domain": "brookings.edu",
          "url": "https://www.brookings.edu/articles/initial-thoughts-on-the-north-korean-missile-test/",
          "publication_date": "2026-12-16",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "pbsorg-1220-41",
          "title": {
            "ru": "China stages military drills around Taiwan to warn external forces",
            "en": "China stages military drills around Taiwan to warn external forces"
          },
          "domain": "pbs.org",
          "url": "https://www.pbs.org/newshour/world/china-stages-military-drills-around-taiwan-to-warn-external",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "wsjcom-1220-42",
          "title": {
            "ru": "China Concludes Military Exercises Encircling Taiwan",
            "en": "China Concludes Military Exercises Encircling Taiwan"
          },
          "domain": "wsj.com",
          "url": "https://www.wsj.com/world/asia/china-concludes-military-exercises-encircling-taiwan-1041",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "F-financial",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "understandin-1220-1",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 18, 2026",
            "en": "Russian Offensive Campaign Assessment, December 18, 2026"
          },
          "domain": "understandingwar.org",
          "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-18-2026",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "understandin-1220-2",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 15, 2026",
            "en": "Russian Offensive Campaign Assessment, December 15, 2026"
          },
          "domain": "understandingwar.org",
          "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-15-2026",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    },
    {
      "observation": {
        "ru": "Грузия: продление мандата миссии ЕС.",
        "en": "Georgia: EU mission mandate extended."
      },
      "why": {
        "ru": "Международное наблюдение (D8.3).",
        "en": "International monitoring (D8.3)."
      },
      "contribution": "low",
      "confidence": "medium",
      "sources": [
        {
          "id": "understandin-1220-1",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 18, 2026",
            "en": "Russian Offensive Campaign Assessment, December 18, 2026"
          },
          "domain": "understandingwar.org",
          "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-18-2026",
          "publication_date": "2026-12-18",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "understandin-1220-2",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 15, 2026",
            "en": "Russian Offensive Campaign Assessment, December 15, 2026"
          },
          "domain": "understandingwar.org",
          "url": "https://www.understandingwar.org/backgrounder/russian-offensive-campaign-assessment-december-15-2026",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "criticalthre-1220-3",
          "title": {
            "ru": "Russian Offensive Campaign Assessment, December 19, 2026",
            "en": "Russian Offensive Campaign Assessment, December 19, 2026"
          },
          "domain": "criticalthreats.org",
          "url": "https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-19-2026",
          "publication_date": "2026-12-19",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "C-registries",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "theguardianc-1220-4",
          "title": {
            "ru": "UK accuses Russia of launching major cyber-attack on energy sector",
            "en": "UK accuses Russia of launching major cyber-attack on energy sector"
          },
          "domain": "theguardian.com",
          "url": "https://www.theguardian.com/world/20261214/uk-accuses-russia-of-launching-major-cyber-attack-on-energy",
          "publication_date": "2026-12-14",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        },
        {
          "id": "reuterscom-1220-5",
          "title": {
            "ru": "Zelenskiy says he is ready to step aside if Russia stops war",
            "en": "Zelenskiy says he is ready to step aside if Russia stops war"
          },
          "domain": "reuters.com",
          "url": "https://www.reuters.com/world/zelenskiy-says-he-is-ready-to-step-aside-if-russia-stops-war-20261215/",
          "publication_date": "2026-12-15",
          "accessed_date": "2026-12-20",
          "source_type": "secondary",
          "cluster_id": "A-mainstream",
          "state_affiliated": false,
          "origin": "collected-in-week"
        }
      ]
    }
  ]
};
})();
