import Home from "../_views/home";
import { copy } from "../../content/copy";
import { alternates } from "../../lib/i18n";

export const metadata = { ...copy("en").site.meta, alternates: alternates("en", "/") };

export default function Page() {
  return <Home lang="en" />;
}
