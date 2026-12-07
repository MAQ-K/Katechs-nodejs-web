import React from "react";
import { Sketch } from "../custom-website/sections/Draw";

// Drawn stand-ins for the app, marketing and hosting pages (no icons, no fake numbers; aria-hidden). Each animates
// once when it scrolls into view (useReveal adds seo-rv then seo-in); reduced motion shows the end state.

export const Step = ({ kind }) => <Sketch kind={kind} className="cw-step-draw" />;

// a 4-bar chart on a small card (competitor study)
export const StepBars = () => <span className="cw-sk cw-step-draw kit-stepbars"><i className="d s" /><span><b /><b /><b /><b /></span></span>;

// hosting · why: a page stuck loading (the bar crawls, the page stays faded, a spinner turns)
export const SlowBrowser = () => (
  <span className="cw-sk kit-browser" aria-hidden="true">
    <span className="dots"><i /><i /><i /></span>
    <span className="load"><b /></span>
    <span className="spin" />
    <span className="fade"><i className="d s" /><i className="b" /><span className="cw-row"><i /><i /><i /></span><i /><i className="s" /></span>
  </span>
);

// hosting · plans
export const Accounts = () => <span className="kit-accts">{Array.from({ length: 25 }, (_, i) => <i key={i} />)}</span>;
export const Server = ({ cls = "" }) => <span className={"kit-srv " + cls}><i /><i /><i /><i /></span>;

// hosting · transfer: old server → ours, the site stays lit the whole time
export const Move = () => (
  <div className="kit-move" aria-hidden="true">
    <Server cls="old" />
    <span className="lane"><span className="tok" /></span>
    <Server />
    <span className="site"><i /><s /></span>
  </div>
);

// hosting · how to choose: a checklist that ticks itself
export const Checklist = ({ n }) => (
  <span className="cw-sk kit-check" aria-hidden="true">
    {Array.from({ length: n }, (_, i) => <span key={i} className="ck" style={{ "--d": i * 0.25 + "s" }}><b /><i /></span>)}
  </span>
);

// marketing · benefits: reach → visits → messages → orders
export const Funnel = () => <span className="kit-funnel" aria-hidden="true"><i /><i /><i /><i /></span>;

// marketing · social: one post, comments, our reply drops in
export const SocialPhone = () => (
  <span className="cw-sk kit-phone kit-social" aria-hidden="true">
    <span className="top"><i className="av" /><i className="s" /></span>
    <i className="b post" />
    <i /><i className="s" />
    <span className="cm"><i className="av" /><i /></span>
    <span className="cm"><i className="av" /><i className="s" /></span>
    <span className="cm reply"><i className="av" /><i /></span>
  </span>
);

// marketing · reports: spend per channel, cost per lead falling, next month's plan
export const Report = () => (
  <span className="cw-sk kit-report" aria-hidden="true">
    <i className="d s" />
    <span className="bars"><b /><b /><b /><b /></span>
    <svg viewBox="0 0 200 46" preserveAspectRatio="none"><polyline points="0,8 50,14 100,22 150,30 200,38" /></svg>
    <i className="next" />
  </span>
);

// marketing · plans: how many channels it covers
export const Channels = ({ on, total = 4, doc }) => (
  <span className="kit-chan">{Array.from({ length: total }, (_, i) => <i key={i} className={i < on ? "on" : ""} />)}{doc && <Sketch kind="brief" className="doc" />}</span>
);

// app · phones
export const Phone = ({ dashed, cls = "" }) => (
  <span className={"cw-sk kit-phone" + (dashed ? " dashed" : "") + " " + cls}>
    <i className="d" /><i className="b" /><span className="cw-row"><i /><i /><i /></span><i /><i className="s" />
  </span>
);
// app · custom vs template: a real handset (metal rim, side buttons, island). No screen = a bare grey template.
export const RealPhone = ({ screen }) => (
  <span className="kit-real">
    <span className="scr">
      {screen ? <img src={screen} alt="" /> : <span className="tpl"><i /><i className="b" /><span><i /><i /></span><i /><i /><i className="c" /></span>}
    </span>
    <span className="isl" />
  </span>
);
// app · what we do: the designed screen wipes down over the dashed wireframe
export const Morph = () => (
  <span className="kit-morph" aria-hidden="true">
    <Phone dashed cls="under" />
    <Phone cls="over" />
  </span>
);
// app · cost: 4 factors add up to your quote
export const Sum = () => (
  <div className="kit-sum" aria-hidden="true"><i /><em>+</em><i /><em>+</em><i /><em>+</em><i /><em>=</em><i className="res" /></div>
);
export const Apps = ({ two, dash }) => (
  <span className="kit-apps"><Phone />{two && <Phone />}{dash && <Sketch kind="brief" className="dash" />}</span>
);
