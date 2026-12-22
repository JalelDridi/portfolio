// All copy for the site lives here, so wording can be reviewed in one place.

import type { DoorMotif, DoorPaint } from "@/lib/motifs";

export const SITE_URL = "https://jaleldridi.vercel.app";

export const site = {
  version: "5.0.0",
  repo: "https://github.com/JalelDridi/portfolio",
};

/** Labels on the home page's reel and the case studies. */
export const ui = {
  play: "Play episode",
  back: "All work",
  next: "Next project",
  earlier: "Earlier episodes",
  tagline: "Founding engineer · Bizerte, Tunisia · open to remote roles",
  /** The labels of the facts at the top of an episode page. */
  facts: { role: "Role", stack: "Stack", links: "Links" },
};

/** Every version of the site, newest first; the first is `site.version`. */
export const changelog: {
  version: string;
  date: string;
  title: string;
  items: string[];
}[] = [
  {
    version: "5.0.0",
    date: "2026-12-22",
    title: "Plain words",
    items: [
      "The first screen says who I am and what I do, in one sentence.",
      "Projects are panels in the colours of their products, with sharp screenshots and one fact each.",
      "The JCI El Alia website and my roles in the chapter.",
      "Funnel Display and Funnel Sans; white, black and one yellow. The file names and the red are gone.",
    ],
  },
  {
    version: "4.0.0",
    date: "2026-11-24",
    title: "Episodes",
    items: [
      "One screen, one project at a time: each piece of work is an episode with a title card over a still of the real product.",
      "Black, off-white and one red; Archivo and IBM Plex Mono.",
      "About, experience and contact moved to their own page.",
      "The doors, tiles and light theme are gone.",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-11-14",
    title: "Bab",
    items: [
      "A whitewashed street: every project is a studded medina door that opens.",
      "A band of Qallaline tiles as the ground line, horseshoe arches around pictures, and a few Derja words with their meaning.",
      "Alexandria and Onest replace Geist; one blue, one yellow.",
      "Solvedblue added as the current job; one Potluck case study with four parts; Kora added.",
      "The pipeline playground posts its steps into a ledger of entries.",
      "A status strip with live clocks, the deploy date and this changelog.",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-10-03",
    title: "About, leadership, writing",
    items: [
      "An About section with a portrait and four clocks.",
      "A Leadership section.",
      "Two articles drawn from Payout Ledger's design records.",
      "A card and case study for tnpay.",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-10-02",
    title: "Faster and shareable",
    items: [
      "Recordings load only near the screen.",
      "A phone menu.",
      "A share card per case study, structured data, a custom 404.",
    ],
  },
  {
    version: "2.0.0",
    date: "2026-10-02",
    title: "Second design",
    items: [
      "Dark theme with a green accent, animated diagrams, real screenshots and recordings.",
      "The pipeline playground and the live time in Bizerte in the hero.",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-10-02",
    title: "First version",
    items: [
      "A single-column page with the profile, the flagship project and five case studies.",
    ],
  },
];

export const profile = {
  name: "Mohamed Jalel Dridi",
  shortName: "Jalel Dridi",
  role: "Founding Engineer",
  headline: "Full-stack TypeScript, payments and reliability",
  availability: "Open to remote roles",
  location: "Bizerte, Tunisia · UTC+1",
  /** Bizerte's coordinates, shown in the header and on the portrait. */
  coordinates: "37°16′N 9°52′E",
  intro:
    "I build the parts of a product where money, reliability and trust meet. I am a founding engineer at Solvedblue, a US business messaging platform, where I built the web app and the sending engine and run the releases. Before that I owned the Stripe Connect payments stack and the production infrastructure at Potluck, a US live-shopping marketplace.",
  heroLine:
    "I build the parts of a product where money, reliability and trust meet. Every door on this street opens on something I built and shipped.",
  facts: [
    "About two years' experience",
    "Fully remote with US teams since January 2026",
    "English C2 · French C1 · Arabic native",
  ],
  links: {
    github: "https://github.com/JalelDridi",
    linkedin: "https://www.linkedin.com/in/mohamed-jalel-dridi",
    email: "med.jalel.dridi@gmail.com",
    cv: "/Jalel_Dridi_CV.pdf",
  },
};

/** The header's handle and links, and the footer's words. */
export const shell = {
  handle: "jalel_dridi",
  nav: [
    { label: "work", href: "/" },
    { label: "about", href: "/about" },
    { label: "cv", href: profile.links.cv },
    { label: "contact", href: "/about#contact" },
  ],
  footer: {
    changelog: "Changelog",
    source: "Source",
    lastDeploy: "last deploy",
    /** The home page's footer: the ways to reach me, as on /about. */
    contact: [
      { label: "GitHub", href: profile.links.github },
      { label: "LinkedIn", href: profile.links.linkedin },
      { label: "Email", href: `mailto:${profile.links.email}` },
    ],
  },
};

/** The medina door a project is drawn as. */
export type Door = { motif: DoorMotif; paint: DoorPaint };

/** A door on the home page's street: its number, a note and one line. */
export type Street = { no: string; note: string; line: string };

export const flagship = {
  name: "Payout Ledger",
  tagline: "An open-source payout monitor for marketplaces",
  summary:
    "Webhooks from a payment provider arrive twice, out of order, or not at all. Payout Ledger ingests them idempotently, records every money movement in a double-entry ledger that cannot go negative, reconciles against the provider, and alerts on failed or stuck payouts.",
  points: [
    {
      title: "Correct under concurrency",
      text: "25 payouts race for a balance that covers 10. Exactly 10 go through.",
    },
    {
      title: "Order does not matter",
      text: "Property-based tests deliver events in random orders. The end state is always the same.",
    },
    {
      title: "Enforced by the database",
      text: "Unbalanced transactions, overdrafts and edits to ledger rows are rejected by Postgres itself.",
    },
    {
      title: "Decisions written down",
      text: "Eight design records with the options considered and the trade-offs.",
    },
  ],
  stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Playwright"],
  demo: "https://payout-ledger-gamma.vercel.app",
  repo: "https://github.com/JalelDridi/payout-ledger",
  decisions:
    "https://github.com/JalelDridi/payout-ledger/tree/main/docs/decisions",
  video: {
    mp4: "/demo/payout-ledger.mp4",
    webm: "/demo/payout-ledger.webm",
    poster: "/demo/payout-ledger-poster.jpg",
    label:
      "Screen recording of the Payout Ledger demo: a dropped webhook is sent, the checks run, and reconciliation flags the mismatch",
    caption:
      "A dropped webhook is sent, the checks run, and reconciliation flags the payout the ledger has fallen behind on.",
  },
  door: { motif: "sun", paint: "green" } satisfies Door,
  street: {
    no: "N° 02",
    note: "Open source",
    line: "A payout monitor on a double-entry ledger that cannot go negative. 99 tests.",
  } satisfies Street,
};

export type DiagramSpec = {
  /** Columns left to right; each holds the nodes stacked in it. */
  columns: { id: string; label: string; icon: IconName }[][];
  edges: [from: string, to: string][];
  caption: string;
};

export type IconName =
  | "user"
  | "server"
  | "database"
  | "card"
  | "webhook"
  | "shield"
  | "bell"
  | "radio"
  | "send"
  | "route"
  | "mail"
  | "message"
  | "chart"
  | "ticket"
  | "gift"
  | "video"
  | "git"
  | "rocket"
  | "check"
  | "layers"
  | "gateway"
  | "phone"
  | "box"
  | "activity";

/** A screenshot of a page anyone can open without logging in. */
export type Shot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  frame: "browser" | "phone";
  /** Shown in the browser frame's address bar. */
  url?: string;
};

/** A short, silent screen recording. */
export type Clip = {
  mp4: string;
  webm: string;
  poster: string;
  label: string;
  caption: string;
  frame: "browser" | "phone";
  url?: string;
};

export type Project = {
  slug: string;
  title: string;
  company: string;
  year: string;
  /** One line for the card. */
  summary: string;
  why: string;
  built: string[];
  outcome?: string;
  stack: string[];
  links: { label: string; href: string }[];
  visual:
    | { kind: "image"; src: string; alt: string; width: number; height: number }
    | { kind: "diagram"; diagram: DiagramSpec };
  note?: string;
  /** Sections of a case study that covers several pieces of work. */
  parts?: {
    title: string;
    why?: string;
    built: string[];
    outcome?: string;
    diagram?: DiagramSpec;
  }[];
  /** Older work, listed after an "Earlier" divider. */
  earlier?: boolean;
  /** Picture for the card and the top of the case study. */
  cover?: Shot;
  clip?: Clip;
  gallery?: Shot[];
  door: Door;
  /** Set for the doors shown on the home page's street. */
  street?: Street;
};

// The Potluck case study draws this twice: as its visual and beside its
// payments part.
const PAYMENTS_DIAGRAM: DiagramSpec = {
  columns: [
    [
      { id: "checkout", label: "Checkout", icon: "card" },
      { id: "webhooks", label: "Stripe webhooks", icon: "webhook" },
    ],
    [{ id: "verify", label: "Server verification", icon: "shield" }],
    [
      { id: "order", label: "Order and stock", icon: "box" },
      { id: "recon", label: "Reconciliation", icon: "activity" },
      { id: "alerts", label: "Payout alerts", icon: "bell" },
    ],
  ],
  edges: [
    ["checkout", "verify"],
    ["webhooks", "verify"],
    ["verify", "order"],
    ["verify", "recon"],
    ["verify", "alerts"],
  ],
  caption:
    "Nothing the client sends is trusted: the server verifies with Stripe before an order is paid.",
};

export const projects: Project[] = [
  {
    slug: "solvedblue",
    title: "Solvedblue",
    company: "Solvedblue",
    year: "2026",
    door: { motif: "star", paint: "blue" },
    street: {
      no: "N° 01",
      note: "2026 · now",
      line: "The web app, the sending engine and the releases of a US business messaging platform.",
    },
    summary:
      "A US business messaging platform: I built its web app and its sending engine, and ship its production releases.",
    why: "Solvedblue is a US business messaging platform. I am a founding engineer there: I built the web app and led its redesign, built the sending engine, and ship the production releases.",
    built: [
      "The web app, in React and TypeScript, and its redesign: accessibility failures cut from 530 to 2, Lighthouse accessibility 100 on the six main screens, and the first JavaScript file cut from 1.4 MB to 77 kB.",
      "The sending engine: one queue per line, paced at one message every 15 seconds, with warm-up limits for new lines and opt-out and quiet-hours rules.",
      "Production releases from v0.2.0 to v0.4.0, with blue-green deploys and automatic rollback. I approve every merge and deploy.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "WebSockets",
      "AWS",
    ],
    links: [{ label: "Solvedblue", href: "https://solvedblue.com" }],
    cover: {
      src: "/work/solvedblue-home.png",
      alt: "The Solvedblue home page: the headline 'Stop sending texts people ignore! Send iMessages they answer.' beside an example iMessage conversation",
      caption: "The public home page.",
      width: 1440,
      height: 900,
      frame: "browser",
      url: "solvedblue.com",
    },
    visual: {
      kind: "diagram",
      diagram: {
        columns: [
          [{ id: "message", label: "Message", icon: "message" }],
          [{ id: "rules", label: "Opt-out, quiet hours", icon: "shield" }],
          [{ id: "queues", label: "One queue per line", icon: "layers" }],
          [{ id: "lines", label: "Sending lines", icon: "send" }],
        ],
        edges: [
          ["message", "rules"],
          ["rules", "queues"],
          ["queues", "lines"],
        ],
        caption:
          "Every message passes the opt-out and quiet-hours rules, then waits its turn in its line's queue: one message every 15 seconds, within a new line's warm-up limit.",
      },
    },
  },
  {
    slug: "potluck",
    door: { motif: "tree", paint: "yellow" },
    street: {
      no: "N° 03",
      note: "2026",
      line: "Stripe Connect payments, live shopping and realtime chat for a US marketplace.",
    },
    cover: {
      src: "/work/potluck-how-it-works.jpg",
      alt: "Potluck's How it works page, with four steps for customers and four for chefs",
      caption:
        "How Potluck worked: customers paid when they ordered, and the chef was paid after pickup.",
      width: 1440,
      height: 900,
      frame: "browser",
      url: "bigpotluck.com/how-it-works",
    },
    clip: {
      mp4: "/demo/potluck-mobile.mp4",
      webm: "/demo/potluck-mobile.webm",
      poster: "/demo/potluck-mobile-poster.jpg",
      label:
        "Screen recording of Potluck on a phone: scrolling the feed, opening a kitchen page, then a product page",
      caption:
        "Potluck on a phone: the feed, a kitchen page, then a product page.",
      frame: "phone",
    },
    gallery: [
      {
        src: "/work/potluck-kitchen.jpg",
        alt: "A kitchen page on Potluck with Follow and Message buttons and a menu",
        caption:
          "A kitchen page. Message opened a thread with the seller before any order existed.",
        width: 1440,
        height: 900,
        frame: "browser",
        url: "bigpotluck.com/profile",
      },
      {
        src: "/work/potluck-feed.jpg",
        alt: "The Potluck home feed: a grid of homemade baked goods with prices and seller names",
        caption:
          "The home feed. Server-rendering its first image is what removed the LCP delay.",
        width: 1440,
        height: 900,
        frame: "browser",
        url: "bigpotluck.com",
      },
      {
        src: "/work/potluck-item-phone.jpg",
        alt: "A product page on a phone: a chocolate chip cookie at five dollars, with pickup or delivery and an Add to cart button",
        caption:
          "A product page. The price shown was set on the server, never taken from the client.",
        width: 780,
        height: 1688,
        frame: "phone",
      },
      {
        src: "/work/potluck-live.jpg",
        alt: "The Live shows page on Potluck, listing upcoming shows",
        caption:
          "The public Live shows page, where viewers saved a spot for an upcoming show.",
        width: 1440,
        height: 900,
        frame: "browser",
        url: "bigpotluck.com/live",
      },
      {
        src: "/work/potluck-kitchen-phone.jpg",
        alt: "The same kitchen page on a phone",
        caption: "The same page on a phone, where most buyers were.",
        width: 780,
        height: 1688,
        frame: "phone",
      },
    ],
    title: "Potluck",
    company: "Potluck",
    year: "2026",
    summary:
      "Founding engineer: the Stripe Connect payments stack, the live-shopping product, realtime messaging and the release pipeline of a US live-shopping marketplace.",
    why: "Potluck was a US marketplace where home bakers sold on camera. I was its founding engineer from June to October 2026 and owned the parts with the least room for error: payments, production infrastructure and the realtime systems.",
    built: [],
    parts: [
      {
        title: "Payments on Stripe Connect",
        why: "I owned the payments stack: checkout, transfers, payouts, webhooks and reconciliation. In a marketplace, every one of those has to be right for both the buyer and the seller.",
        built: [
          "An order is marked paid only after the payment is verified server-side against Stripe, with inventory decremented exactly once.",
          "Checkout validation that rejects client-supplied prices, items no longer on sale and quantities above stock, covered by a suite of attack tests.",
          "Alerts for failed and stuck payouts.",
          "A daily reconciliation of the database against Stripe that classifies every mismatch by cause.",
        ],
        outcome:
          "Payout Ledger is a from-scratch public rebuild of these ideas. It shares no code with Potluck.",
        diagram: PAYMENTS_DIAGRAM,
      },
      {
        title: "Potluck LIVE",
        why: "Potluck's live-shopping product, where home bakers sold on camera. I built it end to end.",
        built: [
          "A public sign-up page per show, with one-field, phone-only signup.",
          "A token ledger kept entirely on the server (earn, spend, referrals) whose balances can never go negative.",
          "Show scheduling, a pre-show console for hosts, live sign-up analytics, giveaways and an admin console.",
        ],
        outcome:
          "Shipped to production through idempotent migrations, with headless test suites covering the flows.",
        diagram: {
          columns: [
            [{ id: "signup", label: "Show sign-up", icon: "phone" }],
            [{ id: "ledger", label: "Token ledger", icon: "ticket" }],
            [
              { id: "console", label: "Host console", icon: "video" },
              { id: "giveaway", label: "Giveaways", icon: "gift" },
              { id: "analytics", label: "Live analytics", icon: "chart" },
            ],
          ],
          edges: [
            ["signup", "ledger"],
            ["ledger", "console"],
            ["ledger", "giveaway"],
            ["ledger", "analytics"],
          ],
          caption:
            "Sign-ups earn tokens in a server-only ledger that feeds the show console, giveaways and analytics.",
        },
      },
      {
        title: "Realtime messaging",
        why: "Buyers and sellers needed to talk before and after an order, in real time, without the client ever being trusted with write access.",
        built: [
          "PostgreSQL is the system of record; messages are mirrored by the server to a realtime database.",
          "Clients are read-only, using short-lived tokens that carry the threads the user belongs to.",
          "Per-order threads, system messages at order events, pre-purchase direct messages and admin oversight.",
        ],
        outcome: "About 750 ms from send to display across browsers.",
        diagram: {
          columns: [
            [{ id: "sender", label: "Sender", icon: "user" }],
            [{ id: "api", label: "API server", icon: "server" }],
            [
              { id: "pg", label: "PostgreSQL", icon: "database" },
              { id: "rtdb", label: "Realtime mirror", icon: "radio" },
            ],
            [{ id: "reader", label: "Read-only client", icon: "message" }],
          ],
          edges: [
            ["sender", "api"],
            ["api", "pg"],
            ["api", "rtdb"],
            ["rtdb", "reader"],
          ],
          caption:
            "Writes go through the server to Postgres; clients only ever read the mirror.",
        },
      },
      {
        title: "Infrastructure and release pipeline",
        why: "The team needed to ship to production many times a week without anyone babysitting a deploy.",
        built: [
          "Postgres with backups, object storage with scoped permissions, and TLS.",
          "Push-to-main auto-deploy that confirms the new version is serving before it runs migrations.",
          "A Playwright visual and accessibility suite behind a 25-check smoke test.",
          "Performance work: self-hosted fonts and a server-rendered first feed image removed 5.7 to 8.1 seconds of LCP load delay.",
        ],
        outcome:
          "I also led release engineering: cutting releases, reviewing PRs, setting review conventions and onboarding new engineers.",
        diagram: {
          columns: [
            [{ id: "push", label: "Push to main", icon: "git" }],
            [{ id: "deploy", label: "Build and deploy", icon: "rocket" }],
            [{ id: "version", label: "Version check", icon: "check" }],
            [
              { id: "migrate", label: "Migrations", icon: "database" },
              { id: "smoke", label: "Smoke tests", icon: "shield" },
            ],
          ],
          edges: [
            ["push", "deploy"],
            ["deploy", "version"],
            ["version", "migrate"],
            ["version", "smoke"],
          ],
          caption:
            "Migrations only run once the new version is confirmed to be serving.",
        },
      },
    ],
    stack: [
      "Stripe Connect",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Playwright",
      "Firebase Realtime Database",
      "AWS",
      "GitHub Actions",
      "Sentry",
    ],
    links: [
      {
        label: "Payout Ledger, the public rebuild",
        href: "https://payout-ledger-gamma.vercel.app",
      },
    ],
    visual: { kind: "diagram", diagram: PAYMENTS_DIAGRAM },
  },
  {
    slug: "tnpay",
    door: { motif: "lozenge", paint: "sky" },
    street: {
      no: "N° 04",
      note: "Open source",
      line: "Typed SDKs for Tunisia's payment gateways. Three packages on npm.",
    },
    title: "tnpay",
    company: "Open source",
    year: "2026",
    summary:
      "Typed SDKs for Tunisia's payment gateways, with webhook handlers that verify before they act.",
    why: "Tunisia's online payments reached 19 million transactions in 2025, through about a thousand sites. More than 600 public repositories integrate Konnect or Flouci by hand, and the only JavaScript package for either had 32 downloads a month. Both gateways notify a shop with an unsigned GET that anyone could forge. tnpay makes the safe integration the easy one.",
    built: [
      "Typed clients for Konnect and Flouci: create a payment, read it back, refund it.",
      "A webhook handler that takes only the reference from the request, fetches the payment from the gateway, and runs your code once per payment however many times the webhook is delivered.",
      "A fake Konnect and a fake Flouci, in-process, so tests and local development need no account.",
      "Runs on Node 20+ and edge runtimes; one function serves as a Next.js route handler.",
    ],
    outcome:
      "Three packages on npm, 75 tests including a property test that delivers webhooks in random orders, a live checkout demo on the Konnect sandbox, and two bugs found and fixed against the real API.",
    stack: ["TypeScript", "Node.js", "Vitest", "fast-check", "Next.js"],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/JalelDridi/tnpay",
      },
      { label: "Checkout demo", href: "https://tnpay-demo.vercel.app" },
      {
        label: "@tnpay/konnect on npm",
        href: "https://www.npmjs.com/package/@tnpay/konnect",
      },
    ],
    visual: {
      kind: "diagram",
      diagram: {
        columns: [
          [{ id: "shop", label: "Your checkout", icon: "card" }],
          [
            { id: "konnect", label: "Konnect", icon: "webhook" },
            { id: "flouci", label: "Flouci", icon: "webhook" },
          ],
          [{ id: "verify", label: "Verify by lookup", icon: "shield" }],
          [{ id: "once", label: "onPaid, once", icon: "check" }],
        ],
        edges: [
          ["shop", "konnect"],
          ["shop", "flouci"],
          ["konnect", "verify"],
          ["flouci", "verify"],
          ["verify", "once"],
        ],
        caption:
          "The webhook proves nothing on its own: the handler asks the gateway, then acts once.",
      },
    },
  },
  {
    slug: "deal-grader",
    door: { motif: "rows", paint: "night" },
    cover: {
      src: "/work/deal-grader-report.jpg",
      alt: "A Deal Grader report: a score of 77 out of 100 labelled Strong Exit, a score breakdown, price against the market, and nearby off-market deals",
      caption:
        "A public report page. The score updated live as the price and down payment sliders moved.",
      width: 1440,
      height: 900,
      frame: "browser",
      url: "grade.offa.com/report",
    },
    clip: {
      mp4: "/demo/deal-grader.mp4",
      webm: "/demo/deal-grader.webm",
      poster: "/demo/deal-grader-poster.jpg",
      label:
        "Screen recording scrolling through a Deal Grader report: score, value estimate, rental income, financing calculator, neighbourhood data and nearby deals",
      caption:
        "Scrolling through a public report: score, value estimate, rental income, financing, neighbourhood and nearby deals.",
      frame: "browser",
      url: "grade.offa.com/report",
    },
    gallery: [
      {
        src: "/work/deal-grader-financing.jpg",
        alt: "The financing calculator and neighbourhood profile sections of a Deal Grader report",
        caption:
          "Financing calculator with live monthly cash flow, above the neighbourhood profile.",
        width: 1440,
        height: 900,
        frame: "browser",
        url: "grade.offa.com/report",
      },
      {
        src: "/work/deal-grader-nearby.jpg",
        alt: "A grid of nearby off-market property listings with photos, prices and after-repair values",
        caption: "Nearby off-market deals, pulled from live marketplace data.",
        width: 1440,
        height: 900,
        frame: "browser",
        url: "grade.offa.com/report",
      },
    ],
    title: "Deal Grader",
    company: "Offa.com",
    year: "2026",
    summary:
      "A public tool, built and launched at Offa.com, that scored any US real-estate deal in about 30 seconds.",
    why: "A free public tool that scored a US real-estate deal in about 30 seconds, built to bring investors to Offa's marketplace.",
    built: [
      "Interactive underwriting inputs with a score that updated as you typed.",
      "Address autocomplete and a map of nearby off-market listings, connected to live marketplace data.",
      "Shareable report pages that search engines could index.",
      "Hardened for a public launch: it degraded gracefully when a data source was down, blocked abuse and validated US addresses.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Google Places API", "AWS"],
    links: [],
    visual: {
      kind: "image",
      src: "/work/deal-grader.png",
      alt: "The Deal Grader page: a form asking for a property address, price, beds and baths, with a Grade This Deal button",
      width: 1440,
      height: 900,
    },
  },
  {
    slug: "kora",
    door: { motif: "fish", paint: "red" },
    street: {
      no: "N° 05",
      note: "Side project",
      line: "Daily football games for Tunisia, in Derja and French.",
    },
    cover: {
      src: "/work/kora-chkoun.png",
      alt: "Chkoun?, Kora's daily puzzle, in French: a grid of guesses with some fields revealed",
      caption: "Chkoun?, the daily puzzle, in French.",
      width: 1280,
      height: 1306,
      frame: "browser",
      url: "kora-tn.vercel.app/fr/chkoun",
    },
    title: "Kora",
    company: "Open source · side project",
    year: "2026",
    summary:
      "A daily guess-the-footballer game for Tunisia, in Derja (Arabic script and Arabizi) and French, with its own data pipeline.",
    why: "Daily sports puzzles exist for the big leagues and not for Tunisian football. Kora is a hub of small daily games about the national team and Ligue 1, built to have real Tunisian players, not just code.",
    built: [
      "Chkoun?, a daily guess-the-footballer puzzle in Derja and French, with a result card, a share grid and streaks.",
      "A data pipeline from Wikidata, English and French Wikipedia and Wikimedia Commons, with provenance and a confidence level for every field, synced into Postgres on deploy.",
      "A nightly workflow that proposes a data pull request, an admin calendar, and Sources and privacy pages.",
      "More than a thousand automated tests across unit, database and browser suites, with a Lighthouse budget in CI.",
    ],
    outcome: "Live since 6 October 2026, with a new puzzle every day.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Playwright"],
    links: [
      { label: "Play Kora", href: "https://kora-tn.vercel.app" },
      { label: "Source on GitHub", href: "https://github.com/JalelDridi/kora" },
    ],
    visual: {
      kind: "image",
      src: "/work/kora-chkoun.png",
      alt: "Chkoun?, Kora's daily puzzle, in French: a grid of guesses with some fields revealed",
      width: 1280,
      height: 1306,
    },
  },
  {
    slug: "spyder",
    door: { motif: "sun", paint: "sky" },
    title: "Spyder",
    company: "Offa.com",
    year: "2026",
    summary:
      "A multi-provider SMS and email platform sending 14,000+ messages a week.",
    why: "A multi-provider SMS and email platform that replaced part of Offa's dependence on its CRM for outbound campaigns.",
    built: [
      "Routing across several providers, with failover when one has delivery problems.",
      "Contact management and campaign sends with attribution.",
      "Automated triage of delivery failures.",
    ],
    outcome:
      "14,000+ messages a week at 99.99% delivery reliability, with 35% less CRM dependency and 20% lower delivery cost.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React"],
    links: [],
    visual: {
      kind: "diagram",
      diagram: {
        columns: [
          [{ id: "campaign", label: "Campaign", icon: "send" }],
          [{ id: "router", label: "Provider router", icon: "route" }],
          [
            { id: "sms1", label: "SMS provider", icon: "message" },
            { id: "sms2", label: "Failover provider", icon: "message" },
            { id: "email", label: "Email provider", icon: "mail" },
          ],
          [{ id: "triage", label: "Delivery triage", icon: "activity" }],
        ],
        edges: [
          ["campaign", "router"],
          ["router", "sms1"],
          ["router", "sms2"],
          ["router", "email"],
          ["sms1", "triage"],
          ["sms2", "triage"],
          ["email", "triage"],
        ],
        caption:
          "Messages are routed across providers, with failover and automated triage of failures.",
      },
    },
  },
  {
    slug: "inspection-platform",
    door: { motif: "lozenge", paint: "green" },
    earlier: true,
    title: "Field-inspection platform",
    company: "Pearls Consulting",
    year: "2025",
    summary:
      "A web and mobile inspection platform, deployed to Kubernetes through GitLab CI/CD.",
    why: "My end-of-studies project: a full-stack platform for running field inspections, with a web app and a mobile app.",
    built: [
      "The web application in Laravel 12 and React with TypeScript, and the mobile app in React Native.",
      "GitLab CI/CD pipelines that deploy to Kubernetes.",
      "Infrastructure provisioned with Terraform.",
      "Observability with Prometheus and Grafana.",
    ],
    stack: [
      "Laravel",
      "React",
      "React Native",
      "Kubernetes",
      "Terraform",
      "GitLab CI/CD",
    ],
    links: [],
    visual: {
      kind: "diagram",
      diagram: {
        columns: [
          [{ id: "ci", label: "GitLab CI/CD", icon: "git" }],
          [{ id: "k8s", label: "Kubernetes", icon: "layers" }],
          [
            { id: "web", label: "Web app", icon: "server" },
            { id: "mobile", label: "Mobile API", icon: "phone" },
          ],
          [{ id: "obs", label: "Prometheus, Grafana", icon: "chart" }],
        ],
        edges: [
          ["ci", "k8s"],
          ["k8s", "web"],
          ["k8s", "mobile"],
          ["web", "obs"],
          ["mobile", "obs"],
        ],
        caption:
          "Pipelines deploy to Kubernetes on infrastructure defined in Terraform.",
      },
    },
  },
  {
    slug: "event-orchestrator",
    door: { motif: "rows", paint: "yellow" },
    earlier: true,
    title: "Event Orchestrator",
    company: "ESPRIT · team project",
    year: "2024",
    summary:
      "An event-management platform built as Spring Boot microservices with Kafka and Kubernetes.",
    why: "A university team project: an event-management platform built as microservices, to learn how a distributed system is put together and deployed.",
    built: [
      "Spring Boot services behind an API gateway, with service discovery and a central configuration server.",
      "Real-time notifications through Apache Kafka.",
      "An Angular frontend, with Docker Compose and Kubernetes manifests for deployment.",
    ],
    note: "Built by a team of six. The repository is public.",
    stack: ["Spring Boot", "Angular", "Kafka", "Docker", "Kubernetes"],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/JalelDridi/pi-event-management-application",
      },
    ],
    visual: {
      kind: "diagram",
      diagram: {
        columns: [
          [{ id: "ui", label: "Angular app", icon: "user" }],
          [{ id: "gw", label: "API gateway", icon: "gateway" }],
          [
            { id: "events", label: "Event service", icon: "server" },
            { id: "users", label: "User service", icon: "server" },
          ],
          [{ id: "kafka", label: "Kafka notifications", icon: "bell" }],
        ],
        edges: [
          ["ui", "gw"],
          ["gw", "events"],
          ["gw", "users"],
          ["events", "kafka"],
        ],
        caption: "Services sit behind a gateway and notify through Kafka.",
      },
    },
  },
];

