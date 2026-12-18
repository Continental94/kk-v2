import logoMark from "../assets/mark-white.png";
import { Link } from "react-router-dom";
import CountUp from "../components/CountUp";
import Hero3D from "../components/Hero3D";
import {
  aboutIntro,
  ecoPillars,
  learnFeatures,
  outcomes,
  pageMeta,
  posts,
  services,
  simpleTerms,
  values,
} from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";
import Marquee from "../components/Marquee";
import ServiceCard from "../components/ServiceCard";
import Scallop from "../components/Scallop";
import BlogCard from "../components/BlogCard";
import Sections from "../components/Sections";
import Partners from "../components/Partners";
import { audienceBlock, beliefsBlock, pillarsBlock } from "../data/pages";

const whyChooseUs = [
  {
    icon: "✦",
    title: "Create",
    desc: "Brand identity, UI/UX, web and app development, photography, motion and content.",
  },
  {
    icon: "◈",
    title: "Build",
    desc: "Technology built to solve specific, local problems.",
  },
  {
    icon: "◎",
    title: "Learn",
    desc: "Structured training, mentorship and portfolio development for emerging talent.",
  },
  {
    icon: "◇",
    title: "Connect",
    desc: "A community of creatives, developers, innovators and entrepreneurs.",
  },
  {
    icon: "○",
    title: "Built for Africa",
    desc: "African challenges inspire African solutions, and African talent builds them.",
  },
  {
    icon: "△",
    title: "Four parts, one team",
    desc: "Services, technology, training and community under one name.",
  },
];

