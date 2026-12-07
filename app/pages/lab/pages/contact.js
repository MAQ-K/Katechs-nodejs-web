// Thin route for app/design-pages/contact. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/contact";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
