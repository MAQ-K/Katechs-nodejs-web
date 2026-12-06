// Thin route for app/design-pages/online-store: the custom online store service page on the design system. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/online-store";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
