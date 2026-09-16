"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { D, INK, MONO, PAPER, SANS, T, metaStyle, monoStyle } from "../_design/tokens";
import { LANG_TOGGLE_CSS, LangToggle } from "../components/LangToggle";
import { copy } from "../../content/copy";
import { href, type Lang } from "../../lib/i18n";
import {
  Download, FolderTree, REPO, RecordingToText, SyncLog, Window,
} from "./product-parts";

const CSS = `
  .p-pad   { padding: clamp(72px, 9vw, 130px) clamp(20px, 7vw, 110px); }
  .p-hero  { padding: clamp(118px, 15vw, 180px) clamp(20px, 7vw, 110px) clamp(72px, 9vw, 120px); }
  .p-2     { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: clamp(34px, 5vw, 84px); align-items: center; }
  .p-3     { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 1px; background: ${T.rule}; border: 1px solid ${T.rule}; }
  .p-4     { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: clamp(20px, 3vw, 40px); }
  .p-faq   { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.35fr); gap: clamp(18px, 4vw, 64px); }

  /* Three tracks, so the product name sits flush left and the switch flush
     right while nothing in between can push either off its edge. */
  .p-head  { padding: 13px clamp(20px, 7vw, 110px); display: grid;
             grid-template-columns: auto 1fr; align-items: center; column-gap: 18px; }
  .p-head-r{ justify-self: end; display: flex; align-items: center; gap: 20px; }
  .p-head a, .p-head span { line-height: 1; }

  ${LANG_TOGGLE_CSS}

  @media (max-width: 900px) {
    .p-2, .p-3, .p-4, .p-faq { grid-template-columns: 1fr; }
    .p-3 { gap: 1px; }
  }
  @media (max-width: 520px) {
    .p-head-r { gap: 13px; }
    .p-head-case { display: none; }
  }
`;

function Shot({ src, cap }: { src: string; cap: string }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{ margin: 0 }}
    >
      <div style={{
        border: `1px solid ${T.rule}`, background: "#fff", padding: 10,
        boxShadow: "0 24px 60px -34px rgba(0,0,0,0.25)",
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={cap} style={{ width: "100%", height: "auto", display: "block" }} />
      </div>
      <figcaption style={{ ...monoStyle(T.faint), marginTop: 12, lineHeight: 1.65 }}>{cap}</figcaption>
    </motion.figure>
  );
}

function Feature({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ background: PAPER, padding: "clamp(26px, 3vw, 40px)" }}
    >
      <div style={{ ...monoStyle(T.faint), marginBottom: 18 }}>{n}</div>
      <h3 style={{
        fontSize: 17, fontWeight: 500, color: T.strong, marginBottom: 10, letterSpacing: "-0.01em",
      }}>{title}</h3>
      <p style={{ fontSize: 14.5, lineHeight: 1.72, color: T.soft }}>{body}</p>
    </motion.div>
  );
}

function Q({ q, a }: { q: string; a: React.ReactNode }) {
  return (
    <div className="p-faq" style={{ borderTop: `1px solid ${T.rule}`, padding: "24px 0" }}>
      <p style={{ fontSize: 15.5, color: T.strong, fontWeight: 500, lineHeight: 1.5 }}>{q}</p>
      <p style={{ fontSize: 14.5, lineHeight: 1.75, color: T.soft }}>{a}</p>
    </div>
  );
}

const SHOTS = [
  "/moodle-downloader/app-dashboard.png",
  "/moodle-downloader/app-setup.png",
  "/moodle-downloader/folders-weeks.png",
  "/moodle-downloader/week-summary.png",
];

