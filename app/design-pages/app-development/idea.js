// "From idea to store" (owner asked for a creative first section, 2026-12-21; Pick-your-app and the platforms
// phones were rejected). The visitor types an app name; one phone plays the 4 steps with that name: a sketch,
// the grey design, the working app, then its store listing. Step titles/texts are the page's own process data,
// so this replaces the separate steps section. NEW UI TEXT (needs owner approval): the field label, the
// placeholder name, "تثبيت".
import React, { useEffect, useRef, useState } from "react";

const UI = { label: "اكتب اسم تطبيقك", fallback: "تطبيقك", install: "تثبيت", stores: "Google Play · App Store" };
const STEP_MS = 3200;

function Screen({ step, name }) {
  const first = name.trim().charAt(0) || UI.fallback.charAt(0);
  if (step === 0) return (
    <span className="id-scr id-sketch">
      <b className="id-hand">{name || UI.fallback}</b>
      <i className="w60" /><i className="box" /><i className="w80" /><i className="w40" />
      <span className="row"><i /><i /></span>
    </span>
  );
  if (step === 1) return (
    <span className="id-scr id-wire">
      <span className="bar"><i className="w40" /></span>
      <i className="hero" />
      <span className="grid"><i /><i /><i /><i /></span>
      <i className="btn" />
    </span>
  );
  if (step === 2) return (
    <span className="id-scr id-app">
      <span className="bar"><b>{name || UI.fallback}</b><i /></span>
      <span className="hero"><i /><i className="s" /></span>
      <span className="grid"><i className="a" /><i className="b" /><i className="c" /><i className="d" /></span>
      <span className="btn" />
    </span>
  );
  return (
    <span className="id-scr id-store">
      <span className="top">
        <span className="icon">{first}</span>
        <span className="meta"><b>{name || UI.fallback}</b><small>{UI.stores}</small></span>
      </span>
      <span className="install">{UI.install}</span>
      <span className="shots"><i /><i /><i /></span>
    </span>
  );
}

