"use client";

import { useEffect, useState } from "react";
import {
  Body, CASE_CSS, Compare, Facts, FigureRow, Footer, Header, Hero, Ledger,
  Lead, Mark, Note, Rail, Reveal, Rule, Section, Spread, Steps, Takeaways,
  Title, D, T, metaStyle, monoStyle,
} from "../_design/blocks";
import { copy } from "../../content/copy";
import type { Lang } from "../../lib/i18n";

const REPO = "https://github.com/shaochen-jia/Moodle-Agent";

const SHOTS = [
  "/moodle-downloader/app-dashboard.png",
  "/moodle-downloader/app-setup.png",
  "/moodle-downloader/folders-weeks.png",
  "/moodle-downloader/folders-assignments.png",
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

/** The finding the whole crawler rests on, drawn as line and indent only.
 *  Depths are structure, not copy — the shape *is* the argument. */
const ASSUMED_DEPTH = [0, 1, 1];
const ACTUAL_DEPTH = [0, 1, 2, 3, 2];

function NestingDiagram({
  assumedLabel, actualLabel, assumed, assumedFoot, actual, actualFoot,
}: {
  assumedLabel: string; actualLabel: string;
  assumed: string[]; assumedFoot: string;
  actual: string[]; actualFoot: string;
}) {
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
        <p style={{ ...metaStyle(T.faint), marginBottom: 18 }}>{assumedLabel}</p>
        {assumed.map((t, i) => row(ASSUMED_DEPTH[i], t, true))}
        <p style={{ ...monoStyle(T.faint), marginTop: 16 }}>{assumedFoot}</p>
      </div>
      <div>
        <p style={{ ...metaStyle(T.strong), marginBottom: 18 }}>{actualLabel}</p>
        {actual.map((t, i) => row(ACTUAL_DEPTH[i], t))}
        <p style={{ ...monoStyle(T.soft), marginTop: 16, lineHeight: 1.7, maxWidth: "34ch" }}>
          {actualFoot}
        </p>
      </div>
    </div>
  );
}

