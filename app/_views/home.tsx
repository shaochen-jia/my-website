"use client";
import { useRef } from "react";
import projectsData from "../../content/projects.json";
import { localiseProject, type Project } from "../../content/schema";
import { copy } from "../../content/copy";
import { href, type Lang } from "../../lib/i18n";
import { displayItalic } from "../_design/tokens";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { SplitText } from "../components/SplitText";
import { SkillCard } from "../components/SkillCard";
import { MapWidget } from "../components/MapWidget";
import { LANG_TOGGLE_CSS, LangToggle } from "../components/LangToggle";

// ─── data ────────────────────────────────────────────────────────────────────

/** Tool names are product names — the same in both languages, by design. */
const SKILL_TOOLS = [
  ["Figma", "Miro", "Jira", "Confluence", "Trello", "Notion"],
  ["Jira", "Azure DevOps", "Excel", "Trello", "Confluence"],
  ["SQL", "Python", "Power Automate", "Power BI", "Power Apps", "Tableau", "Excel", "Dynamics 365"],
];

const PROJECTS = projectsData as Project[];

// ─── helpers ─────────────────────────────────────────────────────────────────

function Reveal({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Reveal style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "64px" }}>
      <span style={{ fontSize: "10px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--ink-faint)" }}>
        {children}
      </span>
      <div style={{ flex: 1, height: "1px", background: "#E4E0DA" }} />
    </Reveal>
  );
}

// ─── page ────────────────────────────────────────────────────────────────────

