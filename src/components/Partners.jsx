import { Link } from "react-router-dom";
import { partners } from "../data/siteData";

// Partner logos. Edit the list in src/data/siteData.js (`partners`).
export default function Partners() {
  if (partners.length === 0) return null;
  return (
    <section className="section bg-subtle" id="partners">
      <div className="wrap">
        <div className="section-head center">
          <p className="label label--copper" style={{ marginBottom: "0.75rem" }}>
            Our Partners
          </p>
          <h2 className="display display--md section-head__title" style={{ margin: "0 auto" }}>
            Building the ecosystem together.
          </h2>
          <p className="section-head__lede" style={{ margin: "1rem auto 0" }}>
            Organizations and communities that share our belief that the future should be
            created, not just consumed.
          </p>
        </div>
        <ul className="partner-grid">
          {partners.map((partner, index) => {
            const inner = partner.logo ? (
              <img src={partner.logo} alt={partner.name} loading="lazy" />
            ) : (
              <span>{partner.name}</span>
            );
            const cls = `partner ${partner.logo ? "" : "partner--empty"}`;
            return (
              <li key={`${partner.name}-${index}`}>
                {partner.url ? (
                  <a className={cls} href={partner.url} target="_blank" rel="noreferrer">
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
          <Link to="/contact" className="btn btn-outline-dark">
            Become a Partner →
          </Link>
        </div>
      </div>
    </section>
  );
}
