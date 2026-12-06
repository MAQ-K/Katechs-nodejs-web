import React from "react";
import Rich from "../../seo/rich";
import { build } from "../data";

// S3 what we build — the page's idea, "the order's journey" (hero: from the product page to the delivered order).
// One dashed line, 3 stations: the store front (product page + buy button) → the admin panel (the new order lands
// at the top of the list) → payment, shipping and stock linked around the store. In view an order mark travels the
// line from station 1 to 3. Under each: number, title, text, chip. No cards. Pattern: grid lines.
// Reduced motion: the mark sits at the last station, the new order is there.
function Station({ i }) {
  if (i === 0)
    return (
      <span className="cw-sk os-station os-st-front" aria-hidden="true">
        <i className="d" />
        <span className="prod"><i className="img" /><span><i className="t" /><i /><i className="s" /><i className="xs" /><i className="buy" /></span></span>
      </span>
    );
  if (i === 1)
    return (
      <span className="cw-sk os-station os-st-orders" aria-hidden="true">
        <i className="t" />
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className={"o" + (k === 0 ? " new" : "")}><span><i className="s" /><i className="xs" /></span><i className="tag" /></span>
        ))}
      </span>
    );
  return (
    <span className="cw-sk os-station os-st-links" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 52 L50 16 M50 52 L18 84 M50 52 L82 84" /></svg>
      <i className="core" /><i className="n n1" /><i className="n n2" /><i className="n n3" />
    </span>
  );
}

export default function Journey() {
  const b = build;
  return (
    <section className="hub-sec band hub-screen os-build pat pat-grid">
      <div className="hub-wrap">
        <div className="hub-head center">
          <span className="eds-eyebrow">{b.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={b.title} /></h2>
          <p className="hub-lead">{b.lead}</p>
        </div>
        <div className="os-journey">
          <span className="os-token" aria-hidden="true" />
          <ol className="os-stations">
          {b.items.map((t, i) => (
            <li key={t.title}>
              <Station i={i} />
              <span className="cw-no">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="eds-h3">{t.title}</h3>
              <p className="eds-p">{t.text}</p>
              <span className="cw-chip">{t.ex}</span>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
