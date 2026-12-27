/**
 * All site copy and data live here. Edit text in this file, not in components.
 * Facts come from resume.md only. Anything marked `draft: true` or
 * `[PLACEHOLDER: …]` is waiting on Devarsh.
 */

export const site = {
  name: "Devarsh Kotak",
  role: "Product Engineer & Designer",
  url: "https://devarshkotak.com",
  description:
    "Devarsh Kotak is a product engineer & designer in India working across UI/UX, full-stack systems, and motorsport telemetry interfaces. He designs in Figma and builds what he designs.",
  location: "India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  timeZoneOffset: "UTC+5:30",
};

// Search and sharing: what Google, Bing and link previews show.
export const seo = {
  // DRAFT: home page title written for Devarsh to edit. Leads with what clients search for; about 50 characters.
  homeTitle: "Devarsh Kotak · UI/UX Designer & Next.js Developer",
  // DRAFT: home page description written for Devarsh to edit. Under 160 characters so Google shows it whole.
  homeDescription:
    "Devarsh Kotak is a UI/UX and product designer in India. He designs websites and product interfaces in Figma, then builds them in Next.js.",
  // Share picture for every page that has no picture of its own.
  shareImage: { url: "/images/og-banner.png", width: 1200, height: 630 },
  // Leave empty when the site is verified by DNS. Paste a code here only if you
  // pick the "HTML tag" method in Google Search Console or Bing Webmaster Tools.
  verification: { google: "", bing: "" },
};

export const contact = {
  email: "devarshkotak44@gmail.com",
  github: { label: "GitHub", href: "https://github.com/Devarsh-44" },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/devarsh-kotak",
  },
  // Google Calendar appointment page for booking a call.
  booking: "https://calendar.app.google/VgHDov5ZLPmK2kRWA",
};

export const studio = {
  name: "RCintel",
  // Every RCintel link (nav pill, Studio Bridge, footer) goes to the live
  // studio site. The in-site /rcintel coming-soon page stays but is unlinked.
  href: "https://rcintel.vercel.app",
  liveUrl: "https://rcintel.vercel.app",
  pill: "Studio",
  descriptor: "Design Studio",
  tagline: "Product, Brand & Motorsport/HMI Studio",
  status: "Launching January 2027",
  meaning: "RCintel stands for Racing + Intelligence.",
  summary:
    "A systems and UI/UX design studio focused on product and brand design, with motorsport telemetry and HMI interfaces as the main niche.",
  role: "Founder",
  // Coming-soon page copy
  comingSoon: {
    // DRAFT: heading is written for Devarsh to edit.
    eyebrow: "Coming soon",
    heading: "A design studio for product, brand and the interfaces people read at speed.",
    services: ["Product design", "Brand identity", "Motorsport telemetry & HMI"],
    contactLabel: "Start a conversation",
    backLabel: "Devarsh Kotak's portfolio",
  },
};

export const nav = [
  { id: "about", label: "about", doodle: "spark" },
  { id: "work", label: "work", doodle: "layers" },
] as const;

export const rail = [
  { id: "top", label: "top", icon: "home" },
  { id: "about", label: "about", icon: "user" },
  { id: "work", label: "work", icon: "grid" },
  { id: "case-studies", label: "case studies", icon: "note" },
  { id: "services", label: "services", icon: "layers" },
  { id: "beliefs", label: "beliefs", icon: "pin" },
  { id: "studio", label: "rcintel", icon: "portal" },
  { id: "lab", label: "lab", icon: "flask" },
  { id: "contact", label: "say hi", icon: "check" },
] as const;

export const hero = {
  // DRAFT: hero pitch, written for Devarsh to edit. The rotating words are the
  // kinds of work in resume.md: brand identity, websites, UI/UX, data, automation.
  taglineLead: "I design and build",
  taglineWords: ["brands", "websites", "interfaces", "data tools", "automations"],
  taglineDraft: true,
  pitch:
    "You brief one person, and I take the project from the first sketch to the live product. Nothing gets lost between design and code, because the same hands do both.",
  primaryCta: "See the work",
  secondaryCta: "Start a project",
  // DRAFT: giant hero word and photo alt text.
  wordmark: "DEVARSH",
  // The hero illustration (from an RCintel poster, recoloured to the
  // portfolio palette and cut out along its own ink line), in four small
  // poses placed across the letters. Decorative: the h1 carries the name.
  figures: {
    sit: { src: "/images/fig-sit.webp", width: 422, height: 900 },
    peek: { src: "/images/fig-peek.webp", width: 778, height: 900 },
    head: { src: "/images/fig-head.webp", width: 475, height: 520 },
  },
};

export const about = {
  eyebrow: "about",
  heading: "Design first. Then I build it.",
  summary: [
    "I'm a designer working across UI/UX, product design and web design. I start in Figma and carry a project through brand identity, interface and interaction.",
    "I also build what I design. My Computer Science background means I can take a site from client requirements to an interactive, animated front end in production.",
    "I'm the founder of RCintel, a design studio for product, brand and motorsport/HMI interfaces, launching January 2027.",
  ],
  focus: ["UI/UX", "Product design", "Web design"],
  portrait: {
    src: "/images/devarsh-stadium.jpg",
    alt: "Devarsh Kotak in a white Brooklyn jacket looking across a packed stadium arena with stage lights and city skyline.",
    caption: "Devarsh Kotak",
    note: "somewhere loud",
  },
  skills: [
    {
      group: "Design",
      items: ["UI/UX", "Product design", "Web design", "Brand identity", "Figma"],
    },
    { group: "Web build", items: ["Next.js", "JavaScript", "HTML/CSS", "Supabase"] },
    {
      group: "Data & backend",
      items: ["Python", "SQL", "FastAPI", "PostgreSQL"],
    },
    { group: "AI & automation", items: ["OpenAI API", "n8n", "LangChain"] },
  ],
};

export const beliefs = {
  eyebrow: "beliefs",
  heading: "Three notes I keep on the desk",
  notes: [
    {
      paper: "ruled",
      text: "Design it and build it. Ideas get lost in the handoff.",
    },
    {
      paper: "grid",
      text: "Clarity first. Correct data that nobody can read is still wrong.",
    },
    {
      paper: "plain",
      text: "Quiet, then precise, then fast.",
    },
  ],
} as const;

export const caseStudiesSection = {
  eyebrow: "case study",
  heading: "Deep dives into systems, branding & telemetry",
  intro:
    "End-to-end breakdowns from first principles: geometry, semantic tokens, HMI architecture, and high-contrast accessibility.",
  viewAllLabel: "View all case studies",
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  deliverables: readonly string[];
  outcome: string;
  /** Address of this service's own page, under /services. */
  slug: string;
  seenIn: readonly { label: string; href: string }[];
};

export const services = {
  eyebrow: "services",
  // DRAFT: heading and intro written for Devarsh to edit.
  heading: "What I take on",
  intro:
    "Brand identity, product UI/UX, and production Next.js — designed and shipped end to end.",
  deliverablesLabel: "Includes",
  seenInLabel: "Seen in",
  // DRAFT: link from each service card to its own page.
  pageLinkLabel: "Full details",
  // DRAFT: action labels for expanding a service row and starting a conversation.
  expandLabel: "Details",
  collapseLabel: "Hide",
  ctaLabel: "Book a call",
  chatLabel: "Or start a brief",
  studioLinkLabel: "Full scope on RCintel",
  items: [
    {
      id: "brand-identity",
      slug: "brand-identity",
      title: "Brand identity",
      description:
        "Marks, colour and type that hold up from a 16 px favicon to hot-foil print.",
      deliverables: [
        "Logo family and lockups",
        "Colour and type system",
        "Brand guidelines",
      ],
      outcome:
        "A brand that holds from a browser tab to a printed card, and a guide that keeps it consistent.",
      seenIn: [{ label: "RCintel Brand System", href: "/case-studies/rcintel" }],
    },
    {
      id: "product-ui-ux",
      slug: "ui-ux-product-design",
      title: "Product UI/UX",
      description:
        "Audits, flows and production interfaces that people understand on first use.",
      deliverables: [
        "UX and IA audit",
        "Flows and prototypes",
        "Production-ready UI",
      ],
      outcome:
        "An interface people understand on first use, designed right down to the edge cases.",
      seenIn: [{ label: "Safal Vidyalaya", href: "/case-studies/safal-vidyalaya" }, { label: "RI360", href: "/case-studies/ri360" }, { label: "Tessra", href: "/case-studies/tessra" }],
    },
    {
      id: "websites-and-motion",
      slug: "website-design-development",
      title: "Websites and motion",
      description:
        "Sites designed and built in Next.js, with motion that explains instead of decorates.",
      deliverables: [
        "Structure and copy",
        "Design and build",
        "Motion and launch",
      ],
      outcome:
        "A fast, accessible site that is live and easy to keep up to date.",
      seenIn: [{ label: "Portfolio v2", href: "/case-studies/portfolio" }, { label: "Wedding RSVP & Guest Portal", href: "/case-studies" }],
    },
    {
      id: "design-systems",
      slug: "design-systems",
      title: "Design systems",
      description:
        "Tokens and components shared by Figma and code, so products stay consistent as they grow.",
      deliverables: [
        "Token architecture",
        "Component kit",
        "Motion specification",
      ],
      outcome:
        "One source of truth that keeps the product consistent as it grows.",
      seenIn: [{ label: "Portfolio v2", href: "/case-studies/portfolio" }, { label: "RCintel Brand System", href: "/case-studies/rcintel" }],
    },
    {
      id: "data-and-telemetry-ui",
      slug: "dashboard-data-ui",
      title: "Data and telemetry UI",
      description:
        "Dense, live data made readable, from race strategy to SaaS dashboards.",
      deliverables: [
        "Custom SVG charts",
        "Data pipelines",
        "HMI and dashboard screens",
      ],
      outcome:
        "Data people can read at a glance and trust, kept current without anyone running it by hand.",
      seenIn: [{ label: "RI360", href: "/case-studies/ri360" }],
    },
  ] satisfies readonly ServiceItem[],
};

/**
 * One page per service, under /services/<slug>. Each page is written around
 * the words a client types into Google for that kind of work, so it can show
 * up for that search. Facts come from the rest of this file only.
 */
export type ServicePage = {
  /** Matches an item id in services.items. */
  id: string;
  meta: { title: string; description: string };
  crumb: string;
  hero: { eyebrow: string; heading: string; lead: string };
  /** Who this service is for, one line each. */
  forWho: readonly string[];
  /** What the client gets, one line each. */
  deliverables: readonly string[];
  /** Case studies that show this service, by slug. */
  work: readonly string[];
  faqs: readonly { q: string; a: string }[];
  /** Short name used in the schema for Google. */
  serviceType: string;
};

// DRAFT: all service page copy below is written for Devarsh to edit.
export const servicePage = {
  crumbParent: "services",
  backLabel: "All services",
  bookCta: "Book a call",
  workCta: "See the work",
  meta: [
    { label: "Based in", value: "India · IST" },
    { label: "Works with", value: "Clients anywhere, remotely" },
    { label: "Design in", value: "Figma" },
    { label: "Build in", value: "Next.js" },
  ],
  sections: {
    forWho: { eyebrow: "who it's for", heading: "Who this is for" },
    deliverables: { eyebrow: "what you get", heading: "What you get" },
    process: {
      eyebrow: "how it works",
      heading: "How a project runs",
      steps: [
        { title: "A 15-minute call", body: "You tell me what you need and what is not working now. I ask about your users and your deadline." },
        { title: "A written scope", body: "I send back what I will make, what I need from you and what it costs, before any work starts." },
        { title: "Design in Figma", body: "You see the screens early and comment on them, so nothing in the build is a surprise." },
        { title: "Build and handover", body: "The same person who designed it builds it, then hands it over so you can keep it up to date." },
      ],
    },
    work: { eyebrow: "proof", heading: "Work that shows it" },
    faqs: { eyebrow: "questions", heading: "Questions clients ask" },
  },
  closingSubject: (title: string) => `A project: ${title}`,
};

