import React from "react";
import Link from "next/link";
import AppOrbit from "../AppDev/AppOrbit";
import { appServices } from "../../data/home-new/data";

// App services — talk on the left, the 3D phone orbit on the right.
//
// ---- the stage is the APP DEV PAGE'S orbit, not a copy of it ----
// "i want the right 3d shit to be the same as the one on the app dev page"
// (user, 2026-09-04). So this imports components/AppDev/AppOrbit.js itself —
// the same component /services/app-development renders — rather than
// reimplementing it. Same ring, same scroll-linked rotation, same drag with
// inertia, and it cannot drift from the app dev page because there is only one
// of it. The design (Homepage.dc.html) inlines its own copy of that orbit;
// this keeps the shared component, which renders the same thing and honours
// the 2026-09-04 instruction. The stage chrome around it — 520px height, the
// 330px glow ring, the .92 scale — is taken from the design.
//
// AppOrbit also takes an optional `screenImage` (user, 2026-09-08 — "each
// mobile screen have an image on it as a design"); app-mockup-phone.png is the
// only real KATECHS app screenshot in the repo. /services/app-development
// passes no prop and is unaffected — see the header comment in AppOrbit.js.
//
// ---- DESIGN SYSTEM PASS (2026-09-23, user) ----
// Matches Homepage.dc.html. The one big change: the three.js aurora is GONE.
// The band's backdrop is now the design's pure-CSS streak field — 21 tilted
// light trails over a #000306 ground, a drifting two-tone haze and a centre
// vignette. That deletes a dynamic ~600KB three.js chunk from this page's
// payload and needs no WebGL at all. components/HpNew/ShaderBackground.js is
// left in the repo but nothing imports it any more.
//
// ---- two deliberate exceptions to the components/HpNew/ contract ----
// 1. It imports from components/AppDev/. Reusing the real component is the whole
//    point of the request; a copy would be a second thing to keep in step.
// 2. AppOrbit is styled entirely from styles/style.scss, and every one of its
//    rules is NESTED INSIDE `.app-platforms` — so the wrapper below must carry
//    that class or the orbit renders unstyled. `.app-platforms` is also a
//    section-level rule (styles/style.scss:7859) carrying a navy background and
//    100px of vertical padding, which is section chrome we do not want here;
//    `.hp-app-orbit-host` neutralises those. Two classes beat one, so no
//    !important is needed.
// This is the same kind of exception as `.default-btn` in HeroNav.js. Both are
// listed in components/HpNew/README.md.

// The design's 21 streaks, verbatim. A table rather than 21 hand-written divs —
// same DOM, one place to tune. Order matters only in that it is the design's.
// [inlineStart, width, height, opacity, colour, glow, duration, delay]
const STREAKS = [
  ["-4%", "2px", "26%", 0.9, "#1dd3f8", "15px", "7s", "0s"],
  ["2%", "1.5px", "33%", 0.9, "#7c5cff", "15px", "8s", "1.13s"],
  ["6%", "1.5px", "40%", 0.9, "#3b82f6", "15px", "9s", "2.26s"],
  ["9%", "2px", "47%", 0.9, "#a855f7", "15px", "10s", "3.39s"],
  ["12%", "1.5px", "54%", 0.9, "#22d3ee", "15px", "11s", "4.52s"],
  ["16%", "1.5px", "26%", 0.9, "#6366f1", "15px", "12s", "5.65s"],
  ["20%", "2px", "33%", 0.9, "#1dd3f8", "15px", "7s", "6.78s"],
  ["26%", "1.5px", "40%", 0.9, "#7c5cff", "15px", "8s", "7.91s"],
  ["33%", "1px", "24%", 0.25, "#3b82f6", "6px", "13s", "0.04s"],
  ["41%", "1px", "16%", 0.25, "#a855f7", "6px", "14s", "1.17s"],
  ["50%", "1px", "20%", 0.25, "#22d3ee", "6px", "15s", "2.3s"],
  ["58%", "1px", "24%", 0.25, "#6366f1", "6px", "16s", "3.43s"],
  ["66%", "1px", "16%", 0.25, "#1dd3f8", "6px", "13s", "4.56s"],
  ["73%", "1.5px", "47%", 0.9, "#7c5cff", "15px", "8s", "5.69s"],
  ["78%", "1.5px", "54%", 0.9, "#3b82f6", "15px", "9s", "6.82s"],
  ["83%", "2px", "26%", 0.9, "#a855f7", "15px", "10s", "7.95s"],
  ["87%", "1.5px", "33%", 0.9, "#22d3ee", "15px", "11s", "0.08s"],
  ["91%", "1.5px", "40%", 0.9, "#6366f1", "15px", "12s", "1.21s"],
  ["95%", "2px", "47%", 0.9, "#1dd3f8", "15px", "7s", "2.34s"],
  ["99%", "1.5px", "54%", 0.9, "#7c5cff", "15px", "8s", "3.47s"],
  ["103%", "1.5px", "26%", 0.9, "#3b82f6", "15px", "9s", "4.6s"],
];

