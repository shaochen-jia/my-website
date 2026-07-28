"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// ─── Section config ───────────────────────────────────────────────────────────

const SECTIONS = [
  { id: "overview",     label: "Overview",     color: "#0A0A0A" },
  { id: "problem",      label: "Problem",      color: "#E11D48" },
  { id: "process",      label: "Process",      color: "#8B5CF6" },
  { id: "product",      label: "Product",      color: "#EC4899" },
  { id: "discovery",    label: "Discovery",    color: "#0EA5E9" },
  { id: "architecture", label: "Architecture", color: "#10B981" },
  { id: "security",     label: "Security",     color: "#F97316" },
  { id: "results",      label: "Results",      color: "#EAB308" },
  { id: "learnings",    label: "Learnings",    color: "#6366F1" },
];

const REPO = "https://github.com/shaochen-jia/Moodle-Downloader";

// Drop screenshots into /public/moodle-downloader/ using these file names.
// Any file that is missing simply hides itself.
const SHOTS = [
  { src: "/moodle-downloader/app-dashboard.png", cap: "Dashboard — one button, a live sync log, and per-unit file counts." },
  { src: "/moodle-downloader/app-setup.png",     cap: "Setup — courses are discovered automatically; ★ marks units starred on Moodle." },
  { src: "/moodle-downloader/folders-weeks.png", cap: "Every unit gets Week 00–12, Assignments and _Other, kept current automatically." },
  { src: "/moodle-downloader/folders-assignments.png", cap: "Assignment briefs and rubrics, one folder each, plus a generated assessment index." },
];

