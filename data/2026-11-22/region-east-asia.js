window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-11-22"] = window.CI_DATA.snapshots["2026-11-22"] || {};
  s.regions["east-asia"] = {
  "index": 66.7,
  "delta": 2.3,
  "status": "very",
  "background": false,
  "confidence": "medium",
  "drivers": [
    {
      "observation": {
        "ru": "Си на саммите APEC призвал к сотрудничеству; на фоне сближения Трампа с Си и Путиным средние державы ищут собственный курс.",
        "en": "Xi’s APEC speech called for cooperation, while middle powers chart their own course as Trump courts Xi and Putin."
      },
      "why": {
        "ru": "Дипломатическая активность и позиция средних держав (Д3.4, Д7.1).",
        "en": "Diplomatic activity and the stance of middle powers (D3.4, D7.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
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
        }
      ]
    },
    {
      "observation": {
        "ru": "Калифорния расследует Nvidia из-за возможного попадания чипов в Китай; компания столкнулась с расследованием бухгалтерии, а ТАСС пишет, что США не выиграть торговую войну с Китаем.",
        "en": "California is investigating Nvidia over whether chips ended up in China; the company faces an accounting probe, and TASS argues the US cannot win a trade war with China."
      },
      "why": {
        "ru": "Технологические цепочки и торговая война (Д4.3, Д5.1).",
        "en": "Technology supply chains and the trade war (D4.3, D5.1)."
      },
      "contribution": "medium",
      "confidence": "medium",
      "sources": [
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
        }
      ]
    }
  ]
};
})();
