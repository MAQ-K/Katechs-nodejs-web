// Thin route for app/design-pages/hosting: the hosting service page on the design system. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/hosting";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
