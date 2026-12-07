// THE design system CSS (approved 2026-11-22). One source for the lab page and every page in
// design-pages/. Spec: new-design-system/DESIGN-SYSTEM.md. Everything is scoped under .eds.
// Step 5 moves this into styles/style.scss for the live site.
import React from "react";

export const EDS_CSS = `
        .eds {
          --eds-ground: #f2f2f2;
          --eds-band: #e9e9e9;
          --eds-surface: #ffffff;
          --eds-navy: #0a1f44;
          --eds-navy-hover: #0f2e68;
          --eds-cyan: #1dd3f8;
          --eds-tint: #eafcff;
          --eds-tint-2: #d8f6fc;
          --eds-heading: #212121;
          --eds-body: #4d4d4d;
          --eds-disabled: #9ca3af;
          --eds-r-card: 16px;
          --eds-r-ring: 18px;
          --eds-r-btn: 10px;
          --eds-r-pill: 100px;
          --eds-r-media: 6px;
          --eds-spice: #e0a82e;
          /* card shadows — THIN since 2026-12-07 (owner: "reduce it to be thin"): a 1px contact line + a short soft
             spread, a 3px lip (was 8px). The old, deeper values are kept as --eds-raise-old* below. */
          --eds-raise: 0 1px 2px rgba(15, 23, 42, 0.07), 0 2px 6px rgba(15, 23, 42, 0.05), inset 0 -3px 0 rgba(0, 0, 0, 0.025), inset 0 1.5px 0 rgba(255, 255, 255, 0.6);
          --eds-raise-hover: 0 1px 2px rgba(15, 23, 42, 0.07), 0 8px 18px -8px rgba(15, 23, 42, 0.14), inset 0 -3px 0 rgba(0, 0, 0, 0.025), inset 0 1.5px 0 rgba(255, 255, 255, 0.6);
          --eds-raise-light: 0 1px 2px rgba(15, 23, 42, 0.06), 0 1px 4px rgba(15, 23, 42, 0.04), inset 0 -2px 0 rgba(0, 0, 0, 0.025), inset 0 1px 0 rgba(255, 255, 255, 0.55);
          --eds-raise-old: 0 7.77px 16px rgba(15, 23, 42, 0.06), 0 3px 3px rgba(15, 23, 42, 0.08), inset 0 -8px 0 rgba(0, 0, 0, 0.03), inset 0 4px 0 rgba(255, 255, 255, 0.6);
          --eds-raise-old-hover: 0 18px 30px -12px rgba(15, 23, 42, 0.14), 0 3px 3px rgba(15, 23, 42, 0.08), inset 0 -8px 0 rgba(0, 0, 0, 0.03), inset 0 4px 0 rgba(255, 255, 255, 0.6);
          --eds-raise-old-light: 0 5px 11px rgba(15, 23, 42, 0.055), 0 2px 2px rgba(15, 23, 42, 0.09), inset 0 -5px 0 rgba(0, 0, 0, 0.03), inset 0 2.5px 0 rgba(255, 255, 255, 0.55);
          --eds-ease: cubic-bezier(0.22, 1, 0.36, 1);
          font-family: "Almarai", sans-serif;
          color: var(--eds-body);
        }
        .eds-stage {
          background: var(--eds-ground);
          border-radius: 14px;
          padding: 36px;
        }
        .eds-stage.band {
          background: var(--eds-band);
        }
        .eds-row {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          align-items: center;
        }
        .eds-grid3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .eds-grid2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 340px));
          gap: 30px;
          justify-content: center;
          align-items: stretch;
        }
        @media (max-width: 991px) {
          .eds-grid3,
          .eds-grid2 {
            grid-template-columns: 1fr;
          }
        }

        /* type — every heading 700, hierarchy by size */
        .eds-hero { font-size: 54px; line-height: 1.3; font-weight: 700; color: var(--eds-heading); }
        .eds-h2 { font-size: 34px; line-height: 1.4; font-weight: 700; color: var(--eds-heading); }
        .eds-h3 { font-size: 20px; line-height: 1.5; font-weight: 700; color: var(--eds-heading); margin: 0 0 6px; }
        .eds-price { font-size: 32px; line-height: 1.2; font-weight: 700; color: var(--eds-heading); }
        .eds-p { font-size: 16px; line-height: 1.8; margin: 0; }
        .eds-small { font-size: 14px; line-height: 1.7; margin: 0; color: var(--eds-body); }
        .eds-eyebrow { font-size: 14px; font-weight: 700; color: var(--eds-cyan); }
        @media (max-width: 991px) {
          .eds-hero { font-size: 40px; }
          .eds-h2 { font-size: 27px; }
        }
        .eds-typerow {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 24px;
          padding: 12px 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
        }
        .eds-typerow small {
          color: #6b7280;
          font-family: system-ui, sans-serif;
          white-space: nowrap;
        }

        /* the tile */
        .eds-tile {
          background: var(--eds-surface);
          border-radius: var(--eds-r-card);
          box-shadow: var(--eds-raise);
          padding: 32px 26px;
          color: var(--eds-heading);
        }
        .eds-shadowspec {
          width: 210px;
          min-height: 130px;
          padding: 20px;
          display: grid;
          gap: 4px;
          align-content: start;
        }
        .eds-shadowspec small {
          color: #6b7280;
          font-size: 12px;
        }

        /* button — DECIDED: cyan primary, navy text (contrast ~10:1; white on cyan is ~1.8:1),
           the theme's diagonal shine sweeping across on hover. No navy buttons. */
        .eds-btn {
          position: relative;
          overflow: hidden;
          isolation: isolate;
          display: inline-block;
          border: 0;
          border-radius: var(--eds-r-btn);
          padding: 16px 30px;
          background: var(--eds-cyan);
          color: var(--eds-navy);
          font: 700 15px/1 "Almarai", sans-serif;
          cursor: pointer;
          transition: background-color 0.3s ease, transform 0.25s var(--eds-ease);
        }
        .eds-btn::before {
          content: "";
          position: absolute;
          z-index: -1;
          top: -20px;
          left: -40px;
          width: 12px;
          height: 100px;
          background: rgba(255, 255, 255, 0.55);
          transform: rotate(35deg);
          transition: left 0.6s var(--eds-ease);
        }
        .eds-btn:hover { background: #12c4e8; }
        .eds-btn:hover::before { left: 115%; }
        .eds-btn:active { transform: scale(0.97); }
        .eds-btn:focus-visible { outline: 2px solid var(--eds-navy); outline-offset: 3px; }
        .eds-btn:disabled { background: #cfd8dc; color: #6b7280; cursor: not-allowed; }
        .eds-btn:disabled::before { display: none; }
        .eds-btn-block { display: block; width: 100%; margin-top: auto; }
        .eds-onnavy { display: flex; gap: 20px; align-items: center; background: var(--eds-navy); padding: 18px 22px; border-radius: 12px; }

        /* spice — mustard, rare */
        .eds-badge.spice, .eds-tag.spice { background: var(--eds-spice); color: var(--eds-navy); }
        .eds-mark { background: linear-gradient(transparent 62%, rgba(224, 168, 46, 0.55) 62%); padding: 0 2px; }

        /* selector cards — FIX: 16px; tint UNDER the shadow so the lip stays */
        .eds-select {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          border-radius: var(--eds-r-card);
          background: var(--eds-surface);
          padding: 32px 28px;
          cursor: pointer;
        }
        .eds-select::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          box-shadow: var(--eds-raise);
          pointer-events: none;
          z-index: 2;
          transition: box-shadow 0.35s var(--eds-ease);
        }
        .eds-select:hover::after { box-shadow: var(--eds-raise-hover); }
        .eds-select-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: linear-gradient(160deg, var(--eds-tint), var(--eds-tint-2));
        }
        .eds-select > :not(.eds-select-bg) { position: relative; z-index: 1; }
        .eds-pick {
          display: inline-block;
          margin-top: 14px;
          font-size: 14px;
          font-weight: 700;
          color: var(--eds-cyan);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .eds-select:hover .eds-pick { opacity: 0.55; }
        .eds-select.on .eds-pick { opacity: 1; }

        /* pill tabs */
        .eds-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
          margin-top: 32px;
        }
        .eds-tab {
          position: relative;
          overflow: hidden;
          border: 0;
          border-radius: var(--eds-r-pill);
          background: var(--eds-surface);
          box-shadow: var(--eds-raise-light);
          padding: 12px 22px;
          font: 700 14px "Almarai", sans-serif;
          color: var(--eds-heading);
          cursor: pointer;
          transition: color 0.3s ease;
        }
        .eds-tab.on { color: #fff; }
        .eds-tab-bg { position: absolute; inset: 0; background: var(--eds-cyan); border-radius: inherit; }
        .eds-tab > span:last-child { position: relative; }

        /* plan card — FIX: one lift */
        .eds-plan {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: var(--eds-surface);
          border-radius: var(--eds-r-card);
          box-shadow: var(--eds-raise);
          padding: 32px 26px;
          transition: transform 0.35s var(--eds-ease), box-shadow 0.35s var(--eds-ease);
        }
        .eds-plan:hover { transform: translateY(-6px); box-shadow: var(--eds-raise-hover); }
        .eds-plan-price { display: flex; align-items: baseline; gap: 6px; }
        .eds-plan-month {
          padding-bottom: 20px;
          margin-bottom: 20px;
          border-bottom: 1px solid rgba(15, 23, 42, 0.08);
        }
        .eds-list { list-style: none; padding: 0; margin: 0 0 24px; }
        .eds-list li { display: flex; gap: 10px; align-items: flex-start; font-size: 14px; margin-bottom: 12px; color: var(--eds-heading); }
        .eds-list li.off { color: var(--eds-disabled); }
        .eds-tick {
          flex-shrink: 0;
          width: 20px;
          height: 20px;
          margin-top: 2px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-style: normal;
          font-size: 11px;
          background: rgba(10, 31, 68, 0.08);
          color: var(--eds-navy);
        }
        .eds-tick.off { background: rgba(15, 23, 42, 0.05); color: var(--eds-disabled); }
        .eds-note { display: block; text-align: center; margin-top: 12px; }
        .eds-badge {
          align-self: flex-start;
          margin-bottom: 14px;
          padding: 6px 13px;
          border-radius: var(--eds-r-pill);
          background: var(--eds-cyan);
          color: var(--eds-navy);
          font-size: 11.5px;
          font-weight: 700;
        }
        .eds-plan.pop { background: var(--eds-navy); }
        .eds-plan.pop .eds-h3,
        .eds-plan.pop .eds-price,
        .eds-plan.pop .eds-list li { color: #fff; }
        .eds-plan.pop .eds-small { color: rgba(255, 255, 255, 0.7); }
        .eds-plan.pop .eds-plan-month { border-bottom-color: rgba(255, 255, 255, 0.15); }
        .eds-plan.pop .eds-tick { background: rgba(255, 255, 255, 0.16); color: #fff; }
        .eds-ring {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          border-radius: var(--eds-r-ring);
          padding: 2px;
          display: flex;
        }
        .eds-ring::before {
          content: "";
          position: absolute;
          z-index: -1;
          left: 50%;
          top: 50%;
          width: 220%;
          aspect-ratio: 1;
          transform: translate(-50%, -50%);
          background: conic-gradient(from 0deg, transparent 0deg 250deg, var(--eds-cyan) 300deg, #5ce1c9 340deg, #fff 356deg, transparent 360deg);
          animation: edsSpin 7s linear infinite;
        }
        .eds-ring:hover::before { animation-duration: 2.2s; }
        .eds-ring > .eds-plan { flex: 1; }
        @keyframes edsSpin {
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        /* feature card — FIX: emboss, no borders inside */
        .eds-feature { display: flex; flex-direction: column; gap: 8px; padding: 36px 30px; }
        .eds-stat { font-size: 40px; font-weight: 700; color: var(--eds-heading); line-height: 1.2; }
        .eds-spark { width: 100%; height: 46px; margin-bottom: 8px; }
        .eds-spark polyline { fill: none; stroke: var(--eds-heading); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
        .eds-spark .area { fill: rgba(10, 31, 68, 0.06); }

        /* FAQ — MAIN since 2026-12-07 (owner: the old app page's FAQ): heading centred above, one column,
           white rows with a soft shadow (no lip), radius 16, each row lifts 3px on hover.
           .eds-faq-head = the centred heading; .eds-faq.old = the previous FAQ (saved, see below). */
        .eds-faq-head { text-align: center; max-width: 640px; margin: 0 auto 40px; display: grid; gap: 10px; justify-items: center; }
        .eds-faq { max-width: 820px; margin: 0 auto; display: grid; gap: 14px; }
        .eds-faq-row { padding: 0; overflow: hidden; }
        .eds-faq .eds-faq-row {
          background: var(--eds-surface);
          border-radius: 16px;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.07), 0 2px 6px rgba(15, 23, 42, 0.05);
          transition: transform 0.2s var(--eds-ease);
        }
        .eds-faq .eds-faq-row:hover { transform: translateY(-3px); }
        /* OLD FAQ (2026-11-22 → 2026-12-06, saved): title on the side, rows = standard tiles with the lip, no lift */
        .eds-faq.old { max-width: 800px; }
        .eds-faq.old .eds-faq-row { border-radius: var(--eds-r-card); box-shadow: var(--eds-raise-old); transform: none; }
        @media (prefers-reduced-motion: reduce) { .eds-faq .eds-faq-row { transition: none; } .eds-faq .eds-faq-row:hover { transform: none; } }
        .eds-faq-q {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 22px 26px;
          border: 0;
          background: transparent;
          text-align: start;
          font: 700 16px/1.6 "Almarai", sans-serif;
          color: var(--eds-heading);
          cursor: pointer;
        }
        .eds-faq-q i {
          flex-shrink: 0;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-style: normal;
          font-size: 18px;
          background: rgba(29, 211, 248, 0.12);
          color: var(--eds-cyan);
          transition: transform 0.35s var(--eds-ease);
        }
        .eds-faq-q i.on { transform: rotate(45deg); }
        .eds-faq-a { padding: 0 26px 24px; }

        /* ---------- common components (derived) ---------- */
        .eds-head { text-align: center; max-width: 640px; margin: 0 auto; display: grid; gap: 10px; }
        .eds-actions { display: flex; flex-wrap: wrap; gap: 20px; align-items: center; }
        .eds-actions.center { justify-content: center; }
        .eds-link { color: var(--eds-heading); font-weight: 700; font-size: 15px; text-decoration: none; cursor: pointer; }
        .eds-link:hover { color: var(--eds-navy-hover); }
        .eds-link.light { color: #fff; }
        .eds-btn-ghost { background: transparent; color: var(--eds-heading); }
        .eds-btn-ghost:hover { background: rgba(15, 23, 42, 0.06); }

        .eds-crumb { display: flex; gap: 8px; font-size: 14px; margin-bottom: 14px; color: var(--eds-body); }
        .eds-crumb a { color: var(--eds-body); text-decoration: none; }
        .eds-crumb b { color: var(--eds-heading); }

        .eds-hero-wrap { display: grid; grid-template-columns: 1.1fr 1fr; gap: 48px; align-items: center; }
        /* images — DECIDED: a borderless screen (inspo1). No border, no shadow, low radius,
           the image fills edge to edge (object-fit: cover on the real <img>). */
        .eds-media {
          border-radius: var(--eds-r-media, 6px);
          background: linear-gradient(135deg, #d9dde3, #c4cad3);
          min-height: 240px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7280;
          font-size: 14px;
          overflow: hidden;
        }
        .eds-media.tall { aspect-ratio: 4 / 3; }
        .eds-media img { width: 100%; height: 100%; object-fit: cover; display: block; }

        /* inputs = PRESSED (inset), the opposite of the raised tile */
        .eds-form { display: grid; grid-template-columns: 1fr 1fr; gap: 20px 24px; max-width: 760px; margin: 0 auto; }
        .eds-field { display: grid; gap: 6px; }
        .eds-field.full { grid-column: 1 / -1; }
        .eds-field label { font-size: 14px; font-weight: 700; color: var(--eds-heading); }
        .eds-input {
          width: 100%;
          border: 0;
          border-radius: var(--eds-r-btn);
          background: var(--eds-ground);
          box-shadow: inset 0 2px 4px rgba(15, 23, 42, 0.08), inset 0 -1px 0 rgba(255, 255, 255, 0.7);
          padding: 14px 16px;
          font: 400 15px/1.5 "Almarai", sans-serif;
          color: var(--eds-heading);
          outline: none;
          transition: box-shadow 0.25s var(--eds-ease);
        }
        .eds-input::placeholder { color: var(--eds-disabled); }
        .eds-input:focus-visible { box-shadow: inset 0 2px 4px rgba(15, 23, 42, 0.08), 0 0 0 2px var(--eds-navy); }
        .eds-input.is-error { box-shadow: inset 0 2px 4px rgba(15, 23, 42, 0.08), 0 0 0 2px #c0392b; }
        .eds-input:disabled { opacity: 0.55; cursor: not-allowed; }
        textarea.eds-input { resize: vertical; }
        .eds-err { color: #c0392b; font-size: 13px; }
        .eds-help { color: var(--eds-disabled); font-size: 13px; }
        .eds-checks { display: flex; flex-wrap: wrap; gap: 14px 28px; align-items: center; }
        .eds-check { display: inline-flex; gap: 8px; align-items: center; font-size: 14px; color: var(--eds-heading); cursor: pointer; }
        .eds-check input { width: 18px; height: 18px; accent-color: var(--eds-navy); }
        .eds-switch { display: inline-flex; gap: 10px; align-items: center; font-size: 14px; color: var(--eds-heading); cursor: pointer; }
        .eds-switch input { position: absolute; opacity: 0; width: 1px; height: 1px; }
        .eds-switch i {
          width: 44px;
          height: 24px;
          border-radius: 100px;
          background: var(--eds-ground);
          box-shadow: inset 0 2px 4px rgba(15, 23, 42, 0.12);
          position: relative;
          transition: background 0.25s var(--eds-ease);
        }
        .eds-switch i::after {
          content: "";
          position: absolute;
          top: 3px;
          right: 3px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 2px 4px rgba(15, 23, 42, 0.2);
          transition: transform 0.25s var(--eds-ease);
        }
        .eds-switch input:checked + i { background: var(--eds-navy); }
        .eds-switch input:checked + i::after { transform: translateX(-20px); }
        .eds-switch input:focus-visible + i { box-shadow: 0 0 0 2px var(--eds-navy); }

        .eds-search { display: grid; grid-template-columns: auto 1fr auto; gap: 16px; align-items: center; padding: 14px 14px 14px 14px; padding-inline-start: 24px; }
        .eds-search b { color: var(--eds-heading); font-size: 15px; }

        .eds-tag { display: inline-block; padding: 6px 13px; border-radius: var(--eds-r-pill); font-size: 12px; font-weight: 700; }
        .eds-tag.navy { background: var(--eds-navy); color: #fff; }
        .eds-tag.cyan { background: var(--eds-cyan); color: var(--eds-navy); }
        .eds-tag.soft { background: #fff; color: var(--eds-heading); box-shadow: var(--eds-raise-light); }
        .eds-tag.ok { background: rgba(10, 125, 59, 0.1); color: #0a7d3b; }
        .eds-tag.bad { background: rgba(192, 57, 43, 0.1); color: #c0392b; }
        .eds-pages { display: flex; gap: 8px; margin-inline-start: auto; }
        .eds-pages a {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
          box-shadow: var(--eds-raise-light);
          color: var(--eds-heading);
          font-weight: 700;
          text-decoration: none;
        }
        .eds-pages a.on { background: var(--eds-cyan); color: var(--eds-navy); }

        .eds-grid3.four { grid-template-columns: repeat(4, 1fr); }
        .eds-step { display: grid; gap: 6px; padding: 28px 24px; }
        .eds-step-n { font-size: 40px; font-weight: 800; line-height: 1; color: var(--eds-spice); }

        .eds-stats { display: grid; grid-template-columns: repeat(4, 1fr); text-align: center; gap: 16px; }

        .eds-grid2.wide { grid-template-columns: 1fr 1fr; }
        .eds-quote { margin: 0; display: grid; gap: 20px; align-content: space-between; }
        .eds-quote blockquote { margin: 0; font-size: 18px; color: var(--eds-heading); }
        .eds-quote figcaption { display: flex; gap: 12px; align-items: center; }
        .eds-quote figcaption span:last-child { display: grid; }
        .eds-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--eds-navy);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }
        .eds-logos { display: flex; justify-content: space-between; gap: 16px; margin-top: 32px; flex-wrap: wrap; }
        .eds-logos span { flex: 1; min-width: 100px; text-align: center; padding: 16px; color: var(--eds-disabled); font-weight: 700; filter: grayscale(1); }

        .eds-notices { display: grid; gap: 12px; }
        .eds-notice { border-radius: 12px; padding: 16px 20px; font-size: 15px; color: var(--eds-heading); }
        .eds-notice b { margin-inline-end: 8px; }
        .eds-notice.info { background: #fff; box-shadow: var(--eds-raise-light); }
        .eds-notice.ok { background: rgba(10, 125, 59, 0.09); color: #075c2c; }
        .eds-notice.bad { background: rgba(192, 57, 43, 0.09); color: #8e2a20; }

        .eds-table-wrap { padding: 8px; overflow-x: auto; }
        .eds-table { width: 100%; border-collapse: collapse; font-size: 15px; }
        .eds-table th, .eds-table td { padding: 14px 18px; text-align: center; }
        .eds-table th:first-child, .eds-table td:first-child { text-align: start; font-weight: 700; color: var(--eds-heading); }
        .eds-table th { font-weight: 700; color: var(--eds-heading); }
        .eds-table tbody tr:nth-child(odd) td { background: var(--eds-ground); }
        .eds-table tbody tr td:first-child { border-radius: 0 10px 10px 0; }
        .eds-table tbody tr td:last-child { border-radius: 10px 0 0 10px; }
        .eds-table .hl { color: var(--eds-navy); font-weight: 700; }
        .eds-table th.hl { background: var(--eds-navy); color: #fff; border-radius: 10px 10px 0 0; }

        .eds-modal-stage { display: flex; flex-wrap: wrap; gap: 48px; align-items: center; justify-content: center; background: rgba(10, 31, 68, 0.35); }
        .eds-modal { background: #fff; border-radius: 20px; padding: 32px; max-width: 380px; box-shadow: 0 30px 60px -20px rgba(10, 31, 68, 0.45), inset 0 -8px 0 rgba(0, 0, 0, 0.03); }
        .eds-tip-demo { display: grid; justify-items: center; gap: 10px; }
        .eds-tip { position: relative; background: var(--eds-navy); color: #fff; font-size: 13px; padding: 8px 12px; border-radius: 8px; }
        .eds-tip::after { content: ""; position: absolute; bottom: -5px; left: 50%; width: 10px; height: 10px; background: inherit; transform: translateX(-50%) rotate(45deg); }
        .eds-tip-demo .eds-link { color: #fff; }

        .eds-cta { display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; align-items: center; padding: 40px; }
        .eds-cta-text { display: grid; gap: 12px; justify-items: start; }
        .eds-cta .eds-actions { margin-top: 8px; }
        .eds-cta .eds-media { min-height: 260px; height: 100%; }
        @media (max-width: 991px) { .eds-cta { grid-template-columns: 1fr; padding: 28px; } }

        @media (max-width: 991px) {
          .eds-hero-wrap, .eds-form, .eds-grid2.wide { grid-template-columns: 1fr; }
          .eds-grid3.four, .eds-stats { grid-template-columns: 1fr 1fr; }
          .eds-search { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          .eds-ring::before { animation: none; }
          .eds-plan, .eds-select::after { transition: none; }
        }
      `;

export const EdsStyles = () => <style dangerouslySetInnerHTML={{ __html: EDS_CSS }} />;