export const servicePages: readonly ServicePage[] = [
  {
    id: "brand-identity",
    serviceType: "Brand identity design",
    meta: {
      title: "Brand Identity Designer · Devarsh Kotak",
      description:
        "Logo, colour and type systems with written brand guidelines, designed by Devarsh Kotak, a brand and UI designer in India working with clients remotely.",
    },
    crumb: "brand-identity",
    hero: {
      eyebrow: "Service · Brand identity",
      heading: "A brand identity that holds from a favicon to print.",
      lead: "I design logo families, colour and type systems, and the guidelines that keep them consistent. The same identity then carries into your website and product screens, because I design and build those too.",
    },
    forWho: [
      "New businesses and studios that need a name to look like a real company",
      "Teams whose logo breaks down at small sizes or on dark backgrounds",
      "Founders who want one brand across website, product and print",
    ],
    deliverables: ["Logo family and lockups", "Colour and type system", "Brand guidelines", "Files ready for web and print"],
    work: ["rcintel"],
    faqs: [
      { q: "Can you also design the website for the new brand?", a: "Yes. I design and build websites in Next.js, so the brand goes straight into the site without a handoff." },
      { q: "Where are you based?", a: "India (IST, UTC+5:30). I work with clients remotely." },
      { q: "How do we start?", a: "Book a 15-minute call and tell me about the business. I reply with a written scope." },
    ],
  },
  {
    id: "product-ui-ux",
    serviceType: "UI/UX and product design",
    meta: {
      title: "UI/UX & Product Designer in India · Devarsh Kotak",
      description:
        "UX audits, user flows, prototypes and production-ready UI for web products and apps. Devarsh Kotak designs in Figma and builds what he designs.",
    },
    crumb: "ui-ux-product-design",
    hero: {
      eyebrow: "Service · UI/UX and product design",
      heading: "UI/UX and product design for screens people understand on first use.",
      lead: "I start with what your users are trying to do, map the flows, prototype them in Figma and design the final screens down to the edge cases. Because I also build, the design is made to work in code, not only in a mockup.",
    },
    forWho: [
      "Startups shipping a first version of a web app or product",
      "Teams with a product people find confusing or slow to use",
      "Businesses whose website loses visitors before they enquire",
    ],
    deliverables: ["UX and information architecture audit", "User flows and clickable prototypes", "Production-ready UI in Figma", "A front end built in Next.js, if you want it"],
    work: ["safal-vidyalaya", "ri360", "orbalt", "tessra"],
    faqs: [
      { q: "Do you do UX research or only visual design?", a: "Both. Each project starts with an audit of what users need and where they get stuck, then flows, then visual design." },
      { q: "Can you build the design too?", a: "Yes. I build front ends in Next.js, so the screens you approve are the screens that ship." },
      { q: "How do we start?", a: "Book a 15-minute call. I reply with a written scope before any work starts." },
    ],
  },
  {
    id: "websites-and-motion",
    serviceType: "Website design and development",
    meta: {
      title: "Website Designer & Next.js Developer · Devarsh Kotak",
      description:
        "Websites designed in Figma and built in Next.js by one person, with motion that explains instead of decorates. Devarsh Kotak, web designer and developer in India.",
    },
    crumb: "website-design-development",
    hero: {
      eyebrow: "Service · Website design and development",
      heading: "Websites designed and built by the same person.",
      lead: "I plan the structure and copy, design the site in Figma and build it in Next.js, with motion where it helps people understand. You brief one person, so nothing gets lost between design and code.",
    },
    forWho: [
      "Businesses whose current site looks dated or is hard to use on a phone",
      "Schools, studios and small companies that need a site people can act on",
      "Founders who want a fast site they can keep up to date",
    ],
    deliverables: ["Site structure and copy", "Design in Figma", "Build in Next.js", "Motion, launch and handover"],
    work: ["portfolio", "safal-vidyalaya"],
    faqs: [
      { q: "Will the site work well on phones?", a: "Yes. I design and check every page on small screens as well as desktop." },
      { q: "Can I update the site myself afterwards?", a: "Yes. I hand it over so you can keep it up to date, and explain how." },
      { q: "How do we start?", a: "Book a 15-minute call and show me your current site, if you have one." },
    ],
  },
  {
    id: "design-systems",
    serviceType: "Design systems",
    meta: {
      title: "Design Systems: Figma to Code · Devarsh Kotak",
      description:
        "Design tokens, component kits and motion specs shared by Figma and code, so your product stays consistent as it grows. By Devarsh Kotak, designer and developer.",
    },
    crumb: "design-systems",
    hero: {
      eyebrow: "Service · Design systems",
      heading: "One design system shared by Figma and code.",
      lead: "I set up the tokens, components and motion rules your team designs and builds with, so a new screen looks like the rest of the product without anyone redrawing it.",
    },
    forWho: [
      "Products that look a little different on every screen",
      "Teams where designers and developers keep redoing each other's work",
      "Companies about to add new features or a second product",
    ],
    deliverables: ["Token architecture", "Component kit", "Motion specification", "Documentation your team can follow"],
    work: ["portfolio", "rcintel", "tessra"],
    faqs: [
      { q: "Do you build the components in code too?", a: "Yes. The same tokens drive the Figma file and the code, so they stay in step." },
      { q: "Can you work with an existing product?", a: "Yes. I start by auditing what is there and keep what already works." },
      { q: "How do we start?", a: "Book a 15-minute call and walk me through the product." },
    ],
  },
  {
    id: "data-and-telemetry-ui",
    serviceType: "Dashboard and data UI design",
    meta: {
      title: "Dashboard & Data UI Designer · Devarsh Kotak",
      description:
        "Dashboards, charts and data screens people can read at a glance, from race telemetry to SaaS analytics. Designed and built by Devarsh Kotak with custom SVG charts.",
    },
    crumb: "dashboard-data-ui",
    hero: {
      eyebrow: "Service · Dashboard and data UI",
      heading: "Dashboards and data screens people can read at a glance.",
      lead: "I design dense, live data so it is easy to read and to trust, and I can build the pipeline behind it. RI360 turns 175,606 Formula 1 laps into race traces and a strategy lab, updated after every race.",
    },
    forWho: [
      "SaaS products whose dashboard shows everything and explains nothing",
      "Teams with data in spreadsheets that should be a live screen",
      "Motorsport and HMI projects where screens are read at speed",
    ],
    deliverables: ["Dashboard and HMI screens", "Custom SVG charts", "Data pipelines", "A front end built in React or Next.js"],
    work: ["ri360", "tailrace"],
    faqs: [
      { q: "Can you work with our existing data?", a: "Yes. I can design around your current data and build the pipeline that keeps the screens up to date." },
      { q: "Do you only work on motorsport?", a: "No. Motorsport is where I started, and the same approach works for any product with dense data." },
      { q: "How do we start?", a: "Book a 15-minute call and show me the data and who reads it." },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  tier: "featured" | "small";
  stack: string[];
  points: string[];
  note?: string;
  link?: { label: string; href: string; cta?: string };
  /** In-site case study for this project, shown as a second link on featured cards. */
  study?: string;
  image: string;
  /** A real screenshot to show instead of a drawn visual. */
  shot?: { src: string; alt: string; };
};

export const projects: Project[] = [
  {
    // DRAFT: rewritten from the live site and its repo (github.com/Devarsh-44/R1360), updated 2026-11-21.
    slug: "ri360",
    title: "RI360 (RaceIntel360)",
    kicker: "F1 race analysis site and data pipeline",
    tier: "featured",
    stack: ["Python", "FastF1", "OpenF1", "pandas", "FastAPI", "React", "TypeScript", "d3", "GitHub Actions"],
    points: [
      "Eight seasons of Formula 1 timing data, 175,606 laps from 160 races, turned into race traces, tyre strategies and a strategy lab where you can re-run a race on different tyres. Each new race is added automatically the morning after it's run.",
      "The pipeline found 27,986 duplicated laps in the original export, removed them, and cross-checked 94,490 lap times against the raw timing feed.",
      "I designed it in Figma in a light paper theme and a dark pit wall theme, then built the site in React with hand-built SVG charts.",
    ],
    note: "RI360 launches as an Android app in 2027. It is the first product built in the pit-wall style that RCintel will work in.",
    link: {
      label: "ri360.vercel.app",
      href: "https://ri360.vercel.app/",
      cta: "Open the live site",
    },
    study: "/case-studies/ri360",
    image: "ri360-preview",
  },
  {
    // DRAFT: written from the Orbalt project notes and source (version 1.5.1), 2026-12-27.
    slug: "orbalt",
    title: "Orbalt",
    kicker: "Desktop app: one brain for every AI",
    tier: "featured",
    stack: ["Electron", "JavaScript", "WebGL", "xterm.js", "Ollama"],
    points: [
      "Orbalt is a Windows app where different AIs work as one team. You type one sentence and choose who does what. A brain plans the work, hands out the jobs and checks the result.",
      "The first version was a normal dashboard, and it was confusing. I removed almost everything and let one orb do the talking: white is calm, a bright patch is an AI at work, amber needs you, red is a problem and green is done.",
      "It uses the AI plans you already pay for, or open models on your own computer, and asks before it runs anything important.",
    ],
    note: "I'm testing it in my own work. It isn't public yet.",
    link: {
      label: "orbalt-orb.vercel.app",
      href: "https://orbalt-orb.vercel.app",
      cta: "Build the orb yourself",
    },
    study: "/case-studies/orbalt",
    // The card shows the live orb (OrbaltOrb), not a picture.
    image: "orbalt-preview",
  },
  {
    // DRAFT: written from the Tessra case study on the RCintel studio site
    // (rcintel.vercel.app/work/tessra) and the live concept site, 2026-12-12.
    slug: "tessra",
    title: "Tessra",
    kicker: "Product concept: event badge and lead system",
    tier: "featured",
    stack: ["Next.js", "TypeScript", "SVG drawings", "Design tokens", "Figma"],
    points: [
      "Tessra began as a sketch of a programmable event badge. Research into what exhibitors already pay turned it into a consent-first lead system for trade shows, with the badge as an option.",
      "A design review of the hardware sketch fixed 9 of 10 issues before any board was made. The badge screen is designed for 240 × 320 pixels, read from about two metres, with text at 7 : 1 contrast or more.",
      "One token file drives the badge screens, the exhibitor dashboard and the website.",
    ],
    note: "A self-initiated concept by RCintel, not a commercial product.",
    link: {
      label: "tessra-badge.vercel.app",
      href: "https://tessra-badge.vercel.app/",
      cta: "Open the live site",
    },
    study: "/case-studies/tessra",
    image: "tessra-preview",
    shot: {
      src: "/images/tessra/home.webp",
      alt: "The Tessra concept site: the wordmark with a badge as its T, drawn hardware parts above it, and the line Every handshake counts.",
    },
  },
  {
    // DRAFT: written from the Tailrace case study notes and the live concept site, 2026-12-22.
    // Reframed for SaaS founders 2026-12-27.
    slug: "tailrace",
    title: "Tailrace",
    kicker: "Dashboard concept for SaaS founders",
    tier: "featured",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WebGL", "Recharts"],
    points: [
      "A dashboard for SaaS founders whose product runs on AI agents, and for the teams who look after them. It answers three questions: what is failing, which step broke, and what it all costs.",
      "It gives a plain answer before the chart. The cost screen opens with what has been spent, the forecast for the month and how far that is from the budget, in one sentence.",
      "I designed and built all four screens: Runs, Trace, Cost and Alerts. You can rewind the last nine minutes to see when something went wrong.",
    ],
    note: "A self-initiated concept. The company and all the data are invented.",
    link: {
      label: "tailrace.vercel.app",
      href: "https://tailrace.vercel.app/",
      cta: "Open the live site",
    },
    study: "/case-studies/tailrace",
    // The card shows the dashboard; the live orb is on the case study page.
    image: "tailrace-preview",
    shot: {
      src: "/images/tailrace/dashboard.webp",
      alt: "The Tailrace dashboard: a sphere of coloured particles with one orange area, a list of seven AI agents, a replay bar, and the latest runs below.",
    },
  },
  {
    slug: "safal-vidyalaya",
    title: "Safal Vidyalaya",
    kicker: "School website redesign (client)",
    tier: "featured",
    stack: ["Next.js", "Supabase", "UI/UX"],
    points: [
      // DRAFT: updated to match the project's real status (demo, backend not connected yet).
      "UI/UX redesign of safalvidhyalaya.com for a real school client. Designed first, then built as an interactive, animated Next.js front end. It is a demo for now: the Supabase backend and the school's own photos are still to come.",
    ],
    link: {
      label: "safal-six.vercel.app",
      href: "https://safal-six.vercel.app/",
    },
    study: "/case-studies/safal-vidyalaya",
    image: "safal-preview",
  },
  {
    slug: "rcintel-brand",
    title: "RCintel Brand System & Guidelines",
    kicker: "Studio brand identity & design tokens",
    tier: "small",
    stack: ["Brand Identity", "Design System", "Figma", "Typography", "HMI Tokens"],
    points: [
      "The complete identity system for RCintel, my studio for telemetry, motorsport and high-density HMI interfaces launching January 2027.",
      "Engineered with a cockpit palette (Night Slate, Blue-Gray, Almond, Champagne Foil), an 8-stage rev-counter shift-light motif, and strict multi-token hierarchy.",
    ],
    link: {
      label: "Read interactive case study",
      href: "/case-studies/rcintel",
    },
    image: "rcintel-brand-preview",
  },
  {
    slug: "wedding-rsvp",
    title: "Wedding RSVP Platform",
    kicker: "Freelance client",
    tier: "small",
    stack: ["HTML/CSS/JS", "Google Apps Script", "Google Sheets", "Netlify"],
    points: [
      "A complete RSVP website for a client's wedding, with a Google Sheets backend via Apps Script, deployed on Netlify. I handled it end to end, from requirements to launch.",
    ],
    image: "wedding-rsvp-preview",
  },
];

/**
 * Before/after slider on the Safal Vidyalaya card. Screenshots are in
 * public/images/safal, captured from both live sites in November 2026.
 * DRAFT: labels and alt text written for Devarsh to edit.
 */
export const safalCompare = {
  draft: true,
  sliderLabel: "Slide to compare the old Safal Vidyalaya site with the redesign",
  tabsLabel: "Choose which part of the site to compare",
  before: "Before",
  after: "After",
  caption: "Drag to compare · captured Nov 2026",
  pairs: [
    {
      id: "home",
      tab: "Home page",
      before: {
        src: "/images/safal/before-home.jpg",
        alt: "The previous Safal Vidyalaya home page: a blue and orange header over a slideshow photo of the school building with centred admission text.",
      },
      after: {
        src: "/images/safal/after-home.jpg",
        alt: "The redesigned Safal Vidyalaya home page: a rounded photo of the school building with the headline Where bright minds learn to bloom and an admissions card.",
      },
    },
    {
      id: "inside",
      tab: "Further down",
      before: {
        src: "/images/safal/before-inside.jpg",
        alt: "The previous site's School Facilities section: nine small white cards with icons on a grey background.",
      },
      after: {
        src: "/images/safal/after-inside.jpg",
        alt: "The redesign's One school, every stage section: four coloured cards for Std 1 to 5, 6 to 8, 9 to 10 and 11 to 12 on a yellow panel.",
      },
    },
  ],
};

/**
 * The case studies index page (/case-studies). Copy moved out of the page.
 * Known debt: the "Standard: WCAG AAA & Precision" fact is in neither source;
 * kept as it was, for Devarsh to confirm or remove.
 */
export const caseStudiesPage = {
  crumb: "case-studies",
  backdrop: "CASE STUDIES",
  eyebrow: "Archive & case studies · 2024–2026",
  heading: "Engineering calm precision across telemetry, products & design systems.",
  lead: "Every project here documents the end-to-end design engineering process: conceived from first principles, wireframed and prototyped in Figma, and built with clean, maintainable code without handoff friction.",
  facts: [
    { label: "Focus", value: "UI/UX + Telemetry" },
    { label: "Philosophy", value: "Design & Build" },
    { label: "Standard", value: "WCAG AAA & Precision" },
    { label: "Status", value: "Studio Jan 2027" },
  ],
  filtersLabel: "Filter case studies",
  filters: {
    all: "all case studies",
    brand: "brand & systems",
    telemetry: "telemetry & motorsport",
    product: "product & web",
  },
  showing: "showing",
  of: "of",
  closingSubject: "Case study inquiry",
  back: "Back to the portfolio",
};

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  kicker: string;
  subtitle: string;
  category: "all" | "telemetry" | "product" | "brand";
  categoryLabel: string;
  year: string;
  role: string;
  client?: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  summary: string[];
  stack: string[];
  href: string;
  isExternal?: boolean;
  ctaLabel: string;
  featured?: boolean;
  accentColor: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "portfolio",
    slug: "portfolio",
    // DRAFT: card copy rewritten for the redesigned site (December 2026).
    title: "Portfolio v2: from a server dashboard to a drawing desk",
    kicker: "Portfolio redesign, designed and built",
    subtitle: "My old portfolio sold me as a backend engineer. I rebuilt it to show that I design and build.",
    category: "product",
    categoryLabel: "Portfolio redesign",
    year: "2026",
    role: "Designer and front-end developer",
    client: "Personal project",
    deliverables: ["Illustrated hero", "Paper and ink design tokens", "Motion system", "Interactive case study"],
    metrics: [
      { label: "Home sections", value: "8" },
      { label: "Typefaces", value: "4" },
      { label: "Routes, all static", value: "14" },
      { label: "Widths checked", value: "360–1920px" },
    ],
    summary: [
      "The old site was black and red capitals with system readouts that measured nothing. The new one is a dark desk that turns to paper, with my name drawn big and me sitting on it.",
      "Four typefaces with one job each, terracotta only for things you can act on, and only claims I can back up.",
      "The case study puts the old and new sites side by side, section by section, with the tokens, the copy and the springs the site runs on.",
    ],
    stack: ["Next.js 16", "TypeScript", "Motion", "Tailwind CSS", "Figma"],
    href: "/case-studies/portfolio",
    ctaLabel: "Read the case study",
    featured: true,
    accentColor: "#D94E34",
  },
  {
    id: "rcintel",
    slug: "rcintel",
    title: "RCintel — Branding & Telemetry Design System",
    kicker: "Studio Brand Identity & HMI Architecture",
    subtitle: "Engineering calm precision for screens read at 300 km/h.",
    category: "brand",
    categoryLabel: "Brand & Telemetry",
    year: "2026",
    role: "Founder & Lead Designer",
    client: "RCintel Studio (v2.0)",
    deliverables: ["6-Mark Vector System", "WCAG AAA/AA Token Kit", "8-Light Shiftbar", "HMI Cluster UI"],
    metrics: [
      { label: "Responsive Marks", value: "6 Lockups" },
      { label: "Peak WCAG Contrast", value: "12.6 : 1" },
      { label: "Min Badge Legibility", value: "24 px" },
      { label: "Shift-Light Stages", value: "8 LEDs" },
    ],
    summary: [
      "Replaced loud racing clichés (neon reds, carbon fibre textures) with architectural chromatic restraint: 65% Night Slate and Warm Off-White with Champagne Foil accents.",
      "Dual-scale emblem pairing the human Sacramento script signature with a 4-layer Capsule Character badge governed by strict R-stem clear space.",
      "Complete design token kit calibrated for high-density automotive HMI clusters, telemetry displays, and physical foil print.",
    ],
    stack: ["Design System", "Figma", "HMI Architecture", "Tokens", "Typography"],
    href: "/case-studies/rcintel",
    ctaLabel: "Read Interactive Case Study",
    featured: true,
    accentColor: "#7393B3",
  },
  {
    // DRAFT: rewritten to match /case-studies/ri360 and the live site.
    id: "ri360",
    slug: "ri360",
    title: "RI360 — F1 Race Analysis Site",
    kicker: "Data pipeline, design and front end",
    subtitle: "Eight seasons of Formula 1 timing data, turned into a site you can question.",
    category: "telemetry",
    categoryLabel: "Data & Motorsport",
    year: "2026",
    role: "Data, Design & Front end",
    client: "Self-initiated",
    deliverables: ["Data pipeline", "Pace model", "Figma screens", "React site"],
    metrics: [
      { label: "Laps analysed", value: "175,606" },
      { label: "Races", value: "160" },
      { label: "Duplicates removed", value: "27,986" },
      { label: "Race models", value: "154" },
    ],
    summary: [
      "Race traces, tyre strategies and a strategy lab built from 175,606 real timing laps across the 2019 to 2026 seasons, with each new race added the morning after it's run.",
      "The pipeline removes 27,986 duplicated laps and checks 94,490 lap times against the raw timing feed. Every one matches.",
      "Each race gets its own pace model: one equation whose median error on held-out laps is 0.46 seconds.",
    ],
    stack: ["Python", "FastF1", "OpenF1", "pandas", "FastAPI", "React", "TypeScript", "d3"],
    href: "/case-studies/ri360",
    isExternal: false,
    ctaLabel: "Read case study",
    featured: true,
    accentColor: "#D94E34",
  },
  {
    // DRAFT: written from the Orbalt project notes and source.
    id: "orbalt",
    slug: "orbalt",
    title: "Orbalt: One Brain for Every AI",
    kicker: "Desktop app, designed and tested by me",
    subtitle: "Different AIs, working as one team. One orb tells you how it's going.",
    category: "product",
    categoryLabel: "Product & Desktop App",
    year: "2026",
    role: "Idea, product design, interface, name and testing",
    client: "Self-initiated",
    deliverables: ["Product design", "The orb", "Interface", "Name and logo"],
    metrics: [
      { label: "To start a build", value: "1 sentence" },
      { label: "Orb signals", value: "5" },
      { label: "Separate API bill", value: "None" },
      { label: "Status", value: "In testing" },
    ],
    summary: [
      "You type one sentence and choose which AI does what. A brain plans the work, hands out the jobs and checks the result.",
      "It began as a crowded dashboard. Now one orb carries the message, and colour only appears when it means something.",
    ],
    stack: ["Electron", "JavaScript", "WebGL", "xterm.js", "Ollama"],
    href: "/case-studies/orbalt",
    isExternal: false,
    ctaLabel: "Read the case study",
    featured: true,
    accentColor: "#F3F1EC",
  },
  {
    // DRAFT: written from the Tessra case study on the RCintel studio site.
    id: "tessra",
    slug: "tessra",
    title: "Tessra — Event Badge & Lead System",
    kicker: "Product concept, research and device UI",
    subtitle: "From a screen nobody would pay for to the leads exhibitors already buy.",
    category: "product",
    categoryLabel: "Product Concept & Device UI",
    year: "2026",
    role: "Solo, end to end: research, brand, device UI, design system and website",
    client: "Self-initiated concept",
    deliverables: ["Research", "Brand", "Badge screens", "Design system", "Website"],
    metrics: [
      { label: "Hardware issues fixed", value: "9 of 10" },
      { label: "Badge screen", value: "240 × 320" },
      { label: "Text contrast", value: "7 : 1" },
      { label: "Design system", value: "1 token file" },
    ],
    summary: [
      "Began as a programmable event badge. Research showed exhibitors already pay for leads, so it became a consent-first lead system with an optional badge.",
      "A design review fixed 9 of 10 hardware issues on paper, and one token file is shared by the badge, the dashboard and the website.",
    ],
    stack: ["Next.js", "TypeScript", "SVG drawings", "Design tokens", "Figma"],
    href: "/case-studies/tessra",
    isExternal: false,
    ctaLabel: "Read the case study",
    featured: true,
    accentColor: "#2E5B7B",
  },
  {
    // DRAFT: written from the Tailrace case study notes and the live concept site.
    id: "tailrace",
    slug: "tailrace",
    title: "Tailrace: SaaS Dashboard for AI Agents",
    kicker: "Dashboard concept, designed and built",
    subtitle: "For SaaS founders: what's failing, which step broke, and what it costs.",
    category: "product",
    categoryLabel: "Product Concept & Dashboard",
    year: "2026",
    role: "Product design, interface design and front-end build",
    client: "Self-initiated concept",
    deliverables: ["Product design", "Interactive orb", "Rewind", "Four working screens"],
    metrics: [
      { label: "Agents on the orb", value: "7" },
      { label: "Screens", value: "4" },
      { label: "Rewind", value: "9 minutes" },
      { label: "Data", value: "Invented" },
    ],
    summary: [
      "A sphere of particles maps every agent. The one that is failing turns orange, and opening it leads to the exact step that broke.",
      "The whole simulation runs from one clock, so you can rewind the last nine minutes and see the failure start.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WebGL", "Recharts"],
    href: "/case-studies/tailrace",
    isExternal: false,
    ctaLabel: "Read the case study",
    featured: true,
    accentColor: "#2A1FF0",
  },
  {
    // DRAFT: rewritten to match /case-studies/safal-vidyalaya and the project's real status.
    id: "safal-vidyalaya",
    slug: "safal-vidyalaya",
    title: "Safal Vidyalaya — School Website Redesign",
    kicker: "Client UI/UX & Web Build",
    subtitle: "A school website rebuilt around the first question a parent asks.",
    category: "product",
    categoryLabel: "Product & Web Build",
    year: "2026",
    role: "UI/UX Designer & Front-end Developer",
    client: "Safal Vidyalaya",
    deliverables: ["Redesign", "Next.js front end", "Three-language switch", "Enquiry flow"],
    metrics: [
      { label: "Built with", value: "Next.js" },
      { label: "Status", value: "Demo, not handed over" },
      { label: "Still to do", value: "Photos + backend" },
    ],
    summary: [
      "Redesign of safalvidhyalaya.com: one clear first screen, a flat menu, and classes organised by the child's stage.",
      "Built as a working Next.js front end. The school's own photos and the Supabase backend are still to be added before handover.",
    ],
    stack: ["Next.js", "UI/UX Design", "Supabase (planned)"],
    href: "/case-studies/safal-vidyalaya",
    isExternal: false,
    ctaLabel: "Read case study",
    featured: false,
    accentColor: "#5E8C6A",
  },
  {
    id: "wedding-rsvp",
    slug: "wedding-rsvp",
    title: "Wedding RSVP & Guest Portal",
    kicker: "Freelance Client Platform",
    subtitle: "Bespoke digital invitation with real-time spreadsheet synchronization.",
    category: "product",
    categoryLabel: "Product Engineering",
    year: "2024",
    role: "Full-Stack Engineer & Designer",
    client: "Private Wedding Client",
    deliverables: ["Custom Interactive UI", "Google Apps Script API", "Automated Sheets Backend", "Netlify Hosting"],
    metrics: [
      { label: "Backend", value: "Google Apps Script" },
      { label: "Database", value: "Google Sheets Sync" },
      { label: "Deployment", value: "Netlify Production" },
    ],
    summary: [
      "A tailored RSVP experience handling guest validations, dietary preferences, and multi-event RSVPs with zero maintenance overhead for the client.",
      "Built with vanilla HTML/CSS/JS and a serverless Apps Script bridge directly writing validated inputs into collaborative Google Sheets.",
    ],
    stack: ["HTML/CSS/JS", "Google Apps Script", "Google Sheets", "Netlify"],
    href: "https://github.com/Devarsh-44",
    isExternal: true,
    ctaLabel: "View Developer Profile",
    featured: false,
    accentColor: "#C9B89A",
  },
];

