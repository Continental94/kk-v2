export const site = {
  name: "Kreative Korner",
  tagline: "Building the future through creativity & technology.",
  motto: "Create. Build. Learn. Solve.",
  location: "Lagos, Nigeria",
  email: "kreativekornerafrica@gmail.com",
  phone: "+2347041417481",
  social: {
    instagram: "https://www.instagram.com/kreativecrng",
    tiktok: "https://www.tiktok.com/@kreativekornerng",
    facebook: "https://www.facebook.com/Kreativecrng",
  },
};

export const announcement = {
  active: true,
  text: "Kreative Korner is an African creative and technology ecosystem, based in Lagos.",
  linkLabel: "Learn more →",
  link: "/about",
};

export const aboutIntro = {
  intro:
    "Kreative Korner is a Lagos-based creative and technology ecosystem. We design, build, teach and bring people together.",
  body: [
    "We help people and businesses turn ideas into brands, websites, apps and campaigns.",
    "We also train new talent, run a community for people who want to build together, and develop technology for problems we see across Africa.",
  ],
  closing: "Kreative Korner exists to create, build, learn and solve.",
};

export const mission =
  "To help people, businesses and communities across Africa grow through creativity, technology, education and innovation, and to build solutions to the problems they face.";

export const vision =
  "To become an African creative and technology ecosystem trusted around the world for the solutions we build, the talent we develop, and our part in Africa's digital and economic growth.";

// "Our goal": an ecosystem where…
export const outcomes = [
  "Problems become opportunities for innovation.",
  "Ideas move from concept to creation.",
  "People gain skills, confidence, and direction.",
  "Businesses grow through creativity and technology.",
  "Talent finds work and opportunities.",
  "African challenges inspire African solutions.",
];

// "In simple terms"
export const simpleTerms = [
  "We help people build.",
  "We help businesses grow.",
  "We develop talent.",
  "We build solutions.",
];

// `pillar` only picks the accent colour (creative = copper, tech = teal, education = gold)
export const values = [
  {
    title: "Creativity with purpose",
    description: "Everything we make has a job: to communicate something or to solve a problem.",
    pillar: "creative",
  },
  {
    title: "Technology with intention",
    description:
      "We use technology where it helps people, and build it to grow with them.",
    pillar: "tech",
  },
  {
    title: "Innovation through problem-solving",
    description: "We study a problem properly before we build anything for it.",
    pillar: "education",
  },
  {
    title: "Learning & growth",
    description: "We keep developing our people, our skills and our ideas.",
    pillar: "creative",
  },
  {
    title: "Partnership",
    description:
      "Good results come from trust and shared goals, so we work closely with the people we build for.",
    pillar: "tech",
  },
  {
    title: "Quality",
    description: "We hold the same standard from the first plan to the final delivery.",
    pillar: "education",
  },
  {
    title: "Adaptability",
    description: "We stay curious and change our approach when the facts change.",
    pillar: "creative",
  },
  {
    title: "Impact",
    description:
      "We judge our work by what it changes for the people who use it.",
    pillar: "tech",
  },
];

// Creative & technology services (the Create pillar)
export const services = [
  {
    title: "Brand identity & strategy",
    description: "Names, marks, voice and systems that hold up at any size.",
    pillar: "creative",
  },
  {
    title: "UI/UX & product design",
    description: "Interfaces people understand in the first five seconds.",
    pillar: "tech",
  },
  {
    title: "Web & app development",
    description: "Websites and apps, from a single landing page to a full product.",
    pillar: "tech",
  },
  {
    title: "Photography & videography",
    description: "Weddings, events, personal shoots and brand campaigns.",
    pillar: "creative",
  },
  {
    title: "Motion design & animation",
    description: "Animation that explains things, used where it helps.",
    pillar: "creative",
  },
  {
    title: "Creative direction",
    description: "A single creative vision, carried across every asset.",
    pillar: "creative",
  },
  {
    title: "Content production",
    description: "Stories, visuals and campaign material that say one thing clearly.",
    pillar: "creative",
  },
];

