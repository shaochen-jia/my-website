"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LANG_TOGGLE_CSS, LangToggle } from "../components/LangToggle";
import { copy } from "../../content/copy";
import { href, type Lang } from "../../lib/i18n";
import {
  D, INK, MONO, PAPER, SANS, T, TYPE, Tone,
  displayItalic, metaStyle, monoStyle, surface, tone,
} from "./tokens";

/* ─── page chrome ─────────────────────────────────────────────────────────── */

export const CASE_CSS = `
  .cx-pad      { padding: clamp(80px, 11vw, 168px) clamp(20px, 8vw, 132px); }
  .cx-pad-tight{ padding: clamp(56px, 7vw, 104px) clamp(20px, 8vw, 132px); }
  .cx-foot     { padding: 40px clamp(20px, 8vw, 132px); }

  /* The header is a three-track grid, not a space-between flex row: with
     flex, the middle label sits between two items of unequal width and so
     lands wherever they leave it — visibly off-centre. Equal 1fr side tracks
     put it on the page's true centre line regardless of what flanks it.
     Every cell centres on the cross axis too, so an 11px letterspaced label
     and a 12.5px mono string share one optical baseline. */
  .cx-head     { padding: 14px clamp(20px, 8vw, 132px); display: grid;
                 grid-template-columns: 1fr auto 1fr; align-items: center; column-gap: 20px; }
  /* Columns are named rather than left to auto-placement: the middle label is
     hidden below 860px, and an auto-placed right group would then slide into
     the track it vacated instead of staying on the right edge. */
  .cx-head-l   { grid-column: 1; justify-self: start; }
  .cx-head-mid { grid-column: 2; justify-self: center; text-align: center; }
  .cx-head-r   { grid-column: 3; justify-self: end; display: flex; align-items: center; gap: 20px; }
  .cx-head a, .cx-head span { line-height: 1; }

  ${LANG_TOGGLE_CSS}

  /* An editorial page is asymmetric: text sits in a narrow measure on the
     left and the right stays open. Equal halves read as a spec sheet. */
  .cx-split    { display: grid; grid-template-columns: minmax(0,7fr) minmax(0,5fr); gap: clamp(32px, 5vw, 88px); align-items: start; }
  .cx-split-r  { display: grid; grid-template-columns: minmax(0,5fr) minmax(0,7fr); gap: clamp(32px, 5vw, 88px); align-items: start; }
  .cx-two      { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 4vw, 72px); align-items: start; }
  .cx-three    { display: grid; grid-template-columns: repeat(3, 1fr); }
  .cx-fourcol  { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 0 clamp(28px, 4vw, 72px); }

  .cx-rail { position: fixed; right: clamp(14px, 2.4vw, 34px); top: 50%; transform: translateY(-50%); z-index: 60;
             display: flex; flex-direction: column; gap: 13px; align-items: flex-end; }
  .cx-tick { position: relative; height: 1px; border: 0; padding: 0; cursor: pointer; background: currentColor;
             width: 16px; opacity: .32; transition: width .32s cubic-bezier(.16,1,.3,1), opacity .32s ease; }
  .cx-tick[data-on="1"] { width: 34px; opacity: 1; }
  .cx-tick:hover { width: 34px; opacity: .8; }
  .cx-tick::before {
    content: attr(data-label); position: absolute; right: calc(100% + 12px); top: 50%;
    transform: translateY(-50%) translateX(4px);
    font-family: ${SANS}; font-size: 10px; letter-spacing: .18em; text-transform: uppercase;
    white-space: nowrap; opacity: 0; transition: all .28s ease; pointer-events: none; color: currentColor;
  }
  .cx-tick:hover::before { opacity: .75; transform: translateY(-50%) translateX(0); }

  @media (max-width: 1080px) { .cx-rail { display: none; } }
  @media (max-width: 860px) {
    .cx-split, .cx-split-r, .cx-two, .cx-three, .cx-fourcol { grid-template-columns: 1fr; }
    .cx-split, .cx-split-r { gap: 40px; }
    .cx-foot { flex-direction: column; align-items: flex-start; gap: 18px; }
    .cx-head-mid { display: none; }
  }
  /* Below this the engagement dateline is the first thing worth losing — the
     back link and the language switch both have to stay reachable. */
  @media (max-width: 640px) {
    .cx-head { padding-left: 20px; padding-right: 20px; column-gap: 12px; }
    .cx-head-r { gap: 14px; }
    .cx-head-meta { display: none; }
  }
`;