// DRAFT: words for the kinetic band between Case studies and Beliefs.
export const kineticBand = ["Design it", "Build it", "Ship it", "From first sketch to live product"] as const;

export const work = {
  eyebrow: "work",
  heading: "Selected work",
  // DRAFT: updated for seven projects.
  intro: "Seven projects, each designed and built end to end.",
  repoLabel: "View the repo",
  demoLabel: "Open the demo",
  studyLabel: "Read the case study",
};

/**
 * Case-study index on the home page: rows plus one large preview.
 * DRAFT: labels and alt text written for Devarsh to edit.
 */
export const studyIndex = {
  draft: true,
  listLabel: "Case studies",
  media: {
    portfolio: {
      src: "/images/portfolio/site-hero.jpg",
      alt: "The new portfolio hero: DEVARSH in huge cream letters with small drawings of Devarsh on them and cartoon clouds around.",
    },
    ri360: {
      src: "/images/ri360/overview-paper.jpg",
      alt: "RI360 overview page in the paper theme: the headline 175,606 laps, one pit wall.",
    },
    orbalt: {
      src: "/images/orbalt/create.webp",
      alt: "Orbalt's Create screen: a large orb of white dots on black, with one box below that asks What should we build?",
    },
    tessra: {
      src: "/images/tessra/home.webp",
      alt: "The Tessra concept site: the wordmark with a badge as its T and the line Every handshake counts.",
    },
    tailrace: {
      src: "/images/tailrace/dashboard.webp",
      alt: "The Tailrace dashboard: a sphere of coloured particles with one orange area, a list of seven AI agents, a replay bar, and the latest runs below.",
    },
    "safal-vidyalaya": {
      src: "/images/safal/after-home.jpg",
      alt: "The redesigned Safal Vidyalaya home page with the headline Where bright minds learn to bloom.",
    },
  } as Record<string, { src: string; alt: string }>,
};

export const studioBridge = {
  eyebrow: "now",
  here: "Portfolio",
  there: "Studio",
  cta: "Step into the studio",
};

export const lab = {
  eyebrow: "lab",
  heading: "Small motion studies",
  intro: "The effects this site is built from. Poke them.",
  tiles: [
    { id: "draw", title: "Stroke draw", hint: "Press to redraw" },
    { id: "magnet", title: "Magnetic pull", hint: "Move over the dot" },
    { id: "toggle", title: "Spring switch", hint: "Flip it" },
    { id: "wipe", title: "Beam wipe", hint: "Press to wipe" },
  ],
} as const;

export const lookFor = {
  eyebrow: "contact",
  heading: "What I look for",
  draft: false,
  items: [
    "A real problem and real users",
    "Room to design it and build it",
    "Clear goals and honest feedback",
    "People who care about the details",
  ],
  progress: "ticked",
  cta: "let's chat",
  ctaHint: "Tick what matters to you, or just say hello.",
  subject: "Hello from your portfolio",
  // DRAFT: second button next to "let's chat" that opens the booking page.
  bookCta: "book a call",
  bookMeta: "15-min intro · Google Calendar",
  bookLabel: "Book a 15-minute intro call with Devarsh on Google Calendar (opens in a new tab)",
  // DRAFT: closing line at the end of the page (the email link).
  closing: "LET'S TALK",
  closingLabel: "Let's talk: email Devarsh",
};

export const notFound = {
  // DRAFT: 404 page copy, written for Devarsh to edit.
  draft: true,
  title: "Page not found",
  eyebrow: "404",
  heading: "This page isn't here.",
  body: "The link may be old, or the address may have a typo.",
  homeLabel: "Back to the portfolio",
};

export const footer = {
  line: "Designed and built by Devarsh Kotak.",
};

/**
 * Theme slider on the RI360 card and case study. Screenshots are in
 * public/images/ri360, captured from ri360.vercel.app in November 2026; overview, findings, races, stories, seasons and method retaken 10 Dec 2026.
 * DRAFT: labels and alt text written for Devarsh to edit.
 */
export const ri360Compare = {
  draft: true,
  sliderLabel: "Slide to switch RI360 between its paper theme and its pit wall theme",
  tabsLabel: "Choose which RI360 page to compare",
  before: "Paper",
  after: "Pit wall",
  caption: "Drag to switch theme · live site, Dec 2026",
  pairs: [
    {
      id: "overview",
      tab: "Overview",
      before: {
        src: "/images/ri360/overview-paper.jpg",
        alt: "RI360 overview page in the light paper theme: the headline 175,606 laps, one pit wall, beside a race trace chart.",
      },
      after: {
        src: "/images/ri360/overview-pit.jpg",
        alt: "The same RI360 overview page in the dark pit wall theme.",
      },
    },
    {
      id: "race",
      tab: "Race",
      before: {
        src: "/images/ri360/race-paper.jpg",
        alt: "RI360 race page for the 2022 Abu Dhabi Grand Prix in the paper theme: the winner, his tyre strategy, laps, fastest lap, pit stop cost and weather.",
      },
      after: {
        src: "/images/ri360/race-pit.jpg",
        alt: "The same race page in the pit wall theme.",
      },
    },
    {
      id: "lab",
      tab: "Strategy lab",
      before: {
        src: "/images/ri360/lab-paper.jpg",
        alt: "RI360 strategy lab in the paper theme: a stint planner on the left and predicted race times on the right.",
      },
      after: {
        src: "/images/ri360/lab-pit.jpg",
        alt: "The same strategy lab in the pit wall theme.",
      },
    },
  ],
};

/**
 * RI360 case study (/case-studies/ri360).
 * Facts come from the live site (ri360.vercel.app), its repo
 * (github.com/Devarsh-44/R1360: README, Method page, frontend/public/data/index.json
 * generated 2026-11-20) and the layer list of the Figma file. Nothing is estimated.
 * DRAFT: all prose here was written for Devarsh to edit and approve.
 */