// Talent development (the Learn pillar)
export const learnFeatures = [
  {
    title: "Structured training",
    description: "A clear path from the basics to doing the work on your own.",
  },
  {
    title: "Hands-on projects",
    description: "You learn by building complete projects.",
  },
  {
    title: "Mentorship",
    description: "Guidance from professionals actively working in the field.",
  },
  {
    title: "Portfolio development",
    description: "Work you can show to clients and employers.",
  },
  {
    title: "Career development",
    description: "Advice and support as you look for your next role.",
  },
  {
    title: "Community learning",
    description: "Learn alongside others, and share what you know.",
  },
];

// How we build (the Build pillar)
export const buildSteps = [
  { title: "Problem research", description: "Understanding the problem before building anything." },
  {
    title: "Opportunity discovery",
    description: "Working out where design and technology can help.",
  },
  { title: "Product ideation", description: "Turning insight into concepts worth testing." },
  {
    title: "Validation",
    description: "Checking that people need what the idea offers.",
  },
  { title: "Prototyping", description: "Making ideas tangible so they can be tested early." },
  {
    title: "Digital product development",
    description: "Building products that are easy to use and can grow.",
  },
  {
    title: "Testing and iteration",
    description: "Improving it with feedback from users until it works.",
  },
];

// ─────────────────────────────────────────────────────────────
// MANAGEMENT TEAM  (About page → "Management team")
//   name  : the person's name
//   role  : their post / title
//   photo : path to a picture inside the /public folder, e.g. "/team/ada-obi.jpg"
//           (leave as null to show the placeholder)
// Put the picture files in  public/team/  and list them here.
// ─────────────────────────────────────────────────────────────
export const team = [
  { tier: "ceo", name: "Engr. Omotayo Badmus", role: "Founder / Chief Executive Officer", dept: "Strategic leadership · Vision · Overall accountability", photo: "/team/omotayo-badmus.jpeg" },
  { tier: "exec", name: "Ms. John Deborah Ikpe", role: "Chief Financial Officer", dept: "Finance · Budgeting", photo: "/team/john-deborah-ikpe.jpeg" },
  { tier: "exec", name: "Engr. Patrick Timothy", role: "Chief Operations Officer", dept: "Operations · Programs · Community", photo: "/team/patrick-timothy.jpg" },
  { tier: "exec", name: "Mr. David Akande", role: "Chief Innovation Officer", dept: "Innovation · Technology · Digital systems", photo: "/team/david-akande.jpg" },
  { tier: "exec", name: "Ms. Obidinma Nmesoma", role: "Chief Marketing Officer", dept: "Marketing · Brand · Communications", photo: "/team/obidinma-nmesoma.jpg" },
  { tier: "exec", name: "Mr. Victor Prince", role: "Chief Revenue Officer", dept: "Business development · Sales · Revenue", photo: "/team/victor-prince.jpg" },
  { tier: "support", name: "Mr. Onabanjo Ayoola", role: "Academic Coordinator", dept: "", photo: "/team/onabanjo-ayoola.jpeg" },
  { tier: "support", name: "Ms. Felix Francisca C.", role: "Human Resource Manager", dept: "", photo: "/team/felix-francisca.jpeg" },
  { tier: "support", name: "Ms. Oluwaseyifunmi Salu", role: "General Secretary", dept: "", photo: "/team/oluwaseyifunmi-salu.jpg" },
];

// ─────────────────────────────────────────────────────────────
// PARTNERS  (Home page, just above the footer)
//   name : partner name (shown if there is no logo)
//   logo : path to a logo inside /public, e.g. "/partners/acme.png"
//   url  : optional website link
// Put logo files in  public/partners/  and list them here.
// The section stays hidden while this list is empty.
// ─────────────────────────────────────────────────────────────
export const partners = [];

export const faqs = [
  {
    q: "Who does Kreative Korner serve?",
    a: "Four groups: startups and businesses, individuals and creatives, people starting careers in creative and technology work, and communities with problems that design and technology can help solve.",
  },
  {
    q: "Are you an agency, a tech company, or a training platform?",
    a: "All three, in one place. We offer creative services, build technology, train new talent and work on new ideas, and each part feeds the others.",
  },
  {
    q: "I'm just starting out. Can I learn with Kreative Korner?",
    a: "Yes. Learn is our training programme for people starting out or growing in creative and technology work. It covers structured training, projects, mentorship, and help with your portfolio and career.",
  },
  {
    q: "I have a problem I think technology could solve. Can you help?",
    a: "Yes, that is what Build is for. We start by researching the problem, then move through ideas, validation, prototypes, development and testing until it works.",
  },
];

