/** The index. Newest first; the order here is the order on the page. */
export type Post = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  read: string;
};

export const POSTS: Post[] = [
  {
    slug: "your-agent-probably-isnt-an-agent",
    title: "Your agent probably isn't an agent",
    dek: "I built something autonomous, then had to decide whether to call it an AI agent. The honest answer took a 2×2 and one uncomfortable test.",
    date: "August 2026",
    read: "7 min",
  },
  {
    slug: "what-one-lecture-recording-costs",
    title: "What one lecture recording costs",
    dek: "Doing the token arithmetic before writing the feature decided the architecture — and the number was small enough to change what I was allowed to build.",
    date: "August 2026",
    read: "8 min",
  },
  {
    slug: "a-failure-state-nobody-could-reach",
    title: "A failure state nobody could reach",
    dek: "It was defined, documented, listed as retryable, and shipped. No code path could produce it. Every failure of that kind was reported to users as permanent.",
    date: "August 2026",
    read: "7 min",
  },
];