export const ri360Study = {
  draft: true,
  meta: {
    title: "RI360 F1 race analysis site · Case study · Devarsh Kotak",
    description:
      "How I built RI360: a data pipeline, a pace model and a website that turn 175,606 Formula 1 laps into race traces and a strategy lab, updated after every race. Includes the data problem I found and a model you can try.",
  },
  crumb: "ri360",
  crumbParent: "case-studies",
  links: {
    live: "https://ri360.vercel.app/",
    repo: "https://github.com/Devarsh-44/R1360",
    figma: "https://www.figma.com/design/iln43btpyA62VFEE5OGN3w/RaceIntel360-%E2%80%94-Website-screens",
  },
  hero: {
    eyebrow: "Case study · Data product, designed and built",
    heading: "Eight seasons of Formula 1, turned into a site you can question.",
    lead: "RI360 takes raw race timing data and makes it readable: who was fast, what each tyre cost, and what would have happened on a different strategy. I built the data pipeline, designed the screens and wrote the site.",
    liveCta: "Open the live site",
    repoCta: "View the code",
    figmaCta: "Open the Figma file",
    meta: [
      { label: "Project", value: "Self-initiated product" },
      { label: "My role", value: "Data pipeline, design, front end" },
      { label: "Built with", value: "Python, FastAPI, React, TypeScript" },
      { label: "Status", value: "Live · Android app in 2027" },
    ],
    stats: [
      { n: "175,606", d: "laps analysed" },
      { n: "160", d: "races, 2019 to 2026" },
      { n: "154", d: "race models fitted" },
      { n: "100%", d: "of checked lap times match the raw feed" },
    ],
  },
  themes: {
    eyebrow: "the product",
    heading: "One design system, two themes",
    intro: "Paper is for reading an analysis. Pit wall is for watching numbers. Both come from the same set of design tokens, so every page works in either. Drag the handle to switch.",
  },
  data: {
    eyebrow: "the problem",
    heading: "The data was counting laps twice",
    intro: "Before designing anything I profiled the 2019 to 2023 lap table the first version of this project had exported. Almost a quarter of it was wrong.",
    steps: [
      {
        n: "124,209",
        label: "rows in the exported lap table",
        body: "This is what the earlier model had been trained on.",
        share: 100,
      },
      {
        n: "27,986",
        label: "of them were the same lap stored twice",
        body: "23,038 in 2022 and 4,948 in 2023. That is 22.5% of the export. The duplicates had also doubled the stint-age value the old model learned from.",
        share: 22.5,
        loss: true,
      },
      {
        n: "96,223",
        label: "real laps left after removing them",
        body: "I also rebuilt 612 missing tyre ages and kept 370 laps with an unknown tyre out of the tyre analysis.",
        share: 77.5,
      },
      {
        n: "94,490",
        label: "lap times checked against the raw timing feed",
        body: "Every one of them matches to the millisecond. Only then did I build charts on top. With the 2024 to 2026 races added, the clean table now holds 175,606 laps.",
        share: 76.1,
      },
    ],
    shareLabel: "of the original export",
  },
  decisions: {
    eyebrow: "the build",
    heading: "Six decisions and the reason for each",
    intro: "Each one traded something away. I have said what.",
    labels: { problem: "Problem", decision: "What I did", cost: "What it costs" },
    items: [
      {
        title: "One equation instead of a black box",
        problem: "The first version used a Random Forest. It could not explain a prediction, and it had learned from the duplicated laps.",
        decision: "Each race now gets one fitted equation: lap time = driver + fuel × laps left + tyre compound + wear × tyre age. Its median error on laps held out from training is 0.46 seconds, across 154 races.",
        cost: "It treats tyre wear as a straight line, and six races get no model at all.",
      },
      {
        title: "Measure the pit stop, don't assume it",
        problem: "The old simulator charged a fixed 22 seconds for every pit stop at every circuit.",
        decision: "I measure it from the laps: in-lap plus out-lap, minus two normal laps. A stop costs about 19.0 seconds at Monaco and 28.9 at Imola, which decides whether an extra stop can ever pay.",
        cost: "It needs enough green-flag stops at a circuit to be trusted.",
      },
      {
        title: "Grade every model in public",
        problem: "A model that fits one race well can fit another badly, and a chart hides that.",
        decision: "Every fit carries a grade. 119 races have a wear rate per tyre, 16 share one rate, 10 are marked weak and 9 are mixed wet-and-dry races. The Method page lists what the model does not know.",
        cost: "Some races show less than others, on purpose.",
      },
      {
        title: "No server",
        problem: "A site that needs a database and an API is slow to load and costs money to keep running.",
        decision: "The pipeline writes everything as 4.6 MB of static files: one index and one file per race. The strategy lab runs the equation in the browser and tries every one-stop and two-stop plan.",
        cost: "Every new race means rebuilding the files. A GitHub Actions workflow does that each morning: it fetches any finished race, rebuilds the data and pushes it, and the site redeploys. If a finished race is still missing, the run fails and tells me.",
      },
      {
        title: "Change data source when the archive closed",
        problem: "The live-timing archive behind FastF1 now needs an F1TV login, so it could no longer supply new races.",
        decision: "2019 to 2023 stays on the FastF1 data already collected. From 2024 onward each race comes from OpenF1, which is free and needs no account, with fixed race IDs so race links never change.",
        cost: "Two sources means two importers to maintain, and only the FastF1 laps can be cross-checked against the raw timing feed.",
      },
      {
        title: "Draw the charts by hand",
        problem: "Chart libraries bring their own look, and a race trace with twenty drivers needs careful control.",
        decision: "Every chart is hand-built SVG, using d3 only for scales and line shapes, styled from the same tokens as the rest of the site.",
        cost: "Each new chart type is real work.",
      },
    ],
  },
  lab: {
    eyebrow: "try it",
    heading: "Run the model yourself",
    intro: "This is the real fitted equation for the 2022 Abu Dhabi Grand Prix, running in your browser with the numbers from the site's data file. Pick the tyres and the pit lap.",
    raceLabel: "2022 Abu Dhabi Grand Prix · 58 laps · winner's pace",
    stint1: "First stint",
    stint2: "Second stint",
    pitLabel: "Pit at the end of lap",
    compounds: { S: "Soft", M: "Medium", H: "Hard" },
    timeLabel: "Predicted race time",
    deltaLabel: "Compared with the fastest one-stop plan",
    fastest: "This is the fastest one-stop plan the model can find.",
    actual: "It is also the plan the winner really ran: medium tyres for 20 laps, then hard.",
    sameCompound: "The rules require two different tyre compounds in a dry race, so this plan would not be allowed.",
    showBest: "Show the fastest plan",
    lapsUnit: "laps",
    note: "No traffic, safety cars or tyre warm-up. Pit stop cost measured for this race: 24.0 seconds.",
    model: {
      laps: 58,
      pitLoss: 24.0,
      base: 87.943,
      fuel: 0.0494,
      offset: { S: -0.21, M: -0.309, H: 0 },
      deg: { S: 0.1388, M: 0.115, H: 0.0544 },
      minStint: 6,
      actual: { first: "M", second: "H", pitLap: 20 },
    },
  },
  screens: {
    eyebrow: "the screens",
    heading: "Seven pages, each with one job",
    intro: "Choose a page to see it.",
    tabsLabel: "Choose an RI360 page",
    items: [
      {
        id: "overview",
        tab: "Overview",
        body: "Headline findings from the data: what a pit stop costs at each circuit, how fast each tyre wears, and who dominated each season.",
        src: "/images/ri360/findings-paper.jpg",
        alt: "RI360 findings: a bar chart of pit stop cost by circuit and tyre wear rates for soft, medium and hard.",
      },
      {
        id: "races",
        tab: "Races",
        body: "All 160 races as cards, with the winner, the winning strategy and the fastest lap. Each season sits in a 3D cover-flow deck you move through by scrolling, swiping or with the arrow keys, and a search finds any race across every season. A grid view is one click away.",
        src: "/images/ri360/races-paper.jpg",
        alt: "RI360 races page: the 2026 season, all 23 races, as a cover-flow deck of race cards, with the Belgian Grand Prix at the front, a search box above and a Deck or Grid switch.",
      },
      {
        id: "stories",
        tab: "Stories",
        body: "Every race told in six cards: the winner, the biggest climb, the strategy call, the fastest car and the conditions. The newest race is always first.",
        src: "/images/ri360/stories-paper.jpg",
        alt: "RI360 stories page: the latest race, the 2026 Abu Dhabi Grand Prix, above rows of race story badges for each season.",
      },
      {
        id: "race",
        tab: "Race",
        body: "One race in full: a race trace, lap times, running order, every driver's tyre stints, best sectors, and the pace model checked against the real laps.",
        src: "/images/ri360/race-paper.jpg",
        alt: "RI360 race page for the 2022 Abu Dhabi Grand Prix: the winner, his tyre strategy, laps, fastest lap, pit stop cost and weather.",
      },
      {
        id: "lab",
        tab: "Strategy lab",
        body: "Choose a race and a driver, plan the stints, and see the predicted race time lap by lap. It also finds the fastest one-stop and two-stop plans.",
        src: "/images/ri360/lab-pit.jpg",
        alt: "RI360 strategy lab in the dark theme with a stint planner and predicted race times.",
      },
      {
        id: "seasons",
        tab: "Seasons",
        body: "A heat map of every driver's result, or pace, in every round of a season.",
        src: "/images/ri360/seasons-paper.jpg",
        alt: "RI360 seasons page: a heat map of finishing positions for the 2026 season.",
      },
      {
        id: "method",
        tab: "Method",
        body: "How the data was cleaned and checked, how the model works, and its limits.",
        src: "/images/ri360/method-paper.jpg",
        alt: "RI360 method page with four data quality figures, then how the data is collected and how the model is fitted.",
      },
    ],
    phones: {
      heading: "On a phone",
      items: [
        {
          label: "Overview · paper",
          src: "/images/ri360/mobile-overview-paper.jpg",
          alt: "RI360 overview on a phone in the paper theme.",
        },
        {
          label: "Race · pit wall",
          src: "/images/ri360/mobile-race-pit.jpg",
          alt: "RI360 race page on a phone in the pit wall theme.",
        },
      ],
    },
  },
  design: {
    eyebrow: "the design file",
    heading: "Designed in Figma before it was built",
    intro: "The Figma file holds every page in three versions, plus the shared parts.",
    items: [
      { n: "6", d: "pages designed for desktop in the paper theme" },
      { n: "6", d: "of the same pages for a 390 px phone" },
      { n: "6", d: "again for desktop in the pit wall theme" },
      { n: "3", d: "shared components: the site header and two footers" },
    ],
    type: "Type is Barlow Condensed for headlines, Space Grotesk for text and JetBrains Mono for numbers.",
  },
  pipeline: {
    eyebrow: "under the hood",
    heading: "From timing feed to website in four steps",
    steps: [
      {
        title: "Collect",
        body: "Python scripts download race timing, tyre and weather data: from the open-source FastF1 library for 2019 to 2023, and from OpenF1 from 2024 onward. A FastAPI service stores it in SQL: SQLite on my machine, Postgres in production.",
      },
      {
        title: "Clean",
        body: "Remove duplicate laps, rebuild tyre ages, and compare every lap against the raw timing feed. Safety-car and red-flag periods are mapped to laps from the track-status feed.",
      },
      {
        title: "Model",
        body: "Fit one pace equation per race on clean laps only, and score it on a random 20% of laps it has not seen.",
      },
      {
        title: "Ship",
        body: "Write the result as static files and build the site. GitHub Actions checks on every push that the site builds and the API starts, and every morning adds any race that has finished.",
      },
    ],
  },
  limits: {
    eyebrow: "limits",
    heading: "What it does not do",
    items: [
      "The model knows nothing about traffic, dirty air, safety-car timing or tyre warm-up. It compares plans; it does not predict races.",
      "The 2021 season holds rounds 1 to 7 only.",
      "The live site does not use the API. All its data ships with it.",
    ],
    credit: "Timing data comes from the FastF1 library for 2019 to 2023 and from OpenF1 from 2024 onward. RI360 is an independent project and is not affiliated with Formula 1, the FIA or any team.",
  },
  cta: {
    heading: "Have data that nobody can read yet?",
    body: "I can clean it, model it and design the product that shows it.",
    primary: "Start a conversation",
    subject: "Enquiry from the RI360 case study",
    back: "All case studies",
  },
};

/**
 * Safal Vidyalaya case study (/case-studies/safal-vidyalaya).
 * Facts come from the two live sites (safalvidhyalaya.com and the demo at
 * safal-six.vercel.app, both read in November 2026) and from Devarsh:
 * the site is a demo, not handed over; real photos and the backend are left.
 * DRAFT: all prose here was written for Devarsh to edit and approve.
 */
export const safalStudy = {
  draft: true,
  meta: {
    title: "Safal Vidyalaya website redesign · Case study · Devarsh Kotak",
    description:
      "How I redesigned and built a new website for Safal Vidyalaya, a school in Gandhinagar: what was wrong with the old site, the decisions I made, and what is left before handover.",
  },
  crumb: "safal-vidyalaya",
  crumbParent: "case-studies",
  hero: {
    eyebrow: "Case study · Client website redesign",
    heading: "A school website rebuilt around the first question a parent asks.",
    lead: "Safal Vidyalaya is an English and Gujarati medium school in Sector 22, Gandhinagar. I redesigned its website and built the new front end. This page shows what I changed and why.",
    demoCta: "Open the demo",
    compareCta: "See before and after",
    meta: [
      { label: "Client", value: "Safal Vidyalaya, Gandhinagar" },
      { label: "My role", value: "UI/UX design and front-end build" },
      { label: "Built with", value: "Next.js" },
      { label: "Status", value: "Demo. Not handed over yet." },
    ],
  },
  compare: {
    eyebrow: "before and after",
    heading: "The same school, two first impressions",
    intro: "Left is the school's current site. Right is my redesign. Drag the handle across.",
  },
  audit: {
    eyebrow: "the old site",
    heading: "What I found when I audited it",
    intro: "These are my own observations from going through the current site as a parent would. They are not from user research.",
    items: [
      {
        title: "A pop-up arrives before the page does",
        body: "The first thing a visitor sees is a window asking them to pick Gandhinagar or Ahmedabad. It covers the page until it is closed.",
        image: {
          src: "/images/safal/before-arrival.jpg",
          alt: "The old Safal Vidyalaya home page covered by a pop-up with Gandhinagar and Ahmedabad buttons.",
        },
      },
      {
        title: "The news stopped in 2022",
        body: "The newest dated post in Latest News is from December 2022. An old date on the home page makes a visitor wonder whether the rest is current.",
        image: {
          src: "/images/safal/before-news.jpg",
          alt: "The old site's Latest News section: a grid of admission posters and photos.",
        },
      },
      {
        title: "Eighteen pages inside five menus",
        body: "About Safal, Curriculum, Privilege, Admission and Gallery each open a drop-down. A parent has to guess which menu holds the syllabus or the admission form.",
        image: null,
      },
      {
        title: "The first screen explains theory, not the school",
        body: "Two of the three hero slides are about Bloom's Taxonomy and the Ashok Chakra curriculum model. Which standards the school teaches, in which language, and where it is come later.",
        image: null,
      },
    ],
  },
  decisions: {
    eyebrow: "the redesign",
    heading: "Five decisions and the reason for each",
    intro: "I designed for one visitor: a parent deciding whether to enquire. That is my working assumption, not a research finding.",
    labels: { problem: "Problem", decision: "What I did" },
    items: [
      {
        title: "Answer the first question on the first screen",
        problem: "A parent's first question is whether this school fits their child: which standards, which language, where.",
        decision: "One headline, one line that says English and Gujarati medium, Std 1 to 12, Sector 22, and one card with a single action: book a campus visit. No pop-up.",
        image: {
          src: "/images/safal/after-home.jpg",
          alt: "The redesigned home page with the headline Where bright minds learn to bloom, a one-line description of the school and an admissions card.",
        },
      },
      {
        title: "Organise by the child's stage",
        problem: "The old site was organised the way the school is run: curriculum, privilege, regulations.",
        decision: "Four cards, one per stage: Std 1 to 5, 6 to 8, 9 to 10 and 11 to 12. Each says what that stage is about and has its own Enquire link, with a switch for English or Gujarati medium.",
        image: {
          src: "/images/safal/after-inside.jpg",
          alt: "The One school, every stage section: four coloured cards for the four stages on a yellow panel.",
        },
      },
      {
        title: "Make it look like a school",
        problem: "The old site's blue and orange template could belong to any institution.",
        decision: "A notebook: ruled paper, a red margin line, handwritten notes in the margin and a teacher's star. Facts are shown as a ticked list and four numbers.",
        image: {
          src: "/images/safal/after-facts.jpg",
          alt: "The Why Safal section drawn as a ruled notebook page with ticked facts, a red star and four large numbers.",
        },
      },
      {
        title: "Seven links, no drop-downs",
        problem: "Five drop-downs hid eighteen pages.",
        decision: "A flat menu: Academics, Admissions, Campus, Life at Safal, About, Contact, Careers. The Apply button stays visible beside it.",
        image: null,
      },
      {
        title: "Make enquiring a thumb's reach away",
        problem: "On a phone the old site puts a hamburger menu and an Admission Open banner first. The form is at the bottom of the page.",
        decision: "A bar fixed to the bottom of the phone screen with Call, WhatsApp and Apply. The call-back form asks for four things: parent's name, mobile number, standard and medium. The site also has a language switch for English, Gujarati and Hindi.",
        image: null,
      },
    ],
  },
  phones: {
    eyebrow: "on a phone",
    heading: "The first screen on mobile",
    before: {
      label: "Before",
      src: "/images/safal/before-mobile.jpg",
      alt: "The old site on a phone: contact bar, logo, an Admission Open banner and a Bloom's Taxonomy slide.",
    },
    after: {
      label: "After",
      src: "/images/safal/after-mobile.jpg",
      alt: "The redesign on a phone: a photo of the school with the headline, and a bottom bar with Call, WhatsApp and Apply.",
    },
  },
  status: {
    eyebrow: "where it stands",
    heading: "Built, but not finished",
    intro: "The link is a demo. I have not handed the site over to the school yet, so there are no results to report.",
    doneLabel: "Done",
    todoLabel: "Left before handover",
    done: [
      "Design of the full home page and its sections",
      "Responsive Next.js front end with the animations",
      "Language switch for English, Gujarati and Hindi",
      "Enquiry flow and call-back form, on the front end",
    ],
    todo: [
      "The school's own photos. Some pictures on the demo are openly licensed samples, credited in its footer.",
      "The backend connection, so the call-back form and staff login work.",
      "Real parent quotes. The demo shows labelled placeholders.",
      "The Ahmedabad campus address, which is a placeholder.",
      "Alt text for the photos, and a darker overlay where the headline sits on a busy photo.",
    ],
  },
  cta: {
    heading: "Have a website that hides what people came for?",
    body: "I can audit it, redesign it and build it.",
    primary: "Start a conversation",
    subject: "Enquiry from the Safal Vidyalaya case study",
    back: "All case studies",
  },
};

