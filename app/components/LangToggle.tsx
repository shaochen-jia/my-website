"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pathFor, type Lang } from "../../lib/i18n";
import { COPY } from "../../content/copy";

/**
 * Language switch — a globe and the name of the language you would get.
 *
 * It reads the current path rather than taking an href, so every page gets the
 * same behaviour for free and a link can never point at the wrong translation.
 * The label names the *destination* ("中文" while you are reading English), which
 * is the one convention people read without thinking; labelling it with the
 * current language makes half of all users click it to find out.
 *
 * `hreflang` is set because these are genuinely two documents, not a widget
 * state — that is the whole reason the Chinese pages live at their own URLs.
 */
export function LangToggle({
  lang,
  tone = "paper",
}: {
  lang: Lang;
  tone?: "paper" | "ink";
}) {
  const pathname = usePathname() ?? "/";
  const target: Lang = lang === "en" ? "zh" : "en";
  const { label, aria } = COPY[lang].site.toggle;
  const onInk = tone === "ink";

  return (
    <Link
      href={pathFor(pathname, target)}
      hrefLang={target === "zh" ? "zh-CN" : "en-AU"}
      aria-label={aria}
      title={aria}
      className="lang-toggle"
      data-tone={onInk ? "ink" : "paper"}
    >
      <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.4" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="8" cy="8" rx="2.8" ry="6.4" stroke="currentColor" strokeWidth="1.1" />
        <path d="M1.9 5.9h12.2M1.9 10.1h12.2" stroke="currentColor" strokeWidth="1.1" />
      </svg>
      <span>{label}</span>
    </Link>
  );
}

/**
 * Styles ship once, from the same file as the markup, so a header that imports
 * the toggle cannot forget to import its CSS.
 */
export const LANG_TOGGLE_CSS = `
  .lang-toggle {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 5px 11px 5px 9px;
    border-radius: 999px;
    border: 1px solid transparent;
    text-decoration: none;
    line-height: 1;
    font-size: 11px;
    letter-spacing: 0.1em;
    white-space: nowrap;
    transition: color .3s ease, border-color .3s ease, background .3s ease;
  }
  .lang-toggle span { line-height: 1; }
  .lang-toggle[data-tone="paper"] { color: #635F59; border-color: #E2DED6; }
  .lang-toggle[data-tone="paper"]:hover { color: #0A0A0A; border-color: #0A0A0A; }
  .lang-toggle[data-tone="ink"] { color: rgba(255,255,255,0.56); border-color: rgba(255,255,255,0.18); }
  .lang-toggle[data-tone="ink"]:hover { color: rgba(255,255,255,0.95); border-color: rgba(255,255,255,0.55); }
  @media (max-width: 400px) {
    .lang-toggle { padding: 4px 8px 4px 7px; gap: 5px; letter-spacing: 0.04em; }
  }
`;
