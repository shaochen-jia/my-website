import fs from "node:fs";
import path from "node:path";
import { SITE, alternates, type Lang } from "./i18n";

/**
 * The main site is a single hand-written document (`site/index.html`) with its
 * scripts in `public/site`. Both languages are in the page; this fills in which
 * one shows first, plus the head tags search engines and link previews read.
 */
const TEXT = {
  en: {
    description: "Shaochen Jia builds data and AI products, from first interview to launch. Product and forward deployed engineering.",
    html: "en",
  },
  zh: {
    description: "贾少宸，产品与 FDE。把混乱的业务，做成能上线的 AI 产品。",
    html: "zh-CN",
  },
};

export function sitePage(lang: Lang): Response {
  const t = TEXT[lang];
  const alt = alternates(lang, "/");
  const meta = [
    `<title>Shaochen Jia</title>`,
    `<meta name="description" content="${t.description}">`,
    `<link rel="canonical" href="${alt.canonical}">`,
    ...Object.entries(alt.languages).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`),
    `<link rel="icon" href="/favicon.ico">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="Shaochen Jia">`,
    `<meta property="og:description" content="${t.description}">`,
    `<meta property="og:url" content="${lang === "zh" ? `${SITE}/zh` : SITE}">`,
  ].join("\n");
  const html = fs
    .readFileSync(path.join(process.cwd(), "site", "index.html"), "utf8")
    .replace("{{LANG}}", t.html)
    .replace("{{BODY}}", lang === "en" ? "en" : "")
    .replace("{{META}}", () => meta);
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
