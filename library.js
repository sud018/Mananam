// The list of texts shown on the app's home screen.
// To add a new text: create texts/<id>/text.js (copy the format from texts/rudram/text.js),
// then add or update its entry here with  ready: true.
// "category" decides which tab at the top of the home screen the text appears in.
// Owner shown in the footer of the app.
window.MANANAM_OWNER = { te: "సుధీర్", en: "Sudheer", year: 2026 };

// Tabs at the top of the home screen. Add a new kind of content by adding a line here.
window.MANANAM_CATEGORIES = [
  { id: "mantra", title: "మంత్రాలు, స్తోత్రాలు", titleEn: "Mantras & Stotras", icon: "ॐ", subtitle: "వేద మంత్రాలు, స్తోత్రాలు – తెలుగు అర్థంతో", subtitleEn: "Vedic mantras and stotras – with Telugu meaning" },
  { id: "katha",  title: "పురాణ కథలు", titleEn: "Sacred Stories", icon: "📜", subtitle: "భక్తుల, దేవతల పవిత్ర కథలు", subtitleEn: "Sacred stories of devotees and gods" }
];

window.MANANAM_LIBRARY = [
  {
    id: "rudram",
    category: "mantra",
    title: "శ్రీ రుద్రం",
    titleEn: "Sri Rudram",
    subtitleEn: "Dhyanam, Namakam, Chamakam – 251 mantras with Telugu meaning",
    subtitle: "ధ్యానం, నమకం, చమకం – 251 మంత్రాలు, తెలుగు అర్థంతో",
    icon: "ॐ",
    ready: true
  },
  {
    id: "vishnu-sahasranamam",
    category: "mantra",
    title: "శ్రీ విష్ణు సహస్రనామం",
    titleEn: "Sri Vishnu Sahasranamam",
    subtitle: "పూర్వ పీఠిక, 108 శ్లోకాలు, ఫలశ్రుతి – 1000 నామాలకు తెలుగు అర్థం",
    subtitleEn: "Opening, 108 shlokas, phalashruti – Telugu meaning of all 1000 names",
    icon: "శ్రీ",
    ready: true
  },
  {
    id: "shiva-ashtottaram",
    category: "mantra",
    title: "శ్రీ శివ అష్టోత్తర శతనామావళి",
    titleEn: "Sri Shiva Ashtottara Shatanamavali",
    subtitle: "శివుని 108 నామాలు – ఒకే పేజీలో, తెలుగు అర్థంతో",
    subtitleEn: "108 names of Shiva – on one page, with Telugu meaning",
    icon: "శివ",
    ready: true
  },
  {
    id: "kanakadhara-stotram",
    category: "mantra",
    title: "శ్రీ కనకధారా స్తోత్రం",
    titleEn: "Sri Kanakadhara Stotram",
    subtitle: "ఆది శంకరాచార్య విరచితం – 21 శ్లోకాలు, తెలుగు అర్థంతో",
    subtitleEn: "By Adi Shankaracharya – 21 verses with Telugu meaning",
    icon: "శ్రీ",
    ready: true
  },
  {
    id: "purusha-suktam",
    category: "mantra",
    title: "పురుష సూక్తం",
    titleEn: "Purusha Suktam",
    subtitle: "స్వరాలతో – 18 మంత్రాలు, ఉత్తర నారాయణం, తెలుగు అర్థంతో",
    subtitleEn: "With svaras – 18 mantras and Uttara Narayanam, with Telugu meaning",
    icon: "ॐ",
    ready: true
  },
  {
    id: "sri-suktam",
    category: "mantra",
    title: "శ్రీ సూక్తం",
    titleEn: "Sri Suktam",
    subtitle: "స్వరాలతో – 15 మంత్రాలు, లక్ష్మీ గాయత్రి, తెలుగు అర్థంతో",
    subtitleEn: "With svaras – 15 mantras and Lakshmi Gayatri, with Telugu meaning",
    icon: "శ్రీ",
    ready: true
  },
  {
    id: "durga-ashtottaram",
    category: "mantra",
    title: "శ్రీ దుర్గా అష్టోత్తర శతనామావళి",
    titleEn: "Sri Durga Ashtottara Shatanamavali",
    subtitle: "దుర్గాదేవి 108 నామాలు – ఒకే పేజీలో, తెలుగు అర్థంతో",
    subtitleEn: "108 names of Durga – on one page, with Telugu meaning",
    icon: "దు",
    ready: true
  },
  {
    id: "lakshmi-ashtottaram",
    category: "mantra",
    title: "శ్రీ లక్ష్మీ అష్టోత్తర శతనామావళి",
    titleEn: "Sri Lakshmi Ashtottara Shatanamavali",
    subtitle: "లక్ష్మీదేవి 108 నామాలు – ఒకే పేజీలో, తెలుగు అర్థంతో",
    subtitleEn: "108 names of Lakshmi – on one page, with Telugu meaning",
    icon: "ల",
    ready: true
  },
  {
    id: "lalita-sahasranamam",
    category: "mantra",
    title: "శ్రీ లలితా సహస్రనామ స్తోత్రం",
    titleEn: "Sri Lalita Sahasranama Stotram",
    subtitle: "ధ్యానం, 183 శ్లోకాలు – ప్రతి నామానికి తెలుగు అర్థం",
    subtitleEn: "Dhyanam and 183 shlokas – Telugu meaning for every name",
    icon: "శ్రీ",
    ready: true
  },
  {
    id: "hanuman-chalisa",
    category: "mantra",
    title: "శ్రీ హనుమాన్ చాలీసా",
    titleEn: "Sri Hanuman Chalisa",
    subtitle: "తులసీదాసు విరచితం – 40 చౌపాయీలు, తెలుగు అర్థంతో",
    subtitleEn: "By Tulasidas – 40 chaupais with Telugu meaning",
    icon: "హ",
    ready: true
  },
  {
    id: "kalabhairava-ashtakam",
    category: "mantra",
    title: "శ్రీ కాలభైరవాష్టకం",
    titleEn: "Sri Kalabhairava Ashtakam",
    subtitle: "ఆది శంకరాచార్య విరచితం – 8 శ్లోకాలు, తెలుగు అర్థంతో",
    subtitleEn: "By Adi Shankaracharya – 8 verses with Telugu meaning",
    icon: "భై",
    ready: true
  },
  {
    id: "chandrasekhara-ashtakam",
    category: "mantra",
    title: "శ్రీ చంద్రశేఖరాష్టకం",
    titleEn: "Sri Chandrasekhara Ashtakam",
    subtitle: "మార్కండేయ కృతం – 8 శ్లోకాలు, తెలుగు అర్థంతో",
    subtitleEn: "By Sage Markandeya – 8 verses with Telugu meaning",
    icon: "చం",
    ready: true
  },
  {
    id: "nayanmars",
    category: "katha",
    title: "63 నాయనార్ల కథలు",
    titleEn: "Stories of the 63 Nayanars",
    subtitle: "శివభక్తులైన 63 నాయనార్ల జీవిత కథలు",
    subtitleEn: "Lives of the 63 Shaiva saints",
    icon: "కథ",
    ready: false
  }
];