export function Reveal({
  children, delay = 0, style,
}: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ─── rail ────────────────────────────────────────────────────────────────── */

export type SectionRef = { id: string; label: string };

export function Rail({ sections }: { sections: SectionRef[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const [onInk, setOnInk] = useState(true);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!hit) return;
        setActive(hit.target.id);
        // The rail sits over whichever section it happens to be crossing, so
        // it has to invert with the surface or it disappears on ink.
        setOnInk((hit.target as HTMLElement).dataset.tone === "ink");
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections]);

  return (
    <nav className="cx-rail" aria-label="Sections" style={{ color: onInk ? "#fff" : INK }}>
      {sections.map((s) => (
        <button
          key={s.id}
          className="cx-tick"
          data-on={active === s.id ? "1" : "0"}
          data-label={s.label}
          aria-label={s.label}
          aria-current={active === s.id ? "true" : undefined}
          onClick={() =>
            document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        />
      ))}
    </nav>
  );
}

/* ─── structure ───────────────────────────────────────────────────────────── */

export function Section({
  id, t = "paper", tight, children,
}: { id: string; t?: Tone; tight?: boolean; children: React.ReactNode }) {
  return (
    <section
      id={id}
      data-tone={t}
      className={tight ? "cx-pad-tight" : "cx-pad"}
      style={{ background: surface(t), color: tone(t).body }}
    >
      {children}
    </section>
  );
}

/** Section marker: an index, a name, and a rule running to the edge. */
export function Mark({ n, label, t = "paper" }: { n: string; label: string; t?: Tone }) {
  const c = tone(t);
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginBottom: 28 }}>
      <span style={{ ...monoStyle(c.faint) }}>{n}</span>
      <span style={metaStyle(c.soft)}>{label}</span>
      <span style={{ flex: 1, height: 1, background: c.rule, transform: "translateY(-4px)" }} />
    </div>
  );
}

export function Title({
  children, t = "paper", style,
}: { children: React.ReactNode; t?: Tone; style?: React.CSSProperties }) {
  return (
    <h2
      className="font-serif"
      style={{
        fontSize: TYPE.title, lineHeight: 1.02, letterSpacing: "-0.025em",
        color: tone(t).strong, whiteSpace: "pre-line", maxWidth: "18ch", ...style,
      }}
    >
      {children}
    </h2>
  );
}

export function Lead({ children, t = "paper" }: { children: React.ReactNode; t?: Tone }) {
  return (
    <p style={{
      fontSize: TYPE.lead, lineHeight: 1.6, color: tone(t).strong,
      maxWidth: "34ch", fontWeight: 300, letterSpacing: "-0.01em",
    }}>{children}</p>
  );
}

/** Body copy is capped at a readable measure — never the full column width. */
export function Body({
  children, t = "paper", style,
}: { children: React.ReactNode; t?: Tone; style?: React.CSSProperties }) {
  return (
    <p style={{
      fontSize: TYPE.body, lineHeight: 1.78, color: tone(t).body,
      maxWidth: "60ch", marginTop: 20, ...style,
    }}>{children}</p>
  );
}

export function Note({ children, t = "paper" }: { children: React.ReactNode; t?: Tone }) {
  return (
    <p style={{
      fontSize: TYPE.small, lineHeight: 1.7, color: tone(t).soft, maxWidth: "58ch", marginTop: 16,
    }}>{children}</p>
  );
}

export function Rule({ t = "paper", style }: { t?: Tone; style?: React.CSSProperties }) {
  return <div style={{ height: 1, background: tone(t).rule, ...style }} />;
}

/* ─── figures ─────────────────────────────────────────────────────────────── */

/**
 * A number, set large and light. Weight stays at 300 even at 232px: at that
 * size the scale already carries the emphasis, and a heavy weight would only
 * make it shout. Proportional figures, not tabular — `tabular-nums` widens
 * every digit to a zero and looks slack at display sizes.
 */
