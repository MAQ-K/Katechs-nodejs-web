import React, { useState } from "react";
import Rich from "../../seo/rich";
import { faq } from "../data";

// S10 FAQ: title fixed on the side | design-system FAQ rows (same as the hub and SEO pages), then the guide link.
export default function Faq({ data = faq }) {
  const q = data;
  const [open, setOpen] = useState(0);
  return (
    <section className="hub-sec hub-faq">
      <div className="hub-wrap hub-split top hub-cols-faq">
        <div className="hub-head hub-sticky">
          <span className="eds-eyebrow">{q.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={q.title} /></h2>
          <p className="eds-small">{q.updated}</p>
        </div>
        <div>
          <div className="eds-faq">
            {q.items.map((f, i) => (
              <div key={f.q} className="eds-tile eds-faq-row">
                <button type="button" className="eds-faq-q" aria-expanded={open === i} aria-controls={`cw-faq-${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{f.q}</span>
                  <i className={open === i ? "on" : ""} aria-hidden="true">+</i>
                </button>
                <div id={`cw-faq-${i}`} className={open === i ? "hub-acc open" : "hub-acc"} aria-hidden={open !== i}>
                  <div><div className="eds-faq-a">{f.a}</div></div>
                </div>
              </div>
            ))}
          </div>
          {q.note && <p className="cw-note start"><Rich text={q.note} /></p>}
        </div>
      </div>
    </section>
  );
}
