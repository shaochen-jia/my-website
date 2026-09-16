/**
 * Case-study design tokens.
 *
 * There is deliberately no accent colour. Emphasis comes from three things
 * only: the size jump between a figure and its label, the amount of air around
 * a block, and the inversion between paper and ink sections. Adding a hue
 * would do that work more cheaply and the page would look like every other
 * template, so the discipline is the point — if something needs to stand out,
 * it gets bigger or emptier, never brighter.
 */

export const INK = "#0A0A0A";
export const PAPER = "#FAF9F7";

/**
 * Ink tones on paper. Every step that carries text clears 4.5:1 against its
 * own surface — checked, not guessed. The first draft of this ladder looked
 * right and measured 2.8:1 on the smallest mono, which is the trap: with no
 * accent colour the page is *entirely* text, so quietness has to come from
 * size and letter-spacing, never from fading the ink toward the paper.
 * `rule` and `wash` are the only steps below that bar, and neither is ever
 * used for type.
 */
export const T = {
  strong: "#0A0A0A", // 19.0:1
  body: "#33312B", // 12.4:1
  soft: "#635F59", //  6.0:1
  faint: "#767169", //  4.6:1
  rule: "#E2DED6", //  lines only
  wash: "#F1EEE8", //  fills only
} as const;

/** The same ladder on an ink section, as white at alpha over #0A0A0A. */
export const D = {
  strong: "rgba(255,255,255,0.95)", // 17.8:1
  body: "rgba(255,255,255,0.72)", // 10.2:1
  soft: "rgba(255,255,255,0.56)", //  6.4:1
  faint: "rgba(255,255,255,0.46)", //  4.7:1
  rule: "rgba(255,255,255,0.15)", //  lines only
  wash: "rgba(255,255,255,0.05)", //  fills only
} as const;

export type Tone = "paper" | "ink";

export const tone = (t: Tone) => (t === "ink" ? D : T);
export const surface = (t: Tone) => (t === "ink" ? INK : PAPER);

/**
 * Type scale. The span from `meta` to `figure` is the whole design — a 240px
 * number beside 11px lettering reads as loud without a single saturated pixel.
 */
export const TYPE = {
  figure: "clamp(64px, 14vw, 232px)",
  figureSm: "clamp(44px, 7vw, 104px)",
  display: "clamp(38px, 7.5vw, 116px)",
  title: "clamp(26px, 4vw, 54px)",
  lead: "clamp(17px, 1.9vw, 21px)",
  body: "16.5px",
  small: "14px",
  meta: "11px",
  mono: "12.5px",
} as const;

/** Numbers are sans, never the display serif — a serif figure reads as
 *  ornament. The serif carries the page's voice; the sans carries the data's.
 *
 *  Noto sits behind DM Sans rather than replacing it: DM Sans has no CJK
 *  glyphs and Noto Sans SC has no opinion about Latin, so the fallback order
 *  is what keeps an English page looking untouched while a Chinese one gets a
 *  real typeface instead of whatever the OS picks. */
export const SANS = "'DM Sans', 'Noto Sans SC', sans-serif";
export const MONO =
  "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";

export const metaStyle = (c: string): React.CSSProperties => ({
  fontSize: TYPE.meta,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: c,
  fontWeight: 400,
});

export const monoStyle = (c: string): React.CSSProperties => ({
  fontFamily: MONO,
  fontSize: TYPE.mono,
  letterSpacing: "-0.01em",
  color: c,
});

/**
 * Display italic, per language.
 *
 * CJK has no true italic: asked for one, the browser shears the glyphs, and a
 * sheared 宸 reads as a rendering fault rather than as emphasis. The display
 * pairs lose the slant in Chinese and keep the tonal shift — the lighter ink —
 * which was doing most of the work anyway.
 */
export const displayItalic = (lang: "en" | "zh"): "italic" | "normal" =>
  lang === "zh" ? "normal" : "italic";