export function Figure({
  value, label, note, t = "paper", size = "lg",
}: {
  value: string; label: string; note?: string; t?: Tone; size?: "lg" | "sm";
}) {
  const c = tone(t);
  return (
    <div>
      <div
        style={{
          fontFamily: SANS, fontWeight: 300,
          fontSize: size === "lg" ? TYPE.figure : TYPE.figureSm,
          lineHeight: 0.86, letterSpacing: "-0.045em", color: c.strong,
        }}
      >
        {value}
      </div>
      <div style={{ ...metaStyle(c.soft), marginTop: size === "lg" ? 26 : 16, maxWidth: "22ch", lineHeight: 1.7 }}>
        {label}
      </div>
      {note && (
        <div style={{ ...monoStyle(c.faint), marginTop: 8, maxWidth: "30ch", lineHeight: 1.6 }}>{note}</div>
      )}
    </div>
  );
}

/** A whole section that is one number. Used sparingly — it is the loudest
 *  device on the page and stops working if it appears more than twice. */
export function Spread({
  value, label, children, t = "ink",
}: { value: string; label: string; children?: React.ReactNode; t?: Tone }) {
  const c = tone(t);
  return (
    <div className="cx-split" style={{ alignItems: "end" }}>
      <Reveal>
        <div style={{
          fontFamily: SANS, fontWeight: 200,
          fontSize: "clamp(76px, 19vw, 300px)", lineHeight: 0.8,
          letterSpacing: "-0.055em", color: c.strong,
        }}>
          {value}
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div style={{ ...metaStyle(c.soft), lineHeight: 1.8, maxWidth: "26ch" }}>{label}</div>
        {children && <div style={{ marginTop: 20 }}>{children}</div>}
      </Reveal>
    </div>
  );
}

