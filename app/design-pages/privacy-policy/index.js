import React from "react";
import Shell, { Hero, WHATSAPP } from "../company/kit";
import { meta, hero, privacy, terms } from "./data";

// Terms and privacy (design): a sticky index beside one white sheet. View: /lab/pages/privacy-policy/.
const parts = [privacy, terms];

export default function PrivacyDesign() {
  return (
    <Shell {...meta} page="co-legal">
      <Hero d={hero} />
      <section className="hub-sec">
        <div className="hub-wrap co-doc">
          <nav className="eds-tile co-toc" aria-label="محتويات الصفحة">
            {parts.map((p) => (
              <React.Fragment key={p.id}>
                <h2><a href={"#" + p.id}>{p.title}</a></h2>
                <ul>{p.items.map((s, i) => <li key={s.title}><a href={`#${p.id}-${i}`}>{s.title}</a></li>)}</ul>
              </React.Fragment>
            ))}
          </nav>
          <article className="eds-tile co-text">
            {parts.map((p) => (
              <React.Fragment key={p.id}>
                <h2 id={p.id}>{p.title}</h2>
                <p>{p.lead}</p>
                {p.items.map((s, i) => (
                  <section key={s.title} id={`${p.id}-${i}`}>
                    <h3>{s.title}</h3>
                    {s.text && s.text.map((t) => <p key={t}>{t}</p>)}
                    {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                    {s.after && <p>{s.after}</p>}
                  </section>
                ))}
              </React.Fragment>
            ))}
            <section>
              <h3>لديك سؤال؟</h3>
              <p>راسلنا على <a href="mailto:support@katechs.com">support@katechs.com</a> أو <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">عبر واتساب</a>.</p>
            </section>
          </article>
        </div>
      </section>
    </Shell>
  );
}
