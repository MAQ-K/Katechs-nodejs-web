// Responsive pass (owner, 2026-12-07, planner T-066): phone + tablet fixes found by
// app/scripts/responsive-check.mjs + screenshots at 360/390/768/1024. Desktop (>= 992px) is untouched. Scoped under .epo.
const R = ".epo .cn-root";
const S2 = `${R}>section:nth-of-type(2)`;

export const RESP_CSS = `
@media (max-width: 991px) {
  /* S2 problems: open items kept the card padding (84px of empty space between them, 28px inset) and went
     2 + 1 on tablet. One column, number beside the title, text under it (the desktop pattern). */
  ${S2} .cn-g3 { grid-template-columns: 1fr !important; gap: 36px !important; }
  ${S2} .cn-feat { display: grid !important; grid-template-columns: auto 1fr; align-items: center; column-gap: 14px; row-gap: 10px;
    padding: 0 !important; }
  ${S2} .cn-feat::before { width: 44px; height: 44px; margin: 0 !important; }
  ${S2} .cn-feat b { padding-bottom: 0 !important; border: 0 !important; }
  ${S2} .cn-feat span { grid-column: 1 / -1; padding-top: 10px; border-top: 1px solid var(--line); }
}
@media (max-width: 575px) {
  /* S2 picture: the laptop sat small in a tall empty box */
  ${S2} .cn-imgslot { min-height: 230px !important; background-size: 118% auto, auto !important; }
}
`;