export type EpisodeStatus = "NOW" | "LIVE" | "SHIPPED";

/** One piece of work on the home page's reel. */
export type Episode = {
  slug: string;
  href: string;
  /** Shown as a file name, e.g. "eps1.0_solvedblue.ts". */
  file: string;
  title: string;
  kind: string;
  year: string;
  /** One sentence. */
  line: string;
  status: EpisodeStatus;
  /** `dark` marks a screenshot that is already dark, so the reel dims it less. */
  still: { src: string; width: number; height: number; dark?: boolean };
};

function projectBySlug(slug: string): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`No project with the slug "${slug}"`);
  return project;
}

/** A project's title, year and line on the reel: its street line, or its summary. */
function projectEpisode(slug: string, line: "street" | "summary" = "street") {
  const project = projectBySlug(slug);
  const sentence = line === "summary" ? project.summary : project.street?.line;
  if (!sentence) throw new Error(`The project "${slug}" has no ${line} line`);
  return { title: project.title, year: project.year, line: sentence };
}

const fileName = (series: number, index: number, slug: string) =>
  `eps${series}.${index}_${slug.replaceAll("-", "")}.ts`;

/** The reel, in order. Every sentence comes from `projects` or `flagship`. */
const REEL: Omit<Episode, "href" | "file">[] = [
  {
    slug: "solvedblue",
    status: "NOW",
    kind: "Current job",
    ...projectEpisode("solvedblue"),
    still: { src: "/work/solvedblue-home.png", width: 1440, height: 900 },
  },
  {
    slug: "payout-ledger",
    status: "LIVE",
    kind: "Open source",
    title: flagship.name,
    year: "2026",
    line: flagship.street.line,
    still: { src: "/payout-ledger.png", width: 2400, height: 3000 },
  },
  {
    slug: "potluck",
    status: "SHIPPED",
    kind: "Founding engineer",
    ...projectEpisode("potluck"),
    still: { src: "/work/potluck-feed.jpg", width: 1440, height: 900 },
  },
  {
    slug: "tnpay",
    status: "LIVE",
    kind: "Open source",
    ...projectEpisode("tnpay"),
    still: { src: "/work/tnpay.png", width: 1440, height: 900 },
  },
  {
    slug: "kora",
    status: "LIVE",
    kind: "Side project",
    ...projectEpisode("kora"),
    still: {
      src: "/work/kora-chkoun.png",
      width: 1280,
      height: 1306,
      dark: true,
    },
  },
  {
    slug: "deal-grader",
    status: "SHIPPED",
    kind: "Offa.com",
    ...projectEpisode("deal-grader", "summary"),
    still: { src: "/work/deal-grader-report.jpg", width: 1440, height: 900 },
  },
];

