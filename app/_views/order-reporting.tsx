"use client";

import {
  Body, CASE_CSS, Compare, Facts, Footer, Header, Hero, Ledger, Lead, Mark, Note,
  Rail, Ratio, Reveal, Rule, Section, Spread, Steps, Takeaways, Title,
  D, TYPE, metaStyle, monoStyle,
} from "../_design/blocks";
import { copy } from "../../content/copy";
import type { Lang } from "../../lib/i18n";

/** The bars are drawn to scale, so the values are structure, not copy — they
 *  stay here rather than in the dictionary where a translator could break the
 *  ratio the chart is making its whole argument out of. */
const RATIO_SECONDS = [300, 30];

export default function OrderReporting({ lang }: { lang: Lang }) {
  const c = copy(lang).order;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CASE_CSS }} />
      <Rail sections={c.sections} />

      <main style={{ fontFamily: "'DM Sans', sans-serif", background: "#FAF9F7" }}>
        <Header right={c.headerRight} lang={lang} />

        <Hero
          kicker={c.hero.kicker}
          title={c.hero.title}
          italic={c.hero.italic}
          lead={c.hero.lead}
          lang={lang}
          stack={["Power Automate", "Dataverse", "Office Script", "SQL", "Dynamics 365"]}
        >
          <div style={{
            maxWidth: "62ch", marginBottom: 40, paddingLeft: 16,
            borderLeft: `1px solid ${D.rule}`,
          }}>
            <p style={{ ...metaStyle(D.soft), marginBottom: 8 }}>{c.hero.ndaLabel}</p>
            <p style={{ fontSize: 13, lineHeight: 1.8, color: D.faint }}>{c.hero.nda}</p>
          </div>
        </Hero>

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

        {/* ── PROCESS ─────────────────────────────────────────────────────── */}
        <Section id="process">
          <Mark n="02" label={c.process.mark} />
          <div className="cx-split">
            <div>
              <Title>{c.process.title}</Title>
              <Body>{c.process.body}</Body>
            </div>
            <Reveal delay={0.12}>
              <Ratio
                unitLabel={c.process.ratioLabel}
                items={c.process.ratio.map((r, i) => ({ ...r, value: RATIO_SECONDS[i] }))}
              />
              <Note>{c.process.ratioNote}</Note>
            </Reveal>
          </div>

          <Rule style={{ margin: "clamp(56px, 7vw, 96px) 0 clamp(40px, 5vw, 64px)" }} />

          <Compare before={c.process.before} after={c.process.after} />
        </Section>

        {/* ── DATA DESIGN ─────────────────────────────────────────────────── */}
        <Section id="data-design" t="ink">
          <Mark n="03" label={c.dataDesign.mark} t="ink" />
          <div className="cx-split">
            <div>
              <Title t="ink">{c.dataDesign.title}</Title>
              <Body t="ink">{c.dataDesign.body}</Body>
              <Note t="ink">{c.dataDesign.note}</Note>
              <div style={{ marginTop: 34, borderTop: `1px solid ${D.rule}`, paddingTop: 20 }}>
                <p style={{ ...monoStyle(D.soft), lineHeight: 1.9 }}>
                  {c.dataDesign.rules.map((r, i) => (
                    <span key={i}>{r}<br /></span>
                  ))}
                </p>
              </div>
            </div>
            <Reveal delay={0.12}>
              <div style={{ color: D.body }}>
                {/* The diagram is authored in paper tones; on ink it needs its own copy. */}
                <p style={{ ...metaStyle(D.faint), marginBottom: 20 }}>{c.dataDesign.beforeLabel}</p>
                {c.dataDesign.tables.map((t) => (
                  <div key={t} style={{
                    borderTop: `1px solid ${D.rule}`, padding: "11px 0",
                    display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12,
                  }}>
                    <span style={monoStyle(D.soft)}>{t}</span>
                    <span style={monoStyle(D.faint)}>{c.dataDesign.byHand}</span>
                  </div>
                ))}
                <div style={{ borderTop: `1px solid ${D.rule}`, marginBottom: 40 }} />

                <p style={{ ...metaStyle(D.strong), marginBottom: 20 }}>{c.dataDesign.afterLabel}</p>
                <div style={{ border: `1px solid ${D.strong}`, padding: "14px 18px" }}>
                  <span style={monoStyle(D.strong)}>{c.dataDesign.input}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "14px 0" }}>
                  <span style={{ flex: 1, height: 1, background: D.rule }} />
                  <span style={monoStyle(D.soft)}>{c.dataDesign.coalesce}</span>
                  <span style={{ flex: 1, height: 1, background: D.rule }} />
                </div>
                {c.dataDesign.tables.map((t) => (
                  <div key={t} style={{
                    borderTop: `1px solid ${D.rule}`, padding: "11px 0",
                    display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12,
                  }}>
                    <span style={monoStyle(D.strong)}>{t}</span>
                    <span style={monoStyle(D.faint)}>{c.dataDesign.resolved}</span>
                  </div>
                ))}
                <div style={{ borderTop: `1px solid ${D.rule}`, paddingTop: 18 }}>
                  <span style={{ fontSize: TYPE.body, color: D.strong }}>{c.dataDesign.output}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ── ARCHITECTURE ────────────────────────────────────────────────── */}
        <Section id="architecture">
          <Mark n="04" label={c.architecture.mark} />
          <div className="cx-split">
            <div>
              <Title>{c.architecture.title}</Title>
              <Body>{c.architecture.body}</Body>
            </div>
            <Reveal delay={0.12}>
              <Steps items={c.architecture.steps} />
            </Reveal>
          </div>
        </Section>

        {/* ── GOVERNANCE ──────────────────────────────────────────────────── */}
        <Section id="governance">
          <Mark n="05" label={c.governance.mark} />
          <div className="cx-split">
            <div>
              <Title>{c.governance.title}</Title>
              <Body>{c.governance.body}</Body>
              <Note>{c.governance.note}</Note>
            </div>
            <Reveal delay={0.12}>
              <Steps items={c.governance.steps} />
            </Reveal>
          </div>
        </Section>

        {/* ── RESULTS ─────────────────────────────────────────────────────── */}
        <Section id="results" t="ink">
          <Mark n="06" label={c.results.mark} t="ink" />
          <Spread value="93%" label={c.results.spreadLabel}>
            <p style={{ ...monoStyle(D.faint), lineHeight: 1.8 }}>{c.results.spreadNote}</p>
          </Spread>

          <Rule t="ink" style={{ margin: "clamp(56px, 7vw, 104px) 0 clamp(40px, 5vw, 64px)" }} />

          <div className="cx-three">
            {c.results.figures.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08}>
                <div style={{
                  borderLeft: i === 0 ? "none" : `1px solid ${D.rule}`,
                  paddingLeft: i === 0 ? 0 : "clamp(18px, 3vw, 44px)",
                  paddingRight: "clamp(12px, 2vw, 32px)",
                }}>
                  <div style={{
                    fontFamily: "'DM Sans', sans-serif", fontWeight: 300,
                    fontSize: "clamp(44px, 7vw, 104px)", lineHeight: 0.86,
                    letterSpacing: "-0.045em", color: D.strong,
                  }}>{f.value}</div>
                  <div style={{ ...metaStyle(D.soft), marginTop: 16, maxWidth: "22ch", lineHeight: 1.7 }}>
                    {f.label}
                  </div>
                  <div style={{ ...monoStyle(D.faint), marginTop: 8, lineHeight: 1.6 }}>{f.note}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <Rule t="ink" style={{ margin: "clamp(56px, 7vw, 104px) 0 clamp(32px, 4vw, 48px)" }} />

          <p style={{ ...metaStyle(D.soft), marginBottom: 22 }}>{c.results.deliverablesLabel}</p>
          <Ledger items={c.results.deliverables} />
        </Section>

        {/* ── LEARNINGS ───────────────────────────────────────────────────── */}
        <Section id="learnings">
          <Mark n="07" label={c.learnings.mark} />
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
