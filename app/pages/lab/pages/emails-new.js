// Thin route for app/design-pages/emails-new: the new email page + the design system. Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/emails-new";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
