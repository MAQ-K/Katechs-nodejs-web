import React, { useRef, useState } from "react";
import Link from "next/link";
import { useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";

// FORK of components/HpNew/Marketing.js for the homepage design copy.
// R17 (owner, 2026-12-07): R16's drawn results page was "really bad" → new idea, picked "3 steps as big numbers",
// background #030916. Typography-led, no drawing: title + text with the button on top; the 3 points as 3 wide
// columns with huge outlined mustard numbers 01 02 03 under a thin line that fills (and lights each dot) as you
// scroll; the quote at the bottom. Same copy as the original, word for word. Reduced motion: line shown full.
const COPY = {
  eyebrow: "التسويق الرقمي والسيو",
  heading: "تصدّر نتائج البحث، يوميًا وباستمرار",
  points: ["تحليل الكلمات المفتاحية", "تحسين السيو الفني", "تقارير أداء شهرية"],
  body: "تحليل الكلمات المفتاحية، تحسين السيو الفني، وتقارير أداء شهرية — كل ما يلزم لتصدر نتائج جوجل والبقاء هناك.",
  cta: { label: "تصفّح خدمات السيو", href: "/services/seo/" },
  quote: "مهمتنا نوصّلك لصدارة جوجل... بنتائج فعلية، مش كلام",
};

export default function Marketing() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const [fill, setFill] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "center 40%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.round(Math.min(1, Math.max(0, v)) * 100) / 100;
    setFill((f) => (f === next ? f : next));
  });
  const p = still ? 1 : fill;

  return (
    <div className="hpm" ref={ref}>
      <div className="hpm-in">
        <div className="hpm-head">
          <div>
            <span className="hpm-eyebrow">{COPY.eyebrow}</span>
            <h2>{COPY.heading}</h2>
            <p className="hpm-body">{COPY.body}</p>
            <Link href={COPY.cta.href} className="hpm-btn">{COPY.cta.label}</Link>
          </div>
          <Serp />
        </div>

        <ol className="hpm-steps" style={{ "--fill": p }}>
          {COPY.points.map((pt, i) => (
            <li key={pt} className={p >= i / 3 + 0.02 ? "on" : ""}>
              <span className="dot" aria-hidden="true" />
              <span className="hpm-row-top">
                <span className="num" aria-hidden="true">{"0" + (i + 1)}</span>
                <span className="hpm-ico" aria-hidden="true">{ICONS[i]}</span>
              </span>
              <h3>{pt}</h3>
            </li>
          ))}
        </ol>

        <blockquote className="hpm-quote"><p>{COPY.quote}</p></blockquote>
      </div>
      <style dangerouslySetInnerHTML={{ __html: HPM_CSS }} />
    </div>
  );
}

// R18 (owner: "add anything that makes you think it's SEO services"): a Google results card next to the title
// ("your" result at #1), and per step a drawing of what it is — keywords (magnifier over keyword chips),
// technical SEO (speed gauge, needle swings to fast), reports (bars + a rising line). Plain lines: no words, no data.
function Serp() {
  return (
    <div className="hpm-serp" aria-hidden="true">
      <div className="bar"><svg viewBox="0 0 24 24" className="mag"><circle cx="10" cy="10" r="6.5" /><path d="M15 15l5 5" /></svg><i className="q" /><i className="caret" /></div>
      <div className="res you"><b>1</b><span><i className="u" /><i className="t" /><i className="d" /></span></div>
      <div className="res"><b>2</b><span><i className="u" /><i className="t" /><i className="d" /></span></div>
      <div className="res"><b>3</b><span><i className="u" /><i className="t" /><i className="d" /></span></div>
    </div>
  );
}
const ICONS = [
  <svg viewBox="0 0 120 80" key="kw"><rect x="6" y="14" width="44" height="14" rx="7" /><rect x="56" y="14" width="58" height="14" rx="7" className="hi" /><rect x="6" y="36" width="64" height="14" rx="7" /><rect x="76" y="36" width="38" height="14" rx="7" /><circle cx="84" cy="50" r="15" className="lens" /><path d="M95 61l12 12" className="lens" /></svg>,
  <svg viewBox="0 0 120 80" key="tech"><path d="M18 66a42 42 0 0 1 84 0" /><path d="M18 66a42 42 0 0 1 84 0" className="arc" pathLength="100" /><g className="needle"><path d="M60 66L60 32" /><circle cx="60" cy="66" r="5" className="hub" /></g></svg>,
  <svg viewBox="0 0 120 80" key="rep"><rect x="10" y="50" width="14" height="20" rx="3" /><rect x="34" y="40" width="14" height="30" rx="3" /><rect x="58" y="30" width="14" height="40" rx="3" /><rect x="82" y="18" width="14" height="52" rx="3" className="hi" /><path d="M8 44L36 34L60 24L106 6" className="line" pathLength="100" /></svg>,
];