export const episodes: Episode[] = REEL.map((episode, index) => ({
  ...episode,
  href: `/work/${episode.slug}`,
  file: fileName(1, index, episode.slug),
}));

/** Older work, listed quietly under the reel. */
export const earlierEpisodes = [
  "spyder",
  "inspection-platform",
  "event-orchestrator",
].map((slug, index) => {
  const project = projectBySlug(slug);
  return {
    href: `/work/${slug}`,
    file: fileName(0, index, slug),
    title: project.title,
    year: project.year,
  };
});

export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "PHP", "Python", "Java (academic)"],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "WebSockets",
      "Laravel",
    ],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "React Native", "Tailwind CSS"],
  },
  {
    group: "Payments",
    items: ["Stripe", "Stripe Connect", "Webhooks", "Reconciliation"],
  },
  {
    group: "Cloud and DevOps",
    items: [
      "AWS",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "GitLab CI/CD",
    ],
  },
  {
    group: "Quality",
    items: ["Playwright", "Vitest", "Sentry", "Prometheus", "Grafana"],
  },
];

/** The hero's account summary: one row per project, each value from the CV or the repo. */
export const ledger = {
  title: "Account summary",
  asOf: "as of today",
  rows: [
    {
      name: "Payout Ledger",
      detail: "Open-source payout monitor with a live demo",
      value: "99 tests · 8 design records",
      href: flagship.repo,
    },
    {
      name: "tnpay",
      detail: "Typed SDKs for Tunisia's payment gateways",
      value: "3 packages on npm · 75 tests",
      href: "https://github.com/JalelDridi/tnpay",
    },
    {
      name: "Kora",
      detail: "Daily football puzzle in Derja and French",
      value: "live every day since 6 Oct 2026",
      href: "https://kora-tn.vercel.app",
    },
    {
      name: "Spyder",
      detail: "Multi-provider messaging platform at Offa.com",
      value: "14,000+ messages a week · 99.99% delivered",
      href: "/work/spyder",
    },
    {
      name: "Potluck",
      detail: "Stripe Connect payments stack and production infrastructure",
      value: "owned Jun – Oct 2026",
      href: "/work/potluck",
    },
  ] as { name: string; detail: string; value: string; href?: string }[],
  total: { label: profile.availability, value: "Bizerte · UTC+1" },
};

