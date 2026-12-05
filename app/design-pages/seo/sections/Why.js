import React from "react";
import Rich from "../rich";
import Video from "./Video";
import { why } from "../data";

// S7: the 6 reasons beside the customer's video + quote (our claims next to their proof).
export default function Why() {
  const t = why.testimonial;
  return (
    <section className="seo-sec seo-screen">
      <div className="seo-wrap">
        <div className="seo-head" style={{ marginBottom: 52 }}>
          <span className="eds-eyebrow">{why.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={why.title} /></h2>
          <p className="seo-lead">{why.lead}</p>
        </div>
        <div className="seo-split top seo-cols-why">
          <div className="seo-list2">
            {why.items.map((w) => (
              <div key={w.title}>
                <h3 className="eds-h3">{w.title}</h3>
                <p className="eds-p"><Rich text={w.text} /></p>
              </div>
            ))}
          </div>
          <div className="eds-tile seo-testi">
            <Video video={t.video} />
            <figure>
              <blockquote>{t.quote}</blockquote>
              <figcaption style={{ marginTop: 16 }}>
                <span className="eds-avatar" aria-hidden="true" />
                <span>
                  <b style={{ color: "var(--eds-heading)" }}>{t.name}</b>
                  <span className="eds-small">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
