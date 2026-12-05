import React from "react";

// Renders the inline syntax used in ./data.js without changing the text:
//   {words} → mustard mark (design system)   [words](href) → link
export default function Rich({ text }) {
  const out = [];
  const re = /\{([^}]+)\}|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<mark key={m.index} className="seo-mark">{m[1]}</mark>);
    else out.push(<a key={m.index} href={m[3]} className="seo-inline-link">{m[2]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
