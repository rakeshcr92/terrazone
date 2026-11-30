/**
 * Site-wide constants for the public landing pages.
 *
 * Recovered by usage: the landing page only referenced SITE.calendly and
 * SITE.contactEmail. The original src/config/site.ts was never opened by
 * Claude Code, so it could not be recovered from the transcripts — if the
 * Lovable copy has more fields, prefer that file over this one.
 */
export const SITE = {
  /** Calendly URL embedded in the "Book a call" panel. Empty hides the embed. */
  calendly: "",
  contactEmail: "hello@geozane.com",

  /**
   * CARTO basemap API key for the landing-page demo map.
   *
   * CARTO now watermarks its keyless basemap tiles with "API KEY REQUIRED", so
   * while this is empty the demo draws its own backdrop (a graticule plus a
   * simplified New Jersey outline) instead of calling a tile server. Set a key
   * to switch to live tiles -- CARTO is already disclosed as a processor in the
   * privacy policy. Using a different provider means checking its licence and
   * updating that disclosure.
   */
  cartoApiKey: "",
} as const;
