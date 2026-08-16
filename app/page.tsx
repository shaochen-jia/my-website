"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { SplitText } from "./components/SplitText";
import { SkillCard } from "./components/SkillCard";
import { MapWidget } from "./components/MapWidget";

// ─── data ────────────────────────────────────────────────────────────────────

const SKILLS = [
  {
    num: "01", category: "Analysis & Design",
    tools: ["Figma", "Miro", "Jira", "Confluence", "Trello", "Notion"],
  },
  {
    num: "02", category: "Delivery & Testing",
    tools: ["Jira", "Azure DevOps", "Excel", "Trello", "Confluence"],
  },
  {
    num: "03", category: "Data & Automation",
    tools: ["SQL", "Python", "Power Automate", "Power BI", "Power Apps", "Tableau", "Excel", "Dynamics 365"],
  },
];

const PROJECTS = [
  {
    title: "Order Reporting Automation", type: "Case Study", org: "Global Fortune 500 Enterprise",
    tags: ["Power Automate", "Dataverse", "Office Script"],
    stats: [{ n: "93%", l: "Time saved" }, { n: "500k+", l: "Records" }, { n: "30s", l: "Per report" }],
    desc: "Automated enterprise order reporting across four related Dataverse tables — encoding complex PK/FK resolution and business logic to remove manual data lookup entirely.",
    href: "/work/order-reporting",
  },
  {
    title: "Moodle Downloader", type: "Open Source Product", org: "github.com/shaochen-jia",
    tags: ["Python", "Playwright", "Reverse Engineering", "PyInstaller", "LLM APIs"],
    stats: [{ n: "3h", l: "Auto-sync" }, { n: "13", l: "Folders per unit" }, { n: "0", l: "Passwords stored" }],
    desc: "A Windows app that files every lecture slide, tutorial sheet and assignment brief published on Moodle into UNIT / Week 01–12 folders, then keeps them current by itself — and turns each lecture recording into a readable transcript. Built for students with no technical background: one download, no install.",
    bullets: [
      "Reverse-engineered Monash's custom course format — a breadth-first crawler resolves deeply nested week sub-sections to the correct folder, and Moodle's own AJAX course API removes any manual configuration",
      "Credential-free security model — login runs in a real browser through university SSO and MFA, so the tool never handles a password; session cookies persist locally for silent headless re-authentication",
      "Incremental manifest sync makes every run idempotent — late-released solutions arrive automatically, nothing downloads twice, and deleted files self-heal",
      "Lecture recordings become searchable text — captions are pulled from Panopto and YouTube however staff published the video, with optional bring-your-own-key AI summaries and an explicit reason logged whenever a recording must be skipped",
    ],
    href: "/work/moodle-downloader",
  },
  {
    title: "Personal Portfolio Website", type: "Personal Project", org: "jiashaochen.com",
    tags: ["Next.js 16", "Framer Motion", "Tailwind v4", "TypeScript"],
    stats: [{ n: "3D", l: "CSS tilt cards" }, { n: "2", l: "City pins" }],
    desc: "Designed and built this portfolio from scratch — editorial typography, staggered Framer Motion animations, CSS-only 3D tilt skill cards, interactive Asia-Pacific map, and scroll-stacking cards. Deployed on Vercel.",
    bullets: [
      "Content Security Policy (CSP) — restricts script, image and font origins to a strict allowlist; blocks iframe embedding and object injection",
      "HTTP security headers — X-Frame-Options (clickjacking), X-Content-Type-Options (MIME sniffing), Referrer-Policy (URL leakage), Permissions-Policy (camera / mic / geolocation), HSTS (force HTTPS for 2 years)",
    ],
    href: null,
  },
  {
    title: "Campus Stress Tracking System", type: "Agile Project", org: "Monash University",
    tags: ["Jira", "Scrum", "PMBOK 7"],
    stats: [{ n: "4", l: "Sprints" }, { n: "8", l: "Epics" }],
    desc: "Led Agile delivery of a student stress tracking pilot — managing a 4-sprint roadmap with full traceability from user needs to sprint allocation using MoSCoW prioritisation.",
    href: null,
  },
];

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

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(heroScroll, [0, 0.6], [1, 0]);
  const heroY       = useTransform(heroScroll, [0, 1], ["0%", "12%"]);

  return (
    <main style={{ position: "relative", zIndex: 10 }}>
      <style>{`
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
        .site-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 48px;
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
          .site-nav a { font-size: 11px !important; letter-spacing: 0.1em !important; }
        }

        /* ── mobile 640px ── */
        @media (max-width: 640px) {
          .section-pad { padding: 64px 20px; }
          .skills-grid { grid-template-columns: 1fr; }
          .projects-grid { grid-template-columns: 1fr; }
          .about-grid { grid-template-columns: 1fr; gap: 32px; }
          .fact-grid { grid-template-columns: 1fr; }
          .hero-stats { flex-direction: column; gap: 20px; align-items: center; margin-top: 40px; }
          .hero-stat-divider { display: none; }
          .site-nav { gap: 18px; padding: 16px 0 !important; }
          .site-nav a { font-size: 10px !important; letter-spacing: 0.07em !important; }
          .site-footer { padding: 24px 20px; flex-direction: column; gap: 6px; text-align: center; }
        }

        /* ── small mobile 400px ── */
        @media (max-width: 400px) {
          .section-pad { padding: 56px 16px; }
          .site-nav { gap: 14px; }
          .site-nav a { letter-spacing: 0.04em !important; }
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
        {[["About","#about"],["Skills","#skills"],["Projects","#projects"],["Writing","/writing"],["Contact","#contact"]].map(([l,h]) => (
          <a key={l} href={h} className="link-line site-nav-link"
            style={{ fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-soft)" }}>
            {l}
          </a>
        ))}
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
            Business Analyst &nbsp;·&nbsp; Melbourne
          </motion.p>

          <h1 style={{ lineHeight: 0.92, letterSpacing: "-0.03em" }}>
            <SplitText text="Shaochen" className="font-serif"
              style={{ fontSize: "clamp(48px,10vw,148px)", display: "block" }}
              delay={0.1} stagger={0.07} by="char" />
            <SplitText text="Jia" className="font-serif"
              style={{ fontSize: "clamp(48px,10vw,148px)", color: "var(--ink-soft)", fontStyle: "italic", display: "block" }}
              delay={0.55} stagger={0.07} by="char" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.16,1,0.3,1] }}
            style={{ fontSize: "clamp(14px,2vw,16px)", lineHeight: 1.75, maxWidth: "480px", marginTop: "40px", color: "var(--ink-soft)", padding: "0 8px" }}
          >
            Translating messy enterprise systems into decisions people can act on.
            <br />BA with a bias toward analysis before automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.16,1,0.3,1] }}
            className="hero-stats"
          >
            {[{ n: "93%", l: "Time reduction" }, { n: "500k+", l: "Records migrated" }, { n: "3×", l: "BA placements" }].map((s, i) => (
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
          <span style={{ fontSize: "10px", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--ink-faint)" }}>Scroll</span>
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
            .map((t, i) => (
              <span key={i} style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#BBBBBB", flexShrink: 0, display: "inline-flex", alignItems: "center", gap: "56px" }}>
                {t}<span style={{ opacity: 0.35 }}>·</span>
              </span>
            ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="section-pad">
        <SectionLabel>About</SectionLabel>
        <div className="about-grid">

          {/* Left: name + map */}
          <div>
            <Reveal>
              <h2 className="font-serif" style={{ fontSize: "clamp(36px,6vw,80px)", lineHeight: 0.92, letterSpacing: "-0.03em", marginBottom: "40px" }}>
                Hi, I&apos;m<br /><em style={{ color: "var(--ink-soft)" }}>Shaochen.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <MapWidget />
            </Reveal>
          </div>

          {/* Right: bio + facts */}
          <Reveal delay={0.15} style={{ paddingTop: "8px" }}>
            <p style={{ fontSize: "clamp(15px,2vw,17px)", lineHeight: 1.8, marginBottom: "24px", color: "var(--ink-mid)" }}>
              I&apos;m a business analyst who cares about the work that happens before any tool gets opened.
              Understanding why a process fails, where requirements break down, and what stakeholders actually need — that&apos;s where I spend most of my energy.
            </p>
            <p style={{ fontSize: "clamp(13px,1.8vw,15px)", lineHeight: 1.8, marginBottom: "40px", color: "var(--ink-soft)" }}>
              I&apos;ve worked across enterprise ERP rollouts, product teams, and architecture firms — always as the person connecting what the business wants with what can actually be built.
              Currently completing a Master of IT (Cyber Security) at Monash while looking for my next BA role.
            </p>

            {/* Two degrees side by side */}
            <div className="fact-grid">
              <div style={{ padding: "14px 0", borderTop: "1px solid #EBEBEB" }}>
                <p style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "6px", color: "var(--ink-faint)" }}>Education</p>
                <p style={{ fontSize: "13px", color: "var(--ink-mid)", lineHeight: 1.55 }}>
                  Master of Cyber Security<br />
                  <span style={{ color: "var(--ink-soft)" }}>In Progress</span>
                </p>
                <p style={{ fontSize: "11px", color: "var(--ink-faint)", marginTop: "4px" }}>Monash University · Mar 2026 – Nov 2027</p>
              </div>
              <div style={{ padding: "14px 0", borderTop: "1px solid #EBEBEB" }}>
                <p style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "6px", color: "var(--ink-faint)" }}>Education</p>
                <p style={{ fontSize: "13px", color: "var(--ink-mid)", lineHeight: 1.55 }}>
                  Bachelor of Information Technology<br />
                  <span style={{ color: "var(--ink-soft)" }}>Business Information Systems</span>
                </p>
                <p style={{ fontSize: "11px", color: "var(--ink-faint)", marginTop: "4px" }}>Monash University · Feb 2023 – Nov 2025 · WAM: Distinction</p>
              </div>
            </div>

            {/* Location */}
            <div style={{ padding: "14px 0", borderTop: "1px solid #EBEBEB" }}>
              <p style={{ fontSize: "10px", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "4px", color: "var(--ink-faint)" }}>Location</p>
              <p style={{ fontSize: "13px", color: "var(--ink-mid)" }}>Melbourne, Australia</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="section-pad" style={{ background: "var(--bone-dark)" }}>
        <SectionLabel>Skills</SectionLabel>
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <SkillCard idx={i} num={s.num} category={s.category} tools={s.tools} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="section-pad">
        <SectionLabel>Projects</SectionLabel>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => {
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
                <p style={{ fontSize: "14px", lineHeight: 1.7, marginBottom: "bullets" in p && p.bullets ? "16px" : "24px", color: "var(--ink-soft)", flex: "bullets" in p && p.bullets ? "none" : 1 }}>{p.desc}</p>
                {"bullets" in p && p.bullets && (
                  <ul style={{ margin: "0 0 24px", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", flex: 1 }}>
                    {(p.bullets as string[]).map((b, bi) => (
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
                  {p.tags.map(t => (
                    <span key={t} style={{ fontSize: "11px", padding: "4px 10px", borderRadius: "999px", background: "#F5F5F3", color: "var(--ink-faint)", border: "1px solid #E4E0DA" }}>{t}</span>
                  ))}
                </div>
              </div>
            );
            return (
              <Reveal key={i} delay={i * 0.1}>
                {p.href
                  ? p.href.startsWith("http")
                    ? <a href={p.href} target="_blank" rel="noopener noreferrer" style={{ display: "block", height: "100%" }}>{inner}</a>
                    : <Link href={p.href} style={{ display: "block", height: "100%" }}>{inner}</Link>
                  : inner}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="section-pad" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", background: "var(--bone-dark)" }}>
        <Reveal><p style={{ fontSize: "11px", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--ink-faint)", marginBottom: "32px" }}>Contact</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif" style={{ fontSize: "clamp(36px,7vw,96px)", lineHeight: 0.92, letterSpacing: "-0.03em", marginBottom: "40px" }}>Let&apos;s talk.</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontSize: "clamp(14px,2vw,16px)", lineHeight: 1.75, maxWidth: "420px", marginBottom: "48px", color: "var(--ink-soft)", padding: "0 8px" }}>
            Open to BA roles, graduate programs, and interesting problems. Drop me a line — I reply promptly.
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
            <a href="https://www.linkedin.com/in/shaochen-jia-394b04311/" target="_blank" rel="noopener noreferrer" className="link-line" style={{ fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-soft)" }}>LinkedIn</a>
            <span style={{ color: "var(--ink-faint)", fontSize: "10px" }}>·</span>
            <a href="https://github.com/shaochen-jia" target="_blank" rel="noopener noreferrer" className="link-line" style={{ fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-soft)" }}>GitHub</a>
          </div>
        </Reveal>
      </section>

      {/* ── FOOTER ── */}
      <footer className="site-footer">
        <p className="font-serif" style={{ fontSize: "18px" }}>Shaochen Jia</p>
        <p style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-faint)" }}>© {new Date().getFullYear()} · All Rights Reserved</p>
      </footer>
    </main>
  );
}