const HPM_CSS = `
.hpm { position: relative; background: #030916; color: #fff; min-height: calc(100vh - 118px); min-height: calc(100dvh - 118px);
  display: flex; align-items: center; padding: clamp(40px, 4.5vh, 64px) 0; overflow: hidden; font-family: "Cairo", system-ui, sans-serif; }
.hpm-in { width: min(1200px, calc(100% - 48px)); margin: 0 auto; }
.hpm-head { display: grid; grid-template-columns: 1.15fr .85fr; gap: clamp(40px, 6vw, 96px); align-items: center; }
.hpm-head .hpm-btn { margin-top: 22px; }
.hpm-serp { background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.1); border-radius: 18px; padding: 18px; display: grid; gap: 8px; }
.hpm-serp .bar { display: flex; align-items: center; gap: 10px; height: 46px; padding: 0 16px; border-radius: 999px; background: rgba(255,255,255,.07); margin-bottom: 6px; }
.hpm-serp .mag { width: 20px; height: 20px; fill: none; stroke: #1DD3F8; stroke-width: 2.2; stroke-linecap: round; }
.hpm-serp .q { width: 46%; height: 9px; border-radius: 5px; background: rgba(255,255,255,.35); }
.hpm-serp .caret { width: 2px; height: 20px; background: #1DD3F8; animation: hpmBlink 1s steps(2) infinite; }
.hpm-serp .res { display: grid; grid-template-columns: 26px 1fr; gap: 12px; align-items: center; padding: 10px 14px; border-radius: 12px; }
.hpm-serp .res b { font-size: 15px; font-weight: 700; color: rgba(255,255,255,.3); text-align: center; }
.hpm-serp .res span { display: grid; gap: 7px; }
.hpm-serp .res i { display: block; height: 7px; border-radius: 4px; background: rgba(255,255,255,.12); }
.hpm-serp .res .u { width: 30%; height: 6px; } .hpm-serp .res .t { width: 68%; height: 10px; background: rgba(255,255,255,.22); } .hpm-serp .res .d { width: 90%; }
.hpm-serp .res.you { background: rgba(29,211,248,.08); box-shadow: inset 0 0 0 1.5px #1DD3F8; }
.hpm-serp .res.you b { color: #1DD3F8; }
.hpm-serp .res.you .u { background: #E0A82E; } .hpm-serp .res.you .t { background: #fff; } .hpm-serp .res.you .d { background: rgba(29,211,248,.45); }
@keyframes hpmBlink { to { opacity: 0; } }

/* step drawings: dim until the scroll line reaches the step, then they light and move */
.hpm-row-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.hpm-ico svg { width: clamp(96px, 9vw, 132px); height: auto; fill: none; stroke: rgba(255,255,255,.25); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; transition: stroke .4s ease; }
.hpm-steps li.on .hpm-ico svg { stroke: rgba(255,255,255,.6); }
.hpm-ico .hi { transition: fill .4s ease, stroke .4s ease; }
.hpm-steps li.on .hpm-ico .hi { stroke: #1DD3F8; fill: rgba(29,211,248,.18); }
.hpm-ico .lens { transition: transform .8s cubic-bezier(.22,1,.36,1), stroke .4s ease; transform: translate(-60px, 0); }
.hpm-steps li.on .hpm-ico .lens { stroke: #1DD3F8; transform: none; }
.hpm-ico .arc { stroke: #1DD3F8; stroke-dasharray: 100; stroke-dashoffset: 100; transition: stroke-dashoffset 1s cubic-bezier(.22,1,.36,1); }
.hpm-steps li.on .hpm-ico .arc { stroke-dashoffset: 0; }
.hpm-ico .needle { transform-origin: 60px 66px; transform: rotate(-70deg); transition: transform 1s cubic-bezier(.34,1.4,.5,1); }
.hpm-steps li.on .hpm-ico .needle { transform: rotate(62deg); stroke: #E0A82E; }
.hpm-ico .hub { fill: #030916; }
.hpm-ico .line { stroke: #E0A82E; stroke-width: 2.5; stroke-dasharray: 100; stroke-dashoffset: 100; transition: stroke-dashoffset 1.1s ease .15s; }
.hpm-steps li.on .hpm-ico .line { stroke-dashoffset: 0; }
.hpm-eyebrow { display: block; font-size: 14px; font-weight: 700; color: #1DD3F8; margin-bottom: 14px; }
.hpm h2 mark, .hpm h2 .hpo-mark { background: none !important; color: #E0A82E !important; padding: 0 !important; box-shadow: none !important; }
.hpm h2 { color: #fff !important; font-size: clamp(30px, 3.2vw, 44px) !important; font-weight: 700 !important; line-height: 1.3 !important; margin: 0 0 14px !important; }
.hpm-body { color: rgba(255,255,255,.66); font-size: 17px; line-height: 1.9; margin: 0; max-width: 600px; }
.hpm-btn { flex: none; display: inline-flex; align-items: center; height: 52px; padding: 0 30px; border-radius: 12px; background: #1DD3F8; color: #030916 !important;
  font-weight: 700; font-size: 16px; text-decoration: none; transition: transform .2s ease, background .2s ease; }
.hpm-btn:hover { background: #4fe0fb; transform: translateY(-2px); }
.hpm-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

/* the line: a faint track + a cyan fill that grows from the right (RTL start) with the scroll */
.hpm-steps { position: relative; list-style: none; padding: 0; margin: clamp(32px, 4.5vh, 56px) 0 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
.hpm-steps::before, .hpm-steps::after { content: ""; position: absolute; top: 6px; right: 0; left: 0; height: 1px; background: rgba(255,255,255,.14); }
.hpm-steps::after { background: #1DD3F8; transform-origin: right; transform: scaleX(var(--fill)); height: 2px; top: 5.5px; }
.hpm-steps li { position: relative; padding-top: 30px; }
.hpm-steps .dot { position: absolute; top: 0; right: 0; width: 13px; height: 13px; border-radius: 50%; background: #030916; box-shadow: inset 0 0 0 2px rgba(255,255,255,.3); z-index: 1; transition: background .3s ease, box-shadow .3s ease; }
.hpm-steps li.on .dot { background: #1DD3F8; box-shadow: 0 0 0 5px rgba(29,211,248,.15); }
.hpm-steps .num { display: block; font-size: clamp(72px, 11vh, 108px); font-weight: 800; line-height: .9; letter-spacing: -2px; direction: ltr; text-align: right;
  color: transparent; -webkit-text-stroke: 1.5px rgba(224,168,46,.35); transition: -webkit-text-stroke-color .4s ease, color .4s ease; }
.hpm-steps li.on .num { -webkit-text-stroke-color: #E0A82E; }
.hpm-steps h3 { margin: 18px 0 0 !important; color: #fff !important; font-size: clamp(19px, 1.6vw, 22px) !important; font-weight: 700 !important; line-height: 1.5 !important; }

.hpm-quote { margin: clamp(24px, 3.5vh, 44px) 0 0; padding: 18px 0 0; border: 0; border-top: 1px solid rgba(255,255,255,.1); }
.hpm-quote p { margin: 0; font-size: clamp(18px, 1.7vw, 22px); font-weight: 700; line-height: 1.6; color: rgba(255,255,255,.9); }
.hpm-quote p::before { content: "\\201D"; color: #E0A82E; font: 800 48px/0 Georgia, serif; vertical-align: -16px; margin-inline-end: 12px; }

@media (prefers-reduced-motion: reduce) { .hpm-btn, .hpm-steps .dot, .hpm-steps .num, .hpm-ico *, .hpm-ico svg { transition: none !important; } .hpm-serp .caret { animation: none; } }
@media (max-width: 991px) {
  .hpm { min-height: 0; padding: 64px 0; }
  .hpm-head { grid-template-columns: 1fr; gap: 32px; }
  .hpm-ico svg { width: 88px; }
  .hpm-steps { grid-template-columns: 1fr; gap: 0; margin-top: 44px; }
  .hpm-steps::before, .hpm-steps::after { top: 0; bottom: 0; right: 6px; left: auto; width: 1px; height: auto; }
  .hpm-steps::after { width: 2px; right: 5.5px; transform-origin: top; transform: scaleY(var(--fill)); }
  .hpm-steps li { padding: 0 40px 32px 0; }
  .hpm-steps .num { font-size: 72px; }
  .hpm-steps h3 { margin-top: 8px !important; }
}
`;
