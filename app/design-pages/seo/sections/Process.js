import React, { useEffect, useRef, useState } from "react";
import Rich from "../rich";
import { process } from "../data";

// S6: timeline, 5 numbered dots (mustard step numbers). The line fills and the steps light up as you scroll.
export default function Process() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setP(1); return undefined; }
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = ref.current.getBoundingClientRect();
        const vh = window.innerHeight;
        // starts when the steps reach 80% of the screen, full when they reach 35%
        setP(Math.max(0, Math.min(1, (vh * 0.8 - r.top) / (vh * 0.45 + r.height * 0.4))));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); };
  }, []);
  const last = process.steps.length - 1;
  return (
    <section className="seo-sec band">
      <div className="seo-wrap">
        <div className="seo-head center">
          <span className="eds-eyebrow">{process.eyebrow}</span>
          <h2 className="eds-h2"><Rich text={process.title} /></h2>
          <p className="seo-lead">{process.lead}</p>
        </div>
        <ol ref={ref} className="seo-tl" style={{ "--p": p }}>
          {process.steps.map((s, i) => (
            <li key={s.title} className={p >= i / last - 0.02 ? "on" : ""}>
              <span className="seo-dot">{i + 1}</span>
              <h3 className="eds-h3">{s.title}</h3>
              <p className="eds-small">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