const PAGE_CSS = `
  /* ── section padding ── */
  .cs-pad       { padding: 120px 160px; }
  .cs-pad-hero  { padding: 140px 160px 100px; position: relative; }

  /* ── header / footer ── */
  .cs-header { padding: 18px 80px; }
  .cs-footer { padding: 40px 80px; }

  /* ── grids ── */
  .cs-2col       { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
  .cs-2col-sm    { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
  .cs-2col-data  { display: grid; grid-template-columns: 5fr 7fr; gap: 60px; align-items: start; }
  .cs-2col-learn { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; max-width: 900px; }
  .cs-3col       { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; }
  .cs-4col       { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
  .cs-time-bar   { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px; align-items: center; }
  .cs-gallery    { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }

  /* ── hero stats ── */
  .cs-hero-stats { display: flex; gap: 0; flex-wrap: nowrap; }
  .cs-hero-divider { width: 1px; background: rgba(255,255,255,0.1); margin: 0 40px; flex-shrink: 0; }

  /* ── toc ── */
  .toc-wrap { position: fixed; left: 24px; top: 50%; transform: translateY(-50%); z-index: 100; }
  .toc-panel {
    background: #fff; border: 3px solid #000; padding: 12px 10px; border-radius: 8px;
    box-shadow: 4px 4px 0 #000; display: flex; flex-direction: column; align-items: center;
  }
  .toc-btn {
    position: relative; width: 36px; height: 44px; border: none; background: transparent;
    cursor: pointer; padding: 0; margin: -3px; transition: transform 300ms ease-out;
    -webkit-tap-highlight-color: transparent; outline: none;
  }
  .toc-btn::after {
    position: absolute; content: ''; top: 3px; left: 0; width: 36px; height: 36px;
    background-color: var(--c); border-radius: 6px; border: 3px solid #000;
    box-shadow: 3px 3px 0 0 #000; pointer-events: none;
    transition: 300ms cubic-bezier(0.175,0.885,0.32,1.275);
  }
  .toc-btn::before {
    position: absolute; content: attr(data-label); left: calc(100% + 10px); top: 50%;
    transform: translateY(-50%) translateX(-6px) scale(0.7);
    font-family: 'DM Sans', sans-serif; font-size: 11px; letter-spacing: 0.1em;
    text-transform: uppercase; font-weight: 500; padding: 5px 9px; background: #fff; color: #000;
    border: 2px solid #000; border-radius: 4px; box-shadow: 2px 2px 0 #000; pointer-events: none;
    opacity: 0; visibility: hidden; white-space: nowrap;
    transition: all 280ms cubic-bezier(0.175,0.885,0.32,1.275), opacity 200ms ease;
  }
  .toc-btn:hover { transform: scale(1.5) translateX(4px); z-index: 99; }
  .toc-btn:hover::before { opacity: 1; visibility: visible; transform: translateY(-50%) translateX(0) scale(1); }
  .toc-btn:active::after { transform: translate(2px, 2px); box-shadow: 1px 1px 0 0 #000; }
  .toc-btn:hover + .toc-btn { transform: scale(1.25) translateX(3px); z-index: 9; }
  .toc-btn:hover + .toc-btn + .toc-btn { transform: scale(1.1); }
  .toc-btn:has(+ .toc-btn:hover) { transform: scale(1.25) translateX(3px); z-index: 9; }
  .toc-btn:has(+ .toc-btn + .toc-btn:hover) { transform: scale(1.1); }

  /* ── repo button ── */
  .cs-repo-btn {
    display: inline-flex; align-items: center; gap: 10px; padding: 14px 26px; border-radius: 999px;
    background: #fff; color: #0A0A0A; text-decoration: none; font-size: 13px; letter-spacing: 0.06em;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .cs-repo-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(255,255,255,0.16); }

  /* ── 1024px ── */
  @media (max-width: 1024px) {
    .cs-pad      { padding: 100px 80px; }
    .cs-pad-hero { padding: 120px 80px 80px; }
    .cs-header   { padding: 18px 48px; }
    .cs-footer   { padding: 32px 48px; }
    .toc-wrap    { display: none; }
  }

  /* ── 768px ── */
  @media (max-width: 768px) {
    .cs-pad       { padding: 72px 28px; }
    .cs-pad-hero  { padding: 100px 28px 60px; }
    .cs-header    { padding: 14px 20px; }
    .cs-footer    { padding: 28px 20px; flex-direction: column; gap: 16px; align-items: flex-start; }
    .cs-header-right { display: none; }
    .cs-2col      { grid-template-columns: 1fr; gap: 36px; }
    .cs-2col-sm   { grid-template-columns: 1fr; gap: 24px; }
    .cs-2col-data { grid-template-columns: 1fr; gap: 36px; }
    .cs-2col-learn{ grid-template-columns: 1fr; }
    .cs-3col      { grid-template-columns: 1fr 1fr; }
    .cs-4col      { grid-template-columns: 1fr 1fr; }
    .cs-time-bar  { grid-template-columns: 1fr 1fr; }
    .cs-gallery   { grid-template-columns: 1fr; gap: 20px; }
    .toc-wrap     { display: none; }
  }

  /* ── 540px ── */
  @media (max-width: 540px) {
    .cs-pad       { padding: 56px 16px; }
    .cs-pad-hero  { padding: 80px 16px 48px; }
    .cs-3col      { grid-template-columns: 1fr; }
    .cs-4col      { grid-template-columns: 1fr; }
    .cs-time-bar  { grid-template-columns: 1fr; }
    .cs-hero-stats { flex-direction: column; gap: 24px; }
    .cs-hero-divider { display: none; }
    .cs-header-center { display: none; }
  }
`;

