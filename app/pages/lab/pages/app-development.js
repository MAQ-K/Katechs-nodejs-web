// Thin route for app/design-pages/app-development: the app-development service page on the design system. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/app-development";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
