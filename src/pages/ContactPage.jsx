import logoMark from "../assets/mark-white.png";
import { useState } from "react";
import { contactInterests, faqs, pageMeta, site } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";
import FaqItem from "../components/FaqItem";
const iconPaths = {
  Instagram:
    "M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm5.2-2.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z",
  TikTok:
    "M16.6 2h-3.2v13.1a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9a6.1 6.1 0 1 0 5.3 6.1V8.6a7.4 7.4 0 0 0 4.4 1.4V6.8a4.3 4.3 0 0 1-4.4-4.8Z",
  Facebook:
    "M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.7H7.7v3.3h2.7V22h3.1Z",
};
function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}
const emptyForm = {
  name: "",
  email: "",
  interest: contactInterests[0],
  message: "",
};
function ContactForm() {
  let [form, setForm] = useState(emptyForm),
    [errors, setErrors] = useState({}),
    [submitted, setSubmitted] = useState(false);
  function handleChange(event) {
    setForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  }
  function handleSubmit(event) {
    event.preventDefault();
    let nextErrors = {};
    if (
      (form.name.trim() || (nextErrors.name = "Your name is required."),
      (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) &&
        (nextErrors.email = "A valid email is required."),
      form.message.trim() || (nextErrors.message = "Please add a message."),
      setErrors(nextErrors),
      !Object.keys(nextErrors).length)
    ) {
      let subject = encodeURIComponent(`${form.interest} enquiry from ${form.name}`),
        body = encodeURIComponent(`${form.message}\n\nFrom ${form.name} (${form.email})`);
      ((window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`),
        setSubmitted(true));
    }
  }
  return submitted ? (
    <div
      style={{
        background: "#d6e8e4",
        borderRadius: "var(--r-lg)",
        padding: "2rem",
        textAlign: "center",
        color: "#0e2820",
      }}
    >
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--step-2)",
          marginBottom: "0.5rem",
        }}
      >
        Message ready ✓
      </h3>
      <p>
        Your email client should have opened. If not, email us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <button
        className="btn btn-outline-dark"
        style={{
          marginTop: "1.25rem",
        }}
        onClick={() => {
          (setSubmitted(false), setForm(emptyForm));
        }}
      >
        Send another
      </button>
    </div>
  ) : (
    <form onSubmit={handleSubmit} noValidate>
      {[
        ["name", "Your name", "text", "Your full name"],
        ["email", "Email address", "email", "you@example.com"],
      ].map(([id, label, type, placeholder]) => (
        <div key={id} className="form-field">
          <label htmlFor={id}>{label}</label>
          <input
            id={id}
            name={id}
            type={type}
            value={form[id]}
            onChange={handleChange}
            placeholder={placeholder}
          />
          {errors[id] && (
            <span
              style={{
                color: "#7a4a28",
                fontSize: "var(--step--2)",
              }}
            >
              {errors[id]}
            </span>
          )}
        </div>
      ))}
      <div className="form-field">
        <label htmlFor="interest">What are you interested in?</label>
        <select id="interest" name="interest" value={form.interest} onChange={handleChange}>
          {contactInterests.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us what you'd like to create, build, learn or solve."
        />
        {errors.message && (
          <span
            style={{
              color: "#7a4a28",
              fontSize: "var(--step--2)",
            }}
          >
            {errors.message}
          </span>
        )}
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        style={{
          width: "100%",
          justifyContent: "center",
          padding: "1rem",
        }}
      >
        Send message →
      </button>
    </form>
  );
}
export default function ContactPage() {
  usePageMeta(pageMeta.contact.title, pageMeta.contact.description);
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
            Get in touch
          </p>
          <h1
            className="display display--lg"
            style={{
              color: "var(--on-chrome)",
              maxWidth: "22ch",
            }}
          >
            Let's create, build, learn and solve together.
          </h1>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <h2
                className="display display--sm"
                style={{
                  marginBottom: "1.75rem",
                }}
              >
                Send a message
              </h2>
              <ContactForm />
            </div>
            <div className="contact-info">
              {[
                ["Email", "label--teal", site.email, `mailto:${site.email}`],
                [
                  "Phone",
                  "label--copper",
                  site.phone,
                  `tel:${site.phone.replace(/\s/g, "")}`,
                ],
                ["Location", "label--teal", site.location, null],
              ].map(([label, labelClass, value, href]) => (
                <div key={label} className="contact-info__item">
                  <span className={`label ${labelClass}`}>{label}</span>
                  <div className="contact-info__value">
                    {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                  </div>
                </div>
              ))}
              <div className="contact-info__item">
                <span className="label label--copper">Follow</span>
                <div
                  className="social-row"
                  style={{
                    marginTop: "0.5rem",
                  }}
                >
                  {[
                    ["Instagram", site.social.instagram],
                    ["TikTok", site.social.tiktok],
                    ["Facebook", site.social.facebook],
                  ].map(([name, url]) => (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      title={name}
                    >
                      <SocialIcon name={name} />
                    </a>
                  ))}
                </div>
              </div>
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
              Common questions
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
    </>
  );
}
