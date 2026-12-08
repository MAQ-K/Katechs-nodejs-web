import React from "react";
import Rich from "../../seo/rich";
import { quote } from "../data";
import IntakeForm from "../../intake/IntakeForm";

// S11 #quote: the closing white tile + the service's intake form (design-pages/intake/, owner 2026-12-08:
// "form per service"). Every "#quote" button on the page glides here. `service` = key in intake/questions.js.
export default function Quote({ data = quote, service = "custom-website" }) {
  const q = data;
  const f = q.form;
  return (
    <section id="quote" className="hub-sec hub-cta-sec cw-quote">
      <div className="hub-wrap">
        <div className="eds-tile cw-quote-tile">
          <div className="cw-quote-text">
            <h2 className="eds-h2"><Rich text={q.title} /></h2>
            <p className="hub-lead"><Rich text={q.text} /></p>
            <a className="eds-btn eds-btn-ghost" href={q.secondary.href} target="_blank" rel="noopener noreferrer">{q.secondary.label}</a>
          </div>
          <IntakeForm service={service} plans={f.plan && f.plan.options} submit={f.submit} />
        </div>
      </div>
    </section>
  );
}
