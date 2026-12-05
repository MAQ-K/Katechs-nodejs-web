import React, { useState } from "react";
import Rich from "../rich";
import { services } from "../data";

// S4: selector. All 8 services stay in the HTML (Google reads them all); the list only picks which one shows.
// Phones: no list, every service is its own tile (styles.js).
const pad = (i) => String(i + 1).padStart(2, "0");

export default function Services() {
  const [on, setOn] = useState(0);
  const onKey = (e) => {
    const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (on + d + services.items.length) % services.items.length;
    setOn(n);
    document.getElementById(`seo-svc-tab-${n}`)?.focus();
  };
  return (
    <section className="seo-sec seo-screen band">
      <div className="seo-wrap">
        <div className="seo-head">
          <span className="eds-eyebrow">{services.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={services.title} /></h2>
          <p className="seo-lead">{services.lead}</p>
        </div>
        <div className="seo-svc">
          <div className="seo-svc-list" role="tablist" aria-orientation="vertical" onKeyDown={onKey}>
            {services.items.map((s, i) => (
              <button
                key={s.title}
                id={`seo-svc-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={on === i}
                aria-controls={`seo-svc-${i}`}
                tabIndex={on === i ? 0 : -1}
                className="seo-svc-tab"
                onClick={() => setOn(i)}
              >
                <span className="seo-n">{pad(i)}</span>
                {s.short}
              </button>
            ))}
          </div>
          <div className="seo-svc-panel eds-tile">
            {services.items.map((s, i) => (
              <article
                key={s.title}
                id={`seo-svc-${i}`}
                role="tabpanel"
                aria-labelledby={`seo-svc-tab-${i}`}
                className={on === i ? "seo-svc-item" : "seo-svc-item off"}
              >
                <div className="seo-svc-big" aria-hidden="true">{pad(i)}</div>
                <h3>{s.title}</h3>
                <p className="eds-p">{s.text}</p>
                <p className="seo-fit">{s.fit}</p>
              </article>
            ))}
            <p className="seo-svc-note eds-p"><Rich text={services.note} /></p>
          </div>
        </div>
      </div>
    </section>
  );
}
