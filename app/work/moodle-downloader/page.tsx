"use client";

import { useEffect, useState } from "react";
import {
  Body, CASE_CSS, Compare, Facts, FigureRow, Footer, Header, Hero, Ledger,
  Lead, Mark, Note, Rail, Reveal, Rule, Section, SectionRef, Spread, Steps, Takeaways,
  Title, D, T, metaStyle, monoStyle,
} from "../../_design/blocks";

const REPO = "https://github.com/shaochen-jia/Moodle-Downloader";

const SECTIONS: SectionRef[] = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "discovery", label: "Discovery" },
  { id: "recordings", label: "Recordings" },
  { id: "product", label: "Product" },
  { id: "security", label: "Security" },
  { id: "results", label: "Results" },
  { id: "learnings", label: "Learnings" },
];

/** Screenshots reveal themselves only once they load, so a missing file
 *  leaves a clean gap rather than a broken frame. */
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
      <div style={{ borderTop: `1px solid ${T.rule}`, paddingTop: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={cap} style={{ width: "100%", height: "auto", display: "block" }} />
      </div>
      <figcaption style={{ ...monoStyle(T.faint), marginTop: 14, lineHeight: 1.7, maxWidth: "42ch" }}>
        {cap}
      </figcaption>
    </figure>
  );
}

/** The finding the whole crawler rests on, drawn as line and indent only. */
function NestingDiagram() {
  const row = (depth: number, text: string, dim?: boolean) => (
    <div key={text + depth} style={{ display: "flex", alignItems: "center", gap: 12, padding: "7px 0" }}>
      <span style={{ width: depth * 26, flexShrink: 0 }} />
      <span style={{ width: 14, height: 1, background: dim ? T.rule : T.faint, flexShrink: 0 }} />
      <span style={{
        ...monoStyle(dim ? T.faint : T.strong),
        textDecoration: dim ? "line-through" : "none",
      }}>{text}</span>
    </div>
  );
  return (
    <div className="cx-two" style={{ gap: "clamp(28px, 4vw, 64px)" }}>
      <div>
        <p style={{ ...metaStyle(T.faint), marginBottom: 18 }}>Assumed — flat</p>
        {row(0, "course/view.php", true)}
        {row(1, "Week 1", true)}
        {row(1, "Week 2", true)}
        <p style={{ ...monoStyle(T.faint), marginTop: 16 }}>0 files found</p>
      </div>
      <div>
        <p style={{ ...metaStyle(T.strong), marginBottom: 18 }}>Actual — nested</p>
        {row(0, "course/view.php")}
        {row(1, "section 3 · Learning")}
        {row(2, "section 7 · Week 1")}
        {row(3, "Own-time / Real-time / Wrap-up")}
        {row(2, "section 11 · Week 2")}
        <p style={{ ...monoStyle(T.soft), marginTop: 16, lineHeight: 1.7, maxWidth: "34ch" }}>
          Section numbers are not sequential. Children inherit their parent&apos;s week.
        </p>
      </div>
    </div>
  );
}

