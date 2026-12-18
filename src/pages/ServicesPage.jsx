import logoMark from "../assets/mark-white.png";
import { buildSteps, learnFeatures, pageMeta, services } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";
import ServiceCard from "../components/ServiceCard";
import { Link } from "react-router-dom";
import Sections from "../components/Sections";
import { pillarsBlock } from "../data/pages";
export default function ServicesPage() {
  usePageMeta(pageMeta.services.title, pageMeta.services.description);
  return (
    <>
      <section className="page-hdr bg-chrome">
        <div className="wrap">
          <img src={logoMark} alt="" className="page-hdr__mark" />
          <p
            className="label"
            style={{
              color: "var(--brand-copper)",
              marginBottom: "0.75rem",
            }}
          >
            What We Do
          </p>
          <h1
            className="display display--lg"
            style={{
              color: "var(--on-chrome)",
              maxWidth: "22ch",
              marginBottom: "1.25rem",
            }}
          >
            Creative &amp; technology services built to be used.
          </h1>
          <p
            style={{
              color: "var(--on-chrome-mute)",
              maxWidth: "48ch",
              lineHeight: 1.65,
            }}
          >
            Creative services, technology development, talent building and innovation —
            four pillars working together as one ecosystem.
          </p>
        </div>
      </section>
      <Sections sections={[pillarsBlock]} />
      <section className="section bg-white">
        <div className="wrap">
          <div className="section-head">
            <p
              className="label label--copper"
              style={{
                marginBottom: "0.75rem",
              }}
            >
              Create · For Businesses, Organizations, Startups &amp; Individuals
            </p>
            <h2 className="display display--md">Creative &amp; Technology Services</h2>
          </div>
          <div className="grid cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-teal">
        <div className="wrap">
          <div className="section-head">
            <p
              className="label"
              style={{
                color: "var(--brand-gold)",
                marginBottom: "0.75rem",
              }}
            >
              Learn · For Emerging Professionals
            </p>
            <h2
              className="display display--md"
              style={{
                color: "var(--on-chrome)",
              }}
            >
              Talent Development
            </h2>
          </div>
          <div className="grid cols-3 gap-6">
            {learnFeatures.map((feature) => (
              <div
                key={feature.title}
                style={{
                  background: "rgba(246,241,228,0.07)",
                  border: "1px solid var(--chrome-line)",
                  borderRadius: "var(--r-lg)",
                  padding: "1.75rem",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "var(--step-0)",
                    color: "var(--on-chrome)",
                    marginBottom: "0.4rem",
                  }}
                >
                  {feature.title}
                </div>
                <div
                  style={{
                    fontSize: "var(--step--1)",
                    color: "var(--on-chrome-mute)",
                    lineHeight: 1.6,
                  }}
                >
                  {feature.description}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: "2.5rem",
            }}
          >
            <Link to="/learn" className="btn btn-primary">
              Explore Learn →
            </Link>
          </div>
        </div>
      </section>
      <section className="section bg-subtle">
        <div className="wrap">
          <div className="section-head center">
            <p
              className="label label--teal"
              style={{
                marginBottom: "0.75rem",
              }}
            >
              Build · How We Build
            </p>
            <h2
              className="display display--md section-head__title"
              style={{
                margin: "0 auto",
              }}
            >
              From a real problem to a working product.
            </h2>
          </div>
          <div className="grid cols-4 gap-6">
            {buildSteps.map((step, index) => (
              <div key={step.title} className="svc-card">
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--step--1)",
                    color: "var(--brand-copper-dark)",
                    fontWeight: 700,
                    display: "block",
                    marginBottom: "0.75rem",
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="svc-card__title">{step.title}</h3>
                <p className="svc-card__desc">{step.description}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link to="/build" className="btn btn-outline-dark">
              Explore Build →
            </Link>
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap">
          <div className="cta-banner">
            <h2 className="cta-banner__title">Not sure which service fits? Just ask.</h2>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Talk to Us →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
