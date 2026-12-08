// Server-side checks shared by the form APIs (pages/api/order.js, contact.js, web.js). T-037 / T-038.

const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ENTITIES[c]);

// trim, drop control characters (keep newlines), cap the length
export const clean = (v, max = 300) =>
  String(v == null ? "" : v)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, max);

export const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
export const isPhone = (s) => /^[+\d][\d\s()-]{6,20}$/.test(s);

export function clientIp(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return fwd || (req.socket && req.socket.remoteAddress) || "";
}

// Visitor country from a CDN header, when there is one (Cloudflare / Vercel). "" otherwise.
export function headerCountry(req) {
  return String(req.headers["cf-ipcountry"] || req.headers["x-vercel-ip-country"] || "").toUpperCase().slice(0, 2);
}

// Small in-memory limit per form per IP (5 in 10 minutes): enough against a script hammering the form.
// Resets on restart. Looser in dev so testing doesn't lock you out.
const hits = new Map();
export function rateLimited(key, max = process.env.NODE_ENV === "production" ? 5 : 100, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > windowMs) hits.delete(k);
  return list.length > max;
}

let warned = false;
// reCAPTCHA v3. Without RECAPTCHA_SECRET_KEY the check is skipped (honeypot + rate limit still apply).
export async function verifyCaptcha(token, ip, action) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    if (!warned) { console.warn("[forms] RECAPTCHA_SECRET_KEY is not set: reCAPTCHA is not checked"); warned = true; }
    return { ok: true, skipped: true };
  }
  if (!token) return { ok: false, reason: "missing-token" };
  try {
    const r = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: String(token), remoteip: ip }).toString(),
    });
    const d = await r.json();
    const ok = !!d.success && (d.score === undefined || d.score >= 0.5) && (!action || !d.action || d.action === action);
    return { ok, reason: ok ? "" : (d["error-codes"] || []).join(",") || "low-score" };
  } catch (e) {
    console.error("[forms] reCAPTCHA verify failed", e);
    return { ok: false, reason: "verify-failed" };
  }
}
