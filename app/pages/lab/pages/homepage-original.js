// Thin route for app/design-pages/homepage-original: the original homepage (/hp-new/) + the owner's
// five changes. Dev only. _app.js lets this route own its scroll, exactly like /hp-new.
import { labGuard } from "../../../utils/labData";

export { default } from "../../../design-pages/homepage-original";

export async function getServerSideProps() {
  if (labGuard()) return { notFound: true };
  return { props: {} };
}
