// Thin route for app/design-pages/salla-store: the Salla store service page on the design system. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/salla-store";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