/** Each role carries a small closed door in the paint of its work. */
export const experience = [
  {
    role: "Founding Engineer",
    company: "Solvedblue",
    href: "https://solvedblue.com",
    detail: "US business messaging platform · fully remote",
    period: "Oct 2026 – present",
    door: { motif: "star", paint: "blue" } satisfies Door,
    summary:
      "Built the web app and led its redesign. Built the sending engine: per-line queues, warm-up limits, opt-out and quiet-hours rules. Ship production releases with blue-green deploys and automatic rollback.",
  },
  {
    role: "Founding Engineer",
    company: "Potluck",
    detail: "US live-shopping marketplace · fully remote",
    period: "Jun 2026 – Oct 2026",
    door: { motif: "tree", paint: "yellow" } satisfies Door,
    summary:
      "Owned the Stripe Connect payments stack and production infrastructure. Built the live-shopping product and realtime messaging. Led releases and PR review.",
  },
  {
    role: "Software Engineer",
    company: "Offa.com",
    detail: "US real-estate marketplace · fully remote",
    period: "Jan 2026 – Jun 2026",
    door: { motif: "rows", paint: "night" } satisfies Door,
    summary:
      "Built and launched Deal Grader and Spyder, a multi-provider messaging platform. Replaced polling with WebSocket notifications.",
  },
  {
    role: "Software Engineer, end-of-studies internship",
    company: "Pearls Consulting",
    detail: "Tunis",
    period: "Feb 2025 – Aug 2025",
    door: { motif: "lozenge", paint: "green" } satisfies Door,
    summary:
      "Built a field-inspection platform in Laravel, React and React Native, with CI/CD to Kubernetes and Terraform.",
  },
  {
    role: "DevOps & Web Consultant, part-time",
    company: "Pearls Consulting",
    detail: "Tunis · alongside studies",
    period: "Jul 2024 – Jan 2025",
    door: { motif: "lozenge", paint: "green" } satisfies Door,
    summary:
      "Laravel deployments with 30% better uptime; CI/CD automation that cut manual deploys by 60%.",
  },
];

