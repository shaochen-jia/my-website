"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { D, INK, MONO, SANS, T } from "../_design/tokens";

/**
 * Product-page pieces.
 *
 * The site has four screenshots and no photography, so most of the "visual" on
 * this page is the interface rebuilt in the browser: a window that runs its
 * sync log, a folder tree that fills itself in, a recording turning into text.
 * Built UI beats a screenshot here — it moves, it scales to any width, and it
 * stays true when the app changes, because it is drawn from the same facts the
 * app is.
 *
 * Palette stays ink-and-paper, as everywhere else on the site. A product page
 * is allowed more energy than a case study, but that energy comes from motion
 * and density, not from introducing a colour the rest of the site never uses.
 */

/* ── window chrome ─────────────────────────────────────────────────────── */

export function Window({
  title, tone = "ink", children, style,
}: {
  title: string; tone?: "ink" | "paper";
  children: React.ReactNode; style?: React.CSSProperties;
}) {
  const dark = tone === "ink";
  const bg = dark ? "#101010" : "#FFFFFF";
  const bar = dark ? "#191919" : "#F1EEE8";
  const rule = dark ? "rgba(255,255,255,0.10)" : T.rule;
  const label = dark ? D.soft : T.soft;
  return (
    <div style={{
      background: bg, border: `1px solid ${rule}`, borderRadius: 10,
      overflow: "hidden", boxShadow: dark
        ? "0 30px 70px -30px rgba(0,0,0,0.75)"
        : "0 30px 70px -34px rgba(0,0,0,0.28)",
      ...style,
    }}>
      <div style={{
        background: bar, borderBottom: `1px solid ${rule}`,
        padding: "10px 14px", display: "flex", alignItems: "center", gap: 8,
      }}>
        {["#E5E5E5", "#D8D8D8", "#CBCBCB"].map((c, i) => (
          <span key={i} style={{
            width: 9, height: 9, borderRadius: "50%",
            background: dark ? "rgba(255,255,255,0.16)" : c,
          }} />
        ))}
        <span style={{
          fontFamily: MONO, fontSize: 11, color: label, marginLeft: 8,
          letterSpacing: "0.02em",
        }}>{title}</span>
      </div>
      {children}
    </div>
  );
}

/* ── the sync log, running ─────────────────────────────────────────────── */

const LOG_COLOR: Record<string, string> = {
  dim: D.faint, ok: D.strong, add: D.body, warn: D.soft,
};