export const contactInterests = [
  "Creative & technology services",
  "Innovation & solution development",
  "Talent development & training",
  "Community & collaboration",
  "Partnership",
  "Something else",
];

// ─────────────────────────────────────────────────────────────
// POSTS  (the Journal at /blog, and the latest three on the Home page)
//   slug, title, excerpt, date (YYYY-MM-DD), readTime (e.g. "5 min read"),
//   pillar, category, body (an array of paragraphs)
// While this list is empty, /blog shows a "coming soon" message and the
// Home page hides its Journal section.
// ─────────────────────────────────────────────────────────────
export const posts = [];

// ─────────────────────────────────────────────────────────────
// PAGE TITLES AND DESCRIPTIONS  (the browser tab, and the text search
// engines may show under the link)
//   For the hand-written pages. Pages in pages.js carry their own, and a
//   Journal post uses its title and excerpt.
// ─────────────────────────────────────────────────────────────
export const pageMeta = {
  home: {
    title: "Kreative Korner | Building the future through creativity & technology",
    description:
      "Kreative Korner is a Lagos-based creative and technology ecosystem. We design, build, teach and bring people together. Create. Build. Learn. Solve.",
  },
  about: {
    title: "About us | Kreative Korner",
    description:
      "Kreative Korner is a Lagos-based creative and technology ecosystem. We design, build, teach and bring people together.",
  },
  services: {
    title: "Services | Kreative Korner",
    description:
      "Creative services, technology development, talent training and innovation. Four pillars, one team.",
  },
  blog: {
    title: "Journal | Kreative Korner",
    description:
      "Short pieces from the Kreative Korner team on creative work, technology, learning and building things.",
  },
  contact: {
    title: "Contact | Kreative Korner",
    description:
      "Send Kreative Korner a message about a project, training or a partnership, or reach us by email, phone or social media.",
  },
  notFound: {
    title: "Page not found | Kreative Korner",
    description: "This page doesn't exist. Head back to the home page.",
  },
};

// The four pillars. `color` drives the accent on cards and dots.
export const ecoPillars = [
  {
    id: "create",
    num: "01",
    label: "Create",
    title: "Creative & technology services",
    to: "/create",
    color: "var(--brand-copper)",
    dot: "var(--brand-copper)",
    short:
      "We help businesses, organisations, startups and individuals with brand identity, design, websites, apps, photography and content.",
  },
  {
    id: "build",
    num: "02",
    label: "Build",
    title: "Innovation & solution development",
    to: "/build",
    color: "var(--brand-teal-light)",
    dot: "#8ad4c2",
    short:
      "We look for problems worth solving and build technology to solve them.",
  },
  {
    id: "learn",
    num: "03",
    label: "Learn",
    title: "Talent development",
    to: "/learn",
    color: "var(--brand-gold)",
    dot: "var(--brand-gold)",
    short:
      "Training, projects and mentorship for people starting out in creative and technology work.",
  },
  {
    id: "connect",
    num: "04",
    label: "Connect",
    title: "Community & collaboration",
    to: "/connect",
    color: "var(--brand-copper-dark)",
    dot: "#e8c9a6",
    short:
      "A community where creatives, developers and entrepreneurs meet, learn from each other and work on projects together.",
  },
];

// Primary navigation. Items with `children` get a dropdown on desktop.
export const navItems = [
  { label: "Home", to: "/" },
  {
    label: "About",
    to: "/about",
    children: [
      { label: "About us", to: "/about" },
      { label: "Management team", to: "/about#team" },
      { label: "Values & beliefs", to: "/values" },
      { label: "Who we serve", to: "/who-we-serve" },
    ],
  },
  {
    label: "Services",
    to: "/services",
    children: [
      { label: "All services", to: "/services" },
      ...ecoPillars.map((p) => ({ label: `${p.label}: ${p.title}`, to: p.to })),
    ],
  },
  { label: "Journal", to: "/blog" },
  { label: "Contact", to: "/contact" },
];