export const education =
  "Engineering degree in Computer Science (IT Architecture & Cloud Computing), ESPRIT, Tunis, 2025.";

/** The personal section. Every sentence here is Jalel's to approve. */
export const about = {
  title: "From keeping servers up to moving money",
  portrait: {
    src: "/me/jalel.webp",
    alt: "Mohamed Jalel Dridi, smiling, in glasses and a navy sweater",
    width: 1150,
    height: 1290,
  },
  paragraphs: [
    "I started on the infrastructure side. After two years of preparatory classes at IPEI El Manar I studied IT architecture and cloud computing at ESPRIT in Tunis, and my first paid work was at Pearls Consulting: deploying Laravel applications, automating releases, then building a field-inspection platform and the Kubernetes pipeline that shipped it.",
    "In January 2026 I joined the team behind Offa.com, a US real-estate marketplace, and moved from running software to building products: first Deal Grader, then Spyder. In June I followed the same founding team to Potluck as its founding engineer, and took on the part with the least room for error: the payments. Since October 2026 I have been a founding engineer at Solvedblue, a US business messaging platform.",
    "The infrastructure habit stayed. I ask what happens when a webhook is late, a deploy stops halfway or two requests race for one balance, and I would rather have the database refuse a wrong state than trust every caller to avoid it. Payout Ledger is that habit, written down in public.",
  ],
  facts: [
    { label: "Based in", value: "Bizerte, on Tunisia's north coast" },
    {
      label: "Working",
      value: "Fully remote with US teams since January 2026",
    },
    { label: "Speaks", value: "Arabic, English and French" },
    { label: "Studied", value: "IT architecture and cloud computing, ESPRIT" },
    { label: "Hours", value: "Flexible: I adapt to the team's time zone." },
    {
      label: "Hiring setup",
      value: "Contractor or employer of record; no visa sponsorship needed.",
    },
  ],
  /** The caption under the portrait. */
  figure: { label: "fig. 1 · Bizerte", coordinates: profile.coordinates },
  clocksCaption: "The time right now at home and across the United States.",
  /** Shown as analogue clocks. The first is home. */
  clocks: [
    { city: "Bizerte", zone: "Africa/Tunis" },
    { city: "New York", zone: "America/New_York" },
    { city: "Chicago", zone: "America/Chicago" },
    { city: "San Francisco", zone: "America/Los_Angeles" },
  ],
};

