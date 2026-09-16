"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { INK, MONO, PAPER, SANS, T, TYPE, metaStyle, monoStyle } from "./tokens";

/**
 * Long-form typography.
 *
 * Deliberately not the same as the case-study scale. A case study is scanned —
 * short measure, big jumps, lots of air between blocks. An essay is read start
 * to finish, so the body is a size larger, the measure is wider, and the
 * rhythm between paragraphs is tighter. Same palette and same rules; different
 * job, different setting.
 */

export const ARTICLE_CSS = `
  .ax-wrap  { padding: clamp(96px, 12vw, 168px) clamp(20px, 8vw, 132px) clamp(72px, 9vw, 128px); }
  .ax-head  { padding: 14px clamp(20px, 8vw, 132px); display: flex;
              align-items: center; justify-content: space-between; gap: 20px; }
  .ax-head a, .ax-head span { line-height: 1; }
  .ax-foot  { padding: 40px clamp(20px, 8vw, 132px); }
  .ax-col   { max-width: 40rem; }

  .ax-list  { display: grid; gap: 0; }
  .ax-item  { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: clamp(20px, 4vw, 72px);
              align-items: baseline; padding: clamp(26px, 3vw, 40px) 0;
              border-top: 1px solid ${T.rule}; text-decoration: none; }
  .ax-item:last-of-type { border-bottom: 1px solid ${T.rule}; }
  .ax-item .ax-title { transition: opacity .3s ease; }
  .ax-item:hover .ax-title { opacity: .55; }

  @media (max-width: 720px) {
    .ax-item { grid-template-columns: 1fr; gap: 10px; }
    .ax-foot { flex-direction: column; align-items: flex-start; gap: 18px; }
  }
`;

export function ArticleHeader() {
  return (
    <header className="ax-head" style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      backdropFilter: "blur(14px)", background: "rgba(250,249,247,0.82)",
      borderBottom: `1px solid ${T.rule}`,
    }}>
      <Link href="/writing" style={{ ...metaStyle(T.soft), textDecoration: "none" }}>
        &larr;&nbsp; Writing
      </Link>
      <Link href="/" style={{ ...metaStyle(T.faint), textDecoration: "none" }}>
        Shaochen Jia
      </Link>
    </header>
  );
}

export function Title({ children, dek, date, read }: {
  children: React.ReactNode; dek: string; date: string; read: string;
}) {
  return (
    <div className="ax-col" style={{ marginBottom: "clamp(44px, 5vw, 72px)" }}>
      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}
        style={{ ...monoStyle(T.faint), marginBottom: 26 }}
      >
        {date} &nbsp;·&nbsp; {read}
      </motion.p>
      <motion.h1
        className="font-serif"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontSize: "clamp(34px, 5.5vw, 62px)", lineHeight: 1.03,
          letterSpacing: "-0.03em", color: T.strong,
        }}
      >
        {children}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.25 }}
        style={{
          fontSize: "clamp(18px, 2vw, 21px)", lineHeight: 1.6, color: T.soft,
          marginTop: 24, fontWeight: 300,
        }}
      >
        {dek}
      </motion.p>
    </div>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="ax-col" style={{
      fontSize: 18, lineHeight: 1.72, color: T.body, marginBottom: 24,
    }}>{children}</p>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-serif ax-col" style={{
      fontSize: "clamp(23px, 2.8vw, 33px)", lineHeight: 1.15, letterSpacing: "-0.02em",
      color: T.strong, margin: "clamp(48px, 5vw, 72px) 0 20px",
    }}>{children}</h2>
  );
}

export function C({ children }: { children: React.ReactNode }) {
  return (
    <code style={{
      fontFamily: MONO, fontSize: "0.88em", background: T.wash,
      padding: "1px 5px", borderRadius: 2, color: T.strong,
    }}>{children}</code>
  );
}

