// Thin route for app/design-pages/wordpress: the WordPress service page on the design system. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/wordpress";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
