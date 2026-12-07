// Thin route for app/design-pages/digital-marketing: the digital-marketing service page on the design system. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/digital-marketing";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