export default function CaseStudy() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CASE_CSS }} />
      <Rail sections={SECTIONS} />

      <main style={{ fontFamily: "'DM Sans', sans-serif", background: "#FAF9F7" }}>
        <Header right="Open Source · 2026" cta={{ label: "Get the app", href: "/moodle-downloader" }} />

        <Hero
          kicker="Independent product — design, build & release — Jul 2026 →"
          title="Moodle"
          italic="Downloader"
          lead="A desktop app that keeps every lecture slide, worksheet and assignment brief published on a university Moodle filed into weekly folders — on its own, all semester, for students who have never opened a terminal. Lecture recordings become readable transcripts."
          stack={["Python", "Playwright", "BeautifulSoup", "CustomTkinter", "PyInstaller", "LLM APIs"]}
        />

        {/* ── PROBLEM ─────────────────────────────────────────────────────── */}
        <Section id="problem">
          <Mark n="01" label="Problem" />
          <div className="cx-split">
            <div>
              <Title>{"Course material\narrives late, and\nnever in one place."}</Title>
              <Body>
                Every unit publishes files across a dozen nested sections, and rarely all at
                once — slides before class, worksheets during the week, solutions days later.
                Keeping a clean local copy means revisiting every unit, every week, and
                remembering what was already downloaded.
              </Body>
              <Note>
                Existing browser extensions only shortened the clicking: the student still had
                to open each course page and decide what to grab. The real problem was never
                download speed — it was that the task depended on a person remembering to do
                it at all.
              </Note>
            </div>
            <Reveal delay={0.12}>
              <Facts items={[
                { term: "Staggered publishing", desc: "Solutions and extra reading appear days after the lecture — one pass over a unit is never enough." },
                { term: "Deeply nested structure", desc: "Weeks are sub-sections of a parent section, each holding further sub-sections; nothing sits on the course home page." },
                { term: "Authentication friction", desc: "Any automation has to survive single sign-on and multi-factor authentication without ever holding a password." },
                { term: "Non-technical audience", desc: "The people with this problem will not install Python, edit a config file, or run a command." },
              ]} />
            </Reveal>
          </div>
        </Section>

        {/* ── DISCOVERY ───────────────────────────────────────────────────── */}
        <Section id="discovery">
          <Mark n="02" label="Discovery" />
          <div className="cx-split">
            <div>
              <Title>{"Reading the system\nbefore automating it"}</Title>
              <Body>
                The first crawler returned nothing. The course home page carries no file links
                at all: this Moodle runs a custom format where weeks are sub-sections of a
                <em> Learning </em> section, and each week holds further sub-sections that
                actually contain the material.
              </Body>
              <Note>
                Mapping it meant fetching real pages and reading the markup. The crawler now
                walks section links breadth-first, builds a parent tree, and lets a child
                inherit its parent&apos;s week. Course discovery uses the same AJAX endpoint the
                Moodle dashboard calls — which also exposes which courses the student has
                starred, so the tool offers a list instead of asking anyone to copy an ID.
              </Note>
            </div>
            <Reveal delay={0.12}><NestingDiagram /></Reveal>
          </div>
        </Section>

        {/* ── RECORDINGS ──────────────────────────────────────────────────── */}
        <Section id="recordings" t="ink">
          <Mark n="03" label="Recordings" t="ink" />
          <div className="cx-split">
            <div>
              <Title t="ink">{"The recording is\nhalf the unit"}</Title>
              <Body t="ink">
                Slides are only half of what a lecture contains; the rest is said out loud. Each
                recording is turned into text — no video is ever downloaded, only its captions.
              </Body>
              <Note t="ink">
                The hard part was never the download. Staff publish recordings four different
                ways and all four are in use, so anything handling only the obvious one silently
                missed the rest. Panopto then authorises each recording <em>separately</em> — a
                recording whose viewer was never opened reports no captions at all rather than an
                error. That single behaviour is why videos labelled &ldquo;with subtitles&rdquo;
                were being reported as having none.
              </Note>
            </div>
            <Reveal delay={0.12}>
              <p style={{ ...metaStyle(D.soft), marginBottom: 4 }}>Four ways one recording arrives</p>
              <Steps t="ink" items={[
                { title: "A link on the section page" },
                { title: "A bare URL typed into the page text" },
                { title: "An iframe embedded inside a page" },
                { title: "A page or url activity wrapping one of the above" },
              ]} />
              <div style={{ marginTop: 40 }}>
                <p style={{ ...metaStyle(D.soft), marginBottom: 18 }}>When it can&apos;t — say why</p>
                <Facts t="ink" items={[
                  { term: "No captions", desc: "Named in the week note, so you know it exists." },
                  { term: "Rate-limited", desc: "Will retry on a later sync." },
                  { term: "Needs sign-in", desc: "Asks for one extra sign-on, once." },
                  { term: "Queued", desc: "Held back deliberately to stay under the limit." },
                ]} />
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ── PRODUCT ─────────────────────────────────────────────────────── */}
        <Section id="product">
          <Mark n="04" label="Product" />
          <div className="cx-split">
            <div>
              <Title>{"Two screens,\nthen never again"}</Title>
              <Body>
                Distribution was treated as part of the design, not an afterthought. The whole
                product is a single 75&nbsp;MB file: no runtime to install, no admin rights, no
                command line. Setup asks two questions and shows a tick-list of courses it found
                by itself; afterwards the window exists only to answer &ldquo;is it
                working?&rdquo;
              </Body>
            </div>
            <Reveal delay={0.12}>
              <Compare
                before={{
                  head: "As-is · manual",
                  foot: "Weekly, per unit · easy to forget · late files missed",
                  steps: ["Remember to check Moodle", "Log in, open each unit", "Expand every week section", "Compare against local folder", "Download the new files", "File them by hand"],
                }}
                after={{
                  head: "To-be · automated",
                  foot: "Every 3 hours · nothing to remember · late files self-collect",
                  steps: ["App wakes on its own", "Session restored silently", "Every section crawled", "Manifest diffed", "Only new files fetched", "Filed into the right week"],
                }}
              />
            </Reveal>
          </div>

          <Rule style={{ margin: "clamp(56px, 7vw, 96px) 0 clamp(40px, 5vw, 64px)" }} />

          <div className="cx-two">
            <Shot src="/moodle-downloader/app-dashboard.png" cap="Dashboard — one button, a live sync log, and per-unit file counts." />
            <Shot src="/moodle-downloader/app-setup.png" cap="Setup — courses are discovered automatically; ★ marks units starred on Moodle." />
            <Shot src="/moodle-downloader/folders-weeks.png" cap="Every unit gets Week 00–12, Assignments and _Other, kept current." />
            <Shot src="/moodle-downloader/folders-assignments.png" cap="Assignment briefs and rubrics, one folder each, plus a generated index." />
          </div>
        </Section>

        {/* ── SECURITY ────────────────────────────────────────────────────── */}
        <Section id="security">
          <Mark n="05" label="Security" />
          <div className="cx-split">
            <div>
              <Title>{"Never hold what\nyou don't need\nto hold"}</Title>
              <Body>
                Asking students for their university password would have made the tool trivial to
                build and impossible to trust. Instead the login runs where it belongs: a real
                browser window on the institution&apos;s own sign-on page, complete with
                multi-factor authentication. The application never sees a credential.
              </Body>
              <Note>
                What it does keep is the resulting session, stored locally outside the project
                directory so it can never be committed or synced to the cloud. Nothing leaves the
                machine: no server, no telemetry, no account. Console output prints paths relative
                to the download folder, so a shared screenshot never leaks a username.
              </Note>
            </div>
            <Reveal delay={0.12}>
              <Steps items={[
                { title: "University SSO + MFA", desc: "Runs in a real browser — the user types, the app only watches for completion." },
                { title: "Session cookies", desc: "Stored locally, outside the repo and outside cloud-synced folders." },
                { title: "Silent headless sync", desc: "Re-injected on the next run. No window, no password, no server." },
              ]} />
            </Reveal>
          </div>
        </Section>

        {/* ── RESULTS ─────────────────────────────────────────────────────── */}
        <Section id="results" t="ink">
          <Mark n="06" label="Results" t="ink" />
          <Spread value="0" label="Passwords stored or transmitted — login never leaves university SSO">
            <p style={{ ...monoStyle(D.faint), lineHeight: 1.8 }}>
              and zero duplicate downloads across runs, on a manifest-tracked incremental sync
            </p>
          </Spread>

          <Rule t="ink" style={{ margin: "clamp(56px, 7vw, 104px) 0 clamp(40px, 5vw, 64px)" }} />

          <FigureRow t="ink" items={[
            { value: "4", label: "Ways a recording gets found", note: "link · bare URL · iframe · wrapper activity" },
            { value: "3h", label: "Unattended sync interval", note: "plus one run at every logon" },
            { value: "13", label: "Week folders per unit", note: "plus Assignments and _Other" },
          ]} />

          <div style={{ height: "clamp(40px, 5vw, 64px)" }} />

          <FigureRow t="ink" items={[
            { value: "8", label: "AI providers supported, optionally", note: "works fully without any of them" },
            { value: "1", label: "File to download, nothing to install", note: "no Python, no admin rights" },
            { value: "2", label: "Documentation languages", note: "English and Simplified Chinese" },
          ]} />

          <Rule t="ink" style={{ margin: "clamp(56px, 7vw, 104px) 0 clamp(32px, 4vw, 48px)" }} />

          <p style={{ ...metaStyle(D.soft), marginBottom: 22 }}>Deliverables</p>
          <Ledger items={[
            "Course-structure reverse engineering",
            "Breadth-first section crawler",
            "SSO session persistence",
            "Incremental manifest sync",
            "Assignment & assessment capture",
            "Desktop GUI — setup and dashboard",
            "Background auto-sync service",
            "Panopto & YouTube transcript pipeline",
            "Weekly summary notes, per unit",
            "Optional AI summaries, bring-your-own-key",
            "Word and plain-text document output",
            "Bilingual docs + tagged releases",
          ]} />

          <Reveal delay={0.15}>
            <a href={REPO} target="_blank" rel="noopener noreferrer"
               style={{
                 display: "inline-block", marginTop: "clamp(44px, 5vw, 68px)",
                 ...metaStyle(D.strong), textDecoration: "none",
                 borderBottom: `1px solid ${D.faint}`, paddingBottom: 7,
               }}>
              Source code and releases &nbsp;&#8599;
            </a>
          </Reveal>
        </Section>

        {/* ── LEARNINGS ───────────────────────────────────────────────────── */}
        <Section id="learnings">
          <Mark n="07" label="Learnings" />
          <div style={{ marginBottom: "clamp(36px, 4vw, 56px)" }}>
            <Lead>What the project actually taught me, as opposed to what it shipped.</Lead>
          </div>
          <Takeaways items={[
            { title: "Remove the task, not the clicks", body: "Faster downloading still leaves a chore with the student. Only running unattended solves the problem the chore represents — that was a product decision, not a technical one." },
            { title: "Read the system first", body: "The initial crawler failed because I automated an assumed structure. Fetching the real markup and mapping how weeks nest is what made everything downstream possible." },
            { title: "Trust is a design constraint", body: "Keeping credentials out of the tool made it harder to build and is the reason it can be handed to a stranger. Security decided the architecture, not the other way round." },
            { title: "Distribution is part of the product", body: "For a non-technical audience, a single double-clickable file with a window is the product. A perfect script nobody can install helps nobody." },
            { title: "Silent skipping hides bugs", body: "Recordings that failed were quietly passed over, so a whole class of breakage stayed invisible for weeks. Every skip now reports a reason and says whether it is final or will be retried — which is how several of them were found at all." },
            { title: "Write for the reader, not the format", body: "Notes and transcripts ship as Word and plain text, with Markdown switched off. Most of the people using this have never opened a .md file, and the tools they paste into accept .docx and .txt." },
          ]} />
        </Section>

        <Footer />
      </main>
    </>
  );
}