// `features` — optional. When given (the app dev page's Platforms section,
// user 2026-09-28: "mobile object on the middle, talk on the right, features
// on the left"), the section becomes three columns. The homepage passes
// nothing and keeps its two-column layout.
//
// `phonesFirst` (homepage, user 2026-09-28): phones on the RIGHT and closer
// together, talk in the middle, features on the left.
// `fade` = { top, bottom } — the neighbouring sections' colours; the band fades
// in from / out to them instead of cutting hard to navy ("break the contrast").
// When `features` are given the bullet list moves into them, so the text
// column no longer repeats it.
const AppServices = ({ content = appServices, features, phonesFirst = false, fade, screens }) => {
  const points = features ? [] : content.points || [];
  const cls = ["hp-app", features && "is-three", phonesFirst && "is-phones-first"]
    .filter(Boolean)
    .join(" ");
  return (
    <div
      className={cls}
      style={
        fade
          ? { "--hp-app-fade-top": fade.top, "--hp-app-fade-bottom": fade.bottom }
          : undefined
      }
    >
      {fade && <span className="hp-app-fade is-top" aria-hidden="true" />}
      {fade && <span className="hp-app-fade is-bottom" aria-hidden="true" />}
      <div className="hp-app-bg" aria-hidden="true">
        {STREAKS.map(([start, w, h, op, colour, glow, dur, delay], i) => (
          <div
            key={i}
            className="hp-app-streak"
            style={{ insetInlineStart: start, width: w }}
          >
            <span
              style={{
                height: h,
                opacity: op,
                background:
                  "linear-gradient(to bottom," +
                  colour +
                  "00 0%," +
                  colour +
                  "00 28%," +
                  colour +
                  " 92%,#ffffff 100%)",
                boxShadow: "0 0 " + glow + " " + colour,
                animationDuration: dur,
                animationDelay: delay,
              }}
            />
          </div>
        ))}
        <div className="hp-app-haze" />
        <div className="hp-app-vignette" />
      </div>

      <div className="hp-app-inner">
        <div className="hp-app-text">
          <span className="hp-app-eyebrow">{content.eyebrow}</span>
          <h2>{content.heading}</h2>
          <p>{content.body}</p>

          {points.length > 0 && (
          <ul className="hp-app-list">
            {points.map((point) => (
              <li key={point}>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          )}

          <div className="hp-app-cta">
            <Link href={content.cta.href} className="hp-app-btn">
              {content.cta.label}
            </Link>
            {content.secondary && (
              <Link href={content.secondary.href} className="hp-app-btn is-ghost">
                {content.secondary.label}
              </Link>
            )}
          </div>
        </div>

        {/* app-platforms is required — see the note above. */}
        <div className="hp-app-stage">
          <span className="hp-app-ring" aria-hidden="true" />
          <div className="app-platforms hp-app-orbit-host">
            <AppOrbit
              screenImage={screens || {
                // Labels are hidden on the homepage; keys only pick the slot.
                "متجر إلكتروني": "/images/homepage/app-reports.jpeg",
                "حجز مواعيد": "/images/homepage/app-booking.jpeg",
                "لوحة تحكم": "/images/homepage/app-dashboard.jpeg",
                "تواصل ودعم": "/images/homepage/app-chat.jpeg",
                "محفظة ودفع": "/images/homepage/app-wallet.jpeg",
                // Only five real screens for six phones — this one repeats
                // the wallet (never adjacent to it on the ring).
                "توصيل وتتبّع": "/images/homepage/app-wallet.jpeg",
              }}
              radius={phonesFirst ? 150 : features ? 190 : 235}
            />
          </div>
        </div>

        {features && (
          <ul className="hp-app-features">
            {features.map((item) => (
              <li key={item.title}>
                <i className={item.icon} aria-hidden="true"></i>
                <div>
                  <h3>{item.title}</h3>
                  {item.meta && <span>{item.meta}</span>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <style jsx>{`
        .hp-app {
          position: relative;
          width: 100%;
          padding-block: clamp(24px, 3vw, 48px);
          background: #040d20;
          overflow: hidden;
          isolation: isolate;
          font-family: "Cairo", system-ui, sans-serif;
        }
        .hp-app-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: #000306;
          overflow: hidden;
        }
        .hp-app-streak {
          position: absolute;
          inset-block-start: -55%;
          height: 210%;
          transform: rotate(34deg);
          transform-origin: 50% 50%;
          overflow: visible;
        }
        .hp-app-streak span {
          position: absolute;
          inset-inline: 0;
          inset-block-start: 0;
          border-radius: 999px;
          animation-name: appStreak;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .hp-app-haze {
          position: absolute;
          inset: 0;
          background: radial-gradient(
              70% 60% at 2% 20%,
              rgba(29, 211, 248, 0.2),
              transparent 65%
            ),
            radial-gradient(
              70% 60% at 98% 80%,
              rgba(124, 92, 255, 0.22),
              transparent 65%
            );
          animation: appHaze 12s ease-in-out infinite;
        }
        .hp-app-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            55% 45% at 50% 50%,
            rgba(0, 3, 6, 0.85),
            rgba(0, 3, 6, 0.35) 60%,
            transparent 100%
          );
        }
        .hp-app-inner {
          position: relative;
          z-index: 1;
          width: min(1320px, calc(100% - 48px));
          margin-inline: auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr));
          align-items: center;
          gap: clamp(32px, 5vw, 72px);
        }
        /* Page is RTL, so the first grid item lands on the right. The stage
           takes order 1 and the copy order 2 — phone right, talk left. */
        .hp-app-stage {
          order: 1;
          position: relative;
          /* Tall enough for the near phone after perspective magnifies it —
             at 520 it ran past the section and .hp-app's overflow cut it.
             perspective-origin sits at 50% so the magnification spreads up
             AND down instead of shoving the near phone off the bottom. */
          height: min(600px, 78vh);
        }
        .hp-app-text {
          order: 2;
        }
        .hp-app-ring {
          position: absolute;
          inset-block-start: 50%;
          inset-inline-start: 50%;
          width: 330px;
          height: 330px;
          margin: -165px 0 0 -165px;
          border-radius: 999px;
          background: radial-gradient(
            circle,
            rgba(124, 92, 255, 0.35),
            rgba(29, 211, 248, 0.12) 55%,
            transparent 72%
          );
          filter: blur(10px);
          animation: appRing 8s ease-in-out infinite;
          pointer-events: none;
        }
        .hp-app-orbit-host {
          position: relative;
          z-index: 1;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          /* .app-platforms is a SECTION rule in styles/style.scss — navy
             background and 100px of vertical padding. Cancel both; we only
             want the class for the orbit rules nested under it. */
          background: transparent;
          padding: 0;
        }
        /* iPhone-style frame (user reference, 2026-09-24): titanium rim,
           thin black bezel, dynamic-island pill, side buttons, glass sheen,
           label over the bottom of the screen. Scoped under the host so the
           app-development page keeps its original phones. */
        .hp-app-orbit-host :global(.app-orbit-phone) {
          padding: 3px;
          border: 0;
          border-radius: 32px;
          background: linear-gradient(
            145deg,
            #e4e7ec 0%,
            #6b7079 22%,
            #2b2e34 50%,
            #8d939c 78%,
            #3c4047 100%
          );
          box-shadow: 0 40px 60px -30px rgba(0, 0, 0, 0.95),
            0 0 0 1px rgba(0, 0, 0, 0.6);
        }
        .hp-app-orbit-host :global(.app-orbit-phone::before),
        .hp-app-orbit-host :global(.app-orbit-phone::after) {
          content: "";
          position: absolute;
          width: 3px;
          border-radius: 2px;
          background: linear-gradient(90deg, #4a4e55, #a7acb4);
        }
        .hp-app-orbit-host :global(.app-orbit-phone::before) {
          left: -3px;
          top: 64px;
          height: 38px;
          box-shadow: 0 48px 0 0 #7d828a;
        }
        .hp-app-orbit-host :global(.app-orbit-phone::after) {
          right: -3px;
          top: 86px;
          height: 52px;
        }
        .hp-app-orbit-host :global(.app-orbit-notch) {
          position: absolute;
          top: 13px;
          left: 50%;
          transform: translateX(-50%);
          width: 46px;
          height: 13px;
          margin: 0;
          border-radius: 99px;
          background: #000;
          z-index: 2;
        }
        .hp-app-orbit-host :global(.app-orbit-screen) {
          position: relative;
          padding: 5px;
          border: 0;
          border-radius: 29px;
          background: #000;
          overflow: hidden;
        }
        .hp-app-orbit-host :global(.app-orbit-screen::after) {
          content: "";
          position: absolute;
          inset: 5px;
          border-radius: 24px;
          background: linear-gradient(
            125deg,
            rgba(255, 255, 255, 0.22) 0%,
            rgba(255, 255, 255, 0.05) 32%,
            transparent 45%
          );
          pointer-events: none;
        }
        .hp-app-orbit-host :global(.app-orbit-screen-img) {
          border-radius: 24px;
        }
        /* Bigger, closer, more 3D, no idle bob. Size is set natively (no
           scale()) — a scaled 3D layer is rasterised at its small size and
           stretched, which is what made the screenshots look blurry. */
        .hp-app-orbit-host :global(.app-orbit) {
          height: 100%;
          transform: translateX(20%);
        }
        .hp-app-orbit-host :global(.app-orbit-stage) {
          transform: none;
          perspective: 1000px;
          perspective-origin: 50% 45%;
        }
        .hp-app-orbit-host :global(.app-orbit-ring) {
          width: 212px;
          height: 430px;
          animation: none;
        }
        .hp-app-orbit-host :global(.app-orbit-phone) {
          box-shadow: 0 50px 70px -28px rgba(0, 0, 0, 0.95),
            0 0 0 1px rgba(0, 0, 0, 0.6),
            inset 0 0 0 1px rgba(255, 255, 255, 0.25);
        }
        .hp-app-orbit-host :global(.app-orbit-label) {
          display: none;
        }
        .hp-app-eyebrow {
          display: inline-block;
          font-family: "Cairo", system-ui, sans-serif;
          font-size: 14px;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.62);
          margin-bottom: 12px;
        }
        .hp-app-text h2 {
          font-family: "Cairo", system-ui, sans-serif;
          font-size: clamp(24px, 3.2vw, 40px);
          font-weight: 700;
          line-height: 1.35;
          color: #fff;
          margin: 0 0 16px;
        }
        .hp-app-text p {
          font-size: clamp(15px, 1.5vw, 17px);
          line-height: 2;
          color: rgba(255, 255, 255, 0.72);
          margin: 0 0 24px;
        }
        .hp-app-list {
          list-style: none;
          margin: 0 0 32px;
          padding: 0;
          display: grid;
          gap: 12px;
        }
        .hp-app-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: clamp(14px, 1.4vw, 16px);
          line-height: 1.8;
          color: rgba(255, 255, 255, 0.86);
        }
        .hp-app-list svg {
          flex: 0 0 auto;
          margin-top: 5px;
          color: #fff;
        }
        .hp-app-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        /* next/link renders a bare <a> with no styled-jsx scope class. */
        .hp-app-cta :global(.hp-app-btn) {
          display: inline-block;
          padding: 13px 30px;
          border-radius: 10px;
          border: 1px solid #fff;
          background: #fff;
          color: #0a1628;
          font-family: "Cairo", system-ui, sans-serif;
          font-size: 15px;
          font-weight: 700;
          transition: opacity 0.25s ease, background 0.25s ease;
        }
        .hp-app-cta :global(.hp-app-btn:hover) {
          opacity: 0.86;
          color: #0a1628;
        }
        .hp-app-cta :global(.hp-app-btn.is-ghost) {
          background: transparent;
          color: #fff;
          opacity: 1;
        }
        .hp-app-cta :global(.hp-app-btn.is-ghost:hover) {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }
        /* Three columns (features passed). RTL: order 1 lands on the right —
           talk right, phone middle, features left. */
        @media (min-width: 992px) {
          .hp-app.is-three .hp-app-inner {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr) minmax(0, 0.9fr);
            gap: clamp(24px, 3vw, 48px);
          }
        }
        .hp-app.is-three .hp-app-text {
          order: 1;
        }
        .hp-app.is-three .hp-app-stage {
          order: 2;
          height: min(540px, 72vh);
        }
        .hp-app.is-three .hp-app-orbit-host :global(.app-orbit) {
          transform: none;
        }
        /* Homepage order: phones right (order 1 in RTL), talk middle,
           features left. */
        .hp-app.is-phones-first .hp-app-stage {
          order: 1;
        }
        .hp-app.is-phones-first .hp-app-text {
          order: 2;
        }
        @media (min-width: 992px) {
          .hp-app.is-phones-first .hp-app-inner {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr) minmax(0, 0.9fr);
          }
        }
        .hp-app-fade {
          position: absolute;
          inset-inline: 0;
          height: clamp(80px, 12vw, 160px);
          /* Above .hp-app-bg (auto), below .hp-app-inner (1, later in DOM). */
          z-index: 1;
          pointer-events: none;
        }
        .hp-app-fade.is-top {
          top: 0;
          background: linear-gradient(to bottom, var(--hp-app-fade-top), transparent);
        }
        .hp-app-fade.is-bottom {
          bottom: 0;
          background: linear-gradient(to top, var(--hp-app-fade-bottom), transparent);
        }
        /* Keep the content clear of the faded edges. */
        .hp-app:has(.hp-app-fade) {
          padding-block: clamp(80px, 10vw, 140px);
        }
        .hp-app-features {
          order: 3;
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 14px;
        }
        .hp-app-features li {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 20px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(6px);
          transition: background 0.25s ease, border-color 0.25s ease;
        }
        .hp-app-features li:hover {
          background: rgba(255, 255, 255, 0.09);
          border-color: rgba(29, 211, 248, 0.45);
        }
        .hp-app-features i {
          flex: 0 0 auto;
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          font-size: 26px;
          color: #fff;
          background: linear-gradient(
            135deg,
            rgba(29, 211, 248, 0.35),
            rgba(124, 92, 255, 0.35)
          );
        }
        .hp-app-features h3 {
          font-family: "Cairo", system-ui, sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: #fff;
          margin: 0 0 4px;
        }
        .hp-app-features span {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.62);
        }
        @keyframes appStreak {
          0% {
            transform: translate3d(0, -130%, 0);
            opacity: 0;
          }
          12% {
            opacity: 1;
          }
          70% {
            opacity: 0.9;
          }
          100% {
            transform: translate3d(0, 260%, 0);
            opacity: 0;
          }
        }
        @keyframes appHaze {
          0%,
          100% {
            opacity: 0.45;
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            opacity: 0.8;
            transform: translate3d(2%, -2%, 0) scale(1.08);
          }
        }
        @keyframes appRing {
          0%,
          100% {
            opacity: 0.35;
            transform: scale(1);
          }
          50% {
            opacity: 0.75;
            transform: scale(1.05);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hp-app-streak span,
          .hp-app-haze,
          .hp-app-ring {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default AppServices;