/** Figures in a row, separated by rules rather than boxed in cards. */
export function FigureRow({
  items, t = "paper",
}: { items: { value: string; label: string; note?: string }[]; t?: Tone }) {
  const c = tone(t);
  return (
    <div className="cx-three">
      {items.map((f, i) => (
        <Reveal key={f.label} delay={i * 0.08}>
          <div style={{
            borderLeft: i === 0 ? "none" : `1px solid ${c.rule}`,
            paddingLeft: i === 0 ? 0 : "clamp(18px, 3vw, 44px)",
            paddingRight: "clamp(12px, 2vw, 32px)",
          }}>
            <Figure {...f} t={t} size="sm" />
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ─── lists ───────────────────────────────────────────────────────────────── */

/** Term/description pairs on hairlines. Replaces bordered cards. */
export function Facts({
  items, t = "paper",
}: { items: { term: string; desc: string }[]; t?: Tone }) {
  const c = tone(t);
  return (
    <dl style={{ margin: 0 }}>
      {items.map((f, i) => (
        <div key={f.term} style={{ borderTop: `1px solid ${c.rule}`, padding: "20px 0" }}>
          <dt style={{ display: "flex", gap: 14, alignItems: "baseline" }}>
            <span style={monoStyle(c.faint)}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ fontSize: TYPE.body, color: c.strong, fontWeight: 400 }}>{f.term}</span>
          </dt>
          <dd style={{
            margin: "6px 0 0 34px", fontSize: TYPE.small, lineHeight: 1.7, color: c.soft, maxWidth: "46ch",
          }}>{f.desc}</dd>
        </div>
      ))}
      <div style={{ borderTop: `1px solid ${c.rule}` }} />
    </dl>
  );
}

/** A numbered sequence. Hairline spine, no filled circles. */
export function Steps({
  items, t = "paper",
}: { items: { title: string; desc?: string }[]; t?: Tone }) {
  const c = tone(t);
  return (
    <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
      {items.map((s, i) => (
        <li key={s.title} style={{ display: "flex", gap: "clamp(16px, 2.5vw, 34px)" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
            <span style={{ ...monoStyle(c.faint), lineHeight: 1.5 }}>{String(i + 1).padStart(2, "0")}</span>
            {i < items.length - 1 && <span style={{ width: 1, flex: 1, background: c.rule, marginTop: 6 }} />}
          </div>
          <div style={{ paddingBottom: i < items.length - 1 ? 30 : 0, flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: TYPE.body, color: c.strong, fontWeight: 400, lineHeight: 1.5 }}>{s.title}</p>
            {s.desc && (
              <p style={{ fontSize: TYPE.small, lineHeight: 1.7, color: c.soft, marginTop: 6, maxWidth: "52ch" }}>
                {s.desc}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Two columns of steps, before against after. Separated by a rule. */
export function Compare({
  before, after, t = "paper",
}: {
  before: { head: string; foot: string; steps: string[] };
  after: { head: string; foot: string; steps: string[] };
  t?: Tone;
}) {
  const c = tone(t);
  const col = (d: typeof before, dim: boolean) => (
    <div>
      <p style={{ ...metaStyle(dim ? c.faint : c.strong), marginBottom: 24 }}>{d.head}</p>
      <ol style={{ margin: 0, padding: 0, listStyle: "none" }}>
        {d.steps.map((s, i) => (
          <li key={s} style={{
            display: "flex", gap: 14, alignItems: "baseline",
            padding: "11px 0", borderTop: i === 0 ? "none" : `1px solid ${c.rule}`,
          }}>
            <span style={monoStyle(c.faint)}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ fontSize: TYPE.small, color: dim ? c.soft : c.strong, lineHeight: 1.55 }}>{s}</span>
          </li>
        ))}
      </ol>
      <p style={{ ...monoStyle(dim ? c.faint : c.body), marginTop: 22, lineHeight: 1.7 }}>{d.foot}</p>
    </div>
  );
  return (
    <div className="cx-two">
      <Reveal>{col(before, true)}</Reveal>
      <Reveal delay={0.12}>{col(after, false)}</Reveal>
    </div>
  );
}

/**
 * Two magnitudes drawn at their true ratio.
 *
 * The version this replaces filled a bar to 93% to mean "93% less", which
 * reads as 93% *of* something — the opposite of the claim. Here the bars are
 * the values, so a tenth as long looks like a tenth. Single series, so no
 * legend: the labels name what is plotted.
 */
export function Ratio({
  items, unitLabel, t = "paper",
}: { items: { label: string; value: number; display: string }[]; unitLabel: string; t?: Tone }) {
  const c = tone(t);
  const max = Math.max(...items.map((i) => i.value));
  return (
    <div>
      <p style={{ ...metaStyle(c.soft), marginBottom: 26 }}>{unitLabel}</p>
      {items.map((it, i) => (
        <div key={it.label} style={{ marginTop: i ? 26 : 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 9 }}>
            <span style={{ fontSize: TYPE.small, color: c.body }}>{it.label}</span>
            <span style={{ fontFamily: SANS, fontSize: 21, fontWeight: 300, color: c.strong, letterSpacing: "-0.02em" }}>
              {it.display}
            </span>
          </div>
          <div style={{ height: 10, background: c.wash, position: "relative" }}>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.14 }}
              style={{
                position: "absolute", inset: 0, transformOrigin: "left",
                width: `${(it.value / max) * 100}%`,
                background: c.strong,
                borderRadius: "0 3px 3px 0",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Plain checked list for deliverables — two columns, hairline rows. */
export function Ledger({ items, t = "ink" }: { items: string[]; t?: Tone }) {
  const c = tone(t);
  return (
    <div className="cx-fourcol">
      {items.map((d) => (
        <div key={d} style={{ borderTop: `1px solid ${c.rule}`, padding: "13px 0", display: "flex", gap: 12 }}>
          <span style={{ ...monoStyle(c.faint), flexShrink: 0 }}>&#47;&#47;</span>
          <span style={{ fontSize: TYPE.small, color: c.body, lineHeight: 1.55 }}>{d}</span>
        </div>
      ))}
    </div>
  );
}

/** Takeaways as a numbered editorial list, not cards. */
export function Takeaways({
  items, t = "paper",
}: { items: { title: string; body: string }[]; t?: Tone }) {
  const c = tone(t);
  return (
    <div>
      {items.map((l, i) => (
        <Reveal key={l.title} delay={i * 0.06}>
          <div className="cx-split" style={{ borderTop: `1px solid ${c.rule}`, padding: "34px 0", alignItems: "start" }}>
            <div style={{ display: "flex", gap: 18, alignItems: "baseline" }}>
              <span style={monoStyle(c.faint)}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-serif" style={{
                fontSize: "clamp(19px, 2.2vw, 27px)", lineHeight: 1.15,
                letterSpacing: "-0.02em", color: c.strong, maxWidth: "20ch",
              }}>{l.title}</h3>
            </div>
            <p style={{ fontSize: TYPE.small, lineHeight: 1.8, color: c.soft, maxWidth: "50ch" }}>{l.body}</p>
          </div>
        </Reveal>
      ))}
      <div style={{ borderTop: `1px solid ${c.rule}` }} />
    </div>
  );
}

/* ─── hero, header, footer ────────────────────────────────────────────────── */

/**
 * `cta` is how a case study points at the thing itself — a reader convinced
 * halfway down should not have to go back to the index to find the product.
 *
 * There is deliberately no Writing link here. Writing is a section of the
 * site's front door, not a sibling of the case study you are currently in;
 * repeating it in every sub-page header made the nav look like a global menu
 * that the rest of the page then failed to honour.
 */
export function Header({
  right, cta, lang = "en",
}: { right: string; cta?: { label: string; href: string }; lang?: Lang }) {
  const c = copy(lang).site;
  return (
    <header className="cx-head" style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      backdropFilter: "blur(14px)", background: "rgba(250,249,247,0.82)",
      borderBottom: `1px solid ${T.rule}`,
    }}>
      <Link
        href={href(lang, "/")}
        className="cx-head-l"
        style={{ ...metaStyle(T.soft), textDecoration: "none" }}
      >
        &larr;&nbsp; {c.chrome.index}
      </Link>

      <span className="cx-head-mid" style={metaStyle(T.faint)}>{c.chrome.caseStudy}</span>

      <span className="cx-head-r">
        {cta && (
          <Link href={href(lang, cta.href)} style={{
            ...metaStyle(T.strong), textDecoration: "none",
            borderBottom: `1px solid ${T.strong}`, paddingBottom: 3,
          }}>
            {cta.label}
          </Link>
        )}
        <span className="cx-head-meta" style={monoStyle(T.faint)}>{right}</span>
        <LangToggle lang={lang} />
      </span>
    </header>
  );
}

export function Hero({
  kicker, title, italic, lead, stack, lang = "en", children,
}: {
  kicker: string; title: string; italic: string; lead: string;
  stack: string[]; lang?: Lang; children?: React.ReactNode;
}) {
  return (
    <section
      id="overview"
      data-tone="ink"
      className="cx-pad"
      style={{
        background: INK, color: D.body, minHeight: "92vh",
        display: "flex", flexDirection: "column", justifyContent: "flex-end",
        paddingTop: "clamp(120px, 16vw, 200px)",
      }}
    >
      {children}

      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.8 }}
        style={{ ...monoStyle(D.soft), marginBottom: 30 }}
      >
        {kicker}
      </motion.p>

      <motion.h1
        className="font-serif"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontSize: TYPE.display, lineHeight: 0.94, letterSpacing: "-0.035em",
          color: D.strong, marginBottom: 34,
        }}
      >
        {title}<br />
        <em style={{ color: D.faint, fontStyle: displayItalic(lang) }}>{italic}</em>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.9 }}
        style={{
          fontSize: TYPE.lead, lineHeight: 1.65, color: D.body,
          maxWidth: "46ch", fontWeight: 300, marginBottom: 52,
        }}
      >
        {lead}
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.9 }}
        style={{ display: "flex", flexWrap: "wrap", gap: "0 22px", rowGap: 8 }}
      >
        {stack.map((s) => (
          <span key={s} style={monoStyle(D.faint)}>{s}</span>
        ))}
      </motion.div>
    </section>
  );
}

export function Footer({ lang = "en" }: { lang?: Lang }) {
  const c = copy(lang).site;
  return (
    <footer className="cx-foot" style={{
      borderTop: `1px solid ${T.rule}`, background: PAPER,
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <Link href={href(lang, "/")} className="font-serif"
            style={{ fontSize: 21, color: INK, textDecoration: "none" }}>
        {c.name}
      </Link>
      <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
        {[
          [c.foot.email, "mailto:kevjia476@gmail.com"],
          [c.foot.linkedin, "https://www.linkedin.com/in/shaochen-jia-394b04311/"],
          [c.foot.github, "https://github.com/shaochen-jia"],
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

export { MONO, SANS, TYPE, T, D, INK, PAPER, metaStyle, monoStyle, tone };
export type { Tone, Lang };
