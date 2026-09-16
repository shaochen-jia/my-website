import type { Metadata } from "next";
import { Shell } from "../_design/shell";
import { copy } from "../../content/copy";
import { alternates } from "../../lib/i18n";

export const metadata: Metadata = {
  ...copy("zh").site.meta,
  alternates: alternates("zh", "/"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Shell lang="zh">{children}</Shell>;
}
