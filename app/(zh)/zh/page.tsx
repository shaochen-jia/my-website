import Home from "../../_views/home";
import { copy } from "../../../content/copy";
import { alternates } from "../../../lib/i18n";

export const metadata = { ...copy("zh").site.meta, alternates: alternates("zh", "/") };

export default function Page() {
  return <Home lang="zh" />;
}
