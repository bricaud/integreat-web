/*
  Integreat annual report 2026: all figures and texts shown in the report.

  EVERY NUMBER HERE IS A PLACEHOLDER. Replace them with the real 2026 figures;
  the page builds its key figures, charts, tables and lists from this file.
  When the data is real, set `placeholder: false` to remove the draft labels.
*/
window.REPORT = {
  placeholder: true,
  year: 2026,

  foreword: {
    signature: "[Name], Centre Director",
    paragraphs: [
      "2026 was Integreat's fourth year as a Centre of Excellence. This text is a placeholder for the director's foreword: a short look back at the year, the scientific results the centre is proudest of, and how the work advances the centre's four objectives.",
      "The foreword would also thank the Research Council of Norway, the host and partner institutions and the board, and point to the main priorities for 2027.",
      "Replace this text with the director's own words. One page is the usual length."
    ]
  },

  // Key figures. `prev` is the 2025 value, used for the change shown under each figure.
  kpis: [
    { id: "people",   value: 76,   prev: 69,   label: "People in the centre",       target: "people" },
    { id: "pubs",     value: 112,  prev: 94,   label: "Scientific publications",    target: "publications" },
    { id: "phd",      value: 5,    prev: 3,    label: "PhD defences",               target: "training" },
    { id: "projects", value: 55,   prev: 46,   label: "Research projects",          target: "research" },
    { id: "events",   value: 34,   prev: 29,   label: "Events organised",           target: "outreach" },
    { id: "talks",    value: 87,   prev: 72,   label: "Invited talks",              target: "outreach" },
    { id: "nat",      value: 21,   prev: 19,   label: "Nationalities",              target: "people" },
    { id: "extfund",  value: 18.4, prev: 14.9, label: "External funding (MNOK)",    target: "finances", decimals: 1 }
  ],

  highlights: [
    { month: 0,  type: "Event",    title: "Spring kick-off seminar", text: "Placeholder: all members met to present plans for the year across the nine research themes." },
    { month: 1,  type: "Paper",    title: "Major paper in a leading journal", text: "Placeholder: a result from RT1 on informative priors, published in a top statistics journal." },
    { month: 2,  type: "Award",    title: "Young researcher award", text: "Placeholder: a centre postdoc received a national award for early-career researchers." },
    { month: 3,  type: "People",   title: "Six new PhD candidates", text: "Placeholder: new PhD candidates started in RT3, RT5 and RT7." },
    { month: 4,  type: "Outreach", title: "Science festival stand", text: "Placeholder: the centre explained knowledge-driven machine learning to the public." },
    { month: 5,  type: "Event",    title: "Integreat summer school", text: "Placeholder: a one-week summer school on knowledge-driven machine learning, with international lecturers." },
    { month: 7,  type: "Paper",    title: "Best paper award at a conference", text: "Placeholder: a paper from RT2 on knowledge graphs received a best paper award." },
    { month: 8,  type: "Funding",  title: "New externally funded project", text: "Placeholder: a new project funded by an external programme, linked to RT6." },
    { month: 9,  type: "Event",    title: "Annual centre retreat", text: "Placeholder: two days of talks, posters and planning across all themes." },
    { month: 10, type: "Outreach", title: "Policy round table on AI", text: "Placeholder: centre researchers contributed to a round table on trustworthy AI." },
    { month: 11, type: "People",   title: "Mid-term evaluation prepared", text: "Placeholder: the centre completed its self-assessment for the mid-term evaluation." }
  ],

  objectives: [
    { id: "acc", name: "Accurate knowledge-driven ML" },
    { id: "sus", name: "Sustainable and green ML" },
    { id: "fair", name: "Fair, explainable and trustworthy ML" },
    { id: "unc", name: "ML with quantified uncertainty" }
  ],

  // Research themes. `obj` links are illustrative (same as demo 3).
  themes: [
    { id: "RT1", name: "Probabilistic Modelling and Uncertainty", obj: ["acc","unc"], pubs: 19, projects: 8,
      highlight: "Placeholder: new post-Bayesian methods combining informative priors with large data sets." },
    { id: "RT2", name: "Structure and Logic", obj: ["acc","fair"], pubs: 14, projects: 6,
      highlight: "Placeholder: knowledge graphs and logical constraints used to guide learning." },
    { id: "RT3", name: "Scalable Approximation of Models and Algorithms", obj: ["sus","unc"], pubs: 13, projects: 7,
      highlight: "Placeholder: faster variational and Monte Carlo methods that cut compute cost." },
    { id: "RT4", name: "Integrative Learning", obj: ["acc","unc"], pubs: 12, projects: 6,
      highlight: "Placeholder: models combining differential equations, data and ontologies." },
    { id: "RT5", name: "Transfer Learning", obj: ["sus","acc"], pubs: 10, projects: 5,
      highlight: "Placeholder: reusing pre-trained representations across tasks with little data." },
    { id: "RT6", name: "Causal Learning", obj: ["acc","fair"], pubs: 11, projects: 6,
      highlight: "Placeholder: learning causal structure for robust and generalisable predictions." },
    { id: "RT7", name: "Natural Language", obj: ["sus","fair"], pubs: 15, projects: 7,
      highlight: "Placeholder: benchmarking ethical reasoning and bias in large language models." },
    { id: "RT8", name: "Explainability and Fairness", obj: ["fair"], pubs: 10, projects: 5,
      highlight: "Placeholder: tools to explain model decisions and measure fairness." },
    { id: "RT9", name: "Ethics", obj: ["fair","sus"], pubs: 8, projects: 5,
      highlight: "Placeholder: philosophical analysis of knowledge-driven machine learning." }
  ],

  people: {
    // Headcount at year end, by role, split by gender.
    byRole: [
      { role: "Principal investigators", women: 6,  men: 12 },
      { role: "Associated researchers",  women: 3,  men: 6 },
      { role: "Postdocs and researchers", women: 7, men: 9 },
      { role: "PhD candidates",          women: 11, men: 13 },
      { role: "Administration",          women: 3,  men: 1 },
      { role: "Research assistants",     women: 2,  men: 3 }
    ],
    trend: [ { year: 2023, value: 41 }, { year: 2024, value: 58 }, { year: 2025, value: 69 }, { year: 2026, value: 76 } ],
    institutions: [
      { name: "University of Oslo (host)", people: 52 },
      { name: "UiT The Arctic University of Norway", people: 15 },
      { name: "Norwegian Computing Center", people: 9 }
    ]
  },

  publications: {
    perYear: [ { year: 2023, value: 38 }, { year: 2024, value: 71 }, { year: 2025, value: 94 }, { year: 2026, value: 112 } ],
    byType: [
      { type: "Journal articles", value: 58 },
      { type: "Conference papers", value: 37 },
      { type: "Book chapters", value: 6 },
      { type: "Other", value: 11 }
    ]
    // The list of 2026 publications is generated as placeholders in the page script.
  },

  training: [
    { label: "PhD defences", value: 5 },
    { label: "Master theses supervised", value: 17 },
    { label: "Courses taught", value: 9 },
    { label: "Summer school participants", value: 46 }
  ],

  outreach: [
    { label: "Events organised", value: 34 },
    { label: "Invited talks", value: 87 },
    { label: "Media appearances", value: 23 },
    { label: "Public lectures", value: 12 }
  ],

  events: [
    { date: "Feb", title: "Integreat lecture series (monthly)", kind: "Seminar" },
    { date: "Apr", title: "Workshop on causal learning", kind: "Workshop" },
    { date: "Jun", title: "Integreat summer school", kind: "Training" },
    { date: "Sep", title: "Science festival stand", kind: "Outreach" },
    { date: "Oct", title: "Annual centre retreat", kind: "Internal" },
    { date: "Nov", title: "Round table on trustworthy AI", kind: "Outreach" }
  ],

  // Accounts in thousand NOK (kNOK). Income and costs must have the same total.
  finances: {
    income: [
      { label: "Research Council of Norway (SFF grant)", value: 20000 },
      { label: "Host institution", value: 14500 },
      { label: "Partner institutions", value: 5200 },
      { label: "Other external funding", value: 18400 }
    ],
    costs: [
      { label: "Personnel", value: 41300 },
      { label: "Overhead and premises", value: 4700 },
      { label: "Travel and events", value: 4600 },
      { label: "Equipment and computing", value: 4100 },
      { label: "Other operating costs", value: 3400 }
    ]
  },

  outlook: [
    "Placeholder: complete the mid-term evaluation and follow up its recommendations.",
    "Placeholder: recruit the remaining PhD and postdoc positions planned for 2027.",
    "Placeholder: strengthen links between themes through joint projects across objectives.",
    "Placeholder: host an international conference on knowledge-driven machine learning."
  ]
};
