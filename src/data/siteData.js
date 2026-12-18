export const site = {
  name: "Kreative Korner",
  tagline: "Building the Future Through Creativity & Technology.",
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
  text: "Kreative Korner — an African creative and technology ecosystem.",
  linkLabel: "Learn more →",
  link: "/about",
};

export const aboutIntro = {
  intro:
    "Kreative Korner is a creative and technology ecosystem operating at the intersection of creativity, technology, education, and innovation.",
  body: [
    "We help people and businesses turn ideas into brands, digital products, creative experiences, and practical solutions.",
    "Beyond providing services, we are building an ecosystem that develops talent, encourages collaboration, and creates technology-driven solutions to real world challenges, with a particular focus on opportunities within Africa.",
  ],
  closing: "Kreative Korner exists to create, build, learn, and solve.",
};

export const mission =
  "To empower people, businesses, and communities through creativity, technology, education, and innovation while building practical solutions to real world challenges across Africa.";

export const vision =
  "To become a globally trusted African creative and technology ecosystem known for building meaningful solutions, developing exceptional talent, and contributing to Africa’s digital and economic growth.";

// "Our Goal": an ecosystem where…
export const outcomes = [
  "Problems become opportunities for innovation.",
  "Ideas move from concept to creation.",
  "People gain skills, confidence, and direction.",
  "Businesses grow through creativity and technology.",
  "Talent connects with meaningful opportunities.",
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
    title: "Creativity with Purpose",
    description: "We create to communicate, solve problems, and generate value.",
    pillar: "creative",
  },
  {
    title: "Technology with Intention",
    description:
      "We use technology to create useful, human-centered, and scalable solutions.",
    pillar: "tech",
  },
  {
    title: "Innovation through Problem-Solving",
    description: "We focus on understanding real problems before building solutions.",
    pillar: "education",
  },
  {
    title: "Learning & Growth",
    description: "We continuously develop people, skills, ideas, and capabilities.",
    pillar: "creative",
  },
  {
    title: "Partnership",
    description:
      "We believe meaningful results are built through trust, collaboration, and shared goals.",
    pillar: "tech",
  },
  {
    title: "Quality",
    description: "We pursue excellence from strategy through execution.",
    pillar: "education",
  },
  {
    title: "Adaptability",
    description: "We remain curious, flexible, and ready to evolve.",
    pillar: "creative",
  },
  {
    title: "Impact",
    description:
      "We measure our work by the value it creates and the problems it helps solve.",
    pillar: "tech",
  },
];

// Creative & Technology Services (the Create pillar)
export const services = [
  {
    title: "Brand Identity & Strategy",
    description: "Names, marks, voice and systems that hold up at any size.",
    pillar: "creative",
  },
  {
    title: "UI/UX & Product Design",
    description: "Interfaces people understand in the first five seconds.",
    pillar: "tech",
  },
  {
    title: "Web & App Development",
    description: "Fast, scalable builds — from landing page to full product.",
    pillar: "tech",
  },
  {
    title: "Photography & Videography",
    description: "Weddings, events, personal shoots and brand campaigns.",
    pillar: "creative",
  },
  {
    title: "Motion Design & Animation",
    description: "Movement that adds clarity, not just polish.",
    pillar: "creative",
  },
  {
    title: "Creative Direction",
    description: "A single creative vision, carried across every asset.",
    pillar: "creative",
  },
  {
    title: "Content Production",
    description: "Stories, visuals and campaign assets produced to communicate clearly.",
    pillar: "creative",
  },
];

// Talent Development (the Learn pillar)
export const learnFeatures = [
  {
    title: "Structured training",
    description: "Clear learning roadmaps, from beginner foundations to practical proficiency.",
  },
  {
    title: "Practical projects",
    description: "You build real work, not just exercises.",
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
    description: "Direction and support for your next opportunity.",
  },
  {
    title: "Community learning",
    description: "Learn alongside others, and share what you know.",
  },
];

// How we build (the Build pillar)
export const buildSteps = [
  { title: "Problem research", description: "Understanding real problems before building anything." },
  {
    title: "Opportunity discovery",
    description: "Finding where creativity and technology can create real value.",
  },
  { title: "Product ideation", description: "Turning insight into concepts worth testing." },
  {
    title: "Validation",
    description: "Checking that the idea solves a need people actually have.",
  },
  { title: "Prototyping", description: "Making ideas tangible so they can be tested early." },
  {
    title: "Digital product development",
    description: "Building practical, human-centered and scalable products.",
  },
  {
    title: "Testing and iteration",
    description: "Refining with real feedback until it works.",
  },
];

