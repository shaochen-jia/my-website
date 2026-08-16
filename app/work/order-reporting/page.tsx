"use client";

import {
  Body, CASE_CSS, Compare, Facts, Footer, Header, Hero, Ledger, Lead, Mark, Note,
  Rail, Ratio, Reveal, Rule, Section, SectionRef, Spread, Steps, Takeaways, Title,
  D, TYPE, metaStyle, monoStyle,
} from "../../_design/blocks";

const SECTIONS: SectionRef[] = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "process", label: "Process" },
  { id: "data-design", label: "Data Design" },
  { id: "architecture", label: "Architecture" },
  { id: "governance", label: "Governance" },
  { id: "results", label: "Results" },
  { id: "learnings", label: "Learnings" },
];

export default function CaseStudy() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CASE_CSS }} />
      <Rail sections={SECTIONS} />

      <main style={{ fontFamily: "'DM Sans', sans-serif", background: "#FAF9F7" }}>
        <Header right="Global Enterprise · 2025–2026" />

        <Hero
          kicker="Business Analyst Intern — Global Fortune 500 Enterprise — Dec 2025 → Feb 2026"
          title="Order Reporting"
          italic="Automation System"
          lead="A reporting task that depended on staff who understood how four enterprise tables connected — rebuilt so that anyone can produce the same report from a single order number, in about thirty seconds."
          stack={["Power Automate", "Dataverse", "Office Script", "SQL", "Dynamics 365"]}
        >
          <div style={{
            maxWidth: "62ch", marginBottom: 40, paddingLeft: 16,
            borderLeft: `1px solid ${D.rule}`,
          }}>
            <p style={{ ...metaStyle(D.soft), marginBottom: 8 }}>NDA notice</p>
            <p style={{ fontSize: 13, lineHeight: 1.8, color: D.faint }}>
              To comply with non-disclosure obligations, all corporate entities, internal ERP
              schemas and system identifiers have been generalised and anonymised. The
              methodologies, architectures and performance outcomes remain fully representative
              of the actual engagement.
            </p>
          </div>
        </Hero>

        {/* ── PROBLEM ─────────────────────────────────────────────────────── */}
        <Section id="problem">
          <Mark n="01" label="Problem" />
          <div className="cx-split">
            <div>
              <Title>{"Knowledge locked\ninside people,\nnot systems."}</Title>
              <Body>
                Generating a single customer order report required staff to navigate across
                multiple related Dataverse tables by hand. Although foreign-key relationships
                existed in the system, users still had to open each record, trace the
                relationships, and copy data into Excel one field at a time.
              </Body>
              <Note>
                The process was slow, inconsistent, and entirely dependent on experienced staff
                who understood how the underlying data connected. When those staff were
                unavailable, reporting stopped. The challenge was never generating the report —
                it was making complex enterprise data understandable without requiring users to
                understand the database structure themselves.
              </Note>
            </div>
            <Reveal delay={0.12}>
              <Facts items={[
                { term: "Fragmented data", desc: "Related records spread across four Dataverse tables — no unified view." },
                { term: "Manual FK resolution", desc: "Users mentally traced PK/FK links between the master sales table and three transactional sub-tables." },
                { term: "Undocumented logic", desc: "Business rules — coalesce fallbacks, field mappings, country codes — lived only in experienced staff." },
                { term: "Repetitive Excel work", desc: "Final report assembly done by hand, every single time." },
              ]} />
            </Reveal>
          </div>
        </Section>

        {/* ── PROCESS ─────────────────────────────────────────────────────── */}
        <Section id="process">
          <Mark n="02" label="Process" />
          <div className="cx-split">
            <div>
              <Title>{"As-Is → To-Be"}</Title>
              <Body>
                The same report, before and after. What changed is not the number of steps but
                who performs them, and how much a person has to know before they can start.
              </Body>
            </div>
            <Reveal delay={0.12}>
              <Ratio
                unitLabel="Time to produce one report — drawn to scale"
                items={[
                  { label: "Manual process", value: 300, display: "5 min" },
                  { label: "Automated flow", value: 30, display: "~30 s" },
                ]}
              />
              <Note>
                Ten to one. The bar is the value, so a tenth of the length means a tenth of the
                time — a 93% reduction.
              </Note>
            </Reveal>
          </div>

          <Rule style={{ margin: "clamp(56px, 7vw, 96px) 0 clamp(40px, 5vw, 64px)" }} />

          <Compare
            before={{
              head: "As-is · manual",
              foot: "Avg 5+ minutes · inconsistent output · knowledge-dependent",
              steps: ["Search Dataverse manually", "Open related record", "Navigate another table", "Copy field by field", "Assemble in Excel", "Customer report"],
            }}
            after={{
              head: "To-be · automated",
              foot: "Avg ~30 seconds · consistent output · no expertise needed",
              steps: ["Order number input", "Power Automate triggered", "Dataverse PK/FK resolved", "Business rules applied", "Office Script formats", "Customer report"],
            }}
          />
        </Section>

        {/* ── DATA DESIGN ─────────────────────────────────────────────────── */}
        <Section id="data-design" t="ink">
          <Mark n="03" label="Data Design" t="ink" />
          <div className="cx-split">
            <div>
              <Title t="ink">{"Abstracting database\ncomplexity from\nthe user"}</Title>
              <Body t="ink">
                Behind a single order number sat records spread across four Dataverse tables — an
                enterprise master sales table plus three transactional sub-tables for shipping,
                localisation and billing — connected by PK/FK relationships with multi-table
                coalesce fallback logic.
              </Body>
              <Note t="ink">
                The resolution order checks the shipping sub-table first, falls back to billing,
                then to the master table — handling fields that exist only in specific sub-tables.
                Additional encoding covers shipping destination codes, foreign trade name
                truncation, and agency versus end-user name fallback.
              </Note>
              <div style={{ marginTop: 34, borderTop: `1px solid ${D.rule}`, paddingTop: 20 }}>
                <p style={{ ...monoStyle(D.soft), lineHeight: 1.9 }}>
                  510 &rarr; USA &nbsp;·&nbsp; 520 &rarr; UK<br />
                  truncate at &ldquo;&nbsp;for&nbsp;&rdquo;<br />
                  agency name &rarr; end-user fallback
                </p>
              </div>
            </div>
            <Reveal delay={0.12}>
              <div style={{ color: D.body }}>
                {/* The diagram is authored in paper tones; on ink it needs its own copy. */}
                <p style={{ ...metaStyle(D.faint), marginBottom: 20 }}>Manual — before</p>
                {["Shipping", "Billing", "Localisation", "Master Sales"].map((t) => (
                  <div key={t} style={{
                    borderTop: `1px solid ${D.rule}`, padding: "11px 0",
                    display: "flex", justifyContent: "space-between", alignItems: "baseline",
                  }}>
                    <span style={monoStyle(D.soft)}>{t}</span>
                    <span style={monoStyle(D.faint)}>opened by hand</span>
                  </div>
                ))}
                <div style={{ borderTop: `1px solid ${D.rule}`, marginBottom: 40 }} />

                <p style={{ ...metaStyle(D.strong), marginBottom: 20 }}>Automated — after</p>
                <div style={{ border: `1px solid ${D.strong}`, padding: "14px 18px" }}>
                  <span style={monoStyle(D.strong)}>order number &nbsp;&rarr;&nbsp; one input</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "14px 0" }}>
                  <span style={{ flex: 1, height: 1, background: D.rule }} />
                  <span style={monoStyle(D.soft)}>coalesce</span>
                  <span style={{ flex: 1, height: 1, background: D.rule }} />
                </div>
                {["Shipping", "Billing", "Localisation", "Master Sales"].map((t) => (
                  <div key={t} style={{
                    borderTop: `1px solid ${D.rule}`, padding: "11px 0",
                    display: "flex", justifyContent: "space-between", alignItems: "baseline",
                  }}>
                    <span style={monoStyle(D.strong)}>{t}</span>
                    <span style={monoStyle(D.faint)}>resolved by PK/FK</span>
                  </div>
                ))}
                <div style={{ borderTop: `1px solid ${D.rule}`, paddingTop: 18 }}>
                  <span style={{ fontSize: TYPE.body, color: D.strong }}>Customer report</span>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ── ARCHITECTURE ────────────────────────────────────────────────── */}
        <Section id="architecture">
          <Mark n="04" label="Architecture" />
          <div className="cx-split">
            <div>
              <Title>{"How one report\ngets built"}</Title>
              <Body>
                Six stages, one of which the user touches. Everything the experienced staff used
                to hold in their heads is encoded between stages two and four.
              </Body>
            </div>
            <Reveal delay={0.12}>
              <Steps items={[
                { title: "User input", desc: "A single order number — the only thing the user ever touches." },
                { title: "Relationship resolution", desc: "Power Automate queries Dataverse using the existing PK/FK structure to fetch all related records automatically." },
                { title: "Business rule application", desc: "Coalesce logic, country code mapping, name truncation and agency/end-user fallback, all encoded in the flow." },
                { title: "Data aggregation", desc: "Records from all four tables merged into a single unified structure." },
                { title: "Template instantiation", desc: "The master template is copied into a new transaction-specific file, protecting the original." },
                { title: "Frozen report output", desc: "Office Script runs formatting rules, locks the output, and delivers a standalone customer-ready report." },
              ]} />
            </Reveal>
          </div>
        </Section>

        {/* ── GOVERNANCE ──────────────────────────────────────────────────── */}
        <Section id="governance">
          <Mark n="05" label="Governance" />
          <div className="cx-split">
            <div>
              <Title>{"Template isolation\nas a design\nprinciple"}</Title>
              <Body>
                Rather than writing data straight into a shared master template — which risks
                corruption or accidental modification — the solution copies the master for each
                run, injects data into the copy, runs the Office Script, and freezes the result
                as a standalone file.
              </Body>
              <Note>
                Separating configuration from runtime data is a standard principle in maintainable
                enterprise systems. It ensures the master can never be corrupted by an individual
                report run, and every output is independently auditable.
              </Note>
            </div>
            <Reveal delay={0.12}>
              <Steps items={[
                { title: "Template.xlsx", desc: "Master — never modified by a report run." },
                { title: "Template_[OrderID].xlsx", desc: "A per-transaction instance, copied fresh each time." },
                { title: "Frozen_[OrderID].xlsx", desc: "Standalone read-only output, independently auditable." },
              ]} />
            </Reveal>
          </div>
        </Section>

        {/* ── RESULTS ─────────────────────────────────────────────────────── */}
        <Section id="results" t="ink">
          <Mark n="06" label="Results" t="ink" />
          <Spread value="93%" label="Reduction in report generation time — five minutes down to about thirty seconds">
            <p style={{ ...monoStyle(D.faint), lineHeight: 1.8 }}>
              across a dataset of 500,000+ historical records from eight global factories
            </p>
          </Spread>

          <Rule t="ink" style={{ margin: "clamp(56px, 7vw, 104px) 0 clamp(40px, 5vw, 64px)" }} />

          <div className="cx-three">
            {[
              { value: "1", label: "User action to generate a report", note: "a single order number" },
              { value: "0", label: "Manual data queries needed", note: "lookup fully automated" },
              { value: "4", label: "Tables resolved automatically", note: "master + three sub-tables" },
            ].map((f, i) => (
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

          <p style={{ ...metaStyle(D.soft), marginBottom: 22 }}>Deliverables</p>
          <Ledger items={[
            "Business problem analysis",
            "As-Is & To-Be process mapping",
            "Root cause analysis",
            "Data relationship design",
            "Solution architecture",
            "Power Automate workflow",
            "Governance design",
            "Office Script + Excel output",
          ]} />
        </Section>

        {/* ── LEARNINGS ───────────────────────────────────────────────────── */}
        <Section id="learnings">
          <Mark n="07" label="Learnings" />
          <div style={{ marginBottom: "clamp(36px, 4vw, 56px)" }}>
            <Lead>What the engagement actually taught me, as opposed to what it shipped.</Lead>
          </div>
          <Takeaways items={[
            { title: "Analysis before automation", body: "The right process came from understanding why the manual process existed and what it was trying to achieve — not from jumping to a technical solution." },
            { title: "Remove decisions, not just clicks", body: "The best automation shifts cognitive burden from the user to the system. Users no longer needed to understand how the data connected." },
            { title: "Reliable data, reliable output", body: "Correctly resolving PK/FK relationships across all four tables was the foundational design decision. Everything downstream depended on it." },
            { title: "Maintainability over complexity", body: "Separating the template from runtime data was a deliberate governance choice that makes the system auditable, recoverable, and safe to iterate on." },
          ]} />
        </Section>

        <Footer />
      </main>
    </>
  );
}
