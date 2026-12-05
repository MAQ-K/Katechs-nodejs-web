import React, { useState } from "react";
import Rich from "../rich";
import { geo } from "../data";

// S9: text + numbered points beside the 2 overlapping screenshots (click the back one to bring it forward);
// the closing line under both.
export default function Geo() {
  const [front, setFront] = useState(1);
  return (
    <section className="seo-geo seo-sec seo-screen">
      <div className="seo-wrap">
        <div className="seo-split top">
          <div>
            <div className="seo-head">
              <span className="eds-eyebrow">{geo.eyebrow}</span>
              <h2 className="eds-h2"><Rich text={geo.title} /></h2>
              <p className="seo-lead">{geo.lead}</p>
            </div>
            <ol className="seo-pts">
              {geo.items.map((g) => (
                <li key={g.title}>
                  <b>{g.title}</b>
                  <span className="eds-small">{g.text}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="seo-stack">
            {geo.shots.map((s, i) => (
              <button
                key={s}
                type="button"
                className={`seo-media ${i ? "b" : "a"}${front === i ? " front" : ""}`}
                aria-pressed={front === i}
                onClick={() => setFront(i)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <p className="seo-bridge">{geo.bridge}</p>
      </div>
    </section>
  );
}
