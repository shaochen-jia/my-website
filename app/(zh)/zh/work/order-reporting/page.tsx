import OrderReporting from "../../../../_views/order-reporting";
import { copy } from "../../../../../content/copy";
import { alternates } from "../../../../../lib/i18n";

export const metadata = {
  ...copy("zh").order.meta,
  alternates: alternates("zh", "/work/order-reporting"),
};

export default function Page() {
  return <OrderReporting lang="zh" />;
}
