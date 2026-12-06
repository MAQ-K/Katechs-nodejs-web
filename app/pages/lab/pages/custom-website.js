// Thin route for app/design-pages/custom-website: the custom website service page on the design system. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/custom-website";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
