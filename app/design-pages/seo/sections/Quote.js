import React from "react";
import Rich from "../rich";
import { quote } from "../data";
import IntakeForm from "../../intake/IntakeForm";

// S11: intro + the SEO intake form (design-pages/intake/): the content team's fields first, then ours. Sends to /api/order/.
export default function Quote() {
  return (
    <section id="quote" className="seo-sec seo-screen">
      <div className="seo-wrap seo-split top seo-cols-q">
        <div>
          <div className="seo-head">
            <span className="eds-eyebrow">{quote.eyebrow}</span>
            <h2 className="eds-h2"><Rich text={quote.title} /></h2>
            <p className="seo-lead">{quote.lead}</p>
          </div>
          <ul className="eds-list seo-ticks">
            {quote.ticks.map((t) => (
              <li key={t}><i className="eds-tick" aria-hidden="true">✓</i>{t}</li>
            ))}
          </ul>
          <p className="seo-urgency">{quote.urgency}</p>
        </div>
        <div className="eds-tile seo-form-tile">
          <IntakeForm service="seo" submit={quote.submit} note={quote.note} />
        </div>
      </div>
    </section>
  );
}
