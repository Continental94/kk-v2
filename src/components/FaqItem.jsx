import { useState } from "react";

export default function FaqItem({ q, a }) {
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
