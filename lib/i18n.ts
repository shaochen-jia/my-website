/**
 * Two languages, one set of components.
 *
 * English lives at the root (`/work/order-reporting`) because those URLs are
 * already indexed and shared; Chinese mirrors them one segment down
 * (`/zh/work/order-reporting`). That asymmetry is deliberate — the alternative,
 * moving English to `/en/*`, would break every link that already exists.
 *
 * Nothing here touches React, so the same helpers are used by the toggle in
 * the browser and by `generateMetadata` on the server.
 */

export type Lang = "en" | "zh";

export const LANGS: Lang[] = ["en", "zh"];

export const ZH_PREFIX = "/zh";

/** The site's own origin, used for `alternates` in page metadata. */
export const SITE = "https://jiashaochen.com";

export function langOf(pathname: string): Lang {
  return pathname === ZH_PREFIX || pathname.startsWith(`${ZH_PREFIX}/`) ? "zh" : "en";
}

/** Strip the locale segment: `/zh/work/x` → `/work/x`, `/zh` → `/`. */
export function toRoot(pathname: string): string {
  if (pathname === ZH_PREFIX) return "/";
  if (pathname.startsWith(`${ZH_PREFIX}/`)) return pathname.slice(ZH_PREFIX.length);
  return pathname;
}

/** The same page in the other language. Used by the header toggle. */
export function pathFor(pathname: string, lang: Lang): string {
  const root = toRoot(pathname);
  if (lang === "en") return root;
  return root === "/" ? ZH_PREFIX : `${ZH_PREFIX}${root}`;
}

/**
 * Prefix an internal href for the language currently being rendered.
 *
 * Every link inside a view goes through this, so a Chinese page never falls
 * back into the English tree by accident — which is the failure mode that made
 * the first draft of this feel broken rather than bilingual.
 */
export function href(lang: Lang, path: string): string {
  return lang === "zh" ? (path === "/" ? ZH_PREFIX : `${ZH_PREFIX}${path}`) : path;
}

/**
 * A page inside the main site. That site is one document with its pages behind
 * the hash, so these are plain links rather than client-side navigations.
 */
export function home(lang: Lang, page = ""): string {
  return `${href(lang, "/")}${page ? `#${page}` : ""}`;
}

/** `alternates` for `metadata`, so each page declares its counterpart. */
export function alternates(lang: Lang, path: string) {
  return {
    canonical: `${SITE}${href(lang, path)}`,
    languages: {
      "en-AU": `${SITE}${path}`,
      "zh-CN": `${SITE}${href("zh", path)}`,
    },
  };
}
