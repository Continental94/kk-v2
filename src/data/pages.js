// Every page of the site, described as a list of sections.
// To change wording, edit it here. To add a page, add an entry and (optionally)
// a link in navItems / the footer in siteData.js. Both the React app and the
// static HTML build read this same file.
//
// Section types: header, split, statement, cards, tiles, process, values, cta.  Wrap a word in *asterisks* in a title to italicise it.

import { ecoPillars } from "./siteData";

const pillarCards = ecoPillars.map((p) => ({
  num: p.num,
  eyebrow: p.label,
  title: p.title,
  desc: p.short,
  to: p.to,
  color: p.color,
  linkLabel: `Explore ${p.label} →`,
}));

export const pages = [
  /* ───────────────────────── CREATE ───────────────────────── */
  {
    path: "/create",
    title: "Create: creative & technology services | Kreative Korner",
    description:
      "Brand identity, UI/UX, web and app development, photography, videography, motion design, creative direction and content production.",
    sections: [
      {
        type: "header",
        label: "Create",
        title: "Creative & technology services",
        lede: "We help businesses, organisations, startups and individuals turn ideas into brands, products and campaigns.",
      },
      {
        type: "cards",
        bg: "white",
        cols: 3,
        label: "What we offer",
        title: "From first idea to finished work.",
        items: [
          {
            num: "01",
            title: "Brand identity & strategy",
            desc: "Names, marks, voice and systems that hold up at any size.",
            color: "var(--brand-copper)",
          },
          {
            num: "02",
            title: "UI/UX & product design",
            desc: "Interfaces people understand in the first five seconds.",
            color: "var(--brand-copper)",
          },
          {
            num: "03",
            title: "Web & app development",
            desc: "Websites and apps, from a single landing page to a full product.",
            color: "var(--brand-copper)",
          },
          {
            num: "04",
            title: "Photography & videography",
            desc: "Weddings, events, personal shoots and brand campaigns.",
            color: "var(--brand-copper)",
          },
          {
            num: "05",
            title: "Motion design & animation",
            desc: "Animation that explains things, used where it helps.",
            color: "var(--brand-copper)",
          },
          {
            num: "06",
            title: "Creative direction",
            desc: "A single creative vision, carried across every asset.",
            color: "var(--brand-copper)",
          },
          {
            num: "07",
            title: "Content production",
            desc: "Stories, visuals and campaign material that say one thing clearly.",
            color: "var(--brand-copper)",
          },
        ],
      },
      {
        type: "cards",
        bg: "subtle",
        cols: 3,
        label: "Keep exploring",
        title: "Where would you like to go next?",
        items: [
          {
            eyebrow: "Build",
            title: "Have a problem to solve?",
            desc: "See how we turn problems into working digital products.",
            to: "/build",
            linkLabel: "Explore Build →",
            color: "var(--brand-teal-light)",
          },
          {
            eyebrow: "Learn",
            title: "Want to build these skills?",
            desc: "Structured training, hands-on projects and mentorship.",
            to: "/learn",
            linkLabel: "Explore Learn →",
            color: "var(--brand-gold)",
          },
          {
            eyebrow: "Contact",
            title: "Ready to start a project?",
            desc: "Tell us what you want to make.",
            to: "/contact",
            linkLabel: "Get in touch →",
            color: "var(--brand-copper-dark)",
          },
        ],
      },
    ],
  },

  /* ───────────────────────── BUILD ───────────────────────── */
  {
    path: "/build",
    title: "Build: innovation & solution development | Kreative Korner",
    description:
      "We find problems worth solving and build technology for them, through research, validation, prototypes and testing.",
    sections: [
      {
        type: "header",
        label: "Build",
        title: "Innovation & solution development",
        lede: "We look for problems worth solving and build technology to solve them.",
      },
      {
        type: "process",
        bg: "white",
        label: "How we build",
        title: "From a problem to a working product.",
        items: [
          {
            title: "Problem research",
            desc: "Understanding the problem before building anything.",
          },
          {
            title: "Opportunity discovery",
            desc: "Working out where design and technology can help.",
          },
          {
            title: "Product ideation",
            desc: "Turning insight into concepts worth testing.",
          },
          {
            title: "Validation",
            desc: "Checking that people need what the idea offers.",
          },
          {
            title: "Prototyping",
            desc: "Making ideas tangible so they can be tested early.",
          },
          {
            title: "Digital product development",
            desc: "Building products that are easy to use and can grow.",
          },
          {
            title: "Testing and iteration",
            desc: "Improving it with feedback from users until it works.",
          },
        ],
        closing: "We build to solve.",
      },
      {
        type: "split",
        bg: "subtle",
        media: "teal",
        label: "Problem owners",
        title: "Facing a challenge in your industry or community?",
        paragraphs: [
          "Bring us a problem from your organisation, industry or community. We start by understanding it, then build the solution with you.",
        ],
        link: { label: "Start the conversation →", to: "/contact" },
      },
      {
        type: "cta",
        bg: "white",
        title: "Looking for the creative side too? See our services.",
        link: { label: "Explore Create →", to: "/create" },
      },
    ],
  },

  /* ───────────────────────── LEARN ───────────────────────── */
  {
    path: "/learn",
    title: "Learn: talent development | Kreative Korner",
    description:
      "Structured training, projects, mentorship, and portfolio and career support for people starting out in creative and technology work.",
    sections: [
      {
        type: "header",
        label: "Learn",
        title: "Talent development",
        lede: "Training, projects and mentorship for people starting out in creative and technology work.",
      },
      {
        type: "cards",
        bg: "white",
        cols: 3,
        label: "How we develop talent",
        title: "Skills you can point to.",
        items: [
          {
            num: "01",
            title: "Structured training",
            desc: "A clear path from the basics to doing the work on your own.",
            color: "var(--brand-gold)",
          },
          {
            num: "02",
            title: "Hands-on projects",
            desc: "You learn by building complete projects.",
            color: "var(--brand-gold)",
          },
          {
            num: "03",
            title: "Mentorship",
            desc: "Guidance from professionals actively working in the field.",
            color: "var(--brand-gold)",
          },
          {
            num: "04",
            title: "Portfolio development",
            desc: "Work you can show to clients and employers.",
            color: "var(--brand-gold)",
          },
          {
            num: "05",
            title: "Career development",
            desc: "Advice and support as you look for your next role.",
            color: "var(--brand-gold)",
          },
          {
            num: "06",
            title: "Community learning",
            desc: "Learn alongside others, and share what you know.",
            color: "var(--brand-gold)",
          },
        ],
      },
      {
        type: "split",
        bg: "subtle",
        reverse: true,
        media: "copper",
        label: "Who it's for",
        title: "People starting out, and people levelling up.",
        paragraphs: [
          "For anyone who wants hands-on skills, a mentor, people to work with, and projects to put in a portfolio.",
        ],
        link: { label: "Ask about training →", to: "/contact" },
      },
      {
        type: "cta",
        bg: "white",
        title: "Learning is better together. Meet the community.",
        link: { label: "Explore Connect →", to: "/connect" },
      },
    ],
  },

  /* ───────────────────────── CONNECT ───────────────────────── */
  {
    path: "/connect",
    title: "Connect: community & collaboration | Kreative Korner",
    description:
      "A community where creatives, developers and entrepreneurs meet, learn from each other and work on projects together.",
    sections: [
      {
        type: "header",
        label: "Connect",
        title: "Community & collaboration",
        lede: "Creatives, developers, entrepreneurs and other professionals, working and learning together.",
      },
      {
        type: "tiles",
        bg: "white",
        label: "Together we",
        title: "A place to learn, collaborate and build.",
        cols: 3,
        items: [
          "Learn",
          "Collaborate",
          "Share knowledge",
          "Work on projects",
          "Discover opportunities",
          "Build solutions",
        ],
      },
      {
        type: "statement",
        bg: "teal",
        lines: ["Where skills can become opportunities.", "Where talent can become teams."],
      },
      {
        type: "cards",
        bg: "subtle",
        cols: 2,
        label: "Keep exploring",
        title: "Learn, then build.",
        items: [
          {
            eyebrow: "Learn",
            title: "Talent development",
            desc: "Structured training, hands-on projects and mentorship.",
            to: "/learn",
            linkLabel: "Explore Learn →",
            color: "var(--brand-gold)",
          },
          {
            eyebrow: "Build",
            title: "Innovation & solution development",
            desc: "Turning problems into working solutions.",
            to: "/build",
            linkLabel: "Explore Build →",
            color: "var(--brand-teal-light)",
          },
        ],
      },
      {
        type: "cta",
        bg: "white",
        title: "Want to be part of what we're building?",
        link: { label: "Get in touch →", to: "/contact" },
      },
    ],
  },

  /* ───────────────────────── WHO WE SERVE ───────────────────────── */
  {
    path: "/who-we-serve",
    title: "Who we serve | Kreative Korner",
    description:
      "Startups and businesses, individuals and creatives, emerging talent, and communities and problem owners.",
    sections: [
      {
        type: "header",
        label: "Who we serve",
        title: "Four groups we work with.",
        lede: "Find the one that sounds like you.",
      },
      {
        type: "cards",
        bg: "white",
        cols: 2,
        big: true,
        items: [
          {
            id: "startups",
            num: "01",
            title: "Startups & businesses",
            desc: "Companies that need design, digital or technical help to launch and grow.",
            color: "var(--brand-copper)",
            links: [
              { label: "Create", to: "/create" },
              { label: "Build", to: "/build" },
            ],
          },
          {
            id: "individuals",
            num: "02",
            title: "Individuals & creatives",
            desc: "People who want to build their skills, grow a personal brand or get an idea made.",
            color: "var(--brand-teal-light)",
            links: [
              { label: "Create", to: "/create" },
              { label: "Learn", to: "/learn" },
            ],
          },
          {
            id: "talent",
            num: "03",
            title: "Emerging technology & creative talent",
            desc: "People starting or growing a creative or tech career who want skills, mentors and projects for their portfolio.",
            color: "var(--brand-gold)",
            links: [
              { label: "Learn", to: "/learn" },
              { label: "Connect", to: "/connect" },
            ],
          },
          {
            id: "communities",
            num: "04",
            title: "Communities & problem owners",
            desc: "Organisations and communities with a problem that design or technology could help solve.",
            color: "var(--brand-copper-dark)",
            links: [
              { label: "Build", to: "/build" },
              { label: "Connect", to: "/connect" },
            ],
          },
        ],
      },
      {
        type: "cta",
        bg: "subtle",
        title: "Not sure which describes you? Just ask.",
        link: { label: "Get in touch →", to: "/contact" },
      },
    ],
  },

  /* ───────────────────────── VALUES ───────────────────────── */
  {
    path: "/values",
    title: "Values & beliefs | Kreative Korner",
    description:
      "The values behind how Kreative Korner works, and what we believe Africa can build.",
    sections: [
      {
        type: "header",
        label: "Values & beliefs",
        title: "What we stand for.",
        lede: "The principles behind how we work, and what we believe is possible.",
      },
      {
        type: "values",
        bg: "white",
        label: "Our values",
        title: "How we work.",
        items: [
          {
            title: "Creativity with purpose",
            desc: "Everything we make has a job: to communicate something or to solve a problem.",
            color: "var(--brand-copper)",
          },
          {
            title: "Technology with intention",
            desc: "We use technology where it helps people, and build it to grow with them.",
            color: "var(--brand-teal-light)",
          },
          {
            title: "Innovation through problem-solving",
            desc: "We study a problem properly before we build anything for it.",
            color: "var(--brand-gold)",
          },
          {
            title: "Learning & growth",
            desc: "We keep developing our people, our skills and our ideas.",
            color: "var(--brand-copper)",
          },
          {
            title: "Partnership",
            desc: "Good results come from trust and shared goals, so we work closely with the people we build for.",
            color: "var(--brand-teal-light)",
          },
          {
            title: "Quality",
            desc: "We hold the same standard from the first plan to the final delivery.",
            color: "var(--brand-gold)",
          },
          {
            title: "Adaptability",
            desc: "We stay curious and change our approach when the facts change.",
            color: "var(--brand-copper)",
          },
          {
            title: "Impact",
            desc: "We judge our work by what it changes for the people who use it.",
            color: "var(--brand-teal-light)",
          },
        ],
      },
      {
        type: "statement",
        bg: "teal",
        label: "What we believe",
        lines: ["Africa has the talent and the ideas.", "What it often lacks is a way to build them."],
        sub: "Kreative Korner connects people and ideas with the skills, technology, opportunities and resources they need to get built.",
      },
      {
        type: "tiles",
        bg: "white",
        label: "That is what Kreative Korner is building",
        title: "An ecosystem where…",
        cols: 3,
        items: [
          "Ideas can become products.",
          "Skills can become opportunities.",
          "Talent can become teams.",
          "Problems can become solutions.",
          "Creativity and technology can become tools for growth.",
        ],
      },
      {
        type: "cta",
        bg: "subtle",
        title: "Create. Build. Learn. Solve. Let's do it together.",
        link: { label: "Get in touch →", to: "/contact" },
      },
    ],
  },

];

