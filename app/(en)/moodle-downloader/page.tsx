import ProductPage from "../../_views/moodle-product";
import { copy } from "../../../content/copy";
import { SITE, alternates } from "../../../lib/i18n";

const c = copy("en").product;

export const metadata = {
  title: c.meta.title,
  description: c.meta.description,
  alternates: alternates("en", "/moodle-downloader"),
  openGraph: {
    title: c.productName,
    description: c.meta.ogDescription,
    url: `${SITE}/moodle-downloader`,
    type: "website",
  },
};

export default function Page() {
  return <ProductPage lang="en" />;
}