export default function ProductPage({ lang }: { lang: Lang }) {
  const c = copy(lang).product;
  const site = copy(lang).site;
  const dl = <Download label={c.download.label} subLabel={c.download.sub} />;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main style={{ fontFamily: SANS, background: PAPER }}>

        {/* ── header ── */}
        <header className="p-head" style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 60,
          backdropFilter: "blur(14px)", background: "rgba(10,10,10,0.72)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}>
          <span style={{ ...metaStyle(D.strong) }}>{c.productName}</span>
          <span className="p-head-r">
            <Link href={href(lang, "/work/moodle-downloader")} className="p-head-case"
                  style={{ ...metaStyle(D.soft), textDecoration: "none" }}>
              {c.nav.caseStudy}
            </Link>
            <a href={REPO} target="_blank" rel="noopener noreferrer"
               style={{ ...metaStyle(D.soft), textDecoration: "none" }}>{c.nav.github}</a>
            <LangToggle lang={lang} tone="ink" />
          </span>
        </header>

        {/* ── hero ── */}
        <section className="p-hero" style={{ background: INK, color: D.body }}>
          <div className="p-2">
            <div>
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}
                style={{ ...monoStyle(D.faint), marginBottom: 26 }}
              >
                {c.hero.kicker}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: SANS, fontWeight: 300,
                  fontSize: "clamp(40px, 6.4vw, 82px)", lineHeight: 1.02,
                  letterSpacing: "-0.04em", color: D.strong, marginBottom: 26,
                }}
              >
                {c.hero.title[0]}<br />{c.hero.title[1]}<br />{c.hero.title[2]}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.28 }}
                style={{
                  fontSize: "clamp(16px, 1.9vw, 19px)", lineHeight: 1.65,
                  color: D.body, maxWidth: "40ch", marginBottom: 40, fontWeight: 300,
                }}
              >
                {c.hero.lead}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.42 }}
              >
                {dl}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <Window title={c.hero.windowTitle}>
                <SyncLog lines={c.syncLog} />
              </Window>
            </motion.div>
          </div>
        </section>

        {/* ── the numbers ── */}
        <section style={{ background: INK, paddingBottom: "clamp(60px, 8vw, 96px)" }}>
          <div className="p-pad" style={{ paddingTop: 0, paddingBottom: 0 }}>
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "clamp(24px, 4vw, 56px)", borderTop: `1px solid ${D.rule}`, paddingTop: 40,
            }}>
              {c.numbers.map(([n, l]) => (
                <motion.div
                  key={l}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6 }}
                >
                  <div style={{
                    fontFamily: SANS, fontWeight: 200, fontSize: "clamp(40px, 5vw, 68px)",
                    lineHeight: 1, letterSpacing: "-0.04em", color: D.strong,
                  }}>{n}</div>
                  <div style={{ ...metaStyle(D.soft), marginTop: 14, lineHeight: 1.6, maxWidth: "18ch" }}>
                    {l}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── what you get ── */}
        <section className="p-pad">
          <h2 style={{
            fontFamily: SANS, fontWeight: 300, fontSize: "clamp(28px, 4vw, 50px)",
            lineHeight: 1.08, letterSpacing: "-0.03em", color: T.strong,
            maxWidth: "17ch", marginBottom: "clamp(40px, 5vw, 64px)",
          }}>
            {c.features.title}
          </h2>

          <div className="p-3">
            {c.features.items.map((f, i) => (
              <Feature key={f.title} n={`0${i + 1}`} title={f.title} body={f.body} />
            ))}
          </div>
        </section>

        {/* ── folder result ── */}
        <section className="p-pad" style={{ background: "#F3F0EA" }}>
          <div className="p-2">
            <div>
              <p style={{ ...metaStyle(T.faint), marginBottom: 20 }}>{c.folders.label}</p>
              <h2 style={{
                fontFamily: SANS, fontWeight: 300, fontSize: "clamp(26px, 3.6vw, 44px)",
                lineHeight: 1.1, letterSpacing: "-0.03em", color: T.strong,
                maxWidth: "15ch", marginBottom: 22,
              }}>
                {c.folders.title}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: T.soft, maxWidth: "40ch" }}>
                {c.folders.body1}
                <span style={{ fontFamily: MONO, fontSize: 14 }}>_Other</span>
                {c.folders.body2}
              </p>
            </div>
            <Window title={c.folders.windowTitle} tone="paper">
              <FolderTree madeForYou={c.folders.madeForYou} />
            </Window>
          </div>
        </section>

        {/* ── screenshots ── */}
        <section className="p-pad">
          <p style={{ ...metaStyle(T.faint), marginBottom: "clamp(30px, 4vw, 48px)" }}>{c.shotsLabel}</p>
          <div className="p-4">
            {SHOTS.map((src, i) => <Shot key={src} src={src} cap={c.shots[i]} />)}
          </div>
        </section>

        {/* ── transcripts ── */}
        <section className="p-pad" style={{ background: "#F3F0EA" }}>
          <div className="p-2">
            <div>
              <p style={{ ...metaStyle(T.faint), marginBottom: 20 }}>{c.transcripts.label}</p>
              <h2 style={{
                fontFamily: SANS, fontWeight: 300, fontSize: "clamp(26px, 3.6vw, 44px)",
                lineHeight: 1.1, letterSpacing: "-0.03em", color: T.strong,
                maxWidth: "16ch", marginBottom: 22,
              }}>
                {c.transcripts.title}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: T.soft, maxWidth: "40ch", marginBottom: 18 }}>
                {c.transcripts.body}
              </p>
              <p style={{ fontSize: 14.5, lineHeight: 1.75, color: T.faint, maxWidth: "40ch" }}>
                {c.transcripts.note}
              </p>
            </div>
            <RecordingToText
              clipTitle={c.transcripts.clipTitle}
              arrow={c.transcripts.arrow}
              docPath={c.transcripts.docPath}
              transcript={c.transcripts.transcript}
              splitByChar={lang === "zh"}
            />
          </div>
        </section>

        {/* ── trust ── */}
        <section className="p-pad" style={{ background: INK, color: D.body }}>
          <div className="p-2">
            <div>
              <p style={{ ...metaStyle(D.faint), marginBottom: 20 }}>{c.trust.label}</p>
              <h2 style={{
                fontFamily: SANS, fontWeight: 300, fontSize: "clamp(26px, 3.6vw, 44px)",
                lineHeight: 1.1, letterSpacing: "-0.03em", color: D.strong,
                maxWidth: "16ch", marginBottom: 22,
              }}>
                {c.trust.title}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: D.body, maxWidth: "40ch" }}>
                {c.trust.body}
              </p>
            </div>
            <div style={{ display: "grid", gap: 1, background: D.rule, border: `1px solid ${D.rule}` }}>
              {c.trust.items.map(([t, b]) => (
                <div key={t} style={{ background: INK, padding: "20px 22px" }}>
                  <p style={{ fontSize: 15, color: D.strong, fontWeight: 500, marginBottom: 6 }}>{t}</p>
                  <p style={{ fontSize: 13.5, lineHeight: 1.7, color: D.soft }}>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── faq ── */}
        <section className="p-pad">
          <h2 style={{
            fontFamily: SANS, fontWeight: 300, fontSize: "clamp(26px, 3.6vw, 44px)",
            lineHeight: 1.1, letterSpacing: "-0.03em", color: T.strong,
            marginBottom: "clamp(30px, 4vw, 48px)",
          }}>
            {c.faq.title}
          </h2>
          {c.faq.items.map(([q, a]) => <Q key={q} q={q} a={a} />)}
          <div style={{ borderTop: `1px solid ${T.rule}` }} />
        </section>

        {/* ── final cta ── */}
        <section className="p-pad" style={{
          background: INK, color: D.body, textAlign: "center",
        }}>
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: SANS, fontWeight: 200, fontSize: "clamp(34px, 5.6vw, 76px)",
              lineHeight: 1.02, letterSpacing: "-0.04em", color: D.strong,
              marginBottom: 26, maxWidth: "16ch", marginInline: "auto",
            }}
          >
            {c.cta.title}
          </motion.h2>
          <p style={{
            fontSize: 16, lineHeight: 1.7, color: D.body,
            maxWidth: "40ch", margin: "0 auto 40px", fontWeight: 300,
          }}>
            {c.cta.body}
          </p>
          <div style={{ display: "flex", justifyContent: "center" }}>
            {dl}
          </div>

          <div style={{
            marginTop: "clamp(56px, 7vw, 88px)", paddingTop: 30,
            borderTop: `1px solid ${D.rule}`, display: "flex",
            justifyContent: "space-between", flexWrap: "wrap", gap: 18, textAlign: "left",
          }}>
            <Link href={href(lang, "/")} style={{ ...metaStyle(D.soft), textDecoration: "none" }}>
              {site.name}
            </Link>
            <span style={{ display: "flex", gap: 26, flexWrap: "wrap" }}>
              <Link href={href(lang, "/work/moodle-downloader")} style={{ ...metaStyle(D.soft), textDecoration: "none" }}>
                {c.cta.howBuilt}
              </Link>
              <a href={REPO} target="_blank" rel="noopener noreferrer"
                 style={{ ...metaStyle(D.soft), textDecoration: "none" }}>{c.cta.source}</a>
            </span>
          </div>
        </section>
      </main>
    </>
  );
}
