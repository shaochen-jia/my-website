/**
 * The content model.
 *
 * Everything editable is a **block array**. A block is a plain object with a
 * `type` and whatever fields that type needs; the renderer maps the type to a
 * component. Nothing here knows about React, so the same shapes are what the
 * admin form edits and what gets committed back to the repository.
 *
 * The reason for blocks rather than Markdown: these pages are compositions,
 * not prose. A pull quote, a two-by-two and a code listing with a caption are
 * components with fields, and flattening them into Markdown would mean
 * inventing a syntax and then writing a parser for it. A block array is
 * already the shape a form wants to edit.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "pull"; text: string }
  | { type: "list"; items: string[] }
  | { type: "pre"; code: string; caption?: string }
  | {
      type: "quad";
      colHeads: [string, string];
      rowHeads: [string, string];
      rows: [[string, string], [string, string]];
    };

export type BlockType = Block["type"];

export type Post = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  read: string;
  /** Omitted from the index and returns 404 until true. */
  published: boolean;
  body: Block[];
};

/**
 * The translatable half of a project.
 *
 * `tags` and `href` are absent on purpose: tags are product names, which do
 * not get translated, and the route is shared — the language prefix is added
 * at render time rather than stored twice, so a renamed page cannot end up
 * correct in one language and broken in the other.
 */
export type ProjectText = {
  title: string;
  type: string;
  org: string;
  stats: { n: string; l: string }[];
  desc: string;
  bullets: string[];
};

export type Project = ProjectText & {
  id: string;
  tags: string[];
  /** Internal route, or null for a project with no case study. */
  href: string | null;
  /** Falls back to the English fields when absent. */
  zh?: ProjectText;
};

/** The project as one language wants to read it. */
export function localiseProject(p: Project, lang: "en" | "zh"): Project {
  return lang === "zh" && p.zh ? { ...p, ...p.zh } : p;
}

/** Everything the admin can write, in one envelope. */
export type Content = {
  projects: Project[];
  posts: Post[];
};

/** A block with no content is a block the editor left empty — drop it. */
export function isEmptyBlock(b: Block): boolean {
  switch (b.type) {
    case "p":
    case "h2":
    case "pull":
      return !b.text.trim();
    case "list":
      return b.items.every((i) => !i.trim());
    case "pre":
      return !b.code.trim();
    case "quad":
      return b.rows.flat().every((c) => !c.trim());
  }
}

/**
 * Reject anything that is not a block we can render.
 *
 * This runs on content arriving from the admin form before it is written to
 * the repository. The editor is the only person who can reach that endpoint,
 * but "only I can call it" is not a reason to accept arbitrary JSON — a typo
 * in a field name would otherwise be committed and only fail at build time,
 * on the deployment, after the window that produced it has closed.
 */
export function validateBlock(b: unknown): b is Block {
  if (!b || typeof b !== "object") return false;
  const x = b as Record<string, unknown>;
  const str = (v: unknown) => typeof v === "string";
  const pair = (v: unknown) => Array.isArray(v) && v.length === 2 && v.every(str);
  switch (x.type) {
    case "p":
    case "h2":
    case "pull":
      return str(x.text);
    case "list":
      return Array.isArray(x.items) && x.items.every(str);
    case "pre":
      return str(x.code) && (x.caption === undefined || str(x.caption));
    case "quad":
      return (
        pair(x.colHeads) &&
        pair(x.rowHeads) &&
        Array.isArray(x.rows) &&
        x.rows.length === 2 &&
        x.rows.every(pair)
      );
    default:
      return false;
  }
}

export function validatePost(p: unknown): p is Post {
  if (!p || typeof p !== "object") return false;
  const x = p as Record<string, unknown>;
  return (
    typeof x.slug === "string" &&
    /^[a-z0-9-]+$/.test(x.slug) && // also keeps the slug safe as a path segment
    typeof x.title === "string" &&
    typeof x.dek === "string" &&
    typeof x.date === "string" &&
    typeof x.read === "string" &&
    typeof x.published === "boolean" &&
    Array.isArray(x.body) &&
    x.body.every(validateBlock)
  );
}

export function validateProject(p: unknown): p is Project {
  if (!p || typeof p !== "object") return false;
  const x = p as Record<string, unknown>;
  const str = (v: unknown) => typeof v === "string";
  return (
    str(x.id) && str(x.title) && str(x.type) && str(x.org) && str(x.desc) &&
    Array.isArray(x.tags) && x.tags.every(str) &&
    Array.isArray(x.bullets) && x.bullets.every(str) &&
    Array.isArray(x.stats) &&
    x.stats.every((s) => s && typeof s === "object" && str((s as Record<string, unknown>).n) && str((s as Record<string, unknown>).l)) &&
    (x.href === null || str(x.href))
  );
}
