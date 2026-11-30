import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

/**
 * Client-side replacement for the landing page's TanStack Start server
 * function (src/lib/lead-submit.functions.ts in the geozane repo).
 *
 * terrazone is a static SPA on GitHub Pages, so there is no server to run the
 * original handler. That handler read GOOGLE_APPS_SCRIPT_URL and the EMAILJS_*
 * keys from process.env; those are secrets and must NOT be inlined into a
 * client bundle, so they are deliberately not carried over. Leads are written
 * to Supabase instead, and any Sheets/EmailJS forwarding should happen from a
 * Supabase Edge Function or a database webhook where the keys stay server-side.
 *
 * Validation below is copied verbatim from the original so behaviour matches.
 */

const stripTags = (s: string) =>
  s
    .replace(/<[^>]*>/g, "")
    .replace(/[\r\n]+/g, " ")
    .trim();

const LeadSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100).transform(stripTags),
  email: z.string().trim().toLowerCase().email("Invalid email").max(254),
  company: z.string().trim().max(120).transform(stripTags).optional().default(""),
  role: z.string().trim().max(60).transform(stripTags).optional().default(""),
  message: z.string().trim().max(2000).transform(stripTags).optional().default(""),
});

export type Lead = z.input<typeof LeadSchema>;

/**
 * Signature intentionally mirrors useServerFn(submitLead) so the landing
 * page's `await submit({ data: form })` call site is unchanged.
 * `source` tags which form the lead came from -- it is optional so existing
 * call sites keep writing "website-cta" without change.
 * Throws on validation or insert failure; the form catches and shows an error.
 */
export async function submitLead({ data, source = "website-cta" }: { data: Lead; source?: string }) {
  const parsed = LeadSchema.parse(data);

  // `leads` is not in the generated Database types yet. After applying
  // supabase/migrations/20260726_create_leads.sql, regenerate the types and
  // this cast can be dropped. Cast narrowly here rather than weakening the
  // shared, fully-typed client used everywhere else.
  const untyped = supabase as unknown as SupabaseClient;

  const { error } = await untyped.from("leads").insert({
    ...parsed,
    source,
  });

  if (error) {
    throw new Error(error.message);
  }

  return { ok: true as const };
}
