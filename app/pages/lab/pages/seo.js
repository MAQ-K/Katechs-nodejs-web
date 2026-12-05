// Thin route for app/design-pages/seo: the SEO page (quote V2 content) on the design system. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/seo";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
