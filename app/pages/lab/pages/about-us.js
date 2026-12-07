// Thin route for app/design-pages/about-us. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/about-us";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