/**
 * RCintel brand case study (/case-studies/rcintel).
 * Facts come from public/rcintel (README, guidelines, colours, fonts).
 * DRAFT: all prose here was written for Devarsh to edit and approve.
 */
export const rcintelStudy = {
  draft: true,
  meta: {
    title: "RCintel brand identity · Case study · Devarsh Kotak",
    description:
      "How I built the identity for RCintel, my design studio for telemetry, motorsport and HMI interfaces: six marks, eight colours, three typefaces and the rules that hold them together.",
  },
  topbar: {
    back: "Case studies",
    brand: "RCintel",
    tag: "Brand identity",
    navLabel: "Case study sections",
    nav: [
      { id: "overview", label: "Overview" },
      { id: "brief", label: "Brief" },
      { id: "decisions", label: "Decisions" },
      { id: "marks", label: "Marks" },
      { id: "colour", label: "Colour" },
      { id: "kit", label: "The kit" },
    ],
    progressLabel: "Reading progress, shown as shift lights",
    toNight: "Night",
    toPaper: "Paper",
    themeLabel: "Switch colour theme",
    cta: "Start a project",
    ctaSubject: "Project enquiry from the RCintel case study",
  },
  hero: {
    kicker: "Case study · Brand identity",
    headingLead: "A studio identity that is calm, exact and",
    headingAccent: "quietly alive.",
    lead: "RCintel is my design studio for telemetry, motorsport and HMI interfaces, launching January 2027. This is the identity I made for it, and the reasoning behind each part.",
    primaryCta: "See the decisions",
    secondaryCta: "Jump to the kit",
    meta: [
      { label: "Project", value: "Self-initiated studio brand" },
      { label: "Role", value: "Founder & Design Lead" },
      { label: "Version", value: "Brand kit v2.0 · October 2026" },
      { label: "Made with", value: "Figma and Claude" },
    ],
    stageLabel: "RCintel · Identity system",
    stageNote: "v2.0",
    signatureAlt: "RCintel Signature: the RC monogram with eight shift lights and intel in script",
    stats: [
      { n: "6", d: "Marks in the family" },
      { n: "8", d: "Colours in the palette" },
      { n: "3", d: "Typefaces" },
    ],
    madeNote:
      "How it was made: I started from a reference alphabet I found online for the R and C, built the system in Figma, and used Claude to help produce and document it.",
  },
  brief: {
    kicker: "The brief",
    heading: "No client, so I wrote the brief myself.",
    sub: "A studio brand is easy to make vague. I set four requirements first, so every later choice had something to answer to.",
    items: [
      {
        title: "Look the way the work should feel",
        body: "RCintel designs screens that get read at speed: telemetry dashboards, HMI and data-heavy product interfaces. The brand has to be precise and quiet, with one small sign of life.",
      },
      {
        title: "Work at every size",
        body: "The same identity has to hold as a 16 px favicon, a profile photo, a website header and a foil-printed card.",
      },
      {
        title: "Survive one ink",
        body: "Print, embroidery and stamps often allow a single colour. Every mark needs a one-colour version that still reads.",
      },
      {
        title: "Sound like a race engineer",
        body: "Short, specific and confident. Say what the design does for the driver or the client, and skip the hype words.",
      },
    ],
  },
  decisions: {
    kicker: "Design decisions",
    heading: "Five problems, five decisions, five rules.",
    sub: "Each decision ends in a rule, because a brand only stays consistent if the choice is written down.",
    labels: { problem: "Problem", decision: "Decision", rule: "Rule it became" },
    items: [
      {
        tag: "01 · Mark family",
        title: "A logo with fine script can't shrink",
        problem:
          "The logo has “intel” written across the monogram in a fine script. That line is the first thing to break when the logo gets small.",
        decision:
          "One Signature, with a small family around it: Badge, Horizontal lockup, Monogram, Studio Stack and Seal. Each one has a single job.",
        rule: "Below 100 px wide, switch from the Signature to the Monogram. Below 64 px, use the flat Badge. Use the simplest mark that works and never place two side by side.",
      },
      {
        tag: "02 · The character",
        title: "Personality without a cartoon",
        problem:
          "A studio that works on data screens can come across as cold. I wanted some warmth, but not a mascot.",
        decision:
          "A capsule: the shape of an HMI indicator or a status pill on a dashboard. Two slate eyes with a small catch-light are always watching the data. A fine outline keeps it crisp when small.",
        rule: "The soft shadow under the capsule is removed in the flat version, so the Badge still reads at favicon size.",
      },
      {
        tag: "03 · The motif",
        title: "One racing reference that does a job",
        problem:
          "I didn't want flags, speed lines or racing red. I wanted a single motorsport reference that is also useful inside an interface.",
        decision:
          "Eight shift lights from a steering-wheel display: four lit in foil, two in blue-gray, two off. They sit above the monogram and double as a progress bar, a loading state and a section divider.",
        rule: "Always horizontal, always eight lights, always in this order. The bar at the top of this page is the motif doing its progress job.",
      },
      {
        tag: "04 · Colour",
        title: "A script that has to read on dark and light",
        problem:
          "The script sits on both Night Slate and Off-White. The primary Blue-Gray is not readable as text on both.",
        decision:
          "A cockpit palette of eight values: cool instrument blues against warm leather tones. Two Blue-Gray tints exist only so the script and secondary text stay readable. Champagne Foil is a finish for special moments, not a fill colour.",
        rule: "Blue-Gray on Off-White is 2.8 : 1, so it is for shapes and accents only. That pairing stays in the contrast table instead of being hidden.",
      },
      {
        tag: "05 · Type",
        title: "Three typefaces, three separate jobs",
        problem:
          "The brand needs a voice for headlines and numbers, a workhorse for body copy and UI, and a signature. One typeface can't do all three.",
        decision:
          "Sora for display, Inter for text and labels, Sacramento for the signature. All three are free under the SIL Open Font Licence.",
        rule: "Sacramento is logo only. No other word is set in it, and “intel” is never retyped: the supplied files are used.",
      },
    ],
  },
  marks: {
    kicker: "The mark family",
    heading: "Six marks. Pick one, change the ground.",
    sub: "Marks go on Night Slate, Off-White or Almond. Try each one and see where it is meant to be used.",
    pickLabel: "Mark",
    groundLabel: "Ground",
    finishLabel: "Finish",
    clearSpaceOn: "Show clear space",
    clearSpaceOff: "Hide clear space",
    clearSpaceNote: "Clear space on every side equals the width of the R's upright stroke.",
    minLabel: "Minimum size",
    noMin: "No minimum set in the kit",
    list: [
      { id: "sig", label: "The Signature", min: "100 px · 28 mm wide", use: "The primary logo. Website, decks, covers, invoices: anywhere the brand needs its name." },
      { id: "badge", label: "The Badge", min: "24 px · 8 mm", use: "The character in a blue-gray circle. Profile photos, app icon and favicon." },
      { id: "lockup", label: "Horizontal lockup", min: "180 px · 45 mm wide", use: "Badge plus Signature for wide, short spaces: website header, email header, slide footer." },
      { id: "mono", label: "RC Monogram", min: "40 px · 12 mm wide", use: "RC with the shift lights and no script. Watermarks, merch and very small spaces." },
      { id: "stack", label: "Studio Stack", min: null, use: "Signature over DESIGN STUDIO. Title slides, business card fronts, packaging." },
      { id: "seal", label: "Studio Seal", min: null, use: "A crest for certificates, stickers and large faint watermarks." },
    ],
    grounds: [
      { id: "night", label: "Night Slate" },
      { id: "paper", label: "Off-White" },
      { id: "almond", label: "Almond" },
    ],
    finishes: {
      foil: "Champagne Foil",
      almond: "Almond",
      slate: "Deep Slate",
      "mono-white": "One colour, white",
      "mono-slate": "One colour, slate",
      "mono-bluegray": "One colour, blue-gray",
      standard: "Full detail",
      flat: "Flat, below 64 px",
    },
  },
  colour: {
    kicker: "Colour",
    heading: "Eight values, in fixed proportion.",
    sub: "Every file in the kit uses only these eight values, plus white highlights and the foil gradient stops.",
    proportionLabel: "Colour proportions across the brand",
    swatches: [
      { name: "Night Slate", role: "Dark ground", share: 40, hex: "#1F2A36", rgb: "31 42 54", cmyk: "43 22 0 79", use: "Main dark background", light: true },
      { name: "Warm Off-White", role: "Light ground", share: 25, hex: "#F3EEE5", rgb: "243 238 229", cmyk: "0 2 6 5", use: "Main light background", light: false },
      { name: "Blue-Gray", role: "Primary", share: 15, hex: "#7393B3", rgb: "115 147 179", cmyk: "36 18 0 30", use: "Badge, accents, UI highlights", light: false },
      { name: "Almond", role: "Secondary", share: 12, hex: "#E1D4C0", rgb: "225 212 192", cmyk: "0 6 15 12", use: "Character, monogram on dark, warm panels", light: false },
      { name: "Deep Slate", role: "Ink", share: 6, hex: "#2B3A4C", rgb: "43 58 76", cmyk: "43 24 0 70", use: "Text, outlines, eyes, monogram on light", light: true },
      { name: "Champagne Foil", role: "Accent finish", share: 2, hex: "#C9B89A", rgb: "201 184 154", cmyk: "0 8 23 21", use: "Foil monogram, seal, special moments", light: false },
      { name: "Blue-Gray 300", role: "Tint", share: null, hex: "#9DB4CB", rgb: "157 180 203", cmyk: "23 11 0 20", use: "“intel” and secondary text on dark", light: false },
      { name: "Blue-Gray 700", role: "Tint", share: null, hex: "#5F7F9F", rgb: "95 127 159", cmyk: "40 20 0 38", use: "“intel” and secondary text on light", light: true },
    ],
    valueLabels: { hex: "HEX", rgb: "RGB", cmyk: "CMYK" },
    cmykNote: "CMYK values are approximate.",
    pairsHeading: "Contrast, including the pairing that fails",
    pairsNote: "WCAG contrast ratios. Normal text needs 4.5 : 1 and large text 3 : 1.",
    pairs: [
      { pair: "Off-White on Night Slate", ratio: "12.6 : 1", use: "Body text", bg: "#1F2A36", fg: "#F3EEE5" },
      { pair: "Almond on Night Slate", ratio: "10.0 : 1", use: "Text, logos", bg: "#1F2A36", fg: "#E1D4C0" },
      { pair: "Deep Slate on Off-White", ratio: "10.0 : 1", use: "Body text", bg: "#F3EEE5", fg: "#2B3A4C" },
      { pair: "Deep Slate on Almond", ratio: "7.9 : 1", use: "Text, logos", bg: "#E1D4C0", fg: "#2B3A4C" },
      { pair: "Blue-Gray 300 on Night Slate", ratio: "6.8 : 1", use: "Secondary text, script", bg: "#1F2A36", fg: "#9DB4CB" },
      { pair: "Blue-Gray on Night Slate", ratio: "4.5 : 1", use: "Large text, UI", bg: "#1F2A36", fg: "#7393B3" },
      { pair: "Blue-Gray 700 on Off-White", ratio: "3.6 : 1", use: "Large text, script", bg: "#F3EEE5", fg: "#5F7F9F" },
      { pair: "Blue-Gray on Off-White", ratio: "2.8 : 1", use: "Decoration only", bg: "#F3EEE5", fg: "#7393B3" },
    ],
  },
  open: {
    kicker: "Still open",
    heading: "What isn't finished.",
    sub: "A kit is not a brand until it has been used. These are the things I still have to do or check.",
    items: [
      {
        title: "Confirm the letterform licence",
        body: "The R and C are traced from a reference alphabet. I need to confirm that typeface's licence before the marks are used commercially.",
      },
      {
        title: "Proof the print colours",
        body: "The CMYK values are approximate, and the foil is specified as a matte champagne hot foil matched to #C9B89A. Both need a printer's proof before a large run.",
      },
      {
        title: "Use it on real work",
        body: "The studio launches in January 2027, so the system has not been tested on a client project yet. RI360 is the first case study it will be applied to.",
      },
    ],
  },
  kit: {
    kicker: "The kit",
    heading: "The whole brand on one board.",
    sub: "Every tile uses files and values from brand kit v2.0. Nothing here is a product mock-up.",
    tiles: {
      signature: { label: "Signature", note: "Foil on Night Slate", alt: "RCintel Signature in champagne foil on Night Slate" },
      badge: { label: "Badge", note: "Full detail from 64 px, flat below", alt: "RCintel Badge: the capsule character in a blue-gray circle", flatAlt: "RCintel flat Badge at a small size" },
      lights: { label: "Shift lights", note: "Four foil, two blue-gray, two off", alt: "Eight shift lights: four foil, two blue-gray, two off" },
      palette: { label: "Palette", note: "40 / 25 / 15 / 12 / 6 / 2" },
      type: { label: "Type", note: "Sora · Inter · Sacramento", display: "Aa", sample: "Lap time, redesigned", caption: "RCINTEL · DESIGN STUDIO" },
      card: {
        label: "Business card",
        note: "85 × 55 mm, front and back",
        stackAlt: "RCintel Studio Stack on the front of a business card",
        badgeAlt: "RCintel Badge on the back of a business card",
        name: "Devarsh Kotak",
        role: "Founder & Design Lead",
        email: "rcintelstudio@gmail.com",
      },
      header: {
        label: "Website header",
        note: "Horizontal lockup",
        alt: "RCintel Horizontal lockup in a website header",
        nav: ["Work", "Services", "Studio", "Contact"],
        headline: "Interfaces engineered for the fastest decisions.",
        line: "Telemetry dashboards · HMI · Data products",
      },
      watermark: { label: "Watermark", note: "Monogram, almond at 55%", alt: "RC Monogram used as a corner watermark", value: "312", unit: "km/h" },
      seal: { label: "Studio Seal", note: "Certificates and stickers", alt: "RCintel Studio Seal" },
      stack: { label: "Studio Stack", note: "Slate, for light grounds", alt: "RCintel Studio Stack in slate on Almond" },
    },
  },
  cta: {
    heading: "Want a brand or an interface built this way?",
    body: "RCintel opens in January 2027. If you have a product, a brand or a data-heavy interface in mind, you can email me now.",
    primary: "Start a conversation",
    subject: "Studio enquiry from the RCintel case study",
    back: "Back to the portfolio",
  },
  footer: {
    line: "RCintel · Designed by Devarsh Kotak.",
    links: [
      { href: "/case-studies", label: "All case studies" },
      { href: "/", label: "Portfolio home" },
      { href: "/rcintel", label: "RCintel studio" },
    ],
  },
};
/**
 * Old vs new home page slider on /case-studies/portfolio. Screenshots are in
 * public/images/portfolio: the old site captured from devarshkotak.com on
 * 17 Nov 2026 (phone number blurred), the new one from this build, both at 1280 × 800.
 * DRAFT: labels and alt text written for Devarsh to edit.
 */
