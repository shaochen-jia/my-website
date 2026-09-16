import type { Metadata } from "next";
import { Shell } from "../_design/shell";
import { copy } from "../../content/copy";
import { alternates } from "../../lib/i18n";

export const metadata: Metadata = {
  ...copy("en").site.meta,
  alternates: alternates("en", "/"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Shell lang="en">{children}</Shell>;
}