// ─────────────────────────────────────────────────────────────
// MANAGEMENT TEAM  (About page → "Management Team")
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
  { tier: "exec", name: "Mr. David Akande", role: "Chief Innovation Officer", dept: "Innovation · Technology · Digital Systems", photo: "/team/david-akande.jpg" },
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
// ─────────────────────────────────────────────────────────────
export const partners = [
  { name: "Partner name", logo: null, url: "" },
  { name: "Partner name", logo: null, url: "" },
  { name: "Partner name", logo: null, url: "" },
  { name: "Partner name", logo: null, url: "" },
  { name: "Partner name", logo: null, url: "" },
  { name: "Partner name", logo: null, url: "" },
];

export const faqs = [
  {
    q: "Who does Kreative Korner serve?",
    a: "Four audiences: startups and businesses, individuals and creatives, emerging technology and creative talent, and communities and problem owners facing challenges that creativity, technology and innovation can address.",
  },
  {
    q: "Are you an agency, a tech company, or a training platform?",
    a: "None of these on its own. Kreative Korner is an ecosystem where creative services, technology development, talent building and innovation come together to create, build, learn and solve.",
  },
  {
    q: "I’m just starting out. Can I learn with Kreative Korner?",
    a: "Yes. Our Learn pillar is built for aspiring and developing professionals, with structured training, practical projects, mentorship, portfolio development and career development.",
  },
  {
    q: "I have a problem I think technology could solve. Can you help?",
    a: "That is what our Build pillar is for. We start with problem research and opportunity discovery, then move through ideation, validation, prototyping, development, testing and iteration.",
  },
];

export const contactInterests = [
  "Creative & Technology Services",
  "Innovation & Solution Development",
  "Talent Development & Training",
  "Community & Collaboration",
  "Partnership",
  "Something else",
];

export const posts = [
  {
    slug: "why-every-startup-needs-a-brand-before-a-product",
    title: "Why Every Startup Needs a Brand Before a Product",
    excerpt:
      "Building the thing is only half the job. If nobody can describe what you do in one sentence, the product won’t matter.",
    date: "2026-05-20",
    readTime: "4 min read",
    pillar: "creative",
    category: "Branding",
    body: [
      "Most founders we meet want to start with the product. That instinct makes sense — the product is the thing you can point to, demo, and ship. But a product without a brand is just a feature waiting for a story.",
      "A brand isn’t a logo or a color palette. It’s the answer to three questions: who is this for, what do we believe, and why should anyone care. Get those answers clear before the first line of code, and every design decision afterward gets easier — your UI copy, your onboarding flow, even your pricing page start pulling in the same direction.",
      "We’ve seen the opposite happen too often: a polished app with no clear point of view, competing for attention against ten other apps that all look the same. Clarity is the actual differentiator, and clarity comes from brand work, not feature work.",
      "If you’re building something right now, our advice is simple — spend a week on who you are before you spend a month on what you’re building. It’s the cheapest insurance you’ll ever buy.",
    ],
  },
  {
    slug: "inside-our-learn-programmes-from-beginners-to-builders",
    title: "From Beginners to Builders: How We Develop Talent",
    excerpt:
      "A look at how Kreative Korner develops talent — and why mentorship matters more than the curriculum.",
    date: "2026-05-08",
    readTime: "5 min read",
    pillar: "education",
    category: "Learn",
    body: [
      "People come to Kreative Korner to learn with wildly different starting points — some have never opened a design tool, others are switching careers entirely. By the end, most of them are shipping real, defensible work.",
      "The curriculum matters, but it’s not the secret. The roadmap gets people through the fundamentals; the mentorship is what gets them through the moments where they’re stuck and ready to quit. Every learning path pairs people with someone actively working in the field, not just someone who once was.",
      "We design every learning path around one rule: you should be able to point at something real by the end. Not a toy exercise — a portfolio piece you could actually show a client or an employer. That’s the bar.",
      "If you’ve been thinking about a career switch into tech or creative work, the hardest part is usually just starting. Our Learn pillar is the easiest place we know to do that.",
    ],
  },
  {
    slug: "ui-vs-ux-the-real-difference",
    title: "The Real Difference Between UI and UX (And Why It Matters)",
    excerpt:
      "They get used interchangeably constantly, and that confusion costs teams real money. Here’s the distinction that actually matters.",
    date: "2026-04-22",
    readTime: "3 min read",
    pillar: "tech",
    category: "Product",
    body: [
      "UI is what something looks like. UX is whether anyone can actually use it. They overlap constantly, but they are not the same discipline, and conflating them is how teams end up with beautiful products nobody can navigate.",
      "A button can be perfectly styled — right color, right shadow, right hover state — and still be the wrong button in the wrong place, asking the user to do something they weren’t ready to do yet. That’s a UX failure wearing a UI costume.",
      "Good UX starts before any visual design: mapping what the user is actually trying to accomplish, and removing every unnecessary step between them and that goal. UI then makes that path feel good to walk down.",
      "When we scope a product project, we insist on doing both in order — structure first, polish second — because polish on top of a confusing structure just makes the confusion prettier.",
    ],
  },
  {
    slug: "capturing-a-wedding-like-a-brand-story",
    title: "Behind the Lens: Capturing a Wedding Like a Brand Story",
    excerpt:
      "The same storytelling instincts we bring to a brand campaign apply to someone’s biggest day — maybe more so.",
    date: "2026-04-03",
    readTime: "3 min read",
    pillar: "creative",
    category: "Photography",
    body: [
      "When we shoot a brand campaign, we’re always asking: what’s the story this audience needs to feel? We ask the exact same question at a wedding — just with a different audience, and far higher stakes.",
      "A wedding isn’t a checklist of poses. It’s a narrative with a beginning, a middle, and an ending, and our job is to notice the unscripted moments that actually carry the emotion — the look exchanged before the vows, not just the kiss everyone expects.",
      "That’s the same instinct that makes a brand film work: restraint. Knowing what not to shoot, what not to over-direct, and trusting that the realest moment will outlast the most polished one.",
      "Whether it’s a product launch or a wedding day, we treat every shoot as a story first and a deliverable second — because that’s the version people actually keep coming back to.",
    ],
  },
  {
    slug: "five-things-we-look-for-in-junior-designers",
    title: "Five Things We Look For When Hiring Junior Designers",
    excerpt:
      "Portfolio polish matters less than you think. Here’s what actually gets someone hired on our creative team.",
    date: "2026-03-15",
    readTime: "4 min read",
    pillar: "creative",
    category: "Hiring",
    body: [
      "We review a lot of junior design portfolios, and the ones that stand out rarely have the flashiest visuals. They have something harder to fake: clear thinking, visible on the page.",
      "First, we look for process — not just the final shot, but the messy middle: sketches, rejected directions, the reasoning behind a choice. Second, constraints — can they design within a real brief, not just a personal passion project with no rules.",
      "Third, we look for range without losing a point of view — work that adapts to different briefs but still feels like it came from the same person. Fourth, feedback handling — how someone talks about a critique they received tells us more than the work itself.",
      "And fifth, simply: do they explain their work like a person, not a buzzword generator. If someone can tell us why a decision works in plain language, the design skills are usually trainable. The judgment is the rare part.",
    ],
  },
];

