/**
 * Shared design tokens for the public marketing pages.
 *
 * These values were duplicated as a local `const C` in Landing, Pilot, Team and
 * Privacy and had already drifted apart. New shared UI should import from here;
 * the page-local copies can be replaced with this import as each page is
 * touched.
 */
export const C = {
  bg: "#0C0A07",
  card: "#161310",
  cardHover: "#1C1915",
  border: "rgba(255,245,220,0.07)",
  borderStrong: "rgba(255,245,220,0.13)",
  borderBrand: "rgba(240,130,40,0.22)",
  borderGreen: "rgba(74,222,128,0.2)",
  green: "#4ADE80",
  brand: "#F08228",
  brandHover: "#D06010",
  amber: "#FBBF24",
  red: "#F87171",
  text: "#FAF7F0",
  muted: "#8A7D6B",
  dimmer: "#4A4035",
  mono: '"JetBrains Mono", ui-monospace, monospace',
  serif: '"Georgia", "Times New Roman", serif',
} as const;

/** Height of the sticky site nav, in px. Anchor scrolling offsets by this. */
export const NAV_HEIGHT = 56;
