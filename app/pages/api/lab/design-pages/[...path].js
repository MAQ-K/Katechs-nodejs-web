import fs from "fs";
import path from "path";
import { labGuard } from "../../../../utils/labData";

// Dev-only static server for app/design-pages/ — the page-design workspace. Serves the exported
// designs (e.g. design-pages/homepage/Main.dc.html + its assets/ and _runtime/) as plain files, so
// their relative links work: /api/lab/design-pages/homepage/Main.dc.html → ./assets/… resolves here too.
const ROOT = path.join(process.cwd(), "design-pages");
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

export default function handler(req, res) {
  if (labGuard()) return res.status(404).end();
  const file = path.resolve(ROOT, ...[].concat(req.query.path || []));
  // stay inside design-pages/
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    return res.status(404).end("not found");
  }
  res.setHeader("Content-Type", TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
  res.setHeader("Cache-Control", "no-store");
  fs.createReadStream(file).pipe(res);
}

export const config = { api: { responseLimit: false } };