// The four pillars. `color` drives the accent on cards and dots.
export const ecoPillars = [
  {
    id: "create",
    num: "01",
    label: "Create",
    title: "Creative & Technology Services",
    to: "/create",
    color: "var(--brand-copper)",
    dot: "var(--brand-copper)",
    short:
      "We help businesses, organizations, startups, and individuals bring ideas to life — from brand identity to web and app development.",
  },
  {
    id: "build",
    num: "02",
    label: "Build",
    title: "Innovation & Solution Development",
    to: "/build",
    color: "var(--brand-teal-light)",
    dot: "#8ad4c2",
    short:
      "We identify meaningful problems and develop practical, technology-driven solutions. We build to solve.",
  },
  {
    id: "learn",
    num: "03",
    label: "Learn",
    title: "Talent Development",
    to: "/learn",
    color: "var(--brand-gold)",
    dot: "var(--brand-gold)",
    short:
      "We equip emerging professionals with the knowledge, skills, and experience to take part in the creative and technology economy.",
  },
  {
    id: "connect",
    num: "04",
    label: "Connect",
    title: "Community & Collaboration",
    to: "/connect",
    color: "var(--brand-copper-dark)",
    dot: "#e8c9a6",
    short:
      "We bring together creatives, developers, innovators, entrepreneurs, and other professionals to learn, collaborate, and build.",
  },
];

// Primary navigation. Items with `children` get a dropdown on desktop.
export const navItems = [
  { label: "Home", to: "/" },
  {
    label: "About",
    to: "/about",
    children: [
      { label: "About Us", to: "/about" },
      { label: "Management Team", to: "/about#team" },
      { label: "Values & Beliefs", to: "/values" },
      { label: "Who We Serve", to: "/who-we-serve" },
    ],
  },
  {
    label: "Services",
    to: "/services",
    children: [
      { label: "All Services", to: "/services" },
      ...ecoPillars.map((p) => ({ label: `${p.label} — ${p.title}`, to: p.to })),
    ],
  },
  { label: "Journal", to: "/blog" },
  { label: "Contact", to: "/contact" },
];