export const portfolioCompare = {
  draft: true,
  sliderLabel: "Slide to compare the old portfolio with the new one",
  tabsLabel: "Choose which section of the home page to compare",
  before: "Old site",
  after: "New site",
  caption: "Drag to compare · both at 1280 × 800",
  pairs: [
    {
      id: "hero",
      tab: "Hero",
      before: {
        src: "/images/portfolio/old-hero.jpg",
        alt: "The old portfolio hero: DEVARSH in white and KOTAK in glowing red bold capitals on black, a System online badge, three square buttons and a telemetry panel showing system stability 100%.",
      },
      after: {
        src: "/images/portfolio/site-hero.jpg",
        alt: "The new portfolio hero: DEVARSH in huge cream letters with a terracotta print shadow, four small drawings of Devarsh on the letters, cartoon clouds, I design and build websites and a Start a project button.",
      },
    },
    {
      id: "about",
      tab: "About",
      before: {
        src: "/images/portfolio/old-about.jpg",
        alt: "The old About section, titled Engineering core, with two paragraphs, a red stat row reading BSc Comp Sci, 99.9% uptime and CAN_HIRE, and an animated server diagnostics panel.",
      },
      after: {
        src: "/images/portfolio/site-about.jpg",
        alt: "The new About section: a taped polaroid photo of Devarsh at a stadium beside the heading Design first. Then I build it., three short paragraphs and skill groups.",
      },
    },
    {
      id: "work",
      tab: "Work",
      before: {
        src: "/images/portfolio/old-work.jpg",
        alt: "The old projects section, titled Deployment logs: three equal dark cards for RaceIntel360, AI Chatbot Assistant and Race Performance Dashboard.",
      },
      after: {
        src: "/images/portfolio/site-work.jpg",
        alt: "The new Selected work section: RI360 as a large image-led row with a slider between its paper and pit-wall themes, and its project notes beside it.",
      },
    },
    {
      id: "contact",
      tab: "Contact",
      before: {
        src: "/images/portfolio/old-contact.jpg",
        alt: "The old contact section, titled System connection, saying it is seeking roles in application support, full-stack, data engineering or IT within Canada, with email and phone cards.",
      },
      after: {
        src: "/images/portfolio/site-contact.jpg",
        alt: "The new contact section on the paper tone, titled What I look for: a checklist of four things wanted in a project, a let's chat button and an empty grid where a drawing appears as items are ticked.",
      },
    },
  ],
};

/**
 * Portfolio case study (/case-studies/portfolio): the old devarshkotak.com against this site.
 * DRAFT: all copy below was written for Devarsh to edit (November 2026, rewritten
 * December 2026 for the illustrated hero, the paper tone and the new type).
 * New-site screenshots were retaken from the local build on 12 Dec 2026.
 * Facts about the old site were observed on devarshkotak.com on 17 Nov 2026 (text, computed
 * colours and fonts). Facts about the new site come from this codebase and resume.md.
 * Spring presets are the real values from the components named in `source`.
 * Contrast ratios are calculated from the tokens in app/globals.css (WCAG 2 formula).
 */
