// Intake form styles, scoped .ik. Sits on the design system (.eds-form / .eds-input / .eds-btn).
export const INTAKE_CSS = `
.ik { display: grid; gap: 16px; min-width: 0; }
.ik-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.ik-top h3 { margin: 0; font: 700 19px/1.4 "Almarai", sans-serif; color: var(--eds-heading); outline: none; }
.ik-count { font-size: 13px; color: var(--eds-body); white-space: nowrap; }
.ik-bar { height: 3px; border-radius: 3px; background: rgba(10, 31, 68, 0.1); overflow: hidden; }
.ik-bar i { display: block; height: 100%; margin-inline-start: 0; background: var(--eds-navy); transition: width 0.45s var(--eds-ease); }
.ik .ik-grid { max-width: none; margin: 0; gap: 14px 20px; }
.ik-req { color: var(--eds-spice); margin-inline-start: 4px; }

/* one-or-many answers as pills (no selects: one tap, everything visible) */
.ik-choices { border: 0; padding: 0; margin: 0; min-width: 0; }
.ik-choices legend { float: none; width: auto; padding: 0; margin: 0 0 6px; font-size: 14px; font-weight: 700; line-height: 1.5; color: var(--eds-heading); }
.ik-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.ik-pill { position: relative; margin: 0; }
.ik-pill input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.ik-pill span {
  display: inline-block; padding: 9px 16px; border-radius: var(--eds-r-pill);
  background: var(--eds-ground); box-shadow: inset 0 1px 3px rgba(15, 23, 42, 0.08);
  font-size: 14px; line-height: 1.4; color: var(--eds-heading);
  transition: background-color 0.2s ease, color 0.2s ease;
}
.ik-pill:hover span { background: #e7e9ed; }
.ik-pill input:checked + span { background: var(--eds-navy); color: #fff; box-shadow: none; }
.ik-pill input:focus-visible + span { outline: 2px solid var(--eds-navy); outline-offset: 2px; }

.ik-nav { display: flex; gap: 12px; }
.ik-nav .ik-go { flex: 1; padding: 16px; font-size: 16px; }
.ik-nav .ik-back { box-shadow: inset 0 0 0 1.5px rgba(10, 31, 68, 0.22); padding-inline: 24px; }
.ik-msg { margin: 0; font-size: 14px; color: #c0392b; }
.ik-msg a { color: inherit; text-decoration: underline; }
.ik-note { text-align: center; }
.ik-hp { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.ik-done { text-align: center; padding: 32px 0; gap: 10px; }
.ik-done strong { font: 700 22px/1.4 "Almarai", sans-serif; color: var(--eds-heading); }

@media (max-width: 767px) {
  .ik .ik-grid { grid-template-columns: 1fr; }
  .ik-pill span { padding: 8px 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .ik-bar i, .ik-pill span { transition: none; }
}
`;
