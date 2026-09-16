import "../globals.css";
import type { Lang } from "../../lib/i18n";

/**
 * The document, once per language.
 *
 * English and Chinese are separate root layouts rather than one layout with a
 * toggle, purely so `<html lang>` is honest in the markup that ships. A
 * browser, a screen reader and a search engine all read that attribute before
 * any JavaScript runs, and a Chinese page announcing itself as English gets
 * the wrong font stack, the wrong line-breaking rules and the wrong voice.
 *
 * The cost is that moving between the two is a full page load instead of a
 * client transition — which is the right trade for a language switch, since
 * every string on the page is changing anyway.
 */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html
      lang={lang === "zh" ? "zh-CN" : "en"}
      data-lang={lang}
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Noto's CJK faces are served in unicode-range slices, so an English
            page requests the stylesheet and downloads none of the glyphs. */}
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,200;0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,200;1,9..40,300&family=DM+Serif+Display:ital@0;1&family=Noto+Sans+SC:wght@200;300;400;500&family=Noto+Serif+SC:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
