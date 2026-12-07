import React, { useState } from "react";
import Rich from "../../seo/rich";
import { faq } from "../data";

// FAQ = the design system's main FAQ (2026-12-07, owner: the old app page's FAQ): heading centred above,
// one column of white rows that lift on hover. Answers stay in the HTML when closed. Used by the custom,
// WordPress, online-store, Salla, app, marketing and hosting pages.
export default function Faq({ data = faq }) {
  const q = data;
  const [open, setOpen] = useState(0);
  return (
    <section className="hub-sec hub-faq">
      <div className="hub-wrap">
        <div className="hub-head eds-faq-head">
          <span className="eds-eyebrow">{q.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={q.title} /></h2>
          {q.updated && <p className="eds-small">{q.updated}</p>}
        </div>
        <div className="eds-faq">
          {q.items.map((f, i) => (
            <div key={f.q} className="eds-tile eds-faq-row">
              <button type="button" className="eds-faq-q" aria-expanded={open === i} aria-controls={`cw-faq-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span>
                <i className={open === i ? "on" : ""} aria-hidden="true">+</i>
              </button>
              <div id={`cw-faq-${i}`} className={open === i ? "hub-acc open" : "hub-acc"} aria-hidden={open !== i}>
                <div><div className="eds-faq-a"><Rich text={f.a} /></div></div>
              </div>
            </div>
          ))}
          {q.note && <p className="cw-note"><Rich text={q.note} /></p>}
        </div>
      </div>
    </section>
  );
}