export function Idea({ d }) {
  const [name, setName] = useState("");
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef(null);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setTimeout(() => setStep((s) => (s + 1) % d.steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [step, auto, d.steps.length]);

  const choose = (i) => { setAuto(false); setStep(i); };
  return (
    <section ref={ref} className="hub-sec id-sec">
      <div className="hub-wrap id-grid">
        <div className="id-copy">
          <span className="eds-eyebrow">{d.eyebrow}</span>
          <h2 className="eds-h2">{d.title}</h2>
          <p className="hub-lead">{d.lead}</p>
          <label className="id-field">
            <span>{UI.label}</span>
            <input className="eds-input" value={name} maxLength={18} placeholder={UI.fallback}
              onChange={(e) => { setName(e.target.value); }} />
          </label>
          <ol className="id-steps">
            {d.steps.map((s, i) => (
              <li key={s.title} className={i === step ? "on" : ""}>
                <button type="button" onClick={() => choose(i)} aria-pressed={i === step}>
                  <em>{i + 1}</em>
                  <span><strong>{s.title}</strong><small>{s.text}</small></span>
                </button>
                {i === step && auto && <i className="id-prog" style={{ animationDuration: STEP_MS + "ms" }} />}
              </li>
            ))}
          </ol>
        </div>
        <div className="id-stage" aria-hidden="true">
          <span className="id-phone"><i className="id-isl" /><Screen key={step} step={step} name={name} /></span>
        </div>
      </div>
    </section>
  );
}

const NAVY = "#0A1F44";
const CYAN = "#1DD3F8";
const MUST = "#E0A82E";
export const IDEA_CSS = `
.ad .id-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; align-items: center; }
.ad .id-copy .eds-h2 { margin-top: 8px; }
.ad .id-field { display: grid; gap: 8px; margin: 24px 0 8px; max-width: 360px; }
.ad .id-field span { font-size: 14px; font-weight: 700; color: rgba(10,31,68,.6); }
.ad .id-field .eds-input { background: #fff; }
.ad .id-steps { list-style: none; margin: 16px 0 0; padding: 0; display: grid; gap: 4px; }
.ad .id-steps li { position: relative; border-radius: 12px; overflow: hidden; transition: background .3s; }
.ad .id-steps li.on { background: #FFFFFF; }
.ad .id-steps button { all: unset; box-sizing: border-box; width: 100%; cursor: pointer; display: grid; grid-template-columns: 36px 1fr; gap: 14px;
  align-items: start; padding: 14px 16px; }
.ad .id-steps button:focus-visible { outline: 2px solid ${CYAN}; outline-offset: -2px; border-radius: 12px; }
.ad .id-steps em { font-style: normal; font-weight: 700; font-size: 15px; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
  background: rgba(10,31,68,.07); color: ${NAVY}; transition: background .3s, color .3s; }
.ad .id-steps li.on em { background: ${NAVY}; color: #fff; }
.ad .id-steps strong { display: block; font-size: 17px; color: ${NAVY}; line-height: 36px; }
.ad .id-steps small { display: block; font-size: 15px; line-height: 1.7; color: rgba(10,31,68,.7); max-height: 0; overflow: hidden; opacity: 0;
  transition: max-height .4s ease, opacity .3s; }
.ad .id-steps li.on small { max-height: 80px; opacity: 1; }
.ad .id-prog { position: absolute; bottom: 0; right: 0; height: 2px; width: 100%; background: ${CYAN}; transform-origin: right; animation: idProg linear forwards; }
@keyframes idProg { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* stage + phone */
.ad .id-stage { height: 580px; border-radius: 12px; background: ${NAVY}; display: grid; place-items: center; overflow: hidden; }
.ad .id-phone { position: relative; width: 252px; height: 516px; border-radius: 40px; padding: 10px; background: #16284a; box-shadow: 0 0 0 2px rgba(255,255,255,.12); }
.ad .id-isl { position: absolute; z-index: 2; top: 20px; left: 50%; width: 70px; height: 20px; margin-left: -35px; border-radius: 12px; background: #0b1220; }
.ad .id-scr { position: relative; display: flex; flex-direction: column; gap: 12px; height: 100%; border-radius: 31px; overflow: hidden; padding: 52px 18px 20px;
  box-sizing: border-box; background: #fff; animation: idIn .5s cubic-bezier(.22,1,.36,1); }
@keyframes idIn { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: none; } }
.ad .id-scr i { display: block; border-radius: 6px; }
.ad .id-scr .w40 { width: 40%; } .ad .id-scr .w60 { width: 60%; } .ad .id-scr .w80 { width: 80%; }

/* 1 sketch: dashed pencil lines on paper */
.ad .id-sketch { background: #FBFAF6; }
.ad .id-sketch i { height: 14px; border: 1.5px dashed rgba(10,31,68,.45); border-radius: 4px; }
.ad .id-sketch i.box { height: 140px; }
.ad .id-sketch .row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.ad .id-sketch .row i { height: 70px; }
.ad .id-hand { font-size: 22px; font-weight: 700; color: rgba(10,31,68,.75); transform: rotate(-2deg); align-self: flex-start; border-bottom: 1.5px dashed rgba(10,31,68,.4); }

/* 2 design: grey wireframe */
.ad .id-wire { background: #F3F4F6; }
.ad .id-wire .bar { display: flex; justify-content: flex-start; }
.ad .id-wire .bar i { height: 14px; background: #D5D9E0; }
.ad .id-wire i.hero { height: 130px; background: #DDE1E7; }
.ad .id-wire .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.ad .id-wire .grid i { height: 92px; background: #E4E7EC; }
.ad .id-wire i.btn { height: 40px; margin-top: auto; background: #CBD0D8; border-radius: 10px; }

/* 3 working app: colour */
.ad .id-app .bar { display: flex; justify-content: space-between; align-items: center; }
.ad .id-app .bar b { font-size: 17px; color: ${NAVY}; max-width: 75%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ad .id-app .bar i { width: 28px; height: 28px; border-radius: 50%; background: #E6ECF4; }
.ad .id-app .hero { height: 130px; border-radius: 12px; background: ${NAVY}; display: flex; flex-direction: column; justify-content: flex-end; gap: 8px; padding: 16px; box-sizing: border-box; }
.ad .id-app .hero i { height: 10px; width: 60%; background: rgba(255,255,255,.85); }
.ad .id-app .hero i.s { width: 35%; background: ${CYAN}; }
.ad .id-app .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.ad .id-app .grid i { height: 92px; border-radius: 12px; background: #F1F4F8; position: relative; }
.ad .id-app .grid i::after { content: ""; position: absolute; top: 22px; left: 50%; width: 34px; height: 34px; margin-left: -17px; border-radius: 10px; }
.ad .id-app .grid .a::after { background: ${CYAN}; } .ad .id-app .grid .b::after { background: ${MUST}; }
.ad .id-app .grid .c::after { background: ${NAVY}; } .ad .id-app .grid .d::after { background: #8FA3BF; }
.ad .id-app .btn { height: 42px; margin-top: auto; border-radius: 10px; background: ${CYAN}; }

/* 4 on the store */
.ad .id-store .top { display: flex; gap: 14px; align-items: center; margin-top: 8px; }
.ad .id-store .icon { flex: none; width: 64px; height: 64px; border-radius: 16px; background: ${NAVY}; color: #fff; display: grid; place-items: center;
  font-size: 28px; font-weight: 700; box-shadow: inset 0 -6px 0 ${CYAN}; }
.ad .id-store .meta { display: grid; gap: 4px; min-width: 0; }
.ad .id-store .meta b { font-size: 18px; color: ${NAVY}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ad .id-store .meta small { font-size: 11px; color: rgba(10,31,68,.55); direction: ltr; text-align: right; }
.ad .id-store .install { display: grid; place-items: center; height: 40px; border-radius: 10px; background: ${CYAN}; color: ${NAVY}; font-weight: 700; font-size: 15px; }
.ad .id-store .shots { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; flex: 1; }
.ad .id-store .shots i { border-radius: 10px; background: linear-gradient(180deg, ${NAVY} 0 30%, #F1F4F8 30%); }

@media (max-width: 991px) {
  .ad .id-grid { grid-template-columns: 1fr; gap: 32px; }
  .ad .id-stage { height: 480px; order: -1; }
  .ad .id-phone { transform: scale(.84); }
}
@media (prefers-reduced-motion: reduce) {
  .ad .id-scr, .ad .id-prog { animation: none; }
  .ad .id-steps small { transition: none; }
}
`;
