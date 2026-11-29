/*
 * LitDredge game catalogue — the single source of truth for the library.
 *
 * To add a game:
 *   1. Drop the game's HTML file into /games/files/  (e.g. /games/files/golden-opinions.html)
 *   2. Add (or update) an entry below with `file` pointing at it and status "live".
 * The game automatically appears on the homepage, in the library and at /games/<slug>.
 */
window.LITDREDGE_GAMES = [
  {
    slug: "goolish",
    title: "Goolish",
    text: "An Inspector Calls",
    author: "J.B. Priestley",
    category: "Modern drama",
    status: "live",
    preview: true, // free taster so visitors can try before buying
    file: "/games/files/goolish.html",
    glow: "rgba(79,240,196,.24)",
    blurb: "Interrogate the Birlings one secret at a time. Every confession is a quotation to keep — and a clue to Priestley's message about collective responsibility.",
    themes: ["Responsibility", "Social class", "Gender", "Age vs youth"],
    skills: ["Embedding quotations", "Dramatic irony", "Context: 1912 vs 1945"]
  },
  {
    slug: "golden-opinions",
    title: "Golden Opinions",
    text: "Macbeth",
    author: "William Shakespeare",
    category: "Shakespeare",
    status: "soon",
    file: "/games/files/golden-opinions.html",
    glow: "rgba(63,214,232,.24)",
    blurb: "Win golden opinions from all sorts of people — then watch ambition unravel them. Track Macbeth's fall through the language that betrays him.",
    themes: ["Ambition", "Guilt", "Kingship", "The supernatural"],
    skills: ["Language analysis", "Character arcs", "Jacobean context"]
  },
  {
    slug: "humbillions",
    title: "Humbillions",
    text: "A Christmas Carol",
    author: "Charles Dickens",
    category: "19th-century novel",
    status: "soon",
    file: "/games/files/humbillions.html",
    glow: "rgba(47,140,255,.26)",
    blurb: "Follow Scrooge through three spirits and one long night. Hunt the imagery that turns a miser into a man.",
    themes: ["Redemption", "Poverty", "Family", "Social responsibility"],
    skills: ["Structure across staves", "Imagery & symbolism", "Victorian context"]
  },
  {
    slug: "the-kite-runner",
    title: "The Kite Runner",
    text: "The Kite Runner",
    author: "Khaled Hosseini",
    category: "Modern prose",
    status: "soon",
    file: "/games/files/the-kite-runner.html",
    glow: "rgba(79,240,196,.2)",
    blurb: "From Kabul's kite-fighting skies to an act of atonement decades later. Untangle guilt, loyalty and the stories we tell ourselves.",
    themes: ["Guilt", "Redemption", "Friendship", "Fathers & sons"],
    skills: ["Narrative voice", "Motifs", "Afghan historical context"]
  }
];

window.LITDREDGE_PLANNED_TOTAL = 20;