export const portfolioStudy = {
  draft: true,
  meta: {
    title: "Rebuilding my portfolio · Case study · Devarsh Kotak",
    description:
      "My old portfolio presented me as a backend and IT engineer, dressed as a server dashboard. Here is the old site and the new one side by side, section by section, with the design tokens, the copy and the decisions that changed.",
  },
  crumb: "portfolio",
  crumbParent: "case-studies",
  links: {
    repo: "https://github.com/Devarsh-44",
  },
  hero: {
    eyebrow: "Case study · Portfolio redesign, designed and built",
    heading: "From a server dashboard to a drawing desk.",
    lead: "My old portfolio sold me as a backend and IT engineer looking for a job in Canada. It was black and red, set in capitals, and covered in system readouts. I've since moved into design and started a studio, so I rebuilt the site from scratch: my name drawn big with me sitting on it, paper and ink instead of a control room, and only claims I can back up.",
    compareCta: "Compare the two sites",
    sectionsCta: "Section by section",
    meta: [
      { label: "Old title", value: "Backend Engineer & IT Specialist" },
      { label: "New title", value: "Product Engineer & Designer" },
      { label: "My role", value: "Design and front end, both sites" },
      { label: "Old site captured", value: "17 Nov 2026" },
    ],
    stats: [
      { n: "5 → 8", d: "sections on the home page" },
      { n: "2 → 4", d: "typefaces, each with one job" },
      { n: "7 → 0", d: "decorative system readouts" },
      { n: "0 → 4", d: "drawings of me on the name" },
    ],
  },
  compare: {
    eyebrow: "side by side",
    heading: "The same four sections, before and after",
    intro: "Both screenshots are 1280 × 800, taken from the top of each section. Drag the handle, or use the arrow keys, then switch sections below.",
  },
  phones: {
    eyebrow: "on a phone",
    heading: "The first screen at 390px",
    intro: "On the old site, the name filled the first screen and said nothing else. The name is still big, but now I'm sitting on it, and under it you read what I do and get a button to start a project.",
    before: { label: "Old site", src: "/images/portfolio/old-mobile.jpg", alt: "The old portfolio on a phone: the name in large white and red capitals on black, a system badge and the start of the description." },
    after: { label: "New site", src: "/images/portfolio/site-mobile.jpg", alt: "The new portfolio on a phone: DEVARSH in big cream letters with small drawings of Devarsh on them and two cartoon clouds above, then I design and build websites, the pitch, a Start a project button and the local time." },
  },
  sections: {
    eyebrow: "section by section",
    heading: "What each part of the page became",
    intro: "Every section of the old home page has a counterpart on the new one. Pick a section to see both, with what changed and why.",
    tabsLabel: "Choose a section",
    thenLabel: "Then",
    nowLabel: "Now",
    whyLabel: "Why",
    oldLabel: "Old site",
    newLabel: "New site",
    items: [
      {
        id: "hero",
        tab: "Hero",
        old: { src: "/images/portfolio/old-hero.jpg", alt: "Old hero: name in huge white and red capitals, status badge, square buttons, telemetry panel.", w: 1280, h: 800 },
        now: { src: "/images/portfolio/site-hero.jpg", alt: "New hero: DEVARSH in huge cream letters with a terracotta shadow, four small drawings of Devarsh on the letters, cartoon clouds, the tagline and a Start a project button.", w: 1280, h: 800 },
        then: [
          "Name in 128px bold Inter capitals, with KOTAK in red and a red glow.",
          "A badge reading 'System online - engineering control active'.",
          "A panel with location, degree, focus and 'System stability 100%'.",
          "Three square buttons (View projects, Download CV, Ask assistant) and a floating chat button.",
        ],
        now_: [
          "DEVARSH set huge across the middle in Dela Gothic One, with an ink outline and a stepped terracotta shadow, like a print.",
          "Four small drawings of me on the letters, cut from an RCintel poster and recoloured to this site's palette. Swirled cartoon clouds fill the space around them.",
          "Below: 'I design and build' with a rotating word, one sentence on working with me, a 'Start a project' button and my local time in India.",
        ],
        why: "The old hero was a giant name and nothing else. The name is still the biggest thing on the screen, but now it carries a drawing of me at work, and the line under it says what I make.",
      },
      {
        id: "about",
        tab: "About",
        old: { src: "/images/portfolio/old-about.jpg", alt: "Old About: Engineering core heading, paragraphs, red stats and server diagnostics panel.", w: 1280, h: 800 },
        now: { src: "/images/portfolio/site-about.jpg", alt: "New About: a taped polaroid photo of Devarsh at a stadium, the heading Design first. Then I build it., three paragraphs and grouped skills.", w: 1280, h: 800 },
        then: [
          "Titled 'Engineering core', subtitled 'Reliability as a priority'.",
          "Two paragraphs about backend work, systems support and data pipelines.",
          "A stat row: Degree BSc Comp Sci, Uptime 99.9%, Status CAN_HIRE.",
          "An animated diagnostics panel with NGINX_LB, CORE_API, POSTGRES and a scrolling log.",
        ],
        now_: [
          "Titled 'Design first. Then I build it.'",
          "A real photo of me, as a polaroid pinned with tape.",
          "Three short paragraphs: how I design, that I build what I design, and RCintel.",
          "Skills in four small groups: design, web build, data and backend, AI and automation.",
        ],
        why: "The diagnostics panel showed a server I never ran. A photo and plain sentences show the person a client would actually work with.",
      },
      {
        id: "work",
        tab: "Work",
        old: { src: "/images/portfolio/old-work-full.jpg", alt: "Old Deployment logs section: three equal dark project cards.", w: 1280, h: 872 },
        now: { src: "/images/portfolio/site-work-full.jpg", alt: "New Selected work section: RI360 as a large image-led row with a theme slider and notes, then the start of the Tessra row.", w: 1280, h: 1250 },
        then: [
          "Titled 'Deployment logs': three equal dark cards in a row.",
          "RaceIntel360, AI Chatbot Assistant and Race Performance Dashboard.",
          "Each card had Architecture and Outcome text, tech tags and a 'Deploy source' link.",
        ],
        now_: [
          "Titled 'Selected work': five projects as image-led rows on the page, with no boxed cards.",
          "RI360, Tessra and Safal Vidyalaya alternate sides at full size. RCintel Brand System and Wedding RSVP Platform pair up underneath.",
          "RI360 carries a working slider between its paper and pit-wall themes.",
          "Featured projects link to a full case study and to the live site.",
        ],
        why: "Three identical cards made every project look the same size. Now the pictures carry the section, and the projects that show design and build together get the most room.",
      },
      {
        id: "skills",
        tab: "Skills → Beliefs",
        old: { src: "/images/portfolio/old-skills.jpg", alt: "Old Technical arsenal section: three columns listing nineteen skills.", w: 1280, h: 802 },
        now: { src: "/images/portfolio/site-beliefs.jpg", alt: "New Beliefs section on the paper tone: three paper notes, ruled, graph and plain, under the heading Three notes I keep on the desk.", w: 1280, h: 827 },
        then: [
          "Titled 'Technical arsenal': three columns, 19 skills, from Linux admin to PyTorch.",
          "Every item had the same weight, so nothing stood out.",
        ],
        now_: [
          "The skills moved into About as four short groups.",
          "This slot now holds 'Three notes I keep on the desk': three beliefs on paper notes that scatter in as you scroll.",
          "Here the whole page turns from the dark desk to paper, so the second half of the site reads like the notes themselves.",
        ],
        why: "A long skill list answers a recruiter's keyword search. Clients want to know how I work, so that is what this space says now.",
      },
      {
        id: "contact",
        tab: "Contact",
        old: { src: "/images/portfolio/old-contact.jpg", alt: "Old System connection section with email and phone cards (phone blurred).", w: 1280, h: 800 },
        now: { src: "/images/portfolio/site-contact.jpg", alt: "New What I look for card on the paper tone: a checklist of four things wanted in a project, a let's chat button and an empty grid where a drawing appears.", w: 1280, h: 800 },
        then: [
          "Titled 'System connection', subtitled 'Open for professional inquiry'.",
          "'Seeking opportunities in Application Support, Full-stack development, data engineering or IT Infrastructure within Canada.'",
          "Email and phone cards, plus LinkedIn, GitHub and a PDF résumé.",
        ],
        now_: [
          "Titled 'What I look for': four things I want in a project, as a checklist.",
          "Ticking items draws an illustration, and 'let's chat' opens an email with your ticks in it.",
          "The page ends on LET'S TALK in the display face, which is the email link.",
        ],
        why: "The old section asked for a job. The new one tells a client what a good project with me looks like.",
      },
      {
        id: "footer",
        tab: "Footer",
        old: { src: "/images/portfolio/old-footer.jpg", alt: "Old footer with production-ready, latency, uptime and encryption readouts.", w: 1280, h: 216 },
        now: { src: "/images/portfolio/site-footer.jpg", alt: "New footer: designed and built by Devarsh Kotak, with email, GitHub, LinkedIn and RCintel links.", w: 1280, h: 109 },
        then: [
          "'© 2026 DEVARSH_KOTAK // PRODUCTION_READY', followed by 'Latency: 4ms · Uptime: 100% · Secure: AES-256_GCM'.",
        ],
        now_: [
          "One line, 'Designed and built by Devarsh Kotak.', then my email, GitHub, LinkedIn and RCintel.",
        ],
        why: "None of those readouts measured anything. The new footer only says what is true.",
      },
    ],
    addedHeading: "New on the home page",
    added: [
      { name: "Case studies", body: "Long-form write-ups for RI360, Tessra, Safal Vidyalaya, RCintel and this site." },
      { name: "Studio bridge", body: "A separate door to RCintel, my design studio, so it never competes with my own work." },
      { name: "Lab", body: "Small motion studies, the same effects the site uses, to play with." },
      { name: "Side rail", body: "An icon rail on the left (a bottom bar on phones) that tracks where you are on the page." },
      { name: "Pen line", body: "A terracotta line draws down the left edge as you scroll, joining the sections into one page." },
      { name: "Pen cursor", body: "With a mouse, the cursor leaves a fading ink line on the page." },
    ],
  },
  tokens: {
    eyebrow: "design tokens",
    heading: "The system underneath",
    intro: "Old values were read from the live old site's computed styles. New values come from this site's design tokens.",
    oldLabel: "Old site",
    newLabel: "New site",
    rows: [
      { name: "Page background", old: { label: "Near-black", value: "#0b0b0f" }, now: { label: "Desk, then paper", value: "#111111" } },
      { name: "Accent", old: { label: "Racing red", value: "#e10600" }, now: { label: "Terracotta", value: "#d94e34" } },
      { name: "Card surface", old: { label: "Translucent navy", value: "#15151e" }, now: { label: "Paper", value: "#f4efe6" } },
      { name: "Main text", old: { label: "White", value: "#ffffff" }, now: { label: "Chalk / Ink", value: "#ede8df" } },
    ],
    type: [
      { name: "Display", old: "Inter, bold capitals", now: "Dela Gothic One, the name and big moments" },
      { name: "Headings", old: "Inter, bold capitals", now: "Unbounded, sentence case" },
      { name: "Body", old: "Inter", now: "Archivo" },
      { name: "Labels", old: "Roboto Mono, snake_case", now: "Space Mono, plain words" },
      { name: "Corners", old: "Square (0px)", now: "Rounded (12–22px)" },
      { name: "Buttons", old: "Square, white or outlined", now: "Pills, terracotta or outlined" },
    ],
  },
  copy: {
    eyebrow: "the words",
    heading: "What the page said, then and now",
    intro: "The look changed because the message changed. Old lines are quoted word for word from the old site.",
    oldLabel: "Old site",
    newLabel: "New site",
    rows: [
      { topic: "Who I am", old: "Backend Engineer & IT Specialist", now: "Product Engineer & Designer" },
      { topic: "Opening line", old: "System online - engineering control active", now: "I design and build brands, websites, interfaces, data tools, automations" },
      { topic: "Who it's for", old: "Seeking opportunities in Application Support, Full-stack development, data engineering or IT Infrastructure within Canada.", now: "You brief one person, and I take the project from the first sketch to the live product." },
      { topic: "Numbers", old: "System stability 100% · Uptime 99.9% · Cache hit ratio 98.2% · Latency 4ms", now: "No number on the page that I can't point to a source for." },
      { topic: "Where", old: "Ontario, CAN", now: "India · with my live local time" },
    ],
  },
  decisions: {
    eyebrow: "four decisions",
    heading: "The rules behind the rebuild",
    intro: "Each one fixes something specific on the old site, and each one cost something.",
    labels: { problem: "On the old site", decision: "Decision", cost: "Cost" },
    items: [
      {
        title: "A big name, with me sitting on it",
        problem: "The first screen was my name in 128px capitals and a 'system online' badge. It told you nothing about what I could do for you.",
        decision: "The name is still the biggest thing on the first screen, but it carries four drawings of me at work, and right under it the page says 'I design and build' with a way to start a project.",
        cost: "A word that size leaves less room for the pitch, so the tagline and button sit along the bottom, and on short laptop screens the word is capped by height.",
      },
      {
        title: "Paper and ink instead of a control room",
        problem: "Black, racing red and white capitals everywhere made every section look like the same dashboard.",
        decision: "A dark desk with a fine grain and no grid lines, cream paper for anything you read, terracotta for anything you can act on. Halfway down, the whole page turns to paper.",
        cost: "Every colour has to work on both the dark desk and the paper, so page text uses a colour that changes with the page, and I checked the contrast on both.",
      },
      {
        title: "Four typefaces, four jobs",
        problem: "Inter did headings and body, and mono labels were written like code (CAN_HIRE, SYSTEMS_ENG), which made the page harder to read.",
        decision: "Dela Gothic One for the name and big moments, Unbounded for headings, Archivo for reading, Space Mono for small labels in plain words.",
        cost: "Four families cost more to load than one, so they come through next/font and there will not be a fifth.",
      },
      {
        title: "Only claims I can back up",
        problem: "Uptime, latency, cache hit ratio and 'AES-256' were decoration. They measured no real system.",
        decision: "Facts on the new site come from my resume or my studio's brand kit. Where I don't have a number, the page says so.",
        cost: "The new site shows fewer numbers. I would rather leave a gap than invent one.",
      },
    ],
  },
  labs: {
    eyebrow: "the labs",
    heading: "Try the new system yourself",
    intro: "Three small tools built from the same code as the site: the springs, the surfaces and the type.",
  },
  spring: {
    kicker: "Lab 01 · Motion",
    heading: "Spring tuner",
    intro: "Pick a spring from the site, or set your own. Toss the card, or press Flick.",
    flick: "Flick the card",
    presetsLabel: "Springs used on this site",
    presets: [
      { name: "Magnetic buttons", source: "Magnetic", stiffness: 320, damping: 18, mass: 0.4 },
      { name: "Nav doodles", source: "DoodlePop", stiffness: 420, damping: 13, mass: 0.6 },
      { name: "Rotating word", source: "RotatingWord", stiffness: 260, damping: 22, mass: 0.7 },
      { name: "Paper notes", source: "ScatterNotes", stiffness: 170, damping: 17, mass: 1 },
      { name: "Studio card tilt", source: "TiltCard", stiffness: 160, damping: 18, mass: 1 },
      { name: "Pen line", source: "ScrollThread", stiffness: 140, damping: 32, mass: 1 },
    ],
    sliders: [
      { key: "stiffness", label: "Stiffness", hint: "Pull towards rest. Higher is snappier.", min: 60, max: 700, step: 10 },
      { key: "damping", label: "Damping", hint: "Friction. Lower bounces more.", min: 5, max: 60, step: 1 },
      { key: "mass", label: "Mass", hint: "Weight. Higher feels heavier and slower.", min: 0.2, max: 3, step: 0.1 },
    ],
    readouts: {
      ratio: "Damping ratio",
      under: "Bouncy",
      critical: "Critical",
      over: "No bounce",
      settle: "Settles in",
      overshoot: "Overshoot",
    },
    stageLabel: "Sandbox",
    stageHint: "Drag sideways and let go",
    card: "Drag me",
    curveLabel: "Position over the first second",
    reduced: "Reduced motion is on, so the card moves without a spring.",
  },
  materials: {
    kicker: "Lab 02 · Surfaces",
    heading: "Four surfaces",
    intro: "Each surface is CSS only. Pick one to see it, its tokens and the code that draws it.",
    tokensLabel: "Tokens",
    cssLabel: "CSS",
    contrastLabel: "Text contrast",
    sample: "A sample card",
    items: [
      {
        id: "desk",
        name: "Desk",
        use: "The page behind everything, until it turns to paper",
        dark: true,
        className: "bg-canvas",
        description: "Flat near-black with no grid lines. One fixed grain layer sits over the whole site, so every section shares the same texture.",
        contrast: "15.5 : 1 chalk on canvas · 7.5 : 1 muted text",
        tokens: [
          { name: "--color-canvas", value: "#111111" },
          { name: "--color-chalk", value: "#ede8df" },
          { name: "--color-chalk-muted", value: "#a3a3a8" },
        ],
        css: `.desk-ground {
  background-color: var(--color-canvas);
}
/* one grain layer over the whole site */
.desk-ground::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 90;
  pointer-events: none;
  background-image: url("data:image/svg+xml,…feTurbulence…");
  background-size: 180px 180px;
}`,
      },
      {
        id: "graph",
        name: "Graph paper",
        use: "Case study sheets and one of the belief notes",
        dark: false,
        className: "bg-paper-grid",
        description: "Cream paper with a 28px grid, used wherever there is a lot to read.",
        contrast: "15.5 : 1 ink on paper · 11.1 : 1 soft ink on grid line",
        tokens: [
          { name: "--color-paper", value: "#f4efe6" },
          { name: "--color-paper-grid", value: "#e6dec8" },
          { name: "--color-ink", value: "#18181b" },
        ],
        css: `.bg-paper-grid {
  background-color: var(--color-paper);
  background-image:
    linear-gradient(var(--color-paper-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-paper-grid) 1px, transparent 1px);
  background-size: 28px 28px;
}`,
      },
      {
        id: "ruled",
        name: "Ruled paper",
        use: "Notes and beliefs",
        dark: false,
        className: "bg-paper-ruled",
        description: "The same paper with horizontal rules only, for short handwritten-feeling notes.",
        contrast: "15.5 : 1 ink on paper · 13.0 : 1 soft ink",
        tokens: [
          { name: "--color-paper", value: "#f4efe6" },
          { name: "--color-paper-grid", value: "#e6dec8" },
          { name: "--color-ink-soft", value: "#27272a" },
        ],
        css: `.bg-paper-ruled {
  background-color: var(--color-paper);
  background-image: linear-gradient(var(--color-paper-grid) 1px, transparent 1px);
  background-size: 100% 28px;
  background-position: 0 12px;
}`,
      },
      {
        id: "plain",
        name: "Plain paper",
        use: "Sheets, cards and the third belief note",
        dark: false,
        className: "bg-paper",
        description: "Cream with nothing on it, for the quietest surfaces: the contact card and the third note.",
        contrast: "15.5 : 1 ink on paper · 13.0 : 1 soft ink",
        tokens: [
          { name: "--color-paper", value: "#f4efe6" },
          { name: "--color-ink", value: "#18181b" },
          { name: "--color-ink-soft", value: "#27272a" },
        ],
        css: `.bg-paper {
  background-color: var(--color-paper);
}`,
      },
    ],
  },
  type: {
    kicker: "Lab 03 · Type",
    heading: "Type tester",
    intro: "Switch typeface, change the size, or type your own line.",
    sizeLabel: "Size",
    inputLabel: "Your text",
    fonts: [
      {
        id: "display",
        name: "Dela Gothic One",
        role: "The name and big moments",
        className: "font-display",
        sample: "DEVARSH",
        details: "A heavy, wide display face. It only appears big: the hero name, the closing line, the giant section names.",
      },
      {
        id: "serif",
        name: "Unbounded",
        role: "Headings",
        className: "font-serif",
        sample: "Design first. Then I build it.",
        details: "A rounded, wide sans with the same character as the display face, at a size you can read a sentence in.",
      },
      {
        id: "sans",
        name: "Archivo",
        role: "Body text",
        className: "font-sans",
        sample: "You brief one person, and I take the project from the first sketch to the live product.",
        details: "A plain, even sans-serif for paragraphs, buttons and anything read at length.",
      },
      {
        id: "mono",
        name: "Space Mono",
        role: "Labels and numbers",
        className: "font-mono",
        sample: "case-studies / portfolio · 360px → 1920px",
        details: "Fixed-width, so numbers line up and labels read like notes on a drawing.",
      },
    ],
  },
  cta: {
    heading: "Want a site built like this?",
    body: "I design it and build it. Tell me what you're making.",
    primary: "Email me",
    subject: "A project like your portfolio",
    back: "All case studies",
  },
};

export type PortfolioStudy = typeof portfolioStudy;

/**
 * Tessra case study (/case-studies/tessra).
 * DRAFT: every fact is from the Tessra case study on the RCintel studio site
 * (rcintel.vercel.app/work/tessra) and the live concept site
 * (tessra-badge.vercel.app), read 2026-12-12. Images are captures of the
 * live concept site.
 */
export const tessraStudy = {
  draft: true,
  meta: {
    title: "Tessra: event badge and lead system · Case study · Devarsh Kotak",
    description:
      "A self-initiated product concept: from a programmable event badge to a consent-first lead system for trade shows, with a design review that fixed 9 of 10 hardware issues before anything was built.",
  },
  crumb: "tessra",
  crumbParent: "case-studies",
  liveUrl: "https://tessra-badge.vercel.app/",
  studioUrl: "https://rcintel.vercel.app/work/tessra",
  hero: {
    eyebrow: "Case study · Product concept, research and device UI",
    heading: "From a screen nobody would pay for to the leads exhibitors already buy.",
    lead: "Tessra began as a sketch of a programmable event badge. Research turned it into a consent-first lead system for trade shows, and a design review fixed 9 of 10 hardware issues before anything was built.",
    liveCta: "Open the live site",
    studioCta: "Read it on the RCintel site",
    image: {
      src: "/images/tessra/home.webp",
      alt: "The Tessra concept site: the wordmark with a badge as its T, drawn hardware parts above it, and the line Every handshake counts.",
    },
    meta: [
      { label: "Client", value: "Self-initiated product concept" },
      { label: "My role", value: "Solo, end to end: research, brand, device UI, design system and website" },
      { label: "Timeline", value: "2026 · Concept stage, not a commercial product" },
      { label: "Discipline", value: "Product, research, device UI" },
    ],
  },
  numbers: {
    eyebrow: "by the numbers",
    heading: "Four figures from the project itself",
    items: [
      { value: "9/10", label: "Hardware issues fixed", note: "Found in a design review, fixed before any board was made" },
      { value: "240×320", label: "Badge screen", note: "Pixels, designed to be read from about two metres" },
      { value: "7:1", label: "Text contrast", note: "Or more, on a 16-bit colour panel" },
      { value: "1", label: "Design system file", note: "One token file shared by the badge, the dashboard and the website" },
    ],
  },
  brief: [
    {
      label: "The challenge",
      body: "An exhibitor spends lakhs on a trade-show stall and leaves with a pile of business cards and no record of who agreed to a follow-up.",
    },
    {
      label: "What I did",
      body: "Researched what people already pay before designing, moved the product from a colour badge to consented lead capture, then reviewed the hardware sketch like an engineer.",
    },
    {
      label: "The outcome",
      body: "A consent-first lead system with an optional badge, 9 of 10 hardware issues fixed on paper, and one design system across device, dashboard and website.",
    },
  ],
  chapters: {
    eyebrow: "the story",
    heading: "Five decisions, in order",
    items: [
      {
        title: "A stall that ends in a pile of cards",
        body: "A 9 m² stall at an Indian trade show costs roughly ₹2–2.6 lakh before travel, staff and print, an estimate from two published ranges for space and stall build. What exhibitors take home is a pile of business cards: names forgotten by Monday, and no record of who agreed to be contacted.",
      },
      {
        title: "The research said the money isn't in the screen",
        body: "Before designing the badge I checked what people already pay. Organisers spend ₹10–40 on a printed badge. Exhibitors already pay an estimated ₹4,000–12,000 per show to capture leads. So Tessra became a lead and consent system first. It works with ordinary printed badges, and the colour badge is an optional premium.",
      },
      {
        title: "Freeze the outside, fix the inside",
        body: "I froze the look of the concept sketch and reviewed it like an engineer, in blue pencil, on the sketch itself. The review found ten issues: an NFC tag that would be detuned between the board and the battery, a 500 mAh battery short of a show day, a glossy front that kills QR scans, buttons on the side where a chest presses them. Nine were fixed inside without changing how the badge looks. The single lanyard lug stays open for Rev B.",
        images: [
          {
            src: "/images/tessra/review.webp",
            alt: "The concept sketch of the badge marked up in blue pencil, with the issues found listed underneath.",
          },
          {
            src: "/images/tessra/inside.webp",
            alt: "Exploded drawing of the badge after the review: matte bezel, 2.4 inch display, main board, 1,000 mAh battery, ferrite sheet and the NFC tag moved onto the back cover.",
          },
        ],
      },
      {
        title: "Designed for 240 × 320, read from two metres",
        body: "A small screen, three buttons and bad light is the same problem as a race-car steering-wheel display: one glance, one job per screen. Names are sized from the panel's real pixel size so they never cut off, the QR gets its own full screen, and the palette is flat because a 16-bit panel bands gradients. Text sits at 7 : 1 contrast or more.",
        images: [
          {
            src: "/images/tessra/screen.webp",
            alt: "Two 240 by 320 pixel badge screens: a large name with role and company, and a full-screen QR code to scan.",
          },
        ],
      },
      {
        title: "Consent as a piece of interface",
        body: "A Tessra lead only exists if the attendee agreed to share. Every lead carries a consent stamp: what was shared, with whom and when. The badge screens, the exhibitor dashboard and the website all read from one token file: three colours, one type family, one spacing scale.",
        images: [
          {
            src: "/images/tessra/bond.webp",
            alt: "A phone tapped against the back of the badge opens the attendee's profile with a consent stamp, above a flow of Tap, Profile opens, Lead plus consent.",
          },
        ],
      },
    ],
  },
  status: {
    eyebrow: "where it stands",
    heading: "A concept, honestly labelled",
    body: "Tessra is a self-initiated product concept by RCintel. It is not a commercial product and no hardware has been made. The live site walks through the story, the design review, the screens and the lead flow.",
    stackLabel: "Built with",
    stack: ["Next.js", "TypeScript", "SVG drawings", "Design tokens", "Figma"],
  },
  cta: {
    heading: "Have a product that needs the same care?",
    body: "I research it, design it and build it, from the first sketch to the live site.",
    primary: "Start a conversation",
    subject: "A product like Tessra",
    back: "All case studies",
  },
};