// ─── helpers ─────────────────────────────────────────────────────────────────

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Reveal({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

function SectionHead({ label, color, title }: { label: string; color: string; title: string }) {
  return (
    <Reveal style={{ marginBottom: "56px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: color, flexShrink: 0 }} />
        <span style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#AAAAAA" }}>{label}</span>
        <div style={{ flex: 1, height: "1px", background: "#EBEBEB" }} />
      </div>
      <h2 className="font-serif" style={{ fontSize: "clamp(28px, 4.5vw, 60px)", lineHeight: 1.05, letterSpacing: "-0.025em", whiteSpace: "pre-line" }}>{title}</h2>
    </Reveal>
  );
}

/** Renders a screenshot only once it is confirmed to load, so the gallery
 *  stays clean while images are still being added. */
function Shot({ src, cap }: { src: string; cap: string }) {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const probe = new Image();
    probe.onload = () => setOk(true);
    probe.src = src;
  }, [src]);

  if (!ok) return null;
  return (
    <figure style={{ margin: 0 }}>
      <div style={{
        aspectRatio: "16 / 10", borderRadius: "16px", border: "1px solid #E4E0DA",
        background: "#F5F5F3", overflow: "hidden", padding: "18px",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={cap}
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block", borderRadius: "6px" }}
        />
      </div>
      <figcaption style={{ fontSize: "12px", lineHeight: 1.6, color: "#6B6B6B", marginTop: "12px" }}>{cap}</figcaption>
    </figure>
  );
}

function FlowStep({ n, text, accent, last }: { n: number; text: string; accent: string; last?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
      <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
        <div style={{
          width: "32px", height: "32px", borderRadius: "50%",
          background: accent, color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "13px", fontWeight: 600, flexShrink: 0,
        }}>
          {n}
        </div>
        <p style={{ fontSize: "14px", lineHeight: 1.4, marginLeft: "14px", color: "#2A2A2A" }}>{text}</p>
      </div>
      {!last && (
        <div style={{ width: "2px", height: "24px", background: `${accent}40`, margin: "4px 0 4px 15px", alignSelf: "flex-start" }} />
      )}
    </div>
  );
}

// ─── page ────────────────────────────────────────────────────────────────────

export default function CaseStudy() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />

      {/* ── SIDEBAR TOC ── */}
      <nav className="toc-wrap" aria-label="Page sections">
        <div className="toc-panel">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              className="toc-btn"
              style={{ "--c": s.color } as React.CSSProperties}
              data-label={s.label}
              onClick={() => scrollTo(s.id)}
              aria-label={`Go to ${s.label}`}
            />
          ))}
        </div>
      </nav>

      <main style={{ fontFamily: "'DM Sans', sans-serif" }}>

        {/* ── TOP NAV ── */}
        <header className="cs-header" style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          backdropFilter: "blur(16px)", background: "rgba(255,255,255,0.88)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}>
          <Link href="/" style={{ fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#6B6B6B", textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
            ← Back
          </Link>
          <p className="cs-header-center" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#AAAAAA" }}>Case Study</p>
          <p className="cs-header-right" style={{ fontSize: "11px", letterSpacing: "0.12em", color: "#AAAAAA" }}>Open Source · 2026</p>
        </header>

        {/* ─────────────────────────────────────────────────────────────────────
            01 · OVERVIEW
        ───────────────────────────────────────────────────────────────────── */}
        <section id="overview" className="cs-pad-hero" style={{ background: "#0A0A0A", color: "#fff", minHeight: "90vh", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <div style={{ position: "absolute", top: "50%", left: 0, transform: "translateY(-60%)", overflow: "hidden", pointerEvents: "none", zIndex: 0, width: "100%" }}>
            <p className="font-serif" style={{ fontSize: "clamp(60px, 18vw, 260px)", color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.06)", lineHeight: 1, whiteSpace: "nowrap", marginLeft: "-0.02em" }}>
              Open Source
            </p>
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              style={{ fontSize: "clamp(9px,1.5vw,11px)", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "32px" }}
            >
              Independent Product &nbsp;·&nbsp; Design, Build &amp; Release &nbsp;·&nbsp; Jul 2026
            </motion.p>

            <motion.h1
              className="font-serif"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontSize: "clamp(36px, 6.5vw, 92px)", lineHeight: 0.95, letterSpacing: "-0.03em", marginBottom: "28px" }}
            >
              Moodle<br />
              <em style={{ color: "rgba(255,255,255,0.45)" }}>Downloader</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              style={{ fontSize: "clamp(14px,2vw,17px)", lineHeight: 1.75, color: "rgba(255,255,255,0.55)", maxWidth: "640px", marginBottom: "44px" }}
            >
              A desktop app that keeps every lecture slide, tutorial sheet and assignment brief
              published on a university Moodle filed into weekly folders — on its own, all semester,
              for students who have never opened a terminal.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="cs-hero-stats"
            >
              {[
                { n: "0",   sub: "Passwords handled", color: "#10B981" },
                { n: "3h",  sub: "Auto-sync cadence", color: "#8B5CF6" },
                { n: "13",  sub: "Folders per unit",  color: "#0EA5E9" },
              ].map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "stretch" }}>
                  {i > 0 && <div className="cs-hero-divider" />}
                  <div>
                    <p className="font-serif" style={{ fontSize: "clamp(36px, 6vw, 80px)", lineHeight: 1, color: s.color }}>{s.n}</p>
                    <p style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginTop: "8px" }}>{s.sub}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "48px", alignItems: "center" }}
            >
              {["Python", "Playwright", "BeautifulSoup", "CustomTkinter", "PyInstaller"].map(t => (
                <span key={t} style={{ fontSize: "11px", padding: "5px 12px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)", letterSpacing: "0.04em" }}>{t}</span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 1.05 }}
              style={{ marginTop: "36px" }}
            >
              <a className="cs-repo-btn" href={REPO} target="_blank" rel="noopener noreferrer">
                View on GitHub
                <span aria-hidden="true">↗</span>
              </a>
            </motion.div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────────────
            02 · PROBLEM
        ───────────────────────────────────────────────────────────────────── */}
        <section id="problem" className="cs-pad" style={{ background: "#fff" }}>
          <SectionHead label="02 · Problem" color="#E11D48" title={"Course material\narrives late, and\nnever in one place."} />

          <div className="cs-2col">
            <Reveal>
              <p style={{ fontSize: "clamp(15px,2vw,17px)", lineHeight: 1.8, color: "#2A2A2A", marginBottom: "24px" }}>
                Every unit publishes files across a dozen nested sections, and rarely all at once — slides land before class, worksheets during the week, solutions days later. Keeping a clean local copy means revisiting every unit, every week, and remembering what was already downloaded.
              </p>
              <p style={{ fontSize: "clamp(13px,1.8vw,15px)", lineHeight: 1.8, color: "#6B6B6B" }}>
                Existing browser extensions only shortened the clicking: the student still had to open each course page and decide what to grab. The real problem was not download speed — it was that the task depended on a person remembering to do it at all.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div style={{ borderLeft: "3px solid #E11D48", paddingLeft: "28px" }}>
                <p style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#AAAAAA", marginBottom: "24px" }}>Root causes identified</p>
                {[
                  { title: "Staggered publishing", desc: "Solutions and extra reading appear days after the lecture — one pass over a unit is never enough." },
                  { title: "Deeply nested structure", desc: "Weeks are sub-sections of a parent section, each holding further sub-sections; nothing sits on the course home page." },
                  { title: "Authentication friction", desc: "Any automation has to survive single sign-on and multi-factor authentication without ever holding a password." },
                  { title: "Non-technical audience", desc: "The people with this problem are not going to install Python, edit a config file, or run a command." },
                ].map((r, i) => (
                  <div key={i} style={{ marginBottom: "20px" }}>
                    <p style={{ fontSize: "14px", fontWeight: 500, color: "#0A0A0A", marginBottom: "4px" }}>{r.title}</p>
                    <p style={{ fontSize: "13px", lineHeight: 1.6, color: "#6B6B6B" }}>{r.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────────────
            03 · PROCESS
        ───────────────────────────────────────────────────────────────────── */}
        <section id="process" className="cs-pad" style={{ background: "#F5F5F3" }}>
          <SectionHead label="03 · Process" color="#8B5CF6" title="As-Is → To-Be" />

          <div className="cs-2col-sm">
            <Reveal>
              <div style={{ background: "#fff", border: "1px solid #E4E0DA", borderRadius: "20px", padding: "36px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "32px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E11D48" }} />
                  <p style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#AAAAAA" }}>As-Is · Manual</p>
                </div>
                {[
                  "Remember to check Moodle",
                  "Log in, open each unit",
                  "Expand every week section",
                  "Compare against local folder",
                  "Download the new files",
                  "File them by hand",
                ].map((step, i, arr) => (
                  <FlowStep key={i} n={i + 1} text={step} accent="#E11D48" last={i === arr.length - 1} />
                ))}
                <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid #EBEBEB" }}>
                  <p style={{ fontSize: "12px", color: "#AAAAAA" }}>⏱ <strong style={{ color: "#E11D48" }}>Weekly, per unit</strong> · Easy to forget · Late files missed</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div style={{ background: "#0A0A0A", border: "1px solid #1A1A1A", borderRadius: "20px", padding: "36px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "32px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#8B5CF6" }} />
                  <p style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)" }}>To-Be · Automated</p>
                </div>
                {[
                  "App wakes on its own",
                  "Session restored silently",
                  "Every section crawled",
                  "Manifest diffed",
                  "Only new files fetched",
                  "Filed into the right week",
                ].map((step, i, arr) => (
                  <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
                      <div style={{
                        width: "32px", height: "32px", borderRadius: "50%",
                        background: i === 0 ? "#8B5CF6" : i === arr.length - 1 ? "#10B981" : "rgba(139,92,246,0.2)",
                        border: "2px solid rgba(139,92,246,0.4)",
                        color: i === 0 || i === arr.length - 1 ? "#fff" : "rgba(139,92,246,0.8)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "13px", fontWeight: 600, flexShrink: 0,
                      }}>{i + 1}</div>
                      <p style={{ fontSize: "14px", lineHeight: 1.4, marginLeft: "14px", color: "rgba(255,255,255,0.75)" }}>{step}</p>
                    </div>
                    {i < arr.length - 1 && (
                      <div style={{ width: "2px", height: "24px", background: "rgba(139,92,246,0.2)", margin: "4px 0 4px 15px", alignSelf: "flex-start" }} />
                    )}
                  </div>
                ))}
                <div style={{ marginTop: "24px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)" }}>⚡ <strong style={{ color: "#10B981" }}>Every 3 hours</strong> · Nothing to remember · Late files self-collect</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} style={{ marginTop: "40px" }}>
            <div className="cs-time-bar" style={{ background: "#fff", border: "1px solid #E4E0DA", borderRadius: "16px", padding: "28px 32px" }}>
              <div>
                <p style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#AAAAAA", marginBottom: "8px" }}>Before</p>
                <p className="font-serif" style={{ fontSize: "clamp(28px,3vw,36px)", color: "#E11D48", lineHeight: 1 }}>Manual, weekly</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "100%", height: "6px", borderRadius: "3px", background: "#EBEBEB", overflow: "hidden" }}>
                  <div style={{ width: "100%", height: "100%", background: "linear-gradient(to right, #E11D48, #10B981)", borderRadius: "3px" }} />
                </div>
                <p style={{ fontSize: "11px", color: "#AAAAAA", letterSpacing: "0.1em" }}>Task removed, not shortened</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#AAAAAA", marginBottom: "8px" }}>After</p>
                <p className="font-serif" style={{ fontSize: "clamp(28px,3vw,36px)", color: "#10B981", lineHeight: 1 }}>Unattended</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ─────────────────────────────────────────────────────────────────────
            04 · PRODUCT
        ───────────────────────────────────────────────────────────────────── */}
        <section id="product" className="cs-pad" style={{ background: "#fff" }}>
          <SectionHead label="04 · Product" color="#EC4899" title={"Two screens,\nthen never again"} />

          <Reveal style={{ marginBottom: "48px" }}>
            <p style={{ fontSize: "clamp(14px,1.8vw,16px)", lineHeight: 1.8, color: "#2A2A2A", maxWidth: "720px" }}>
              Distribution was treated as part of the design, not an afterthought. The whole product is a single
              70&nbsp;MB file: no runtime to install, no admin rights, no command line. Setup asks two questions
              and shows a tick-list of courses it discovered by itself; after that the window exists only to
              answer &ldquo;is it working?&rdquo;
            </p>
          </Reveal>

          <div className="cs-gallery">
            {SHOTS.map((s, i) => (
              <Reveal key={s.src} delay={i * 0.08}>
                <Shot src={s.src} cap={s.cap} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────────────
            05 · DISCOVERY
        ───────────────────────────────────────────────────────────────────── */}
        <section id="discovery" className="cs-pad" style={{ background: "#F5F5F3" }}>
          <SectionHead label="05 · Discovery" color="#0EA5E9" title={"Reading the system\nbefore automating it"} />

          <div className="cs-2col-data">
            <Reveal>
              <p style={{ fontSize: "clamp(14px,1.8vw,16px)", lineHeight: 1.8, color: "#2A2A2A", marginBottom: "20px" }}>
                The first crawler returned nothing. The course home page carries no file links at all: this Moodle
                runs a custom course format where weeks are sub-sections of a <em>Learning</em> section, and each week
                holds further sub-sections (<em>Own-time</em>, <em>Real-time</em>, <em>Wrap-up</em>) that actually contain the material.
              </p>
              <p style={{ fontSize: "14px", lineHeight: 1.75, color: "#6B6B6B", marginBottom: "20px" }}>
                Mapping it meant fetching real pages and reading the markup: section numbers are not sequential
                (week 1 is section 7, week 2 is section 11), so the crawler walks section links breadth-first,
                builds a parent tree, and lets a child inherit its parent&apos;s week.
              </p>
              <p style={{ fontSize: "14px", lineHeight: 1.75, color: "#6B6B6B" }}>
                Course discovery uses the same AJAX endpoint the Moodle dashboard calls, which also exposes which
                courses the student has starred — so the tool can offer a list instead of asking anyone to copy an ID.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ padding: "24px", borderRadius: "16px", border: "1px solid #E4E0DA", background: "#FEF2F2" }}>
                  <p style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#E11D48", marginBottom: "16px" }}>Assumed — flat</p>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                    <div style={{ padding: "10px 20px", borderRadius: "8px", border: "2px solid #E11D48", fontSize: "13px", fontWeight: 500, color: "#E11D48", background: "#fff", textAlign: "center" }}>Course page</div>
                    <p style={{ fontSize: "11px", color: "#AAAAAA" }}>↓ expected file links here ↓</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", width: "100%" }}>
                      {["Week 1", "Week 2", "Week 3"].map(t => (
                        <div key={t} style={{ padding: "8px", borderRadius: "6px", border: "1.5px dashed #E11D48", fontSize: "12px", textAlign: "center", color: "#E11D48", background: "#fff" }}>{t}</div>
                      ))}
                    </div>
                    <p style={{ fontSize: "11px", color: "#E11D48", marginTop: "4px" }}>0 files found</p>
                  </div>
                </div>

                <div style={{ padding: "24px", borderRadius: "16px", border: "1px solid #0EA5E9", background: "#F0F9FF" }}>
                  <p style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#0EA5E9", marginBottom: "16px" }}>Actual — nested</p>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                    <div style={{ padding: "10px 20px", borderRadius: "8px", background: "#0EA5E9", fontSize: "13px", fontWeight: 500, color: "#fff", textAlign: "center" }}>Course → &ldquo;Learning&rdquo; section</div>
                    <p style={{ fontSize: "11px", color: "#AAAAAA" }}>↓ week sub-sections (7, 11, 15 …) ↓</p>
                    <div style={{ padding: "10px 20px", borderRadius: "8px", border: "2px solid #0EA5E9", fontSize: "13px", fontWeight: 500, color: "#0EA5E9", background: "#fff", textAlign: "center", width: "100%" }}>Week N</div>
                    <p style={{ fontSize: "11px", color: "#AAAAAA" }}>↓ inherits week from parent ↓</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", width: "100%" }}>
                      {["Own-time", "Real-time", "Wrap-up"].map(t => (
                        <div key={t} style={{ padding: "8px", borderRadius: "6px", border: "2px solid #0EA5E9", fontSize: "12px", textAlign: "center", color: "#0EA5E9", background: "#fff" }}>{t}</div>
                      ))}
                    </div>
                    <p style={{ fontSize: "11px", color: "#AAAAAA" }}>↓</p>
                    <div style={{ padding: "10px 20px", borderRadius: "8px", background: "#10B981", fontSize: "13px", fontWeight: 500, color: "#fff" }}>Week 01 folder</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────────────
            06 · ARCHITECTURE
        ───────────────────────────────────────────────────────────────────── */}
        <section id="architecture" className="cs-pad" style={{ background: "#fff" }}>
          <SectionHead label="06 · Architecture" color="#10B981" title="How one sync runs" />

          <Reveal>
            <div style={{ maxWidth: "720px", margin: "0 auto" }}>
              {[
                { n: "01", title: "Wake",            desc: "A logon trigger and a three-hour repeat start the sync silently; a lock file guarantees only one run at a time.", color: "#10B981" },
                { n: "02", title: "Session restore", desc: "Saved cookies are re-injected into a real browser context. If the session lapsed, renewal happens off-screen — invisible unless a human is genuinely required.", color: "#0EA5E9" },
                { n: "03", title: "Crawl",           desc: "Every section page is fetched breadth-first, following sub-section links until the whole tree is mapped.", color: "#8B5CF6" },
                { n: "04", title: "Classify",        desc: "Section titles are matched to weeks by configurable patterns; children inherit their parent's week, and assessment activities are routed separately.", color: "#EC4899" },
                { n: "05", title: "Diff",            desc: "Each candidate file is checked against a manifest of everything downloaded so far — and against the disk, so deleted files come back.", color: "#F97316" },
                { n: "06", title: "File",            desc: "New files only are written into the matching week folder; replaced versions land beside the originals instead of overwriting them.", color: "#EAB308" },
              ].map((step, i, arr) => (
                <div key={i} style={{ display: "flex", gap: "24px", alignItems: "stretch" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                    <div style={{
                      width: "44px", height: "44px", borderRadius: "50%",
                      background: step.color, color: "#fff",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "13px", fontWeight: 700, letterSpacing: "0.02em",
                    }}>
                      {step.n}
                    </div>
                    {i < arr.length - 1 && (
                      <div style={{ width: "2px", flex: 1, background: `${step.color}30`, margin: "4px 0" }} />
                    )}
                  </div>
                  <div style={{ paddingBottom: i < arr.length - 1 ? "28px" : 0, paddingTop: "8px", flex: 1 }}>
                    <p style={{ fontSize: "16px", fontWeight: 500, color: "#0A0A0A", marginBottom: "6px" }}>{step.title}</p>
                    <p style={{ fontSize: "14px", lineHeight: 1.65, color: "#6B6B6B" }}>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ─────────────────────────────────────────────────────────────────────
            07 · SECURITY
        ───────────────────────────────────────────────────────────────────── */}
        <section id="security" className="cs-pad" style={{ background: "#F5F5F3" }}>
          <SectionHead label="07 · Security" color="#F97316" title={"Never hold\nwhat you don't\nneed to hold"} />

          <div className="cs-2col">
            <Reveal>
              <p style={{ fontSize: "clamp(14px,1.8vw,16px)", lineHeight: 1.8, color: "#2A2A2A", marginBottom: "20px" }}>
                Asking students for their university password would have made the tool trivial to build and impossible
                to trust. Instead the login runs where it belongs: a real browser window on the institution&apos;s own
                sign-on page, complete with multi-factor authentication. The application never sees a credential.
              </p>
              <p style={{ fontSize: "14px", lineHeight: 1.75, color: "#6B6B6B", marginBottom: "20px" }}>
                What it does keep is the resulting session, stored locally outside the project directory so it can
                never be committed or synced to the cloud. Because session cookies die with the browser process,
                they are exported and re-injected on the next run — which is what makes unattended syncing possible
                at all.
              </p>
              <p style={{ fontSize: "14px", lineHeight: 1.75, color: "#6B6B6B" }}>
                Nothing leaves the machine: there is no server, no telemetry and no account. Console output prints
                paths relative to the download folder, so a shared screenshot never leaks a username.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                {[
                  { label: "University SSO + MFA", sub: "Runs in a real browser — user types, app watches", bg: "#0A0A0A", fg: "#fff", note: false },
                  { label: "↓ issues", sub: null, bg: null, fg: null, note: true },
                  { label: "Session cookies", sub: "Stored locally, outside the repo and cloud folders", bg: "#F97316", fg: "#fff", note: false },
                  { label: "↓ re-injected each run", sub: null, bg: null, fg: null, note: true },
                  { label: "Silent headless sync", sub: "No window, no password, no server", bg: "#10B981", fg: "#fff", note: false },
                ].map((row, i) =>
                  row.note ? (
                    <p key={i} style={{ fontSize: "12px", color: "#AAAAAA", textAlign: "center", margin: "6px 0" }}>{row.label}</p>
                  ) : (
                    <div key={i} style={{ padding: "14px 20px", borderRadius: "12px", background: row.bg ?? "#F5F5F3" }}>
                      <p style={{ fontSize: "14px", fontWeight: 500, color: row.fg ?? "#0A0A0A" }}>{row.label}</p>
                      {row.sub && <p style={{ fontSize: "11px", color: row.fg ? `${row.fg}AA` : "#AAAAAA", marginTop: "2px" }}>{row.sub}</p>}
                    </div>
                  )
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────────────
            08 · RESULTS
        ───────────────────────────────────────────────────────────────────── */}
        <section id="results" className="cs-pad" style={{ background: "#0A0A0A", color: "#fff" }}>
          <SectionHead label="08 · Results" color="#EAB308" title="Shipped outcomes" />

          <div className="cs-3col" style={{ marginBottom: "60px" }}>
            {[
              { n: "0",    label: "Passwords stored or transmitted",   color: "#10B981", sub: "Login stays inside university SSO" },
              { n: "0",    label: "Duplicate downloads across runs",    color: "#0EA5E9", sub: "Manifest-tracked incremental sync" },
              { n: "3h",   label: "Unattended sync interval",           color: "#8B5CF6", sub: "Plus one run at every logon" },
              { n: "13",   label: "Folders maintained per unit",        color: "#EC4899", sub: "Week 00–12, Assignments, _Other" },
              { n: "1",    label: "File to download, nothing to install", color: "#F97316", sub: "No Python, no admin rights" },
              { n: "2",    label: "Documentation languages",            color: "#EAB308", sub: "English and Simplified Chinese" },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div style={{ padding: "40px 32px", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "2px" }}>
                  <p className="font-serif" style={{ fontSize: "clamp(36px, 5.5vw, 72px)", lineHeight: 1, color: s.color, marginBottom: "12px" }}>{s.n}</p>
                  <p style={{ fontSize: "13px", lineHeight: 1.5, color: "rgba(255,255,255,0.6)", marginBottom: "8px" }}>{s.label}</p>
                  <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", letterSpacing: "0.06em" }}>{s.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "24px" }}>Deliverables</p>
            <div className="cs-4col">
              {[
                "Course-structure reverse engineering",
                "Breadth-first section crawler",
                "SSO session persistence",
                "Incremental manifest sync",
                "Assignment & assessment capture",
                "Desktop GUI (setup + dashboard)",
                "Background auto-sync service",
                "Bilingual docs + signed release",
              ].map((d, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <div style={{ width: "18px", height: "18px", borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>
                    <svg width="8" height="7" viewBox="0 0 8 7" fill="none"><path d="M1 3.5L3 5.5L7 1" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>{d}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2} style={{ marginTop: "56px" }}>
            <a className="cs-repo-btn" href={REPO} target="_blank" rel="noopener noreferrer">
              Source code and releases
              <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </section>

        {/* ─────────────────────────────────────────────────────────────────────
            09 · LEARNINGS
        ───────────────────────────────────────────────────────────────────── */}
        <section id="learnings" className="cs-pad" style={{ background: "#F5F5F3" }}>
          <SectionHead label="09 · Learnings" color="#6366F1" title="Key takeaways" />

          <div className="cs-2col-learn">
            {[
              { n: "01", title: "Remove the task, not the clicks", body: "Faster downloading still leaves a chore on the student. Only running unattended actually solves the problem the chore represents — that was a product decision, not a technical one." },
              { n: "02", title: "Read the system first", body: "The initial crawler failed because I automated an assumed structure. Fetching the real markup and mapping how weeks nest was what made everything downstream possible." },
              { n: "03", title: "Trust is a design constraint", body: "Keeping credentials out of the tool made it harder to build and is the reason it can be handed to a stranger. Security decided the architecture, not the other way round." },
              { n: "04", title: "Distribution is part of the product", body: "For a non-technical audience, a single double-clickable file with a window is the product. A perfect script nobody can install helps nobody." },
            ].map((l, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div style={{ padding: "32px", borderRadius: "16px", border: "1px solid #E4E0DA", background: "#fff" }}>
                  <p style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#6366F1", marginBottom: "14px" }}>{l.n}</p>
                  <h4 className="font-serif" style={{ fontSize: "clamp(17px,2vw,20px)", letterSpacing: "-0.01em", marginBottom: "12px" }}>{l.title}</h4>
                  <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#6B6B6B" }}>{l.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="cs-footer" style={{ borderTop: "1px solid #EBEBEB", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff" }}>
          <Link href="/" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", color: "#0A0A0A", textDecoration: "none" }}>Shaochen Jia</Link>
          <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
            <a href="mailto:kevjia476@gmail.com" style={{ fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B6B6B", textDecoration: "none" }}>Email</a>
            <a href="https://www.linkedin.com/in/shaochen-jia-394b04311/" target="_blank" rel="noopener noreferrer" style={{ fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B6B6B", textDecoration: "none" }}>LinkedIn</a>
            <a href={REPO} target="_blank" rel="noopener noreferrer" style={{ fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#6B6B6B", textDecoration: "none" }}>GitHub</a>
          </div>
        </footer>

      </main>
    </>
  );
}