export default function MoodleCase({ lang }: { lang: Lang }) {
  const c = copy(lang).moodleCase;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CASE_CSS }} />
      <Rail sections={c.sections} />

      <main style={{ fontFamily: "'DM Sans', sans-serif", background: "#FAF9F7" }}>
        <Header
          right={c.headerRight}
          lang={lang}
          cta={{ label: c.cta, href: "/moodle-downloader" }}
        />

        <Hero
          kicker={c.hero.kicker}
          title={c.hero.title}
          italic={c.hero.italic}
          lead={c.hero.lead}
          lang={lang}
          stack={["Python", "Playwright", "BeautifulSoup", "CustomTkinter", "PyInstaller", "LLM APIs"]}
        />

        {/* ── PROBLEM ─────────────────────────────────────────────────────── */}
        <Section id="problem">
          <Mark n="01" label={c.problem.mark} />
          <div className="cx-split">
            <div>
              <Title>{c.problem.title}</Title>
              <Body>{c.problem.body}</Body>
              <Note>{c.problem.note}</Note>
            </div>
            <Reveal delay={0.12}>
              <Facts items={c.problem.facts} />
            </Reveal>
          </div>
        </Section>

        {/* ── DISCOVERY ───────────────────────────────────────────────────── */}
        <Section id="discovery">
          <Mark n="02" label={c.discovery.mark} />
          <div className="cx-split">
            <div>
              <Title>{c.discovery.title}</Title>
              <Body>
                {c.discovery.body1}
                <em>{c.discovery.bodyEm}</em>
                {c.discovery.body2}
              </Body>
              <Note>{c.discovery.note}</Note>
            </div>
            <Reveal delay={0.12}>
              <NestingDiagram
                assumedLabel={c.discovery.assumedLabel}
                actualLabel={c.discovery.actualLabel}
                assumed={c.discovery.assumed}
                assumedFoot={c.discovery.assumedFoot}
                actual={c.discovery.actual}
                actualFoot={c.discovery.actualFoot}
              />
            </Reveal>
          </div>
        </Section>

        {/* ── RECORDINGS ──────────────────────────────────────────────────── */}
        <Section id="recordings" t="ink">
          <Mark n="03" label={c.recordings.mark} t="ink" />
          <div className="cx-split">
            <div>
              <Title t="ink">{c.recordings.title}</Title>
              <Body t="ink">{c.recordings.body}</Body>
              <Note t="ink">
                {c.recordings.note1}
                <em>{c.recordings.noteEm}</em>
                {c.recordings.note2}
              </Note>
            </div>
            <Reveal delay={0.12}>
              <p style={{ ...metaStyle(D.soft), marginBottom: 4 }}>{c.recordings.waysLabel}</p>
              <Steps t="ink" items={c.recordings.ways.map((title) => ({ title }))} />
              <div style={{ marginTop: 40 }}>
                <p style={{ ...metaStyle(D.soft), marginBottom: 18 }}>{c.recordings.skipLabel}</p>
                <Facts t="ink" items={c.recordings.skips} />
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ── AI WORKFLOW ─────────────────────────────────────────────────── */}
        {/* The transcript is the hand-off point, so it gets its own section
            rather than a paragraph inside Recordings: acquiring captions and
            deciding whose model reads them are different arguments. */}
        <Section id="ai">
          <Mark n="04" label={c.ai.mark} />
          <div className="cx-split">
            <div>
              <Title>{c.ai.title}</Title>
              <Body>{c.ai.body}</Body>
              <Note>{c.ai.note}</Note>
              <div style={{ marginTop: 40 }}>
                <p style={{ ...metaStyle(T.soft), marginBottom: 18 }}>{c.ai.byokLabel}</p>
                <Facts items={c.ai.byok} />
              </div>
            </div>
            <Reveal delay={0.12}>
              <p style={{ ...metaStyle(T.soft), marginBottom: 22 }}>{c.ai.stepsLabel}</p>
              <Steps items={c.ai.steps} />
            </Reveal>
          </div>
        </Section>

        {/* ── PRODUCT ─────────────────────────────────────────────────────── */}
        <Section id="product">
          <Mark n="05" label={c.product.mark} />
          <div className="cx-split">
            <div>
              <Title>{c.product.title}</Title>
              <Body>{c.product.body}</Body>
            </div>
            <Reveal delay={0.12}>
              <Compare before={c.product.before} after={c.product.after} />
            </Reveal>
          </div>

          <Rule style={{ margin: "clamp(56px, 7vw, 96px) 0 clamp(40px, 5vw, 64px)" }} />

          <div className="cx-two">
            {SHOTS.map((src, i) => (
              <Shot key={src} src={src} cap={c.product.shots[i]} />
            ))}
          </div>
        </Section>

        {/* ── SECURITY ────────────────────────────────────────────────────── */}
        <Section id="security">
          <Mark n="06" label={c.security.mark} />
          <div className="cx-split">
            <div>
              <Title>{c.security.title}</Title>
              <Body>{c.security.body}</Body>
              <Note>{c.security.note}</Note>
            </div>
            <Reveal delay={0.12}>
              <Steps items={c.security.steps} />
            </Reveal>
          </div>
        </Section>

        {/* ── RESULTS ─────────────────────────────────────────────────────── */}
        <Section id="results" t="ink">
          <Mark n="07" label={c.results.mark} t="ink" />
          <Spread value="0" label={c.results.spreadLabel}>
            <p style={{ ...monoStyle(D.faint), lineHeight: 1.8 }}>{c.results.spreadNote}</p>
          </Spread>

          <Rule t="ink" style={{ margin: "clamp(56px, 7vw, 104px) 0 clamp(40px, 5vw, 64px)" }} />

          <FigureRow t="ink" items={c.results.figuresA} />

          <div style={{ height: "clamp(40px, 5vw, 64px)" }} />

          <FigureRow t="ink" items={c.results.figuresB} />

          <Rule t="ink" style={{ margin: "clamp(56px, 7vw, 104px) 0 clamp(32px, 4vw, 48px)" }} />

          <p style={{ ...metaStyle(D.soft), marginBottom: 22 }}>{c.results.deliverablesLabel}</p>
          <Ledger items={c.results.deliverables} />

          <Reveal delay={0.15}>
            <a href={REPO} target="_blank" rel="noopener noreferrer"
               style={{
                 display: "inline-block", marginTop: "clamp(44px, 5vw, 68px)",
                 ...metaStyle(D.strong), textDecoration: "none",
                 borderBottom: `1px solid ${D.faint}`, paddingBottom: 7,
               }}>
              {c.results.repoLink} &nbsp;&#8599;
            </a>
          </Reveal>
        </Section>

        {/* ── LEARNINGS ───────────────────────────────────────────────────── */}
        <Section id="learnings">
          <Mark n="08" label={c.learnings.mark} />
          <div style={{ marginBottom: "clamp(36px, 4vw, 56px)" }}>
            <Lead>{c.learnings.lead}</Lead>
          </div>
          <Takeaways items={c.learnings.items} />
        </Section>

        <Footer lang={lang} />
      </main>
    </>
  );
}
