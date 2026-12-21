// "Modern" version of the email page (owner, 2026-12-21: "create a version with the new design we made, the modern
// one"). The SAME page as ../emails-new (same text, same files), shown with:
//  - the KaTechs flat theme (../emails-new/kf.js, from new-new-design/theme/), not the old design + mix.js;
//  - today's shorter content (../emails-new/trim.js) and images as navy boxes (../emails-new/box.js).
// View: /lab/pages/emails-modern/. The current version stays at /lab/pages/emails-new/.
// Change the content in ../emails-new: both versions follow it.
import React from "react";
import EmailsNewDesign from "../emails-new";

export default function EmailsModern() {
  return <EmailsNewDesign preset={{ kf: "1" }} />;
}