/** Roles outside engineering, as listed on the CV. */
export const leadership = {
  title: "Leading outside of code",
  intro:
    "Since 2022 I have helped run the El Alia chapter of JCI, Junior Chamber International, a worldwide network of young people who organise projects in their own towns. This year I am its president.",
  organisation: {
    name: "JCI El Alia",
    detail: "Local chapter of Junior Chamber International · Bizerte, Tunisia",
    href: "https://jci-el-alia.pages.dev",
    linkLabel: "The chapter’s website, which I built",
  },
  roles: [
    { year: "2022", role: "Secretary General" },
    { year: "2024", role: "Vice-President" },
    { year: "2026", role: "President" },
  ],
  /** From the chapter's public posts in 2026. */
  activity: {
    label: "The chapter in 2026",
    items: [
      "A career event, Unlock Your Career",
      "A three-day train-the-trainers course",
      "The Coupe El Alia football tournament",
      "A forum on creativity and branding",
    ],
  },
  also: [
    {
      role: "Marketing Manager",
      organisation: "Inceptum Junior Enterprise, ESPRIT",
    },
  ],
  /** The town the chapter is named after. */
  place:
    "El Alia is the hill town near Bizerte that grows the teasel used to card Tunisia's chechias.",
  bridge:
    "It is the same job as leading releases: agree a plan, split the work, keep people informed and make sure it ships.",
};

