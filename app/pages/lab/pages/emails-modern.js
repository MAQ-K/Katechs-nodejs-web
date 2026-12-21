// Thin route for app/design-pages/emails-modern: the email page in the KaTechs flat theme ("modern"). Dev only.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/emails-modern";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
