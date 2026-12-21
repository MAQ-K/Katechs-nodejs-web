import React, { useState } from "react";
import Rich from "../rich";
import { faq, hero } from "../data";

// S10: the design system main FAQ (2026-12-07): heading centred above, one column of rows. The button reuses the hero's text.
export default function Faq({ only } = {}) {
  const [open, setOpen] = useState(0);
  return (
    <section className="seo-faq seo-sec band">
      <div className="seo-wrap">
        <div className="seo-head eds-faq-head">
          <span className="eds-eyebrow">{faq.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={faq.title} /></h2>
          <p className="eds-small">{faq.updated}</p>
          <div><a className="eds-btn" href={hero.primary.href}>{hero.primary.label}</a></div>
        </div>
        <div className="eds-faq">
          {(only ? only.map((k) => faq.items[k]) : faq.items).map((f, i) => (
            <div key={f.q} className="eds-tile eds-faq-row">
              <button
                type="button"
                className="eds-faq-q"
                aria-expanded={open === i}
                aria-controls={`seo-faq-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span>{f.q}</span>
                <i className={open === i ? "on" : ""} aria-hidden="true">+</i>
              </button>
              {/* answers stay in the HTML when closed (search engines read them); the height animates */}
              <div id={`seo-faq-${i}`} className={open === i ? "seo-acc open" : "seo-acc"} aria-hidden={open !== i}>
                <div><div className="eds-faq-a">{f.a}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
