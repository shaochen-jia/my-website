"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { D, INK, MONO, PAPER, SANS, T, metaStyle, monoStyle } from "../_design/tokens";
import {
  Download, FolderTree, REPO, RecordingToText, SyncLog, Window,
} from "./parts";

const CSS = `
  .p-pad   { padding: clamp(72px, 9vw, 130px) clamp(20px, 7vw, 110px); }
  .p-head  { padding: 15px clamp(20px, 7vw, 110px); }
  .p-hero  { padding: clamp(118px, 15vw, 180px) clamp(20px, 7vw, 110px) clamp(72px, 9vw, 120px); }
  .p-2     { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap: clamp(34px, 5vw, 84px); align-items: center; }
  .p-3     { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 1px; background: ${T.rule}; border: 1px solid ${T.rule}; }
  .p-4     { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: clamp(20px, 3vw, 40px); }
  .p-faq   { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.35fr); gap: clamp(18px, 4vw, 64px); }
  @media (max-width: 900px) {
    .p-2, .p-3, .p-4, .p-faq { grid-template-columns: 1fr; }
    .p-3 { gap: 1px; }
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

export default function ProductPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <main style={{ fontFamily: SANS, background: PAPER }}>

        {/* ── header ── */}
        <header className="p-head" style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 60,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          backdropFilter: "blur(14px)", background: "rgba(10,10,10,0.72)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}>
          <span style={{ ...metaStyle(D.strong) }}>Moodle Downloader</span>
          <span style={{ display: "flex", gap: 24, alignItems: "baseline" }}>
            <Link href="/work/moodle-downloader" style={{ ...metaStyle(D.soft), textDecoration: "none" }}>
              Case study
            </Link>
            <a href={REPO} target="_blank" rel="noopener noreferrer"
               style={{ ...metaStyle(D.soft), textDecoration: "none" }}>GitHub</a>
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
                For Monash students · Windows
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
                Every file from<br />every unit,<br />filed by itself.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.28 }}
                style={{
                  fontSize: "clamp(16px, 1.9vw, 19px)", lineHeight: 1.65,
                  color: D.body, maxWidth: "40ch", marginBottom: 40, fontWeight: 300,
                }}
              >
                Slides, worksheets, solutions and assignment briefs land in weekly
                folders on their own, all semester. Lecture recordings become text
                you can search. You set it up once and forget it exists.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.42 }}
              >
                <Download />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <Window title="MoodleDownloader — auto-sync">
                <SyncLog />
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
              {[
                ["0", "passwords the app ever sees"],
                ["3h", "between unattended syncs"],
                ["13", "week folders per unit"],
                ["$0", "to download and to run"],
              ].map(([n, l]) => (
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
            It does the whole chore, not a faster version of it.
          </h2>

          <div className="p-3">
            <Feature n="01" title="Finds files you missed"
              body="Every unit, every nested section, every week. Solutions posted three days after class arrive on their own — you never go looking." />
            <Feature n="02" title="Never downloads twice"
              body="A manifest tracks what it already has. Delete a file by accident and the next sync brings it back; nothing is ever duplicated." />
            <Feature n="03" title="Recordings become text"
              body="No video is downloaded — only its captions. A week's lectures turn into documents you can search, skim, or paste into a chatbot." />
            <Feature n="04" title="Runs with no window"
              body="Starts at login, checks every few hours, and stays out of the way. You only see it if your Monash login genuinely expired." />
            <Feature n="05" title="Writes a weekly summary"
              body="Each week folder gets a note listing what landed, what was recorded, and what is due next. It tells you what happened, not what to think." />
            <Feature n="06" title="Never sees your password"
              body="Login happens in a real browser on Monash's own page, with MFA. The app watches for success and keeps only the session." />
          </div>
        </section>

        {/* ── folder result ── */}
        <section className="p-pad" style={{ background: "#F3F0EA" }}>
          <div className="p-2">
            <div>
              <p style={{ ...metaStyle(T.faint), marginBottom: 20 }}>What you end up with</p>
              <h2 style={{
                fontFamily: SANS, fontWeight: 300, fontSize: "clamp(26px, 3.6vw, 44px)",
                lineHeight: 1.1, letterSpacing: "-0.03em", color: T.strong,
                maxWidth: "15ch", marginBottom: 22,
              }}>
                A folder that is always already correct.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: T.soft, maxWidth: "40ch" }}>
                Every unit gets the same shape: thirteen week folders, an
                Assignments folder with briefs and rubrics, and <span style={{ fontFamily: MONO, fontSize: 14 }}>_Other</span> for
                anything that matched no week. Open it in week eight and week
                eight is there.
              </p>
            </div>
            <Window title="Desktop / Monash 2026" tone="paper">
              <FolderTree />
            </Window>
          </div>
        </section>

        {/* ── screenshots ── */}
        <section className="p-pad">
          <p style={{ ...metaStyle(T.faint), marginBottom: "clamp(30px, 4vw, 48px)" }}>The app</p>
          <div className="p-4">
            <Shot src="/moodle-downloader/app-dashboard.png" cap="One button, a live sync log, and per-unit file counts." />
            <Shot src="/moodle-downloader/app-setup.png" cap="Courses are found for you; ★ marks the ones you starred on Moodle." />
            <Shot src="/moodle-downloader/folders-weeks.png" cap="Week 00–12, Assignments and _Other, kept current." />
            <Shot src="/moodle-downloader/week-summary.png" cap="A weekly note: what landed, what was recorded, what is due." />
          </div>
        </section>

        {/* ── transcripts ── */}
        <section className="p-pad" style={{ background: "#F3F0EA" }}>
          <div className="p-2">
            <div>
              <p style={{ ...metaStyle(T.faint), marginBottom: 20 }}>Recordings</p>
              <h2 style={{
                fontFamily: SANS, fontWeight: 300, fontSize: "clamp(26px, 3.6vw, 44px)",
                lineHeight: 1.1, letterSpacing: "-0.03em", color: T.strong,
                maxWidth: "16ch", marginBottom: 22,
              }}>
                Half the lecture is said out loud.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: T.soft, maxWidth: "40ch", marginBottom: 18 }}>
                Slides only carry so much. Each recording is turned into a
                document — no video downloaded, only the captions — so a week
                becomes something you can search instead of scrub through.
              </p>
              <p style={{ fontSize: 14.5, lineHeight: 1.75, color: T.faint, maxWidth: "40ch" }}>
                Anything without captions is named in the week note with a reason,
                so you always know what exists even when it could not be read.
              </p>
            </div>
            <RecordingToText />
          </div>
        </section>

        {/* ── trust ── */}
        <section className="p-pad" style={{ background: INK, color: D.body }}>
          <div className="p-2">
            <div>
              <p style={{ ...metaStyle(D.faint), marginBottom: 20 }}>Your account</p>
              <h2 style={{
                fontFamily: SANS, fontWeight: 300, fontSize: "clamp(26px, 3.6vw, 44px)",
                lineHeight: 1.1, letterSpacing: "-0.03em", color: D.strong,
                maxWidth: "16ch", marginBottom: 22,
              }}>
                It never asks for your password.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: D.body, maxWidth: "40ch" }}>
                A real browser window opens on Monash&apos;s own sign-in page. You
                type there, including MFA, exactly as you always would. The app
                waits for it to succeed and keeps the resulting session — never a
                credential.
              </p>
            </div>
            <div style={{ display: "grid", gap: 1, background: D.rule, border: `1px solid ${D.rule}` }}>
              {[
                ["No server", "There isn't one. Nothing is uploaded anywhere, because there is nowhere to upload it to."],
                ["No account", "You never sign up for anything. There is no user of this app except you."],
                ["Open source", "MIT licensed. Every line is on GitHub, including how the login is handled."],
                ["AI is optional", "Off by default. With no key, nothing is ever sent to a model."],
              ].map(([t, b]) => (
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
            Before you download
          </h2>
          <Q q="Windows only?"
             a="Yes, for the ready-made download. The source runs on macOS and Linux with Python 3.10+, but those are not regularly tested." />
          <Q q="Windows says “unknown publisher”."
             a="That is normal for free unsigned software — a code-signing certificate costs money this project does not have. Choose More info → Run anyway. The source is public if you would rather build it yourself." />
          <Q q="Is this allowed?"
             a="It downloads material from units you are enrolled in, through your own login, for your own study — the same files you could click one at a time." />
          <Q q="Does it work at other universities?"
             a="No. It is written against Monash's Moodle, Panopto and single sign-on, including a course layout that is specific to Monash." />
          <Q q="What does it cost to run?"
             a="Nothing. The optional AI summaries use your own key if you add one, and on the default provider's free tier a full semester stays inside the free allowance." />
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
            Set it up once. Then stop thinking about it.
          </motion.h2>
          <p style={{
            fontSize: 16, lineHeight: 1.7, color: D.body,
            maxWidth: "40ch", margin: "0 auto 40px", fontWeight: 300,
          }}>
            Two screens of setup, and the rest of the semester takes care of itself.
          </p>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Download />
          </div>

          <div style={{
            marginTop: "clamp(56px, 7vw, 88px)", paddingTop: 30,
            borderTop: `1px solid ${D.rule}`, display: "flex",
            justifyContent: "space-between", flexWrap: "wrap", gap: 18, textAlign: "left",
          }}>
            <Link href="/" style={{ ...metaStyle(D.soft), textDecoration: "none" }}>
              Shaochen Jia
            </Link>
            <span style={{ display: "flex", gap: 26, flexWrap: "wrap" }}>
              <Link href="/work/moodle-downloader" style={{ ...metaStyle(D.soft), textDecoration: "none" }}>
                How it was built
              </Link>
              <a href={REPO} target="_blank" rel="noopener noreferrer"
                 style={{ ...metaStyle(D.soft), textDecoration: "none" }}>Source</a>
            </span>
          </div>
        </section>
      </main>
    </>
  );
}
