// ╔══════════════════════════════════════════════════════════════════════╗
// ║                 📰  GREEN SCIENCE — NEWS & EVENTS                   ║
// ║                                                                      ║
// ║  Add your latest news, events, and updates here.                     ║
// ║  Newest items first. The site shows the latest 6 by default.         ║
// ║                                                                      ║
// ║  TYPES:                                                              ║
// ║    'video'    → 🎬 New video on your channel                         ║
// ║    'app'      → 📱 New app release or update                         ║
// ║    'seminar'  → 🎓 Seminar, conference, workshop                     ║
// ║    'result'   → 📊 Exam results, grades                              ║
// ║    'event'    → 📅 General event                                     ║
// ║    'update'   → 🔔 Site or content update                            ║
// ║    'news'     → 📰 General news                                      ║
// ║                                                                      ║
// ║  TEMPLATE:                                                           ║
// ║  {                                                                   ║
// ║    type:  'video',                                                   ║
// ║    date:  '2025-06-15',              // YYYY-MM-DD format            ║
// ║    title: { en: '', fr: '', ar: '' },                                ║
// ║    desc:  { en: '', fr: '', ar: '' },                                ║
// ║    link:  'https://...',             // optional: external link      ║
// ║    pin:   false,                     // optional: pin to top         ║
// ║    eventDate: '2025-07-01',          // optional: event start date   ║
// ║    deadline:  '2025-06-25',          // optional: registration/end   ║
// ║  }                                                                   ║
// ╚══════════════════════════════════════════════════════════════════════╝

const newsItems = [

  {
    id: '65a9fb78',
    type: 'seminar',
    date: '2026-12-31',
    eventDate: '2027-04-28',
    deadline: '2027-01-30',
    title: {
      en: 'International Conference on Sustainability and Innovation',
      fr: 'Conférence internationale sur la durabilité et l\'innovation',
      ar: 'المؤتمر الدولي حول الاستدامة والابتكار',
    },
    desc: {
      en: 'Bahrain, Online, 28–29 April 2027',
      fr: 'Bahrain, Bahreïn, En ligne, 28–29 avril 2027',
      ar: 'Bahrain، البحرين، عن بعد، 28–29 أبريل 2027',
    },
    link: 'https://sustain.ai4university.com/',
  },

  {
    id: '310e9134',
    type: 'event',
    date: '2026-12-31',
    eventDate: '2027-02-15',
    deadline: '2026-12-15',
    title: {
      en: 'Employing Modern Technology and Artificial Intelligence in Developing the Agri-Food Sector in Algeria',
      fr: 'Utiliser la technologie moderne et l’intelligence artificielle dans le développement du secteur agroalimentaire en Algérie',
      ar: 'توظيف التكنولوجيا الحديثة والذكاء الاصطناعي في تطوير قطاع الأغذية الزراعية في الجزائر',
    },
    desc: {
      en: 'Bordj Bou Arreridj, Algeria, 15–17 February 2027',
      fr: 'Bordj Bou Arreridj, Algérie, 15–17 février 2027',
      ar: 'Bordj Bou Arreridj، الجزائر، 15–17 فبراير 2027',
    },
    link: 'https://fsnv.univ-bba.dz/ai4agri/',
  },

  // ── Pinned example ──
  // ── Recent items ──

  // ╔────────────────────────────────────────────────╗
  // │  ADD NEW ITEMS ABOVE — newest first            │
  // │                                                │
  // │  Copy this template:                           │
  // │                                                │
  // │  {                                             │
  // │    type:  'video',                             │
  // │    date:  '2025-01-01',                        │
  // │    title: { en: '', fr: '', ar: '' },          │
  // │    desc:  { en: '', fr: '', ar: '' },          │
  // │    link:  '',                                  │
  // │    eventDate: '2025-02-01',   // optional      │
  // │    deadline:  '2025-01-25',   // optional      │
  // │    pin:   false,              // optional      │
  // │  },                                            │
  // ╚────────────────────────────────────────────────╝

];
