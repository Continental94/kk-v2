import { Link } from "react-router-dom";
import logoMark from "../assets/mark-white.png";

// "Building the future through *creativity* & technology." -> italicised word
export function rich(text) {
  return text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

const dark = (bg) => bg === "teal" || bg === "chrome";

function Head({ label, title, lede, bg, center }) {
  if (!label && !title) return null;
  return (
    <div className={`section-head ${center ? "center" : ""}`}>
      {label && (
        <p className={`label ${dark(bg) ? "label--copper" : "label--teal"}`} style={{ marginBottom: "0.75rem" }}>
          {label}
        </p>
      )}
      {title && <h2 className="display display--md section-head__title">{rich(title)}</h2>}
      {lede && <p className="section-head__lede">{lede}</p>}
    </div>
  );
}

function Wrap({ bg = "white", children, className = "" }) {
  return (
    <section className={`section bg-${bg} ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/* ---------- individual section types ---------- */

function PageHeader({ s }) {
  return (
    <section className="page-hdr bg-chrome">
      <div className="wrap">
        <img src={logoMark} alt="" className="page-hdr__mark" />
        <p className="label page-hdr__label">{s.label}</p>
        <h1 className="display display--lg page-hdr__title">{rich(s.title)}</h1>
        {s.lede && <p className="page-hdr__lede">{s.lede}</p>}
      </div>
    </section>
  );
}

function Split({ s }) {
  return (
    <Wrap bg={s.bg}>
      <div className={`split ${s.reverse ? "reverse" : ""}`}>
        <div>
          {s.label && (
            <p className="label label--teal" style={{ marginBottom: "0.75rem" }}>
              {s.label}
            </p>
          )}
          <h2 className="display display--md" style={{ marginBottom: "1.25rem" }}>
            {rich(s.title)}
          </h2>
          {s.paragraphs.map((p) => (
            <p key={p} className="split__text">
              {p}
            </p>
          ))}
          {s.link && (
            <Link to={s.link.to} className="btn btn-outline-dark" style={{ marginTop: "0.75rem" }}>
              {s.link.label}
            </Link>
          )}
        </div>
        <div className={`split__media split__media--${s.media || "teal"}`}>
          <img src={logoMark} alt="" />
        </div>
      </div>
    </Wrap>
  );
}

function Statement({ s }) {
  return (
    <Wrap bg={s.bg} className="statement">
      {s.label && <p className="label label--copper statement__label">{s.label}</p>}
      <p className="statement__lines">
        {s.lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>
      {s.sub && <p className="statement__sub">{s.sub}</p>}
      {s.link && (
        <Link to={s.link.to} className="btn btn-primary" style={{ marginTop: "2rem" }}>
          {s.link.label}
        </Link>
      )}
    </Wrap>
  );
}

function Card({ item }) {
  const style = item.color ? { "--pc": item.color } : undefined;
  const body = (
    <>
      {(item.num || item.eyebrow) && (
        <div className="pcard__top">
          {item.num && <span className="pcard__num">{item.num}</span>}
          {item.eyebrow && <span className="pcard__eyebrow">{item.eyebrow}</span>}
        </div>
      )}
      <h3 className="pcard__title">{item.title}</h3>
      <p className="pcard__desc">{item.desc}</p>
      {item.links && (
        <div className="pcard__links">
          {item.links.map((l) => (
            <Link key={l.to} to={l.to} className="track-chip">
              {l.label} →
            </Link>
          ))}
        </div>
      )}
      {item.to && <span className="pcard__cta">{item.linkLabel || "Explore →"}</span>}
    </>
  );
  return item.to ? (
    <Link to={item.to} className="pcard pcard--link" style={style}>
      {body}
    </Link>
  ) : (
    <div className="pcard" id={item.id} style={style}>
      {body}
    </div>
  );
}

function Cards({ s }) {
  return (
    <Wrap bg={s.bg}>
      <Head {...s} />
      <div className={`grid cols-${s.cols || 3} gap-6 ${s.big ? "pcards--big" : ""}`}>
        {s.items.map((item) => (
          <Card key={item.title} item={item} />
        ))}
      </div>
    </Wrap>
  );
}

function Tiles({ s }) {
  return (
    <Wrap bg={s.bg}>
      <Head {...s} />
      <ul className={`grid cols-${s.cols || 3} gap-4 tiles`}>
        {s.items.map((t) => (
          <li key={t} className="tile">
            {t}
          </li>
        ))}
      </ul>
    </Wrap>
  );
}

function Process({ s }) {
  return (
    <Wrap bg={s.bg}>
      <Head {...s} />
      <ol className="process">
        {s.items.map((item, i) => (
          <li key={item.title} className="process__row">
            <span className="process__num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="process__title">{item.title}</h3>
            <p className="process__desc">{item.desc}</p>
          </li>
        ))}
      </ol>
      {s.closing && <p className="process__closing display display--sm">{s.closing}</p>}
    </Wrap>
  );
}

function Values({ s }) {
  return (
    <Wrap bg={s.bg}>
      <Head {...s} />
      <div>
        {s.items.map((v) => (
          <div key={v.title} className="value-row" style={{ "--dot-color": v.color }}>
            <h3 className="value-row__title">{v.title}</h3>
            <p className="value-row__desc">{v.desc}</p>
          </div>
        ))}
      </div>
    </Wrap>
  );
}

function Cta({ s }) {
  return (
    <Wrap bg={s.bg}>
      <div className="cta-banner">
        <h2 className="cta-banner__title">{s.title}</h2>
        <Link to={s.link.to} className="btn btn-primary btn-lg">
          {s.link.label}
        </Link>
      </div>
    </Wrap>
  );
}

const renderers = {
  header: PageHeader,
  split: Split,
  statement: Statement,
  cards: Cards,
  tiles: Tiles,
  process: Process,
  values: Values,
  cta: Cta,
};

export default function Sections({ sections }) {
  return sections.map((s, i) => {
    const Component = renderers[s.type];
    return Component ? <Component key={i} s={s} /> : null;
  });
}