/**
 * Orbalt case study (/case-studies/orbalt).
 * DRAFT: every fact is from the Orbalt project notes, its source (version
 * 1.5.1) and Devarsh's own posts about it, 2026-12-27. Screens are captures of
 * the real interface with its built-in sample data.
 */
export const orbaltStudy = {
  draft: true,
  meta: {
    title: "Orbalt: one brain for every AI · Case study · Devarsh Kotak",
    description:
      "A Windows app where different AIs work as one team. How a crowded dashboard became one orb, and why the brain plans the work but never does it.",
  },
  crumb: "orbalt",
  crumbParent: "case-studies",
  title: "Orbalt",
  liveUrl: "https://orbalt-orb.vercel.app",
  hero: {
    heading: "Every AI worked alone. So I designed one brain to run them as a team.",
    lead: "Orbalt is a Windows app. You type one sentence, choose which AI does what, and get one project back. The orb tells you how it's going.",
    liveCta: "Build the orb yourself",
    video: {
      src: "/images/orbalt/orbalt.mp4",
      poster: "/images/orbalt/poster.webp",
      label:
        "Silent 20 second film about Orbalt: one sentence rolls down a track as a ball of dots, splits into one ball for each AI, stops at an amber gate until Allow is pressed, and joins into one finished ball.",
      width: 1440,
      height: 604,
    },
    meta: [
      { label: "Client", value: "Self-initiated" },
      { label: "My role", value: "Idea, product design, interface, name and testing" },
      { label: "Timeline", value: "December 2026 · In testing, not public yet" },
      { label: "How it was built", value: "With AI. The idea, the design decisions and the testing are mine" },
    ],
  },
  /** The live orb. Colours are the ones the app uses; while one AI works, the rest of the orb dims. */
  orb: {
    groupLabel: "Show the orb in each state",
    colours: { calm: "#b8b6b1", bright: "#fffdf8" },
    states: [
      { id: "calm", label: "Calm", say: "White: all calm. Nothing needs you.", tone: null },
      { id: "working", label: "Working", say: "A bright patch: one of the AIs is working.", tone: "#55534f" },
      { id: "ask", label: "Needs you", say: "Amber: it has a question and waits for your answer.", tone: "#ffc978" },
      { id: "problem", label: "Problem", say: "Red: something went wrong.", tone: "#ff7d6b" },
      { id: "done", label: "Done", say: "Green: the work is finished.", tone: "#7fe0c3" },
    ],
    still: {
      src: "/images/orbalt/create.webp",
      alt: "The Orbalt orb: a hollow ball of white dots with a rough, glowing edge.",
      width: 2160,
      height: 1350,
    },
  },
  numbers: {
    eyebrow: "by the numbers",
    heading: "Four figures from the build",
    items: [
      { value: "1", label: "Sentence to start", note: "In plain words. You can add pictures or links to things you like" },
      { value: "5", label: "Orb signals", note: "Calm, working, needs you, problem and done" },
      { value: "0", label: "Separate API bills", note: "It uses the AI plans you already have, or open models that run on your computer" },
      { value: "9 min", label: "A question went unseen", note: "In early testing. That one mistake changed how Orbalt asks for attention" },
    ],
  },
  brief: [
    {
      label: "The problem",
      body: "I had Claude, Gemini, Antigravity and local models on one computer. Each was good at something, and none of them knew what the others had done.",
    },
    {
      label: "Who it is for",
      body: "Me first. I use it for my own design work, and I'm its only tester for now. It is meant for people who already use more than one AI and are tired of carrying work between them.",
    },
    {
      label: "What I made",
      body: "One window with three places: Create, Build and Test. You say what you want, watch the plan being worked through, then run the result.",
    },
  ],
  chapters: {
    eyebrow: "the story",
    heading: "Six decisions and the reason for each",
    items: [
      {
        title: "From a dashboard to one orb",
        body: "The first screen had cards, a table, a graph and labels everywhere. It worked, but it was confusing and I wouldn't have wanted to use it every day. I wanted it to feel like a brain, with space to think. So almost everything went, and one shape took over the job. The hardest part was deciding what to remove.",
        images: [
          {
            src: "/images/orbalt/create.webp",
            alt: "Orbalt's Create screen: a large orb of white dots, one box that asks What should we build?, and a short row of roles below it.",
            width: 2160,
            height: 1350,
          },
        ],
      },
      {
        title: "Colour only when it means something",
        body: "The orb is pearl white most of the time. When colour appears, it is telling you something. It grew out of the orb I had made for Tailrace, but it does a different job: there it is a map of agents, here it is one face for the whole app.",
        images: [
          {
            src: "/images/orbalt/orb-sheet.webp",
            alt: "A blueprint-style design sheet titled Designing the orb: the steps from the first screen to a hollow shell of dots, four notes on how it is built, and its states from calm to done.",
            width: 1440,
            height: 1800,
          },
        ],
      },
      {
        title: "You choose who does what",
        body: "Every role is a button. Press one to change which AI does that job, rename it or remove it, and use the plus to add another. The brain is a role too, so you also choose who leads.",
        images: [
          {
            src: "/images/orbalt/roles.webp",
            alt: "The Frontend role opened: a name field, a list with Ollama, Claude, Gemini and Antigravity, and Remove.",
            width: 1200,
            height: 648,
          },
        ],
      },
      {
        title: "The brain plans, and never builds",
        body: "This was the most important decision. The brain writes the plan and one set of shared notes, hands out the jobs, then checks the result, like a good studio lead. Because everyone works from the same notes, the parts fit together. If you change your mind halfway, you tell the brain and it updates the work.",
        images: [
          {
            src: "/images/orbalt/plan.webp",
            alt: "The Build panel for a sample project: a small orb, the word Building, and five jobs, each marked with the AI doing it and whether it is done.",
            width: 555,
            height: 1125,
          },
        ],
      },
      {
        title: "It stops and asks, and makes sure you notice",
        body: "Orbalt asks before it runs a command. In early testing, one question sat unanswered for nine minutes, because the app stayed quiet while its own window was in front. I had started a build and walked away. Now it alerts you if you've been away from the keyboard, and repeats until you answer. The orb turns amber and the question sits at the top of every screen.",
        images: [
          {
            src: "/images/orbalt/ask.webp",
            alt: "An amber bar across the top with a question from Frontend and an Answer button, above the orb, which has turned amber.",
            width: 2010,
            height: 1140,
          },
        ],
      },
      {
        title: "Finding the name",
        body: "It was called Switchyard until 24 December 2026, but other AI tools already used that name. Orbalt starts with the orb and is said like cobalt. The orb then became the O in the logo.",
        images: [
          {
            src: "/images/orbalt/logo.webp",
            alt: "The Orbalt logo in white on black, with a glowing ring as its first letter.",
            width: 1600,
            height: 900,
          },
        ],
      },
    ],
  },
  status: {
    eyebrow: "where it stands",
    heading: "Working, and still being tested",
    body: "Orbalt runs on my computer at version 1.5.1. I'm using it for my own work to find out where it gets stuck before anyone else relies on it. It isn't public, and there is nothing to download yet.",
    stackLabel: "Built with",
    stack: ["Electron", "JavaScript", "WebGL", "xterm.js", "Ollama"],
  },
  cta: {
    subject: "A product like Orbalt",
    back: "All case studies",
  },
};

/**
 * Tailrace case study (/case-studies/tailrace).
 * DRAFT: every fact is from the Tailrace project notes and the live concept
 * site (tailrace.vercel.app), 2026-12-22. Images and video are captures of
 * the real dashboard.
 */
export const tailraceStudy = {
  draft: true,
  meta: {
    title: "Tailrace: SaaS dashboard for AI agents · Case study · Devarsh Kotak",
    description:
      "A dashboard concept for SaaS founders whose product runs on AI agents: what is failing, which step broke and what it costs. Designed and built in Next.js.",
  },
  crumb: "tailrace",
  crumbParent: "case-studies",
  title: "Tailrace",
  liveUrl: "https://tailrace.vercel.app/",
  hero: {
    heading: "A dashboard for SaaS founders whose product runs on AI agents.",
    lead: "When an agent fails, it's hard to see why. Tailrace shows you and your team which one is failing, the step that broke, and what it all costs.",
    liveCta: "Open the live site",
    video: {
      src: "/images/tailrace/tailrace.mp4",
      poster: "/images/tailrace/poster.webp",
      label:
        "Silent 19 second walkthrough of Tailrace: labelled agents draw the dashboard, one agent starts failing and turns orange on the orb, then the broken step and the cost screen are shown.",
      width: 1440,
      height: 810,
    },
    meta: [
      { label: "Client", value: "Self-initiated concept" },
      { label: "My role", value: "Product design, interface design and front-end build" },
      { label: "Timeline", value: "2026 · Concept, not a commercial product" },
      { label: "Data", value: "The company, the models and all the data are invented" },
    ],
  },
  /** The live orb beside the title. Names and colours are the ones Tailrace uses. */
  orb: {
    idle: "Seven agents, all working. Drag to turn it, or tap an area to see whose it is.",
    picked: "This area is",
    failing: "is failing, so its area swells and turns orange.",
    breakLabel: "Make one fail",
    fixLabel: "Fix it",
    nextLabel: "Next agent",
    firstToFail: 2,
    agents: [
      { name: "support-resolver", tint: "#6a63ff" },
      { name: "inbox-router", tint: "#5cc6ff" },
      { name: "carrier-quote", tint: "#c78bff" },
      { name: "invoice-matcher", tint: "#ff9fd0" },
      { name: "claims-triage", tint: "#4fdcc4" },
      { name: "customs-classifier", tint: "#9be27c" },
      { name: "shipment-rebooker", tint: "#aab4ff" },
    ],
    colours: { calm: "#b9b9cc", bright: "#ffffff", failing: "#ff6a3a" },
    still: {
      src: "/images/tailrace/orb-failing.webp",
      alt: "The Tailrace orb: a sphere of coloured particles with one large orange area labelled carrier-quote.",
    },
  },
  numbers: {
    eyebrow: "by the numbers",
    heading: "Four figures from the build",
    items: [
      { value: "7", label: "Agents on one orb", note: "Each has its own area and colour, and none of the colours is close to orange" },
      { value: "9 min", label: "Of rewind", note: "The orb, the chart and the list all go back together" },
      { value: "1", label: "Clock", note: "Runs the whole simulation, so there is no server behind it" },
      { value: "<0.1 s", label: "Stalled time", note: "In a six second test of the final build. An early development build stalled for about 1.9 seconds" },
    ],
  },
  brief: [
    {
      label: "The problem",
      body: "An AI agent works in steps. When the result is wrong, late or expensive, the cause is usually one step in the middle. Logs show thousands of lines and most dashboards show an average. Neither shows the step.",
    },
    {
      label: "Who it is for",
      body: "SaaS founders whose product depends on AI agents, and the people around them: the engineer on call who has to find the broken step, the agent's owner who wants to know if the last version made things worse, and the finance lead who needs one number for the month.",
    },
    {
      label: "What I made",
      body: "Four working screens: Runs, Trace, Cost and Alerts. One invented freight company has one bad afternoon, and the same failure shows up on every screen that should know about it.",
    },
  ],
  chapters: {
    eyebrow: "the story",
    heading: "Five decisions and the reason for each",
    items: [
      {
        title: "The orb is the map",
        body: "The sphere has seven areas, one for each agent. Point at an area to see how that agent is doing. Tap it and the orb turns to face you, while the chart and the list switch to that agent. Every new run sends out a ripple. An ordinary list beside the orb does the same job, so nobody has to use a sphere to get work done.",
        images: [
          {
            src: "/images/tailrace/home.webp",
            alt: "The Runs screen: the orb in the middle with one orange area, the seven agents listed on the right, and a row of dots for the last nine minutes below.",
            width: 2160,
            height: 1350,
          },
        ],
      },
      {
        title: "Rewind to the moment it broke",
        body: "Press Replay, or drag along the row of dots, to go back over the last nine minutes. You can watch one agent go from healthy to failing in about ten seconds. Everything is drawn from one clock, so rewinding only means drawing an earlier moment.",
        images: [
          {
            src: "/images/tailrace/orb-calm.webp",
            alt: "The orb before the failure: calm areas in violet, green and teal.",
            width: 870,
            height: 840,
          },
          {
            src: "/images/tailrace/orb-failing.webp",
            alt: "The same orb a few minutes later: one area has swollen and turned orange, labelled carrier-quote.",
            width: 870,
            height: 840,
          },
        ],
      },
      {
        title: "Open the run, see the step",
        body: "A failed run opens on a plain sentence: which step failed and why. Below it every step sits on one time axis. Open a step to see what it was given and what came back. Steps that never ran stay in the list, so the gap is visible.",
        images: [
          {
            src: "/images/tailrace/trace.webp",
            alt: "The steps of a failed run on a time axis. The rates.castell call is orange and open, showing its input and a timeout as its output.",
            width: 2040,
            height: 1140,
          },
        ],
      },
      {
        title: "A plain answer before the chart",
        body: "The cost screen starts with one large figure and one clear sentence: what has been spent, the forecast for the month, and how far that is from the budget. The sentence uses the same numbers as the chart. The days are built from dots, the same language as the orb.",
        images: [
          {
            src: "/images/tailrace/cost.webp",
            alt: "The Cost screen: a blue card with the amount spent this month beside a dotted chart of daily spending, with two unusual days in orange.",
            width: 2076,
            height: 1350,
          },
        ],
      },
      {
        title: "Cut, then cut again",
        body: "The first version had a grid of 160 beads, nine table columns and a texture for every step type. Together they were noise. Later versions lost the secondary statistics, the small labels above headings and the repeated legends. The one after that was clean but looked like every other dark dashboard, so the glow, the gradients and the thin borders went too.",
      },
    ],
  },
  status: {
    eyebrow: "where it stands",
    heading: "A concept, honestly labelled",
    body: "Tailrace is a self-initiated concept, not a commercial product. No user interviews were run for it. The first thing I would test is whether someone new can find the broken step in under a minute, starting from the alert.",
    stackLabel: "Built with",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WebGL", "Recharts"],
  },
  cta: {
    subject: "A dashboard like Tailrace",
    back: "All case studies",
  },
};
