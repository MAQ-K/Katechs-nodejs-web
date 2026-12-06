import React from "react";
import Rich from "../../seo/rich";
import { quote } from "../data";

// S11 #quote: the closing white tile, now with the short form the source's "[نموذج طلب عرض السعر]" slot asks for
// (owner: yes). Every "#quote" button on the page glides here. No endpoint yet: submit does nothing (open item).
export default function Quote({ data = quote }) {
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
          <form className="eds-form cw-form" onSubmit={(e) => e.preventDefault()}>
            <div className="eds-field"><label htmlFor="cw-name">{f.name}</label><input id="cw-name" className="eds-input" name="name" autoComplete="name" required /></div>
            <div className="eds-field"><label htmlFor="cw-phone">{f.phone}</label><input id="cw-phone" className="eds-input" name="phone" type="tel" autoComplete="tel" dir="ltr" required /></div>
            <div className="eds-field"><label htmlFor="cw-email">{f.email}</label><input id="cw-email" className="eds-input" name="email" type="email" autoComplete="email" dir="ltr" /></div>
            <div className="eds-field">
              <label htmlFor="cw-plan">{f.plan.label}</label>
              <select id="cw-plan" className="eds-input" name="plan" defaultValue="">
                <option value="">{f.choose}</option>
                {f.plan.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div className="eds-field full"><label htmlFor="cw-about">{f.about.label}</label><textarea id="cw-about" className="eds-input" name="about" rows="3" /></div>
            <div className="eds-field full"><button type="submit" className="eds-btn eds-btn-block">{f.submit}</button></div>
          </form>
        </div>
      </div>
    </section>
  );
}
