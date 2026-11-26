// The list of texts shown on the app's home screen.
// To add a new text: create texts/<id>/text.js (copy the format from texts/rudram/text.js),
// then add or update its entry here with  ready: true.
// "category" decides which tab at the top of the home screen the text appears in.
// Owner shown in the footer of the app.
window.MANANAM_OWNER = { te: "సుధీర్", en: "Sudheer", year: 2026 };

// Tabs at the top of the home screen. Add a new kind of content by adding a line here.
window.MANANAM_CATEGORIES = [
  {
    "id": "mantra",
    "title": "మంత్రాలు, స్తోత్రాలు",
    "titleEn": "Mantras & Stotras",
    "icon": "ॐ",
    "subtitle": "వేద మంత్రాలు, స్తోత్రాలు – తెలుగు అర్థంతో",
    "subtitleEn": "Vedic mantras and stotras – with Telugu meaning"
  },
  {
    "id": "katha",
    "title": "పురాణ కథలు",
    "titleEn": "Sacred Stories",
    "icon": "📜",
    "subtitle": "భక్తుల, దేవతల పవిత్ర కథలు",
    "subtitleEn": "Sacred stories of devotees and gods"
  }
];

// God folders inside a section. img = drawn picture; photo = optional real photo (drop a .jpg with that name into images/gods/ and it is used instead).
window.MANANAM_DEITIES = [
  {
    "id": "shiva",
    "category": "mantra",
    "title": "శివుడు",
    "titleEn": "Shiva",
    "subtitle": "రుద్రం, లింగాష్టకం, అష్టోత్తరం, అష్టకాలు",
    "subtitleEn": "Rudram, Lingashtakam, Ashtottaram, Ashtakams",
    "img": "images/gods/shiva.svg",
    "photo": "images/gods/shiva.jpg"
  },
  {
    "id": "vishnu",
    "category": "mantra",
    "title": "విష్ణువు",
    "titleEn": "Vishnu",
    "subtitle": "విష్ణు సహస్రనామం, పురుష సూక్తం",
    "subtitleEn": "Vishnu Sahasranamam, Purusha Suktam",
    "img": "images/gods/vishnu.svg",
    "photo": "images/gods/vishnu.jpg"
  },
  {
    "id": "lakshmi",
    "category": "mantra",
    "title": "లక్ష్మీదేవి",
    "titleEn": "Lakshmi",
    "subtitle": "శ్రీ సూక్తం, కనకధారా, అష్టోత్తరం",
    "subtitleEn": "Sri Suktam, Kanakadhara, Ashtottaram",
    "img": "images/gods/lakshmi.svg",
    "photo": "images/gods/lakshmi.jpg"
  },
  {
    "id": "devi",
    "category": "mantra",
    "title": "అమ్మవారు",
    "titleEn": "Devi",
    "subtitle": "లలితా సహస్రనామం, దుర్గా అష్టోత్తరం",
    "subtitleEn": "Lalita Sahasranamam, Durga Ashtottaram",
    "img": "images/gods/devi.svg",
    "photo": "images/gods/devi.jpg"
  },
  {
    "id": "hanuman",
    "category": "mantra",
    "title": "హనుమంతుడు",
    "titleEn": "Hanuman",
    "subtitle": "హనుమాన్ చాలీసా, బజరంగ బాణం",
    "subtitleEn": "Hanuman Chalisa, Bajrang Baan",
    "img": "images/gods/hanuman.svg",
    "photo": "images/gods/hanuman.jpg"
  }
];