export default function Home({ lang }: { lang: Lang }) {
  const t = copy(lang).site;
  const h = t.home;

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(heroScroll, [0, 0.6], [1, 0]);
  const heroY       = useTransform(heroScroll, [0, 1], ["0%", "12%"]);

  /* Writing has no Chinese edition yet, so it always points at the English
     essays rather than at a /zh route that would 404. */
  const NAV: [string, string][] = [
    [t.nav.about, "#about"],
    [t.nav.skills, "#skills"],
    [t.nav.projects, "#projects"],
    [t.nav.writing, "/writing"],
    [t.nav.contact, "#contact"],
  ];

  return (
    <main style={{ position: "relative", zIndex: 10 }}>
      <style>{`
        ${LANG_TOGGLE_CSS}

        /* ── section padding ── */
        .section-pad { padding: 112px 80px; }

        /* ── grids ── */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          max-width: 1200px;
          margin: 0 auto;
          align-items: start;
        }
        .fact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 32px;
        }

        /* ── nav ── */
        /* The links stay centred on the page's own centre line, so the
           language switch is taken out of flow and pinned to the corner
           rather than added to the row — adding it would shift every link
           left by half its width. */
        .site-nav {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 48px;
        }
        .site-nav-lang {
          position: absolute;
          right: clamp(20px, 4vw, 48px);
          top: 50%;
          transform: translateY(-50%);
        }

        /* ── hero stats ── */
        .hero-stats {
          display: flex;
          align-items: center;
          margin-top: 56px;
          flex-wrap: nowrap;
        }
        .hero-stat-divider {
          width: 1px;
          height: 40px;
          background: var(--ink-faint);
          opacity: 0.35;
          margin: 0 36px;
          flex-shrink: 0;
        }

        /* ── footer ── */
        .site-footer {
          padding: 28px 80px;
          border-top: 1px solid #EBEBEB;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* ── tablet 960px ── */
        @media (max-width: 960px) {
          .section-pad { padding: 80px 48px; }
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
          .projects-grid { grid-template-columns: repeat(2, 1fr); }
          .about-grid { gap: 48px; }
        }

        /* ── tablet 768px ── */
        @media (max-width: 768px) {
          .section-pad { padding: 72px 32px; }
          .about-grid { grid-template-columns: 1fr; gap: 40px; }
          .site-nav { gap: 28px; }
          .site-nav a.site-nav-link { font-size: 11px !important; letter-spacing: 0.1em !important; }
        }

        /* ── mobile 640px ── */
        /* Too narrow to keep a centred row and a pinned corner apart: the
           switch rejoins the row instead of overlapping the last link. */
        @media (max-width: 640px) {
          .section-pad { padding: 64px 20px; }
          .skills-grid { grid-template-columns: 1fr; }
          .projects-grid { grid-template-columns: 1fr; }
          .about-grid { grid-template-columns: 1fr; gap: 32px; }
          .fact-grid { grid-template-columns: 1fr; }
          .hero-stats { flex-direction: column; gap: 20px; align-items: center; margin-top: 40px; }
          .hero-stat-divider { display: none; }
          .site-nav { gap: 16px; padding: 14px 12px !important; flex-wrap: wrap; }
          .site-nav a.site-nav-link { font-size: 10px !important; letter-spacing: 0.07em !important; }
          .site-nav-lang { position: static; transform: none; }
          .site-footer { padding: 24px 20px; flex-direction: column; gap: 6px; text-align: center; }
        }

        /* ── small mobile 400px ── */
        @media (max-width: 400px) {
          .section-pad { padding: 56px 16px; }
          .site-nav { gap: 12px; }
          .site-nav a.site-nav-link { letter-spacing: 0.04em !important; }
        }

        /* ── skill cards: always show tools on touch/mobile ── */
        @media (hover: none) {
          .skc0-front, .skc1-front, .skc2-front { display: none !important; }
          .skc0-back,  .skc1-back,  .skc2-back  {
            opacity: 1 !important;
            transform: translateY(0) !important;
            pointer-events: auto !important;
          }
          .skc0-card, .skc1-card, .skc2-card {
            background: #0a0a0a !important;
            border-color: #1a1a1a !important;
          }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav className="site-nav" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        padding: "22px 0",
        backdropFilter: "blur(16px)", background: "rgba(255,255,255,0.78)",
        borderBottom: "1px solid rgba(0,0,0,0.05)",
      }}>
        {NAV.map(([l, hr]) => (
          <a key={l} href={hr} className="link-line site-nav-link"
            style={{ fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
            {l}
          </a>
        ))}
        <span className="site-nav-lang"><LangToggle lang={lang} /></span>
      </nav>

      {/* ── HERO ── */}
      <section ref={heroRef} style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center",
        padding: "96px 24px 80px", position: "relative",
      }}>
        <motion.div style={{ opacity: heroOpacity, y: heroY, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
            style={{ fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--ink-faint)", marginBottom: "40px" }}
          >
            {h.kicker}
          </motion.p>

          <h1 style={{ lineHeight: 0.92, letterSpacing: "-0.03em" }}>
            <SplitText text={h.display[0]} className="font-serif"
              style={{ fontSize: "clamp(48px,10vw,148px)", display: "block" }}
              delay={0.1} stagger={0.07} by="char" />
            <SplitText text={h.display[1]} className="font-serif"
              style={{ fontSize: "clamp(48px,10vw,148px)", color: "var(--ink-soft)", fontStyle: displayItalic(lang), display: "block" }}
              delay={0.55} stagger={0.07} by="char" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.16,1,0.3,1] }}
            style={{ fontSize: "clamp(14px,2vw,16px)", lineHeight: 1.75, maxWidth: "480px", marginTop: "40px", color: "var(--ink-soft)", padding: "0 8px" }}
          >
            {h.lead[0]}
            <br />{h.lead[1]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.16,1,0.3,1] }}
            className="hero-stats"
          >
            {h.stats.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 && <div className="hero-stat-divider" />}
                <div style={{ textAlign: "center" }}>
                  <p className="font-serif" style={{ fontSize: "clamp(22px,3.5vw,44px)", lineHeight: 1 }}>{s.n}</p>
                  <p style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "8px", color: "var(--ink-faint)" }}>{s.l}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          style={{ position: "absolute", bottom: "40px", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}
        >
          <span style={{ fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--ink-faint)" }}>{h.scroll}</span>
          <motion.div
            style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, var(--ink-faint), transparent)" }}
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ overflow: "hidden", padding: "14px 0", borderTop: "1px solid #EBEBEB", borderBottom: "1px solid #EBEBEB" }}>
        <div className="marquee" style={{ display: "flex", gap: "56px", whiteSpace: "nowrap" }}>
          {Array(2).fill(["Power Automate","BPMN","SQL","Agile","Stakeholder Analysis","Figma","Tableau","Power BI","Requirements Elicitation","SDLC"]).flat()
            .map((tag, i) => (
              <span key={i} style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#BBBBBB", flexShrink: 0, display: "inline-flex", alignItems: "center", gap: "56px" }}>
                {tag}<span style={{ opacity: 0.35 }}>·</span>
              </span>
            ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="section-pad">
        <SectionLabel>{t.nav.about}</SectionLabel>
        <div className="about-grid">

          {/* Left: name + map */}
          <div>
            <Reveal>
              <h2 className="font-serif" style={{ fontSize: "clamp(36px,6vw,80px)", lineHeight: 0.92, letterSpacing: "-0.03em", marginBottom: "40px" }}>
                {h.aboutHead[0]}<br /><em style={{ color: "var(--ink-soft)", fontStyle: displayItalic(lang) }}>{h.aboutHead[1]}</em>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <MapWidget lang={lang} />
            </Reveal>
          </div>

          {/* Right: bio + facts */}
          <Reveal delay={0.15} style={{ paddingTop: "8px" }}>
            <p style={{ fontSize: "clamp(15px,2vw,17px)", lineHeight: 1.8, marginBottom: "24px", color: "var(--ink-mid)" }}>
              {h.aboutP1}
            </p>
            <p style={{ fontSize: "clamp(13px,1.8vw,15px)", lineHeight: 1.8, marginBottom: "40px", color: "var(--ink-soft)" }}>
              {h.aboutP2}
            </p>

            {/* Two degrees side by side */}
            <div className="fact-grid">
              {h.edu.map((e) => (
                <div key={e.title} style={{ padding: "14px 0", borderTop: "1px solid #EBEBEB" }}>
                  <p style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "6px", color: "var(--ink-faint)" }}>{h.eduLabel}</p>
                  <p style={{ fontSize: "13px", color: "var(--ink-mid)", lineHeight: 1.55 }}>
                    {e.title}<br />
                    <span style={{ color: "var(--ink-soft)" }}>{e.sub}</span>
                  </p>
                  <p style={{ fontSize: "11px", color: "var(--ink-faint)", marginTop: "4px" }}>{e.meta}</p>
                </div>
              ))}
            </div>

            {/* Location */}
            <div style={{ padding: "14px 0", borderTop: "1px solid #EBEBEB" }}>
              <p style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "4px", color: "var(--ink-faint)" }}>{h.locationLabel}</p>
              <p style={{ fontSize: "13px", color: "var(--ink-mid)" }}>{h.location}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="section-pad" style={{ background: "var(--bone-dark)" }}>
        <SectionLabel>{t.nav.skills}</SectionLabel>
        <div className="skills-grid">
          {h.skillCategories.map((category, i) => (
            <Reveal key={category} delay={i * 0.12}>
              <SkillCard idx={i} num={`0${i + 1}`} category={category} tools={SKILL_TOOLS[i]} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="section-pad">
        <SectionLabel>{t.nav.projects}</SectionLabel>
        <div className="projects-grid">
          {PROJECTS.map((raw, i) => {
            const p = localiseProject(raw, lang);
            const inner = (
              <div style={{
                padding: "32px", borderRadius: "20px", border: "1px solid #E4E0DA",
                background: "#ffffff", height: "100%", display: "flex", flexDirection: "column",
                transition: "box-shadow 0.4s ease, transform 0.4s ease",
              }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.08)"; el.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.boxShadow = "none"; el.style.transform = "none"; }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "24px" }}>
                  <div>
                    <span style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", padding: "3px 10px", borderRadius: "999px", border: "1px solid #E0DADA", color: "var(--ink-faint)", display: "inline-block", marginBottom: "8px" }}>{p.type}</span>
                    <p style={{ fontSize: "12px", color: "var(--ink-faint)" }}>{p.org}</p>
                  </div>
                  {p.href && <span style={{ fontSize: "16px", color: "var(--ink-faint)" }}>↗</span>}
                </div>
                <h3 className="font-serif" style={{ fontSize: "clamp(18px,2.2vw,22px)", letterSpacing: "-0.015em", lineHeight: 1.1, marginBottom: "14px" }}>{p.title}</h3>
                <p style={{ fontSize: "14px", lineHeight: 1.7, marginBottom: p.bullets.length ? "16px" : "24px", color: "var(--ink-soft)", flex: p.bullets.length ? "none" : 1 }}>{p.desc}</p>
                {p.bullets.length > 0 && (
                  <ul style={{ margin: "0 0 24px", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
                    {p.bullets.map((b, bi) => (
                      <li key={bi} style={{ display: "flex", gap: "10px", fontSize: "13px", lineHeight: 1.6, color: "var(--ink-soft)" }}>
                        <span style={{ color: "var(--ink-faint)", flexShrink: 0, marginTop: "1px" }}>—</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {p.stats.length > 0 && (
                  <div style={{ display: "flex", gap: "24px", marginBottom: "20px", paddingTop: "16px", borderTop: "1px solid #EBEBEB", flexWrap: "wrap" }}>
                    {p.stats.map(s => (
                      <div key={s.l}>
                        <p className="font-serif" style={{ fontSize: "22px" }}>{s.n}</p>
                        <p style={{ fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "2px", color: "var(--ink-faint)" }}>{s.l}</p>
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {p.tags.map(tag => (
                    <span key={tag} style={{ fontSize: "11px", padding: "4px 10px", borderRadius: "999px", background: "#F5F5F3", color: "var(--ink-faint)", border: "1px solid #E4E0DA" }}>{tag}</span>
                  ))}
                </div>
              </div>
            );
            return (
              <Reveal key={p.id} delay={i * 0.1}>
                {p.href
                  ? p.href.startsWith("http")
                    ? <a href={p.href} target="_blank" rel="noopener noreferrer" style={{ display: "block", height: "100%" }}>{inner}</a>
                    : <Link href={href(lang, p.href)} style={{ display: "block", height: "100%" }}>{inner}</Link>
                  : inner}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="section-pad" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", background: "var(--bone-dark)" }}>
        <Reveal><p style={{ fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--ink-faint)", marginBottom: "32px" }}>{t.nav.contact}</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif" style={{ fontSize: "clamp(36px,7vw,96px)", lineHeight: 0.92, letterSpacing: "-0.03em", marginBottom: "40px" }}>{h.contactTitle}</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize: "clamp(14px,2vw,16px)", lineHeight: 1.75, maxWidth: "420px", marginBottom: "48px", color: "var(--ink-soft)", padding: "0 8px" }}>
            {h.contactBody}
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <a href="mailto:kevjia476@gmail.com" style={{
            display: "inline-block", fontSize: "clamp(12px,1.5vw,14px)", letterSpacing: "0.1em", textTransform: "uppercase",
            padding: "16px 32px", borderRadius: "999px", border: "1px solid var(--ink)", color: "var(--ink)",
            transition: "all 0.4s ease", textDecoration: "none",
          }}
            onMouseEnter={e => { const el = e.currentTarget; el.style.background = "var(--ink)"; el.style.color = "#fff"; }}
            onMouseLeave={e => { const el = e.currentTarget; el.style.background = "transparent"; el.style.color = "var(--ink)"; }}
          >
            kevjia476@gmail.com
          </a>
        </Reveal>
        <Reveal delay={0.4}>
          <div style={{ display: "flex", alignItems: "center", gap: "40px", marginTop: "48px" }}>
            <a href="https://www.linkedin.com/in/shaochen-jia-394b04311/" target="_blank" rel="noopener noreferrer" className="link-line" style={{ fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-soft)" }}>{t.foot.linkedin}</a>
            <span style={{ color: "var(--ink-faint)", fontSize: "10px" }}>·</span>
            <a href="https://github.com/shaochen-jia" target="_blank" rel="noopener noreferrer" className="link-line" style={{ fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-soft)" }}>{t.foot.github}</a>
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ── */}
      <footer className="site-footer">
        <p className="font-serif" style={{ fontSize: "18px" }}>{t.name}</p>
        <p style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-faint)" }}>© {new Date().getFullYear()} · {t.foot.rights}</p>
      </footer>
    </main>
  );
}