export function SyncLog({ lines }: { lines: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  // No inset margin here, unlike the rest of the page: this window is the hero
  // visual, so it has to be already running the moment any of it is on screen.
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    // Paced so it reads as a machine working, not a teleprompter. It runs once
    // and then sits on the final state — a loop would pull the eye forever.
    const t = setInterval(() => setN((v) => (v >= lines.length ? v : v + 1)), 420);
    return () => clearInterval(t);
  }, [inView, lines.length]);

  return (
    <div ref={ref} style={{ padding: "18px 18px 22px", minHeight: 292 }}>
      {lines.slice(0, n).map(([kind, text], i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32 }}
          style={{
            fontFamily: MONO, fontSize: 12.5, lineHeight: 1.85,
            color: LOG_COLOR[kind], display: "flex", gap: 10,
          }}
        >
          <span style={{ color: D.faint, flexShrink: 0 }}>
            {kind === "add" ? "+" : kind === "warn" ? "!" : kind === "ok" ? "✓" : "·"}
          </span>
          <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>{text}</span>
        </motion.div>
      ))}
      {n < lines.length && (
        <motion.span
          animate={{ opacity: [1, 0.15, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          style={{
            display: "inline-block", width: 7, height: 14,
            background: D.soft, marginLeft: 20, marginTop: 4,
          }}
        />
      )}
    </div>
  );
}

/* ── folder tree that fills itself in ──────────────────────────────────── */

type Node = { depth: number; name: string; kind: "dir" | "file" | "doc" };

const TREE: Node[] = [
  { depth: 0, name: "Monash 2026", kind: "dir" },
  { depth: 1, name: "FIT5163", kind: "dir" },
  { depth: 2, name: "Week 08", kind: "dir" },
  { depth: 3, name: "Cryptanalysis.pdf", kind: "file" },
  { depth: 3, name: "Tutorial 8 solutions.pdf", kind: "file" },
  { depth: 3, name: "Week 08 Summary.docx", kind: "doc" },
  { depth: 3, name: "Transcripts", kind: "dir" },
  { depth: 4, name: "Attacks.docx", kind: "doc" },
  { depth: 4, name: "Substitution ciphers.docx", kind: "doc" },
  { depth: 2, name: "Assignments", kind: "dir" },
  { depth: 3, name: "Assessments.txt", kind: "file" },
  { depth: 2, name: "_Other", kind: "dir" },
  { depth: 1, name: "FIT5234", kind: "dir" },
];

export function FolderTree({ madeForYou }: { madeForYou: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  return (
    <div ref={ref} style={{ padding: "20px 18px 24px" }}>
      {TREE.map((node, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.4, delay: i * 0.075, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "flex", alignItems: "center", gap: 9,
            padding: "3.5px 0", paddingLeft: node.depth * 17,
          }}
        >
          <span style={{
            width: 11, height: 1,
            background: node.depth ? T.rule : "transparent", flexShrink: 0,
          }} />
          <span style={{
            fontFamily: MONO, fontSize: 12.5,
            color: node.kind === "dir" ? T.strong : T.soft,
            fontWeight: node.kind === "dir" ? 500 : 400,
          }}>
            {node.name}{node.kind === "dir" ? "/" : ""}
          </span>
          {node.kind === "doc" && (
            <span style={{
              fontFamily: MONO, fontSize: 10, color: T.faint,
              border: `1px solid ${T.rule}`, padding: "0 5px", borderRadius: 2,
            }}>{madeForYou}</span>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/* ── a recording becoming text ─────────────────────────────────────────── */

export function RecordingToText({
  clipTitle, arrow, docPath, transcript, splitByChar = false,
}: {
  clipTitle: string; arrow: string; docPath: string; transcript: string;
  /** Chinese has no spaces to break on, so the reveal walks characters. */
  splitByChar?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const units = splitByChar ? Array.from(transcript) : transcript.split(" ");
  return (
    <div ref={ref} style={{ display: "grid", gap: 14 }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 12,
        padding: "13px 16px", border: `1px solid ${T.rule}`, background: "#fff",
      }}>
        <span style={{
          width: 26, height: 26, borderRadius: "50%", border: `1px solid ${T.faint}`,
          display: "grid", placeItems: "center", flexShrink: 0,
        }}>
          <span style={{
            width: 0, height: 0, borderLeft: `7px solid ${T.soft}`,
            borderTop: "5px solid transparent", borderBottom: "5px solid transparent",
            marginLeft: 2,
          }} />
        </span>
        <span style={{ fontFamily: MONO, fontSize: 12, color: T.soft }}>
          {clipTitle}
        </span>
        <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 11, color: T.faint }}>
          47:12
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
        style={{ textAlign: "center", fontFamily: MONO, fontSize: 11, color: T.faint }}
      >
        {arrow}
      </motion.div>

      <div style={{
        padding: "16px 18px", border: `1px solid ${T.rule}`, background: "#fff",
        minHeight: 118,
      }}>
        <div style={{ fontFamily: MONO, fontSize: 10.5, color: T.faint, marginBottom: 10 }}>
          {docPath}
        </div>
        <p style={{ fontSize: 14.5, lineHeight: 1.7, color: T.body }}>
          {units.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.25, delay: 0.7 + i * (splitByChar ? 0.016 : 0.028) }}
            >
              {w}{splitByChar ? "" : " "}
            </motion.span>
          ))}
        </p>
      </div>
    </div>
  );
}

/* ── download button ───────────────────────────────────────────────────── */

/** GitHub keeps `releases/latest/download/<asset>` pointed at the newest
 *  release, so shipping a new version never means editing this page.
 *
 *  The repository is `Moodle-Agent`; the built asset is still published as
 *  `MoodleDownloader.exe`. That mismatch is deliberate here — this path is
 *  whatever the release actually contains, not what the product is called,
 *  and guessing the tidier name would 404 the only button on the page. */
export const DOWNLOAD =
  "https://github.com/shaochen-jia/Moodle-Agent/releases/latest/download/MoodleDownloader.exe";
export const REPO = "https://github.com/shaochen-jia/Moodle-Agent";

/** The app is a Windows program. On a phone, and inside WeChat, the file cannot
 *  be used (or even downloaded), so copy the address for later instead. */
async function onPhone(e: React.MouseEvent) {
  if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
  e.preventDefault();
  const zh = location.pathname.startsWith("/zh");
  const url = location.origin + location.pathname;
  const ok = await navigator.clipboard?.writeText(url).then(() => true, () => false);
  alert(zh
    ? `这是 Windows 软件，请在电脑上下载。\n${ok ? "本页链接已复制" : url}`
    : `This is a Windows app. Please download it on a computer.\n${ok ? "Page link copied" : url}`);
}

export function Download({
  label, subLabel, tone = "ink", sub = true,
}: { label: string; subLabel: string; tone?: "ink" | "paper"; sub?: boolean }) {
  const onInk = tone === "ink";
  return (
    <div>
      <motion.a
        href={DOWNLOAD}
        onClick={onPhone}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.25 }}
        style={{
          display: "inline-flex", alignItems: "center", gap: 13,
          background: onInk ? "#FFFFFF" : INK,
          color: onInk ? INK : "#FFFFFF",
          padding: "17px 28px", textDecoration: "none",
          fontFamily: SANS, fontSize: 15.5, fontWeight: 500, letterSpacing: "-0.01em",
        }}
      >
        <svg width="15" height="16" viewBox="0 0 15 16" fill="none" aria-hidden="true">
          <path d="M7.5 1v9m0 0L3.8 6.3M7.5 10l3.7-3.7M1 12.5v1A1.5 1.5 0 0 0 2.5 15h10a1.5 1.5 0 0 0 1.5-1.5v-1"
                stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {label}
      </motion.a>
      {sub && (
        <p style={{
          fontFamily: MONO, fontSize: 11.5, marginTop: 14,
          color: onInk ? D.faint : T.faint, lineHeight: 1.7,
        }}>
          {subLabel}
        </p>
      )}
    </div>
  );
}