window.MANANAM_LIBRARY = [
  {
    "id": "rudram",
    "category": "mantra",
    "title": "శ్రీ రుద్రం",
    "titleEn": "Sri Rudram",
    "subtitleEn": "Dhyanam, Namakam, Chamakam – 251 mantras with Telugu meaning",
    "subtitle": "ధ్యానం, నమకం, చమకం – 251 మంత్రాలు, తెలుగు అర్థంతో",
    "icon": "ॐ",
    "ready": true,
    "deity": "shiva"
  },
  {
    "id": "lingashtakam",
    "category": "mantra",
    "title": "శ్రీ లింగాష్టకం",
    "titleEn": "Sri Lingashtakam",
    "subtitle": "8 శ్లోకాలు, ఫలశ్రుతి – తెలుగు అర్థంతో",
    "subtitleEn": "8 verses and phalashruti – with Telugu meaning",
    "icon": "లిం",
    "ready": true,
    "deity": "shiva"
  },
  {
    "id": "shiva-ashtottaram",
    "category": "mantra",
    "title": "శ్రీ శివ అష్టోత్తర శతనామావళి",
    "titleEn": "Sri Shiva Ashtottara Shatanamavali",
    "subtitle": "శివుని 108 నామాలు – ఒకే పేజీలో, తెలుగు అర్థంతో",
    "subtitleEn": "108 names of Shiva – on one page, with Telugu meaning",
    "icon": "శివ",
    "ready": true,
    "deity": "shiva"
  },
  {
    "id": "kalabhairava-ashtakam",
    "category": "mantra",
    "title": "శ్రీ కాలభైరవాష్టకం",
    "titleEn": "Sri Kalabhairava Ashtakam",
    "subtitle": "ఆది శంకరాచార్య విరచితం – 8 శ్లోకాలు, తెలుగు అర్థంతో",
    "subtitleEn": "By Adi Shankaracharya – 8 verses with Telugu meaning",
    "icon": "భై",
    "ready": true,
    "deity": "shiva"
  },
  {
    "id": "chandrasekhara-ashtakam",
    "category": "mantra",
    "title": "శ్రీ చంద్రశేఖరాష్టకం",
    "titleEn": "Sri Chandrasekhara Ashtakam",
    "subtitle": "మార్కండేయ కృతం – 8 శ్లోకాలు, తెలుగు అర్థంతో",
    "subtitleEn": "By Sage Markandeya – 8 verses with Telugu meaning",
    "icon": "చం",
    "ready": true,
    "deity": "shiva"
  },
  {
    "id": "vishnu-sahasranamam",
    "category": "mantra",
    "title": "శ్రీ విష్ణు సహస్రనామం",
    "titleEn": "Sri Vishnu Sahasranamam",
    "subtitle": "పూర్వ పీఠిక, 108 శ్లోకాలు, ఫలశ్రుతి – 1000 నామాలకు తెలుగు అర్థం",
    "subtitleEn": "Opening, 108 shlokas, phalashruti – Telugu meaning of all 1000 names",
    "icon": "శ్రీ",
    "ready": true,
    "deity": "vishnu"
  },
  {
    "id": "purusha-suktam",
    "category": "mantra",
    "title": "పురుష సూక్తం",
    "titleEn": "Purusha Suktam",
    "subtitle": "స్వరాలతో – 18 మంత్రాలు, ఉత్తర నారాయణం, తెలుగు అర్థంతో",
    "subtitleEn": "With svaras – 18 mantras and Uttara Narayanam, with Telugu meaning",
    "icon": "ॐ",
    "ready": true,
    "deity": "vishnu"
  },
  {
    "id": "sri-suktam",
    "category": "mantra",
    "title": "శ్రీ సూక్తం",
    "titleEn": "Sri Suktam",
    "subtitle": "స్వరాలతో – 15 మంత్రాలు, లక్ష్మీ గాయత్రి, తెలుగు అర్థంతో",
    "subtitleEn": "With svaras – 15 mantras and Lakshmi Gayatri, with Telugu meaning",
    "icon": "శ్రీ",
    "ready": true,
    "deity": "lakshmi"
  },
  {
    "id": "kanakadhara-stotram",
    "category": "mantra",
    "title": "శ్రీ కనకధారా స్తోత్రం",
    "titleEn": "Sri Kanakadhara Stotram",
    "subtitle": "ఆది శంకరాచార్య విరచితం – 21 శ్లోకాలు, తెలుగు అర్థంతో",
    "subtitleEn": "By Adi Shankaracharya – 21 verses with Telugu meaning",
    "icon": "శ్రీ",
    "ready": true,
    "deity": "lakshmi"
  },
  {
    "id": "lakshmi-ashtottaram",
    "category": "mantra",
    "title": "శ్రీ లక్ష్మీ అష్టోత్తర శతనామావళి",
    "titleEn": "Sri Lakshmi Ashtottara Shatanamavali",
    "subtitle": "లక్ష్మీదేవి 108 నామాలు – ఒకే పేజీలో, తెలుగు అర్థంతో",
    "subtitleEn": "108 names of Lakshmi – on one page, with Telugu meaning",
    "icon": "ల",
    "ready": true,
    "deity": "lakshmi"
  },
  {
    "id": "lalita-sahasranamam",
    "category": "mantra",
    "title": "శ్రీ లలితా సహస్రనామ స్తోత్రం",
    "titleEn": "Sri Lalita Sahasranama Stotram",
    "subtitle": "ధ్యానం, 183 శ్లోకాలు – ప్రతి నామానికి తెలుగు అర్థం",
    "subtitleEn": "Dhyanam and 183 shlokas – Telugu meaning for every name",
    "icon": "శ్రీ",
    "ready": true,
    "deity": "devi"
  },
  {
    "id": "durga-ashtottaram",
    "category": "mantra",
    "title": "శ్రీ దుర్గా అష్టోత్తర శతనామావళి",
    "titleEn": "Sri Durga Ashtottara Shatanamavali",
    "subtitle": "దుర్గాదేవి 108 నామాలు – ఒకే పేజీలో, తెలుగు అర్థంతో",
    "subtitleEn": "108 names of Durga – on one page, with Telugu meaning",
    "icon": "దు",
    "ready": true,
    "deity": "devi"
  },
  {
    "id": "hanuman-chalisa",
    "category": "mantra",
    "title": "శ్రీ హనుమాన్ చాలీసా",
    "titleEn": "Sri Hanuman Chalisa",
    "subtitle": "తులసీదాసు విరచితం – 40 చౌపాయీలు, తెలుగు అర్థంతో",
    "subtitleEn": "By Tulasidas – 40 chaupais with Telugu meaning",
    "icon": "హ",
    "ready": true,
    "deity": "hanuman"
  },
  {
    "id": "hanuman-baan",
    "category": "mantra",
    "title": "శ్రీ బజరంగ బాణం (హనుమాన్ బాణ్)",
    "titleEn": "Sri Bajrang Baan (Hanuman Baan)",
    "subtitle": "తులసీదాసు సంప్రదాయం – దోహాలు, 56 చౌపాయీలు, తెలుగు అర్థంతో",
    "subtitleEn": "Tulasidas tradition – dohas and 56 chaupais, with Telugu meaning",
    "icon": "బా",
    "ready": true,
    "deity": "hanuman"
  },
  {
    "id": "nayanmars",
    "category": "katha",
    "title": "63 నాయనార్ల కథలు",
    "titleEn": "Stories of the 63 Nayanars",
    "subtitle": "శివభక్తులైన 63 నాయనార్ల జీవిత కథలు",
    "subtitleEn": "Lives of the 63 Shaiva saints",
    "icon": "కథ",
    "ready": false
  }
];
