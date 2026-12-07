// Thin route for app/design-pages/privacy-policy. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/privacy-policy";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