/** The home page. Every sentence here is Jalel's to approve. */
export const home = {
  headline: "I’m Jalel. I build the parts of an app that can’t go wrong.",
  intro:
    "Payments, messaging and releases. Founding engineer at Solvedblue, fully remote with US teams from Bizerte, Tunisia.",
  portrait: {
    src: "/me/jalel.webp",
    alt: "Mohamed Jalel Dridi, smiling, in glasses and a navy sweater",
    width: 1150,
    height: 1290,
  },
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/about" },
    { label: "CV", href: profile.links.cv },
    { label: "Contact", href: "#contact" },
  ],
  /** Filled in word by word as the page scrolls; from the About text. */
  statement:
    "I ask what happens when a webhook is late, a deploy stops halfway or two requests race for one balance.",
  career: { title: "Where I have worked", more: "More about me" },
  also: { label: "Also built", slugs: ["tnpay", "deal-grader", "spyder"] },
  contact: { title: "Hiring? Write to me.", note: profile.availability },
};

/** What a panel shows as its proof. */
export type PanelProof =
  | { kind: "count"; before?: string; from: number; to: number }
  | { kind: "race"; total: number; paid: number }
  | { kind: "steps"; steps: { year: string; role: string }[] };

/** One project on the home page, in the colour of its product. */
export type Panel = {
  title: string;
  line: string;
  href: string;
  action: string;
  color: string;
  proof: PanelProof;
  caption?: string;
  shots: { src: string; width: number; height: number; phone?: boolean }[];
};

