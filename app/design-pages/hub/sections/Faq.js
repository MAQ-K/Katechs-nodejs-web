import React, { useState } from "react";
import Rich from "../../seo/rich";
import { faq } from "../data";

// S6 FAQ: title fixed on the side, questions as design-system FAQ rows (same as the SEO page).
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="hub-sec hub-faq">
      <div className="hub-wrap hub-split top hub-cols-faq">
        <div className="hub-head hub-sticky">
          <span className="eds-eyebrow">{faq.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={faq.title} /></h2>
          <p className="eds-small">{faq.updated}</p>
        </div>
        <div className="eds-faq">
          {faq.items.map((f, i) => (
            <div key={f.q} className="eds-tile eds-faq-row">
              <button type="button" className="eds-faq-q" aria-expanded={open === i} aria-controls={`hub-faq-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span>
                <i className={open === i ? "on" : ""} aria-hidden="true">+</i>
              </button>
              <div id={`hub-faq-${i}`} className={open === i ? "hub-acc open" : "hub-acc"} aria-hidden={open !== i}>
                <div><div className="eds-faq-a">{f.a}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
