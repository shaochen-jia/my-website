import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { SITE, alternates, type Lang } from "./i18n";

/**
 * The main site is a single hand-written document (`site/index.html`) with its
 * scripts in `public/site`. Every page of it has its own address, and this
 * sends each one with its words already in the HTML, so search engines and slow
 * connections can read it before any script runs.
 */
const read = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), ...p), "utf8");

type Pair = [string, string];
type Site = {
  slugs: Record<string, string>;
  title: (id: string, l: number) => string;
  path: (id: string, l: number) => string;
  body: (id: string, l: number) => string;
  about: (id: string, l: number) => string | null;
  /** An essay's month, `2026-08`. Null for anything else. */
  written: (id: string) => string | null;
};

/** The same files the browser runs, minus anything that draws. */
function load(): Site {
  const ctx = vm.createContext({ F: {}, MOB: false, PH: null });
  const src = ["content.js", "articles.js", "forms.js", "pages.js"].map((f) => read("public", "site", f)).join("\n");
  return vm.runInContext(
    `let L=0;const lang=()=>L;${src}
    BLOCK.lead=b=>'<section class="blk"><p class="lead">'+b.t[L]+'</p></section>';
    ({slugs:SLUG,title:titleOf,path:pathOf,written:id=>ART[id]?ART[id].date.replace('.','-'):null,body:(id,l)=>{L=l;return innerHTMLOf(id)},
      about:(id,l)=>{const c=CASE[id],a=ART[id],t=p=>p[l];if(a)return l?a.dek:a.zdek;if(!c)return null;
        return l?t(c.line)+' '+[c.role,c.org,c.time].map(t).join(', ')+'.':t(c.line)+[c.role,c.org,c.time].map(t).join('，')+'。'}})`,
    ctx,
  ) as Site;
}

const INTRO: Record<string, Pair> = {
  home: [
    "贾少宸，产品与 FDE（前线部署工程师）。把混乱的业务，做成能上线的 AI 产品。",
    "Shaochen Jia builds data and AI products, from first interview to launch. Product and forward deployed engineering.",
  ],
  work: [
    "贾少宸的作品：企业数据与 AI Agent、流程自动化、产品分析等四段实习，以及三个个人和课程项目。",
    "Work by Shaochen Jia: four internships across data and AI agents, automation and product analysis, plus three projects.",
  ],
  writing: [
    "贾少宸写的文章：AI Agent、token 成本，以及藏在代码里的失败。",
    "Essays by Shaochen Jia on AI agents, token costs and the failures code hides.",
  ],
};

const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Who this is, for search engines. Only facts the pages already show. */
function facts(site: Site, id: string, l: number, url: string, title: string, about: string) {
  const zh = l === 0;
  const person = {
    "@type": "Person",
    "@id": `${SITE}/#person`,
    name: zh ? "贾少宸" : "Shaochen Jia",
    alternateName: zh ? "Shaochen Jia" : "贾少宸",
    givenName: "Shaochen",
    familyName: "Jia",
    url: SITE,
    description: INTRO.home[l],
    affiliation: { "@type": "CollegeOrUniversity", name: zh ? "莫纳什大学" : "Monash University", url: "https://www.monash.edu" },
    sameAs: ["https://www.linkedin.com/in/shaochen-jia-394b04311/", "https://github.com/shaochen-jia"],
  };
  const written = site.written(id);
  const page = {
    "@type": written ? "BlogPosting" : id === "home" ? "ProfilePage" : "WebPage",
    "@id": url,
    url,
    [written ? "headline" : "name"]: title,
    description: about,
    inLanguage: zh ? "zh-CN" : "en",
    ...(written ? { datePublished: written, author: { "@id": person["@id"] }, image: `${SITE}/share-${zh ? "zh" : "en"}.png` } : {}),
    ...(id === "home" ? { mainEntity: { "@id": person["@id"] } } : {}),
  };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [person, page] }).replace(/</g, "\\u003c");
}

/** Every address: `[]` is English home, `["zh","work","shopcli"]` a Chinese case. */
export function sitePaths(): string[][] {
  const pages = ["/", ...Object.values(load().slugs)];
  return ["", "/zh"].flatMap((pre) => pages.map((p) => `${pre}${p}`.split("/").filter(Boolean)));
}

export function sitePage(segments: string[]): Response {
  const site = load();
  const lang: Lang = segments[0] === "zh" ? "zh" : "en";
  const l = lang === "en" ? 1 : 0;
  const root = `/${(lang === "zh" ? segments.slice(1) : segments).join("/")}`;
  const id = root === "/" ? "home" : Object.keys(site.slugs).find((k) => site.slugs[k] === root);
  if (!id) return new Response("Not found", { status: 404 });
  const inner = id !== "home";
  const title = attr(site.title(id, l));
  const about = (INTRO[id]?.[l] ?? site.about(id, l) ?? "").replace(/<br>/g, "");
  const description = attr(about);
  const alt = alternates(lang, root);
  const share = `${SITE}/share-${lang}.png`;
  const meta = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${alt.canonical}">`,
    ...Object.entries(alt.languages).map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}">`),
    `<link rel="icon" href="/favicon.ico" sizes="48x48">`,
    `<link rel="icon" href="/icon.svg" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${lang === "zh" ? "贾少宸" : "Shaochen Jia"}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${alt.canonical}">`,
    `<meta property="og:image" content="${share}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="${lang === "zh" ? "贾少宸，产品与 FDE" : "Shaochen Jia, product and forward deployed engineering"}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${facts(site, id, l, alt.canonical, site.title(id, l), about)}</script>`,
  ].join("\n");
  // Only this page's language is sent. The other waits in an attribute for the language button.
  const pair = /<span data-zh>((?:(?!<\/span>)[\s\S])*)<\/span><span data-en>((?:(?!<\/span>)[\s\S])*)<\/span>/g;
  const html = read("site", "index.html")
    .replace(pair, (_, zh: string, en: string) =>
      l ? `<span data-en data-other="${attr(zh)}">${en}</span>` : `<span data-zh data-other="${attr(en)}">${zh}</span>`)
    .replace("{{LANG}}", lang === "zh" ? "zh-CN" : "en")
    .replace("{{BODY}}", [lang === "en" && "en", inner && "inner"].filter(Boolean).join(" "))
    .replace("{{HIDE_HOME}}", inner ? " hidden" : "")
    .replace("{{HIDE_INNER}}", inner ? "" : " hidden")
    .replace("{{INNER}}", () => (inner ? site.body(id, l) : ""))
    .replace(/\{\{GO:([a-z-]+)\}\}/g, (_, k: string) => `href="${site.path(k, l)}" data-go="${k}"`)
    .replace("{{META}}", () => meta);
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
