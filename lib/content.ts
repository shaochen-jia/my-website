import fs from "node:fs";
import path from "node:path";
import type { Post, Project } from "../content/schema";

/**
 * Reads content off disk at build time.
 *
 * Server-only by construction — it touches `node:fs`, so importing it into a
 * client component is a build error rather than a runtime surprise. Pages stay
 * static: the admin writes these files back through a commit, and the deploy
 * that follows is what publishes them.
 */

const DIR = path.join(process.cwd(), "content");

export function getProjects(): Project[] {
  return JSON.parse(fs.readFileSync(path.join(DIR, "projects.json"), "utf8"));
}

export function getAllPosts(): Post[] {
  const dir = path.join(DIR, "posts");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) as Post);
}

/** Index order is the order in this list; drafts never appear. */
export function getPublishedPosts(): Post[] {
  return getAllPosts()
    .filter((p) => p.published)
    .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));
}

export function getPost(slug: string): Post | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}

/** Newest first. A slug missing from here sorts to the end. */
const ORDER = [
  "your-agent-probably-isnt-an-agent",
  "what-one-lecture-recording-costs",
  "a-failure-state-nobody-could-reach",
];
