window.CI_DATA = window.CI_DATA || { snapshots: {}, latest: null };
(function () {
  var s = window.CI_DATA.snapshots["2026-12-13"] = window.CI_DATA.snapshots["2026-12-13"] || {};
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
})();