// Reusable blocks placed on the original Home, Services and About pages so they link to the new pages.
export const pillarsBlock = {
  type: "cards",
  bg: "subtle",
  cols: 4,
  label: "How we work",
  title: "Create. Build. Learn. Connect.",
  lede: "Four pillars that turn ideas into brands, products, skills and solutions.",
  items: pillarCards,
};

export const audienceBlock = {
  type: "cards",
  bg: "white",
  cols: 4,
  label: "Who we serve",
  title: "Built for people with ideas and problems worth solving.",
  items: [
    {
      eyebrow: "Audience",
      title: "Startups & businesses",
      desc: "Design, digital and technical help to launch and grow.",
      to: "/who-we-serve#startups",
      linkLabel: "Learn more →",
    },
    {
      eyebrow: "Audience",
      title: "Individuals & creatives",
      desc: "Build your skills and your personal brand, or get an idea made.",
      to: "/who-we-serve#individuals",
      linkLabel: "Learn more →",
    },
    {
      eyebrow: "Audience",
      title: "Emerging technology & creative talent",
      desc: "Skills, mentors and portfolio projects.",
      to: "/who-we-serve#talent",
      linkLabel: "Learn more →",
    },
    {
      eyebrow: "Audience",
      title: "Communities & problem owners",
      desc: "Problems that design or technology could help solve.",
      to: "/who-we-serve#communities",
      linkLabel: "Learn more →",
    },
  ],
};

