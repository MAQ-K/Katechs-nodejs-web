import React, { useEffect, useRef, useState } from "react";
import Rich from "../rich";
import { cases } from "../data";

// S5: proof first. Before/after slider full width, then 3 cases leading with their numbers.
// The slider moves once by itself when it first comes into view, to show it can be dragged.
const HINT = [[0, 50], [0.35, 32], [0.75, 66], [1, 50]];

export default function Cases() {
  const [pos, setPos] = useState(50);
  const box = useRef(null);
  const touched = useRef(false);
  const ba = cases.beforeAfter;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        if (touched.current) return;
        const k = Math.min(1, (t - t0) / 1800);
        const i = HINT.findIndex(([at]) => at >= k);
        const [a0, v0] = HINT[Math.max(0, i - 1)];
        const [a1, v1] = HINT[i];
        const f = a1 === a0 ? 1 : (k - a0) / (a1 - a0);
        setPos(v0 + (v1 - v0) * (0.5 - Math.cos(Math.PI * f) / 2));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(box.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <section className="seo-sec">
      <div className="seo-wrap">
        <div className="seo-split">
          <div className="seo-head">
            <span className="eds-eyebrow">{cases.eyebrow}</span>
            <h2 className="eds-h2"><Rich text={cases.title} /></h2>
          </div>
          <p className="seo-lead">{cases.lead}</p>
        </div>

        <figure>
          <div className="seo-ba" ref={box}>
            <div className="seo-media before">{ba.before}</div>
            {/* RTL: "before" sits on the right, the "after" layer is revealed from the left */}
            <div className="seo-media after" style={{ clipPath: `inset(0 ${pos}% 0 0)` }}>{ba.after}</div>
            <span className="eds-tag soft tag-before">{ba.beforeLabel}</span>
            <span className="eds-tag cyan tag-after">{ba.afterLabel}</span>
            <input
              type="range"
              min="0"
              max="100"
              value={pos}
              onChange={(e) => { touched.current = true; setPos(Number(e.target.value)); }}
              onPointerDown={() => { touched.current = true; }}
              aria-label={ba.caption}
              style={{ direction: "rtl" }}
            />
            <span className="seo-ba-handle" style={{ left: `${100 - pos}%` }} />
          </div>
          <figcaption className="seo-caption eds-small" style={{ textAlign: "center" }}>{ba.caption}</figcaption>
        </figure>

        <div className="seo-cases">
          {cases.items.map((c) => (
            <article key={c.tag} className="seo-case">
              <div className="seo-met">
                {c.metrics.map(([v, l]) => (
                  <div key={l}><strong>{v}</strong><span>{l}</span></div>
                ))}
              </div>
              <span className="eds-tag soft">{c.tag}</span>
              <h3 className="eds-h3">{c.name}</h3>
              <p className="eds-small">{c.challenge}</p>
              <p className="eds-small">{c.done}</p>
              <div className="seo-media">{c.image}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