export function Pre({ children, caption }: { children: string; caption?: string }) {
  return (
    <figure className="ax-col" style={{ margin: "0 0 24px" }}>
      <pre style={{
        fontFamily: MONO, fontSize: 13, lineHeight: 1.75, color: T.body,
        background: T.wash, padding: "18px 20px", overflowX: "auto",
        borderLeft: `1px solid ${T.rule}`, whiteSpace: "pre",
      }}>{children}</pre>
      {caption && (
        <figcaption style={{ ...monoStyle(T.faint), marginTop: 10, lineHeight: 1.6 }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** A sentence worth stopping on. Set larger, in the serif, with air around it. */
export function Pull({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-serif ax-col" style={{
      fontSize: "clamp(21px, 2.4vw, 28px)", lineHeight: 1.35, letterSpacing: "-0.015em",
      color: T.strong, margin: "clamp(40px, 4vw, 60px) 0", paddingLeft: 22,
      borderLeft: `1px solid ${T.strong}`,
    }}>{children}</p>
  );
}

export function UL({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="ax-col" style={{ margin: "0 0 24px", padding: 0, listStyle: "none" }}>
      {items.map((it, i) => (
        <li key={i} style={{ display: "flex", gap: 14, marginBottom: 12 }}>
          <span style={{ ...monoStyle(T.faint), flexShrink: 0, lineHeight: 1.72 }}>
            {String(i + 1).padStart(2, "0")}
          </span>
          <span style={{ fontSize: 18, lineHeight: 1.72, color: T.body }}>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** A small two-by-two, drawn in rules. Used where a taxonomy is the argument. */
export function Quad({ rows, colHeads, rowHeads }: {
  rows: [string, string][]; colHeads: [string, string]; rowHeads: [string, string];
}) {
  return (
    <div className="ax-col" style={{ margin: "clamp(36px, 4vw, 56px) 0" }}>
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr 1fr", gap: 1 }}>
        <span />
        {colHeads.map((h) => (
          <span key={h} style={{ ...metaStyle(T.soft), paddingBottom: 12 }}>{h}</span>
        ))}
        {rows.map((r, i) => (
          <Row key={rowHeads[i]} head={rowHeads[i]} cells={r} />
        ))}
      </div>
    </div>
  );
}

function Row({ head, cells }: { head: string; cells: [string, string] }) {
  return (
    <>
      <span style={{
        ...metaStyle(T.soft), borderTop: `1px solid ${T.rule}`,
        padding: "16px 20px 16px 0", maxWidth: "10ch", lineHeight: 1.6,
      }}>{head}</span>
      {cells.map((c, i) => (
        <span key={i} style={{
          fontSize: 15, lineHeight: 1.6, color: T.body,
          borderTop: `1px solid ${T.rule}`, padding: "16px 16px 16px 0",
        }}>{c}</span>
      ))}
    </>
  );
}

export function Footer() {
  return (
    <footer className="ax-foot" style={{
      borderTop: `1px solid ${T.rule}`, background: PAPER,
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <Link href="/" className="font-serif" style={{ fontSize: 21, color: INK, textDecoration: "none" }}>
        Shaochen Jia
      </Link>
      <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
        {[
          ["Writing", "/writing"],
          ["Email", "mailto:kevjia476@gmail.com"],
          ["GitHub", "https://github.com/shaochen-jia"],
        ].map(([l, h]) => (
          <a key={l} href={h} target={h.startsWith("http") ? "_blank" : undefined}
             rel="noopener noreferrer" style={{ ...metaStyle(T.soft), textDecoration: "none" }}>
            {l}
          </a>
        ))}
      </div>
    </footer>
  );
}

export function Article({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: ARTICLE_CSS }} />
      <main style={{ fontFamily: SANS, background: PAPER, minHeight: "100vh" }}>
        <ArticleHeader />
        <article className="ax-wrap">{children}</article>
        <Footer />
      </main>
    </>
  );
}

export { TYPE, T, metaStyle, monoStyle };
