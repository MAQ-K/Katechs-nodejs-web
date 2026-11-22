import { labGuard } from "../../../utils/labData";

// Thin route for the page-design workspace: sends you straight to app/design-pages/homepage/Main.dc.html
// (the "KaTechs Homepage Draft" export). A redirect, not an iframe: Chrome draws an RTL document's
// scrollbar on the LEFT inside a frame, on the right at top level (seen 2026-11-22). Dev only.
export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { redirect: { destination: "/api/lab/design-pages/homepage/Main.dc.html", permanent: false } };
}

export default function Homepage() {
  return null;
}
