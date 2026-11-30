import { useEffect } from "react";

// Shared mustard highlight for the design pages (design system: a mustard band under the key words of a
// section title). Titles come from ORIGINAL components, so the key words are wrapped after render in a
// <mark class="hpo-mark"> (style it per page). Each phrase is marked once, on the first heading that has it.
// (The homepage keeps its own copy in homepage-original/marks.js.)
const run = (selector, phrases) => {
  const done = new Set();
  document.querySelectorAll(".hpo-mark").forEach((e) => done.add(e.textContent));
  document.querySelectorAll(selector).forEach((h) => {
    if (h.querySelector(".hpo-mark")) return;
    for (const node of Array.from(h.childNodes)) {
      if (node.nodeType !== 3) continue;
      const phrase = phrases.find((k) => !done.has(k) && node.nodeValue.includes(k));
      if (!phrase) continue;
      const rest = node.splitText(node.nodeValue.indexOf(phrase));
      rest.splitText(phrase.length);
      const mark = document.createElement("mark");
      mark.className = "hpo-mark";
      rest.parentNode.replaceChild(mark, rest);
      mark.appendChild(rest);
      done.add(phrase);
      return;
    }
  });
};

export default function useMarks(selector, phrases) {
  useEffect(() => {
    run(selector, phrases);
    const t = setTimeout(() => run(selector, phrases), 800);
    return () => clearTimeout(t);
  }, [selector, phrases]);
}
