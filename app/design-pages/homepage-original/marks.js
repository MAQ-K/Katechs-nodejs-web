import { useEffect } from "react";

// Mustard highlight (design system: mustard band under the key words of a section title).
// The titles are rendered by the ORIGINAL components, so the key words are wrapped after render
// instead of editing those components. Only titles whose text never changes are listed: wrapping a
// text node React later rewrites (the plan tabs' heading, the email tab's heading) would leave a stale
// span behind, so those two are left alone.
const KEY_WORDS = [
  "لا قالباً يشبه غيره", // web services
  "على iOS وأندرويد", // app development
  "لا بريد مجاني", // email
  "حول طريقة بيعك", // stores
  "يوميًا وباستمرار", // marketing
  "كاتكس؟", // why us
  "لعقد أو عقدين من الزمن", // testimonials
  "يمكن نكون جاوبنا عليه هنا", // FAQ
];

const mark = () => {
  const done = new Set(); // each key phrase is marked once: on its section title, not on cards repeating it
  document.querySelectorAll(".hpo-mark").forEach((e) => done.add(e.textContent));
  document.querySelectorAll(".hpo main h2, .hpo main .section-title h3, .hpo main h3:not(.hp-app-features h3)").forEach((h) => {
    if (h.querySelector(".hpo-mark")) return;
    for (const node of Array.from(h.childNodes)) {
      if (node.nodeType !== 3) continue;
      const phrase = KEY_WORDS.find((k) => !done.has(k) && node.nodeValue.includes(k));
      if (!phrase) continue;
      const i = node.nodeValue.indexOf(phrase);
      const rest = node.splitText(i);
      rest.splitText(phrase.length);
      const span = document.createElement("mark");
      span.className = "hpo-mark";
      rest.parentNode.replaceChild(span, rest);
      span.appendChild(rest);
      done.add(phrase);
      return;
    }
  });
};

export default function useMarks() {
  useEffect(() => {
    mark();
    const t = setTimeout(mark, 800); // sections that render after first paint
    return () => clearTimeout(t);
  }, []);
}