export const beliefsBlock = {
  type: "statement",
  bg: "teal",
  lines: ["Africa has the talent and the ideas.", "What it often lacks is a way to build them."],
  sub: "Kreative Korner connects people and ideas with the skills, technology, opportunities and resources they need to get built.",
  link: { label: "Our values & beliefs →", to: "/values" },
};

export const aboutLinksBlock = {
  type: "cards",
  bg: "white",
  cols: 3,
  label: "Keep exploring",
  title: "More about Kreative Korner.",
  items: [
    {
      eyebrow: "Values",
      title: "Values & beliefs",
      desc: "The principles behind how we work, and what we believe is possible.",
      to: "/values",
      linkLabel: "Read more →",
      color: "var(--brand-copper)",
    },
    {
      eyebrow: "Audience",
      title: "Who we serve",
      desc: "Startups, creatives, emerging talent, and communities with problems to solve.",
      to: "/who-we-serve",
      linkLabel: "Read more →",
      color: "var(--brand-teal-light)",
    },
    {
      eyebrow: "Pillars",
      title: "Create, Build, Learn, Connect",
      desc: "The four ways we turn ideas into brands, products, skills and solutions.",
      to: "/services",
      linkLabel: "See our services →",
      color: "var(--brand-gold)",
    },
  ],
};

// Extra sections shown on the About page (same wording as the blueprint).
export const whyExistBlock = {
  type: "split",
  bg: "subtle",
  reverse: true,
  media: "copper",
  label: "Why we exist",
  title: "To close the gap between having an idea and getting it built.",
  paragraphs: [
    "Africa has talented people, good ideas and a growing tech sector. Too often the ideas stay ideas, the talent doesn't find work, and local problems wait for solutions built somewhere else.",
    "At Kreative Korner, people learn skills, businesses get creative and technical help, and teams form around problems worth solving.",
    "The future gets made somewhere. We want more of it made here.",
  ],
};

export const positioningBlock = {
  type: "split",
  bg: "white",
  media: "mixed",
  label: "Our positioning",
  title: "Four parts, one team.",
  paragraphs: [
    "Kreative Korner is an African creative and technology ecosystem. We offer creative services, develop technology, train new talent and work on new ideas, to help people and businesses grow.",
    "A creative agency, a technology company or a training platform usually does one of these. We do all four, under one name, so people and ideas can move between them.",
  ],
};
