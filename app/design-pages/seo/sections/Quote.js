import React from "react";
import Rich from "../rich";
import { quote } from "../data";

// S11: intro + form. The content team's form has no endpoint yet, so submit does nothing (open item).
export default function Quote() {
  const f = quote.fields;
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
        <form className="eds-tile seo-form-tile" onSubmit={(e) => e.preventDefault()}>
          <div className="eds-form">
            <div className="eds-field"><label htmlFor="q-name">{f.name}</label><input id="q-name" className="eds-input" name="name" autoComplete="name" required /></div>
            <div className="eds-field"><label htmlFor="q-phone">{f.phone}</label><input id="q-phone" className="eds-input" name="phone" type="tel" autoComplete="tel" dir="ltr" required /></div>
            <div className="eds-field"><label htmlFor="q-email">{f.email}</label><input id="q-email" className="eds-input" name="email" type="email" autoComplete="email" dir="ltr" /></div>
            <div className="eds-field"><label htmlFor="q-web">{f.website}</label><input id="q-web" className="eds-input" name="website" type="url" placeholder="https://" dir="ltr" /></div>
            <div className="eds-field">
              <label htmlFor="q-type">{f.type.label}</label>
              <select id="q-type" className="eds-input" name="type" required defaultValue="">
                <option value="">{f.choose}</option>
                {f.type.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div className="eds-field">
              <label htmlFor="q-country">{f.country.label}</label>
              <select id="q-country" className="eds-input" name="country" required defaultValue="">
                <option value="">{f.choose}</option>
                {f.country.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div className="eds-field full">
              <label htmlFor="q-goal">{f.goal.label}</label>
              <textarea id="q-goal" className="eds-input" name="goal" rows="4" placeholder={f.goal.placeholder} />
            </div>
            <div className="eds-field full">
              <button type="submit" className="eds-btn eds-btn-block">{quote.submit}</button>
              <p className="eds-small">{quote.note}</p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
