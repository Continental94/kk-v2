import logoMark from "../assets/mark-white.png";
import { useState } from "react";
import {
  aboutIntro,
  faqs,
  mission,
  outcomes,
  team,
  values,
  vision,
} from "../data/siteData";
import { Link } from "react-router-dom";
import "../org.css";
import Sections from "../components/Sections";
import { aboutLinksBlock, positioningBlock, whyExistBlock } from "../data/pages";
function TeamCard({ name, role, dept, photo, size }) {
  return (
    <div className={`mgmt-card org__card ${size ? `org__card--${size}` : ""}`}>
      <div className={`mgmt-card__photo ${photo ? "" : "mgmt-card__photo--empty"}`}>
        <img src={photo || logoMark} alt={photo ? name : ""} loading="lazy" />
      </div>
      <div>
        <div className="mgmt-card__name">{name}</div>
        <div className="mgmt-card__role">{role}</div>
        {dept && <div className="org__dept">{dept}</div>}
      </div>
    </div>
  );
}
const channels = [
  ["Reporting line", "Team members communicate work updates, requests and concerns first to the person directly responsible for supervising their work."],
  ["Departmental escalation", "Departmental leads review issues within their functions and escalate matters requiring wider authority, resources or strategic decisions to the CEO."],
  ["Cross-functional communication", "Executives and teams may communicate directly when a task requires collaboration, while keeping their respective leads informed."],
  ["Official updates", "Important decisions, task assignments, progress reports and approvals should be documented through the organisation's approved communication channels."],
];
export function FaqItem({ q, a }) {
  let [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button
        className="faq-btn"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        {q}
        <span className="faq-icon">+</span>
      </button>
      <div className="faq-body">
        <p>{a}</p>
      </div>
    </div>
  );
}
export default function AboutPage() {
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
            About Kreative Korner
          </p>
          <h1
            className="display display--lg"
            style={{
              color: "var(--on-chrome)",
              maxWidth: "22ch",
              marginBottom: "1.25rem",
            }}
          >
            {aboutIntro.intro}
          </h1>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap">
          <div className="split">
            <div>
              {aboutIntro.body.map((paragraph, index) => (
                <p
                  key={index}
                  style={{
                    color: "var(--text-muted)",
                    marginBottom: "1.25rem",
                    lineHeight: 1.75,
                  }}
                >
                  {paragraph}
                </p>
              ))}
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--step-1)",
                  fontStyle: "italic",
                  color: "var(--brand-teal)",
                  marginTop: "1.5rem",
                }}
              >
                {aboutIntro.closing}
              </p>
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
                  width: 110,
                  opacity: 0.3,
                }}
              />
            </div>
          </div>
        </div>
      </section>
      <Sections sections={[whyExistBlock, positioningBlock]} />
      <section className="section bg-teal">
        <div className="wrap">
          <div className="split reverse">
            <div
              className="split__media split__media--copper"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "var(--r-xl)",
              }}
            >
              <img
                src={logoMark}
                alt=""
                style={{
                  width: 110,
                  opacity: 0.25,
                }}
              />
            </div>
            <div>
              <p
                className="label"
                style={{
                  color: "#8ad4c2",
                  marginBottom: "0.75rem",
                }}
              >
                Our Mission
              </p>
              <p
                className="display display--sm"
                style={{
                  color: "var(--on-chrome)",
                  lineHeight: 1.3,
                }}
              >
                {mission}
              </p>
            </div>
          </div>
        </div>
      </section>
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
                Our Vision
              </p>
              <p
                className="display display--sm"
                style={{
                  lineHeight: 1.3,
                }}
              >
                {vision}
              </p>
            </div>
            <div>
              <p
                className="label label--copper"
                style={{
                  marginBottom: "0.75rem",
                }}
              >
                Our Goal
              </p>
              <ul
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                }}
              >
                {outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    style={{
                      display: "flex",
                      gap: "0.75rem",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--brand-copper)",
                        fontWeight: 700,
                        marginTop: "0.1rem",
                        flexShrink: 0,
                      }}
                    >
                      →
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--step-0)",
                      }}
                    >
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-subtle">
        <div className="wrap">
          <div className="section-head">
            <p
              className="label label--teal"
              style={{
                marginBottom: "0.75rem",
              }}
            >
              Our Values
            </p>
            <h2 className="display display--md">The principles behind how we work.</h2>
          </div>
          <div>
            {values.map((value) => (
              <div
                key={value.title}
                className="value-row"
                style={{
                  "--dot-color":
                    value.pillar === "creative"
                      ? "var(--brand-copper)"
                      : value.pillar === "tech"
                        ? "var(--brand-teal)"
                        : "var(--brand-gold)",
                }}
              >
                <div className="value-row__title">{value.title}</div>
                <div className="value-row__desc">{value.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-white" id="team">
        <div className="wrap">
          <div className="section-head">
            <p
              className="label label--copper"
              style={{
                marginBottom: "0.75rem",
              }}
            >
              Management Team
            </p>
            <h2 className="display display--md">The people steering Kreative Korner.</h2>
            <p className="section-head__lede">
              The leaders guiding our vision, our creative work, our talent programmes and
              our community.
            </p>
          </div>
          <div className="org">
            {team.filter((m) => m.tier === "ceo").map((m) => (
              <div className="org__ceo" key={m.name}>
                <TeamCard {...m} size="ceo" />
              </div>
            ))}
            <div className="org__execs">
              {team.filter((m) => m.tier === "exec").map((m) => (
                <div className="org__node" key={m.name}>
                  <TeamCard {...m} />
                </div>
              ))}
            </div>
            <p className="org__note">
              Each executive leads their functional area and reports to the Founder / Chief
              Executive Officer.
            </p>
          </div>
          {team.some((m) => m.tier === "support") && (
            <div className="org__support">
              <p className="label label--teal org__support-title">Management Support</p>
              <div className="org__support-grid">
                {team.filter((m) => m.tier === "support").map((m) => (
                  <TeamCard key={m.name} {...m} />
                ))}
              </div>
            </div>
          )}
          <div className="org__comm">
            <h3 className="org__comm-title">Channel of communication</h3>
            <ol className="org__comm-list">
              {channels.map(([t, d]) => (
                <li key={t}>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </li>
              ))}
            </ol>
            <p className="org__guide">
              <strong>Guiding principle:</strong> communicate through the appropriate
              reporting line, collaborate across teams, and escalate promptly when necessary.
            </p>
          </div>
        </div>
      </section>
      <section className="section bg-subtle">
        <div className="wrap">
          <div className="section-head">
            <p
              className="label label--teal"
              style={{
                marginBottom: "0.75rem",
              }}
            >
              Common Questions
            </p>
            <h2 className="display display--md">Frequently asked questions.</h2>
          </div>
          <div>
            {faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>
      <Sections sections={[aboutLinksBlock]} />
      <section className="section bg-white">
        <div className="wrap">
          <div className="cta-banner">
            <h2 className="cta-banner__title">Ready to build with us?</h2>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Start a Project →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
