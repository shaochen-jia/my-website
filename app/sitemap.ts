import type { MetadataRoute } from "next";
import { SITE, alternates, langOf, toRoot } from "../lib/i18n";
import { sitePaths } from "../lib/site";

/** Every page in both languages. New cases and essays appear here by themselves. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...sitePaths().map((p) => `/${p.join("/")}`), "/moodle-downloader", "/zh/moodle-downloader"];
  return paths.map((p) => {
    const { canonical, languages } = alternates(langOf(p), toRoot(p));
    return { url: canonical === `${SITE}/` ? SITE : canonical, alternates: { languages } };
  });
}
