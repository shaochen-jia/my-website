import OrderReporting from "../../../_views/order-reporting";
import { copy } from "../../../../content/copy";
import { alternates } from "../../../../lib/i18n";

export const metadata = {
  ...copy("en").order.meta,
  alternates: alternates("en", "/work/order-reporting"),
};

export default function Page() {
  return <OrderReporting lang="en" />;
}
