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
    title: "Create: Creative & Technology Services — Kreative Korner",
    description:
      "Brand identity, UI/UX, web and app development, photography, videography, motion design, creative direction and content production.",
    sections: [
      {
        type: "header",
        label: "Create",
        title: "Creative & Technology Services",
        lede: "We help businesses, organizations, startups, and individuals bring ideas to life.",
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
            title: "Brand Identity & Strategy",
            desc: "Names, marks, voice and systems that hold up at any size.",
            color: "var(--brand-copper)",
          },
          {
            num: "02",
            title: "UI/UX & Product Design",
            desc: "Interfaces people understand in the first five seconds.",
            color: "var(--brand-copper)",
          },
          {
            num: "03",
            title: "Web & App Development",
            desc: "Fast, scalable builds — from landing page to full product.",
            color: "var(--brand-copper)",
          },
          {
            num: "04",
            title: "Photography & Videography",
            desc: "Weddings, events, personal shoots and brand campaigns.",
            color: "var(--brand-copper)",
          },
          {
            num: "05",
            title: "Motion Design & Animation",
            desc: "Movement that adds clarity, not just polish.",
            color: "var(--brand-copper)",
          },
          {
            num: "06",
            title: "Creative Direction",
            desc: "A single creative vision, carried across every asset.",
            color: "var(--brand-copper)",
          },
          {
            num: "07",
            title: "Content Production",
            desc: "Stories, visuals and campaign assets produced to communicate clearly.",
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
            desc: "See how we turn real problems into practical digital products.",
            to: "/build",
            linkLabel: "Explore Build →",
            color: "var(--brand-teal-light)",
          },
          {
            eyebrow: "Learn",
            title: "Want to build these skills?",
            desc: "Structured training, practical projects and mentorship.",
            to: "/learn",
            linkLabel: "Explore Learn →",
            color: "var(--brand-gold)",
          },
          {
            eyebrow: "Contact",
            title: "Ready to start a project?",
            desc: "Tell us what you want to bring to life.",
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
    title: "Build: Innovation & Solution Development — Kreative Korner",
    description:
      "We identify meaningful problems and develop practical technology-driven solutions through research, validation, prototyping and iteration.",
    sections: [
      {
        type: "header",
        label: "Build",
        title: "Innovation & Solution Development",
        lede: "We identify meaningful problems and develop practical technology-driven solutions.",
      },
      {
        type: "process",
        bg: "white",
        label: "How we build",
        title: "From a real problem to a working product.",
        items: [
          {
            title: "Problem research",
            desc: "Understanding real problems before building anything.",
          },
          {
            title: "Opportunity discovery",
            desc: "Finding where creativity and technology can create real value.",
          },
          {
            title: "Product ideation",
            desc: "Turning insight into concepts worth testing.",
          },
          {
            title: "Validation",
            desc: "Checking that the idea solves a need people actually have.",
          },
          {
            title: "Prototyping",
            desc: "Making ideas tangible so they can be tested early.",
          },
          {
            title: "Digital product development",
            desc: "Building practical, human-centered and scalable products.",
          },
          {
            title: "Testing and iteration",
            desc: "Refining with real feedback until it works.",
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
          "Organizations, industries, and communities come to us with challenges that can be addressed through creativity, technology, and innovation. We start by understanding the problem, then build with you.",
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
    title: "Learn: Talent Development — Kreative Korner",
    description:
      "Structured training, practical projects, mentorship, portfolio and career development for emerging creative and technology professionals.",
    sections: [
      {
        type: "header",
        label: "Learn",
        title: "Talent Development",
        lede: "We equip emerging professionals with the knowledge, skills, and experience needed to participate in the creative and technology economy.",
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
            desc: "Clear learning roadmaps, from beginner foundations to practical proficiency.",
            color: "var(--brand-gold)",
          },
          {
            num: "02",
            title: "Practical projects",
            desc: "You build real work, not just exercises.",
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
            desc: "Direction and support for your next opportunity.",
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
        label: "Who it’s for",
        title: "Aspiring and developing professionals.",
        paragraphs: [
          "For people seeking practical skills, mentorship, collaboration, and opportunities to work on real projects in creative and technology fields.",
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
    title: "Connect: Community & Collaboration — Kreative Korner",
    description:
      "We bring together creatives, developers, innovators, entrepreneurs and other professionals to learn, collaborate and build solutions.",
    sections: [
      {
        type: "header",
        label: "Connect",
        title: "Community & Collaboration",
        lede: "We bring together creatives, developers, innovators, entrepreneurs, and other professionals.",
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
            title: "Talent Development",
            desc: "Structured training, practical projects and mentorship.",
            to: "/learn",
            linkLabel: "Explore Learn →",
            color: "var(--brand-gold)",
          },
          {
            eyebrow: "Build",
            title: "Innovation & Solution Development",
            desc: "Turning real problems into practical solutions.",
            to: "/build",
            linkLabel: "Explore Build →",
            color: "var(--brand-teal-light)",
          },
        ],
      },
      {
        type: "cta",
        bg: "white",
        title: "Want to be part of what we’re building?",
        link: { label: "Get in Touch →", to: "/contact" },
      },
    ],
  },

  /* ───────────────────────── WHO WE SERVE ───────────────────────── */
  {
    path: "/who-we-serve",
    title: "Who We Serve — Kreative Korner",
    description:
      "Startups and businesses, individuals and creatives, emerging talent, and communities and problem owners.",
    sections: [
      {
        type: "header",
        label: "Who We Serve",
        title: "Four audiences. One ecosystem.",
        lede: "Kreative Korner serves four primary audiences.",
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
            title: "Startups & Businesses",
            desc: "Organizations that need creative, digital, and technological support to build, launch, and grow.",
            color: "var(--brand-copper)",
            links: [
              { label: "Create", to: "/create" },
              { label: "Build", to: "/build" },
            ],
          },
          {
            id: "individuals",
            num: "02",
            title: "Individuals & Creatives",
            desc: "People looking to develop their skills, build their personal brands, create meaningful work, or bring ideas to life.",
            color: "var(--brand-teal-light)",
            links: [
              { label: "Create", to: "/create" },
              { label: "Learn", to: "/learn" },
            ],
          },
          {
            id: "talent",
            num: "03",
            title: "Emerging Technology & Creative Talent",
            desc: "Aspiring and developing professionals seeking practical skills, mentorship, collaboration, and opportunities to work on real projects.",
            color: "var(--brand-gold)",
            links: [
              { label: "Learn", to: "/learn" },
              { label: "Connect", to: "/connect" },
            ],
          },
          {
            id: "communities",
            num: "04",
            title: "Communities & Problem Owners",
            desc: "Organizations, industries, and communities facing challenges that can be addressed through creativity, technology, and innovation.",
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
        link: { label: "Get in Touch →", to: "/contact" },
      },
    ],
  },

  /* ───────────────────────── VALUES ───────────────────────── */
  {
    path: "/values",
    title: "Values & Beliefs — Kreative Korner",
    description:
      "The values and beliefs behind Kreative Korner: creativity with purpose, technology with intention, and innovation through problem-solving.",
    sections: [
      {
        type: "header",
        label: "Values & Beliefs",
        title: "What we stand for.",
        lede: "The principles behind how we work, and what we believe is possible.",
      },
      {
        type: "values",
        bg: "white",
        label: "Our Values",
        title: "How we work.",
        items: [
          {
            title: "Creativity with Purpose",
            desc: "We create to communicate, solve problems, and generate value.",
            color: "var(--brand-copper)",
          },
          {
            title: "Technology with Intention",
            desc: "We use technology to create useful, human-centered, and scalable solutions.",
            color: "var(--brand-teal-light)",
          },
          {
            title: "Innovation through Problem-Solving",
            desc: "We focus on understanding real problems before building solutions.",
            color: "var(--brand-gold)",
          },
          {
            title: "Learning & Growth",
            desc: "We continuously develop people, skills, ideas, and capabilities.",
            color: "var(--brand-copper)",
          },
          {
            title: "Partnership",
            desc: "We believe meaningful results are built through trust, collaboration, and shared goals.",
            color: "var(--brand-teal-light)",
          },
          {
            title: "Quality",
            desc: "We pursue excellence from strategy through execution.",
            color: "var(--brand-gold)",
          },
          {
            title: "Adaptability",
            desc: "We remain curious, flexible, and ready to evolve.",
            color: "var(--brand-copper)",
          },
          {
            title: "Impact",
            desc: "We measure our work by the value it creates and the problems it helps solve.",
            color: "var(--brand-teal-light)",
          },
        ],
      },
      {
        type: "statement",
        bg: "teal",
        label: "What We Believe",
        lines: ["Africa has the talent.", "Africa has the creativity.", "Africa has the ideas."],
        sub: "What is needed is an ecosystem that can connect those ideas and people with the knowledge, technology, opportunities, and resources required to build.",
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
          "Creativity and technology can become tools for meaningful growth.",
        ],
      },
      {
        type: "cta",
        bg: "subtle",
        title: "Create. Build. Learn. Solve. Let’s do it together.",
        link: { label: "Get in Touch →", to: "/contact" },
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
  label: "Who We Serve",
  title: "Built for people with ideas and problems worth solving.",
  items: [
    {
      eyebrow: "Audience",
      title: "Startups & Businesses",
      desc: "Creative, digital, and technological support to build, launch, and grow.",
      to: "/who-we-serve#startups",
      linkLabel: "Learn more →",
    },
    {
      eyebrow: "Audience",
      title: "Individuals & Creatives",
      desc: "Develop your skills, build your personal brand, and bring ideas to life.",
      to: "/who-we-serve#individuals",
      linkLabel: "Learn more →",
    },
    {
      eyebrow: "Audience",
      title: "Emerging Technology & Creative Talent",
      desc: "Practical skills, mentorship, collaboration, and real projects.",
      to: "/who-we-serve#talent",
      linkLabel: "Learn more →",
    },
    {
      eyebrow: "Audience",
      title: "Communities & Problem Owners",
      desc: "Challenges that can be addressed through creativity, technology, and innovation.",
      to: "/who-we-serve#communities",
      linkLabel: "Learn more →",
    },
  ],
};

export const beliefsBlock = {
  type: "statement",
  bg: "teal",
  lines: ["Africa has the talent.", "Africa has the creativity.", "Africa has the ideas."],
  sub: "What is needed is an ecosystem that can connect those ideas and people with the knowledge, technology, opportunities, and resources required to build.",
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
      title: "Values & Beliefs",
      desc: "The principles behind how we work, and what we believe is possible.",
      to: "/values",
      linkLabel: "Read more →",
      color: "var(--brand-copper)",
    },
    {
      eyebrow: "Audience",
      title: "Who We Serve",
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
  label: "Why We Exist",
  title: "To bridge the gap between ideas and execution.",
  paragraphs: [
    "Africa has talented people, creative ideas, and growing technological opportunities. Yet there remains a gap between ideas and execution, talent and opportunity, and problems and locally relevant solutions.",
    "We create an environment where people can develop skills, businesses can access creative and technological capabilities, and teams can come together to transform problems and ideas into practical solutions.",
    "We believe the future should not only be consumed. It should be created.",
  ],
};

export const positioningBlock = {
  type: "split",
  bg: "white",
  media: "mixed",
  label: "Our Positioning",
  title: "Not just an agency. An ecosystem.",
  paragraphs: [
    "Kreative Korner is an African creative and technology ecosystem that combines creative services, technology development, talent building, and innovation to help people and businesses grow while creating practical solutions to real world problems.",
    "We are not simply a creative agency, technology company, or training platform. We are an ecosystem where people, ideas, creativity, and technology come together to create, build, learn, and solve.",
  ],
};