export const panels: Panel[] = [
  {
    title: "Solvedblue",
    line: "The web app and the sending engine of a US business messaging platform. My job today.",
    href: "/work/solvedblue",
    action: "See how it works",
    color: "#0b57d6",
    proof: { kind: "count", before: "530 to ", from: 530, to: 2 },
    caption: "accessibility failures, after the redesign I led",
    shots: [{ src: "/work/solvedblue-home.png", width: 1440, height: 900 }],
  },
  {
    title: "Payout Ledger",
    line: "Watches the money a marketplace owes its sellers. Open source, with a live demo.",
    href: "/work/payout-ledger",
    action: "Try to break it",
    color: "#171717",
    proof: { kind: "race", total: 25, paid: 10 },
    caption:
      "25 payouts race for a balance that covers 10. Exactly 10 go through.",
    shots: [
      { src: "/demo/payout-ledger-poster.jpg", width: 1440, height: 900 },
    ],
  },
  {
    title: "Potluck",
    line: "Payments, live shopping and chat for home bakers in the US.",
    href: "/work/potluck",
    action: "See how it worked",
    color: "#8c2f39",
    proof: { kind: "count", from: 0, to: 14 },
    caption: "attack tests on the checkout",
    shots: [
      {
        src: "/work/potluck-feed-phone.jpg",
        width: 780,
        height: 1688,
        phone: true,
      },
      {
        src: "/work/potluck-item-phone.jpg",
        width: 780,
        height: 1688,
        phone: true,
      },
    ],
  },
  {
    title: "JCI El Alia",
    line: "The website of the youth leadership chapter I lead, in English, French and Arabic.",
    href: "https://jci-el-alia.pages.dev",
    action: "Visit the site",
    color: "#17112e",
    proof: { kind: "steps", steps: leadership.roles },
    shots: [
      { src: "/work/jci-el-alia.jpg", width: 1440, height: 900 },
      {
        src: "/work/jci-el-alia-phone.jpg",
        width: 780,
        height: 1688,
        phone: true,
      },
    ],
  },
  {
    title: "Kora",
    line: "Daily football games for Tunisia, in Derja and French.",
    href: "/work/kora",
    action: "See how it works",
    color: "#0c5c3b",
    proof: { kind: "count", from: 0, to: 8 },
    caption: "tries to guess the player of the day",
    shots: [{ src: "/work/kora-chkoun.png", width: 1280, height: 1306 }],
  },
];

/** The colours of the projects without a panel on the home page. */
const COLORS: Record<string, string> = {
  tnpay: "#1f3a5f",
  "deal-grader": "#0b6b3a",
  spyder: "#5b2a6e",
  "inspection-platform": "#7a4312",
  "event-orchestrator": "#0f4c5c",
};

/** The colour a project's page opens in: its panel's, or its own. */
export function projectColor(slug: string) {
  return (
    panels.find((panel) => panel.href === `/work/${slug}`)?.color ??
    COLORS[slug] ??
    "#171717"
  );
}
