"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ARTICLE_CSS, Footer } from "../_design/article";
import { PAPER, SANS, T, metaStyle, monoStyle } from "../_design/tokens";
import type { Post } from "../../content/schema";

export default function WritingIndex({ posts }: { posts: Post[] }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: ARTICLE_CSS }} />
      <main style={{ fontFamily: SANS, background: PAPER, minHeight: "100vh" }}>
        <header className="ax-head" style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          backdropFilter: "blur(14px)", background: "rgba(250,249,247,0.82)",
          borderBottom: `1px solid ${T.rule}`,
        }}>
          <Link href="/" style={{ ...metaStyle(T.soft), textDecoration: "none" }}>
            &larr;&nbsp; Index
          </Link>
          <span style={metaStyle(T.faint)}>Writing</span>
        </header>

        <div className="ax-wrap">
          <motion.h1
            className="font-serif"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: "clamp(38px, 7vw, 92px)", lineHeight: 0.98,
              letterSpacing: "-0.035em", color: T.strong, marginBottom: 26,
            }}
          >
            Writing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.15 }}
            style={{
              fontSize: "clamp(17px, 2vw, 20px)", lineHeight: 1.65, color: T.soft,
              maxWidth: "44ch", fontWeight: 300, marginBottom: "clamp(56px, 7vw, 96px)",
            }}
          >
            Notes on autonomous systems, the economics of building with language
            models, and the failure modes that only show up once something has
            been running unattended for a while.
          </motion.p>

          <div className="ax-list">
            {posts.map((p, i) => (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={`/writing/${p.slug}`} className="ax-item">
                  <span>
                    <span className="ax-title font-serif" style={{
                      display: "block", fontSize: "clamp(21px, 2.6vw, 31px)", lineHeight: 1.15,
                      letterSpacing: "-0.02em", color: T.strong, marginBottom: 12,
                    }}>{p.title}</span>
                    <span style={{
                      display: "block", fontSize: 16, lineHeight: 1.65,
                      color: T.soft, maxWidth: "56ch",
                    }}>{p.dek}</span>
                  </span>
                  <span style={{ ...monoStyle(T.faint), whiteSpace: "nowrap" }}>
                    {p.date} &nbsp;·&nbsp; {p.read}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <Footer />
      </main>
    </>
  );
}
