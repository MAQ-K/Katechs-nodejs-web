// reCAPTCHA v3 (invisible, no checkbox). The site's key fails in the v2 checkbox widget with "Invalid key type"
// (T-064), which is what a v3 key does there. Set NEXT_PUBLIC_RECAPTCHA_SITE_KEY to change the key;
// the server checks the token only when RECAPTCHA_SECRET_KEY is set (utils/formGuard.js).
export const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LfNIjgrAAAAAHcjwSFDQOiP-SyTAOdLrQstPc16";

let loading = null;

function load() {
  if (typeof window === "undefined") return Promise.reject(new Error("ssr"));
  if (window.grecaptcha && window.grecaptcha.execute) return Promise.resolve(window.grecaptcha);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://www.google.com/recaptcha/api.js?hl=ar&render=" + SITE_KEY;
      s.async = true;
      s.onload = () => window.grecaptcha.ready(() => resolve(window.grecaptcha));
      s.onerror = () => { loading = null; reject(new Error("recaptcha load")); };
      document.head.appendChild(s);
    });
  }
  return loading;
}

// Load early (first focus on a form) so the token is quick at submit.
export function warmCaptcha() {
  load().catch(() => {});
}

// A token, or "" when reCAPTCHA can't run (blocked, wrong key type). The server decides what "" means.
export async function captchaToken(action) {
  try {
    const g = await load();
    return await g.execute(SITE_KEY, { action });
  } catch (e) {
    return "";
  }
}