export default function HomePage() {
  usePageMeta(pageMeta.home.title, pageMeta.home.description);
  return (
    <>
      <section className="hero bg-chrome">
        <div className="wrap">
          <div className="hero__grid">
            <div>
              <div className="hero__kicker">✦ Create · Build · Learn · Solve</div>
              <h1 className="hero__title">
                Building the future through <em>creativity</em> &amp; technology.
              </h1>
              <p className="hero__lede">
                Kreative Korner is a Lagos-based creative and technology ecosystem. We design, build, teach and bring people together.
              </p>
              <div className="hero__ctas">
                <Link to="/services" className="btn btn-primary btn-lg">
                  Explore what we do →
                </Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg">
                  Work with us
                </Link>
              </div>
              <div className="hero__stats">
                <div className="hero__stat">
                  <strong>
                    <CountUp target={ecoPillars.length} />
                  </strong>
                  <span>Pillars, one ecosystem</span>
                </div>
                <div className="hero__stat">
                  <strong>
                    <CountUp target={services.length} />
                  </strong>
                  <span>Creative &amp; tech services</span>
                </div>
                <div className="hero__stat">
                  <strong>
                    <CountUp target={learnFeatures.length} />
                  </strong>
                  <span>Ways we develop talent</span>
                </div>
              </div>
            </div>
            <div className="hero__visual">
              <Hero3D />
            </div>
          </div>
        </div>
        <div className="wrap">
          <div
            className="pillar-strip pillar-strip--4"
            style={{
              marginTop: "clamp(2.5rem, 5vw, 4rem)",
            }}
          >
            {ecoPillars.map((pillar) => (
              <Link key={pillar.id} to={pillar.to} className="pillar-strip__item">
                <span className="pillar-strip__dot" style={{ background: pillar.dot }} />
                <div>
                  <div className="pillar-strip__title">{pillar.label}</div>
                  <div className="pillar-strip__desc">{pillar.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Marquee dark />
      <section className="section bg-white">
        <div className="wrap">
          <div className="split">
            <div>
              <p
                className="label label--teal"
                style={{
                  marginBottom: "0.75rem",
                }}
              >
                About us
              </p>
              <h2
                className="display display--md"
                style={{
                  marginBottom: "1.25rem",
                }}
              >
                We do client work, and we are building something bigger around it.
              </h2>
              <p
                style={{
                  color: "var(--text-muted)",
                  lineHeight: 1.7,
                  marginBottom: "2rem",
                }}
              >
                {aboutIntro.body[0]} {aboutIntro.closing}
              </p>
              <Link to="/about" className="btn btn-outline-dark">
                Learn more →
              </Link>
            </div>
            <div
              className="split__media split__media--teal"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={logoMark}
                alt=""
                style={{
                  width: 120,
                  opacity: 0.35,
                }}
              />
            </div>
          </div>
        </div>
      </section>
      <Sections sections={[pillarsBlock]} />
      <section className="section bg-white">
        <div className="wrap">
          <div className="section-head-row">
            <div>
              <p
                className="label label--copper"
                style={{
                  marginBottom: "0.75rem",
                }}
              >
                Create
              </p>
              <h2 className="display display--md">
                Creative &amp; technology services built to be used.
              </h2>
            </div>
            <Link to="/services" className="btn btn-outline-dark">
              View all →
            </Link>
          </div>
          <div className="grid cols-3 gap-6">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>
      <Scallop from="var(--bg)" to="#f0ddc8" />
      <section className="section bg-copper">
        <div className="wrap">
          <div className="section-head center">
            <p
              className="label label--teal"
              style={{
                marginBottom: "0.75rem",
              }}
            >
              Our goal
            </p>
            <h2
              className="display display--md section-head__title"
              style={{
                margin: "0 auto",
              }}
            >
              An ecosystem where…
            </h2>
          </div>
          <ul className="grid cols-3 gap-4 tiles">
            {outcomes.map((outcome) => (
              <li key={outcome} className="tile">
                {outcome}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Scallop from="#f0ddc8" to="var(--bg)" flip />
      <section className="section bg-white">
        <div className="wrap">
          <div className="section-head center">
            <p
              className="label label--teal"
              style={{
                marginBottom: "0.75rem",
              }}
            >
              Why Kreative Korner
            </p>
            <h2
              className="display display--md section-head__title"
              style={{
                margin: "0 auto",
              }}
            >
              Everything under one roof.
            </h2>
            <p
              className="section-head__lede"
              style={{
                margin: "1rem auto 0",
              }}
            >
              Creative services, technology development, talent training and innovation, run by one team.
            </p>
          </div>
          <div className="grid cols-3 gap-6">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="spec-card">
                <div className="spec-card__icon">{item.icon}</div>
                <div>
                  <div className="spec-card__title">{item.title}</div>
                  <div className="spec-card__desc">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-teal">
        <div className="wrap">
          <div className="split">
            <div>
              <p
                className="label"
                style={{
                  color: "var(--brand-gold)",
                  marginBottom: "0.75rem",
                }}
              >
                Learn · Talent development
              </p>
              <h2
                className="display display--md"
                style={{
                  color: "var(--on-chrome)",
                  marginBottom: "1.25rem",
                }}
              >
                Skills, mentors and portfolio projects.
              </h2>
              <p
                style={{
                  color: "var(--on-chrome-mute)",
                  lineHeight: 1.7,
                  marginBottom: "2rem",
                  maxWidth: "42ch",
                }}
              >
                Training, projects and mentorship for people starting out in creative and technology work.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                }}
              >
                <Link to="/learn" className="btn btn-primary btn-lg">
                  Explore Learn →
                </Link>
                <Link to="/contact" className="btn btn-outline-light btn-lg">
                  Ask about training
                </Link>
              </div>
            </div>
            <div className="skill-grid">
              {learnFeatures.map((feature) => (
                <span
                  key={feature.title}
                  style={{
                    background: "rgba(246,241,228,0.08)",
                    border: "1px solid var(--chrome-line)",
                    borderRadius: "var(--r-md)",
                    padding: "0.75rem 1rem",
                    color: "var(--on-chrome)",
                    fontSize: "var(--step--1)",
                    fontWeight: 600,
                  }}
                >
                  {feature.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Sections sections={[audienceBlock, beliefsBlock]} />
      <section className="section bg-subtle">
        <div className="wrap">
          <div className="section-head center">
            <p
              className="label label--copper"
              style={{
                marginBottom: "0.75rem",
              }}
            >
              What we stand for
            </p>
            <h2
              className="display display--md section-head__title"
              style={{
                margin: "0 auto",
              }}
            >
              Our values, in practice.
            </h2>
          </div>
          <div className="grid cols-3 gap-6">
            {values.slice(0, 6).map((value) => (
              <div key={value.title} className="svc-card">
                <h3 className="svc-card__title">{value.title}</h3>
                <p className="svc-card__desc">{value.description}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link to="/values" className="btn btn-outline-dark">
              All values &amp; beliefs →
            </Link>
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap">
          <div className="section-head center">
            <p
              className="label label--teal"
              style={{
                marginBottom: "0.75rem",
              }}
            >
              In simple terms
            </p>
            <h2
              className="display display--md section-head__title"
              style={{
                margin: "0 auto",
              }}
            >
              What it comes down to.
            </h2>
          </div>
          <ul className="grid cols-4 gap-4 tiles">
            {simpleTerms.map((line) => (
              <li key={line} className="tile">
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>
      {posts.length > 0 && (
        <section className="section bg-subtle">
          <div className="wrap">
            <div className="section-head-row">
              <div>
                <p
                  className="label label--copper"
                  style={{
                    marginBottom: "0.75rem",
                  }}
                >
                  From the Journal
                </p>
                <h2 className="display display--md">
                  Notes on building, branding &amp; learning.
                </h2>
              </div>
              <Link to="/blog" className="btn btn-outline-dark">
                All posts →
              </Link>
            </div>
            <div className="grid cols-3 gap-6">
              {posts.slice(0, 3).map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="section bg-chrome">
        <div
          className="wrap"
          style={{
            textAlign: "center",
          }}
        >
          <p
            className="label"
            style={{
              color: "var(--brand-copper)",
              marginBottom: "0.75rem",
            }}
          >
            Stay connected
          </p>
          <h2
            className="display display--md"
            style={{
              color: "var(--on-chrome)",
              marginBottom: "1rem",
            }}
          >
            Get updates from Kreative Korner.
          </h2>
          <p
            style={{
              color: "var(--on-chrome-mute)",
              marginBottom: "2rem",
            }}
          >
            News, programmes and openings from Kreative Korner, sent to your inbox.
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div className="newsletter">
              <input
                className="newsletter__input"
                type="email"
                placeholder="your@email.com"
                aria-label="Email address"
              />
              <button className="newsletter__btn">Subscribe →</button>
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap">
          <div className="cta-banner">
            <div>
              <p
                className="label"
                style={{
                  color: "var(--brand-copper)",
                  marginBottom: "0.75rem",
                }}
              >
                Ready?
              </p>
              <h2 className="cta-banner__title">
                Have an idea or a problem worth solving? Let's build it.
              </h2>
            </div>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Get in touch →
            </Link>
          </div>
        </div>
      </section>
      <Partners />
    </>
  );
}
