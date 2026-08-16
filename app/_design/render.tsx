"use client";

import { Fragment } from "react";
import { C, H2, P, Pre, Pull, Quad, UL } from "./article";
import type { Block } from "../../content/schema";

/**
 * Inline markup inside a block's text: `*em*`, `**strong**`, and `` `code` ``.
 *
 * Three marks, chosen because they are the three the essays actually use and
 * because an editor can type them into a plain textarea without a toolbar.
 *
 * The output is React elements built from matched substrings — never
 * `dangerouslySetInnerHTML`. That matters more than it looks: this text
 * arrives from the admin form and gets committed to the repository, so if it
 * were interpolated as HTML the editor would effectively have a stored-XSS
 * primitive against their own site. Building elements means the worst a
 * malformed string can do is render as literal asterisks.
 */
const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;

export function inline(text: string): React.ReactNode {
  const parts = text.split(INLINE);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return <C key={i}>{part.slice(1, -1)}</C>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** One block to one component. Unknown types are skipped rather than thrown —
 *  a bad block should cost a paragraph, not the whole page. */
export function renderBlock(b: Block, key: number): React.ReactNode {
  switch (b.type) {
    case "p":
      return <P key={key}>{inline(b.text)}</P>;
    case "h2":
      return <H2 key={key}>{inline(b.text)}</H2>;
    case "pull":
      return <Pull key={key}>{inline(b.text)}</Pull>;
    case "list":
      return <UL key={key} items={b.items.map((i) => inline(i))} />;
    case "pre":
      return <Pre key={key} caption={b.caption}>{b.code}</Pre>;
    case "quad":
      return (
        <Quad key={key} colHeads={b.colHeads} rowHeads={b.rowHeads} rows={b.rows} />
      );
    default:
      return null;
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map(renderBlock)}</>;
}
