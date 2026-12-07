// Thin route for app/design-pages/jobs. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/jobs";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
