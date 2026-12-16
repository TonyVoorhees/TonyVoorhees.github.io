/**
 * Homepage content. Each export maps to one section under
 * src/components/sections/home/. Edit copy and lists here without
 * touching the section markup.
 *
 * Work and journal entries live in their content collections (src/content/);
 * the homepage references them by slug to keep a single source of truth.
 */

// ─── (Hero) ────────────────────────────────────────────────────────────────
export const hero = {
  eyebrows: ["Product Design", "Brand Identity", "Creative Direction"],
  sectionTag: { label: "" },
  // Three-line title with an italicised second line.
  title: {
    line1: "Design partner",
    accent: " for founders",
    connector: "and growing teams.",
    line3: "",
  },
  cta: { href: "/contact", label: "Let's Talk" },
  status: "No pitch. Just a conversation.",
  portrait: {
    label: "black-and-white landscape, soft natural light, mountain terrain, early morning mist",
    caption: "Mount Tamalpais, CA",
  },
  footnote: "Based in the Bay Area",
};

// ─── (01) SelecPted work ────────────────────────────────────────────────────
/** Slugs of work entries shown on the home asymmetric spread, in order. */
export const featuredWorkSlugs = ["evgo", "seek", "wmbmx", "peggythepanda"] as const;
export const featuredWork = {
  sectionTag: { label: "Work" },
  title: { lead: "Select", accent: "Projects" },
  allWorkLabel: "All work",
};

// ─── (02) Studio statement ─────────────────────────────────────────────────
export const studioStatement = {
  sectionTag: { label: "Studio" },
  body:
  "Design partner for founders and growing teams, shaping product, brand, and marketing into one connected effort. I translate between teams so nothing gets lost between the pitch and what ships.",
  values: [
    { n: "", name: "Collaboration", desc: "Vendors, platforms, teams — I run point so nothing falls through the cracks." },
    { n: "", name: "Originality", desc: "The idea nobody else pitched is usually the right one." },
    { n: "", name: "Perspective", desc: "Product, brand, and marketing teams — I find the one thing they can all agree on." },
  ],
};

// ─── (03) Services preview ─────────────────────────────────────────────────
export const servicesPreview = {
  sectionTag: { label: "How I can help" },
  allServicesLabel: "All services →",
  items: [
    { n: "01", name: "Product Design", desc: "From 0 to 1, or picking up where someone else left off." },
    { n: "02", name: "Brand Identity", desc: "Systems that hold up across every surface." },
    { n: "03", name: "Launch", desc: "Product design + branding moving together." },
   // { n: "04", name: "Print Production", desc: "Book design, merchandise, and artwork." },
  ],
};

// ─── (04) Clients band (marquee) ───────────────────────────────────────────
export const clientsBand = {
  sectionTag: { label: "Worked with" },
  names: [
    "DraftKings", "Seek AI", "Cape Atlantis Shells", "EVgo", "Super Evil Megacorp", "Champion", "AOL",
     "Wes Moore BMX", "Dahlia Cake Shop", "Peggy The Panda", "Tidy Owl", "Wojo Photo",
  ],
};

// ─── (05) Awards ───────────────────────────────────────────────────────────
export const awards = {
  sectionTag: { label: "Recognition" },
  title: { lead: "Selected", accent: "honors" },
  intro:
    "",
  items: [
    { name: "", count: 9, year: "" },
    { name: "", count: 7, year: "" },
    { name: "", count: 5, year: "" },
    { name: "", count: 2, year: "" },
  ],
};

// ─── (06) Featured journal ─────────────────────────────────────────────────
/** Slugs of journal entries shown on the home page, featured first. */
export const featuredJournalSlugs = [
  "tidy-owl-intro",
  "two-sides-one-loop",
  "capeshells-online-shop",
] as const;
export const featuredJournal = {
  sectionTag: { label: "Journal" },
  title: { lead: "Notes from", accent: "the studio" },
  allEntriesLabel: "All entries",
};

// ─── (07) Testimonials ─────────────────────────────────────────────────────
export const testimonials = {
  sectionTag: { label: "Client notes" },
  items: [
    {
      quote:
        "He thinks like a product person, designs like a brand strategist, and still cares about the tiny visual details most people miss. Working with Tony feels less like hiring a designer and more like bringing on a creative co-pilot who actually gets where you’re trying to go.",
      name: "Wes Moore",
      role: "Founder, Wes Moore BMX",
    },
    {
      quote:
        "Tony took the chaos in my head and translated it into a brand that actually makes sense to other humans. From early sketches to the site for capeshells.com, he kept everything aligned—product, visuals, messaging—so it feels like one clear, recognizable voice instead of a patchwork of half-finished ideas.",
      name: "Chamyang Unkow",
      role: "Founder, Cape Atlantis Shells",
    },
    {
      quote:
        "Tony translated everything I'd been envisioning into something that finally looked like what Dahlia Cake Shop felt like to me.",
      name: "Camila Moura Hough",
      role: "Founder, Dahlia Cake Shop",
    },
  ],
};

// ─── (08) Contact CTA (dark block) ─────────────────────────────────────────
export const contactCta = {
  sectionTag: { label: "Contact" },
  title: { line1: "No Pitch.", accent: "Just a conversation.", line3: "" },
  ctas: {
    primary: { href: "/contact", label: "Let's Talk" },
    secondary: { href: "mailto:hello@tonyvoorhees.com", label: "hello@tonyvoorhees.com" },
  },
  stats: [
    { label: "Response time", value: "~24 hours", italicSuffix: "weekdays" },
    { label: "Availability", value: "Available for select projects.", dot: true },
    //{ label: "Slots remaining", value: "02", suffix: "of 04" },
  ],
};
