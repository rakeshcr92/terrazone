import { Link } from "react-router-dom";
import { useEffect } from "react";
import { Check, Calendar, Mail, ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE } from "@/config/site";
import { C } from "@/config/theme";

/**
 * "Book a Call" -- linked from the nav on every page, but the route did not
 * exist, so the CTA dropped users onto the bare 404.
 *
 * SITE.calendly is an empty string today. Rather than render an iframe pointed
 * at nothing, the scheduling panel falls back to email + the pilot application
 * form. Fill in SITE.calendly and the embed takes over with no other change.
 */

const EXPECT = [
  "Live parcel analysis on a site you pick — bring an address or a block and lot",
  "The full five-phase pipeline: soil, groundwater, elevation and slope, flood, zoning",
  "GO / NO-GO / CONDITIONAL in real time, with the source behind each factor",
  "A look at the exported PDF report",
  "Q&A with the founding team",
];

const LOGISTICS: [string, string][] = [
  ["Length", "30 minutes"],
  ["Format", "Video call, screen shared"],
  ["Who joins", "Someone from the founding team"],
  ["Cost", "Free, no obligation"],
];

export default function BookPage() {
  useEffect(() => {
    document.title = "Book a Call — Geozane";
  }, []);

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteNav />

      <main style={{ flex: 1 }}>
        {/* Header */}
        <section style={{ textAlign: "center", padding: "80px 24px 48px", maxWidth: 820, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 24,
              background: "rgba(240,130,40,0.08)",
              border: `1px solid ${C.borderBrand}`,
              borderRadius: 20,
              padding: "6px 14px",
            }}
          >
            <span style={{ width: 5, height: 5, background: C.brand, transform: "rotate(45deg)", display: "inline-block" }} />
            <span style={{ fontSize: 11, color: C.brand, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>
              Book a Call
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(36px, 6vw, 60px)",
              fontWeight: 700,
              fontFamily: C.serif,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              marginBottom: 20,
            }}
          >
            See it run on a parcel{" "}
            <span style={{ color: C.brand }}>you're actually looking at.</span>
          </h1>

          <p style={{ fontSize: 18, color: C.muted, maxWidth: 560, margin: "0 auto", lineHeight: 1.65 }}>
            Thirty minutes, screen shared. Bring a New Jersey site you're evaluating and
            we'll screen it live — then you tell us whether the verdict matches what you
            already know about it.
          </p>
        </section>

        {/* Two panels */}
        <section
          className="gz-book-grid"
          style={{
            maxWidth: 1000,
            margin: "0 auto",
            padding: "0 24px 96px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
            alignItems: "start",
          }}
        >
          {/* What to expect */}
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderLeft: `3px solid ${C.amber}`,
              borderRadius: 12,
              padding: 36,
            }}
          >
            <Calendar size={24} color={C.amber} />
            <div style={{ marginTop: 12, fontSize: 22, fontWeight: 700, color: C.text }}>What to expect</div>

            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
              {EXPECT.map((t) => (
                <div key={t} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <span
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      background: "rgba(74,222,128,0.15)",
                      color: C.green,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flex: "0 0 16px",
                      marginTop: 3,
                    }}
                  >
                    <Check size={10} />
                  </span>
                  <span style={{ fontSize: 14, color: C.muted, lineHeight: 1.6 }}>{t}</span>
                </div>
              ))}
            </div>

            <div style={{ height: 1, background: C.border, margin: "28px 0" }} />

            <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px 20px" }}>
              {LOGISTICS.map(([k, v]) => (
                <div key={k} style={{ display: "contents" }}>
                  <dt
                    style={{
                      fontFamily: C.mono,
                      fontSize: 11,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: C.brand,
                      paddingTop: 2,
                    }}
                  >
                    {k}
                  </dt>
                  <dd style={{ margin: 0, fontSize: 14, color: C.muted }}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Scheduling */}
          <div
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderLeft: `3px solid ${C.brand}`,
              borderRadius: 12,
              padding: 36,
            }}
          >
            {SITE.calendly ? <CalendlyEmbed url={SITE.calendly} /> : <SchedulingFallback />}
          </div>
        </section>
      </main>

      <SiteFooter />

      <style>{`
        @media (max-width: 860px) {
          .gz-book-grid { grid-template-columns: 1fr !important; }
          .gz-book-grid > div { padding: 24px !important; }
        }
      `}</style>
    </div>
  );
}

function CalendlyEmbed({ url }: { url: string }) {
  const src = `${url}?embed_domain=geozane.com&embed_type=Inline&hide_event_type_details=0&hide_gdpr_banner=1&background_color=080b0e&text_color=f8fafc&primary_color=f08228`;
  return (
    <>
      <div style={{ fontSize: 22, fontWeight: 700, color: C.text, marginBottom: 20 }}>Pick a time</div>
      <div
        style={{
          background: "#080B0E",
          border: `1px solid ${C.border}`,
          borderRadius: 10,
          overflow: "hidden",
          height: 620,
        }}
      >
        <iframe
          src={src}
          title="Schedule a Geozane walkthrough"
          width="100%"
          height="100%"
          frameBorder={0}
          style={{ display: "block", border: 0 }}
        />
      </div>
      <p style={{ marginTop: 12, fontSize: 12, color: C.muted, textAlign: "center" }}>
        Prefer email? Reach us at{" "}
        <a href={`mailto:${SITE.contactEmail}`} style={{ color: C.green, textDecoration: "none" }}>
          {SITE.contactEmail}
        </a>
      </p>
    </>
  );
}

/**
 * Shown while SITE.calendly is unset. Every path here is real -- an email that
 * reaches the team, and the pilot form that writes to Supabase.
 */
function SchedulingFallback() {
  return (
    <>
      <Mail size={24} color={C.brand} />
      <div style={{ marginTop: 12, fontSize: 22, fontWeight: 700, color: C.text }}>Set up a time</div>
      <p style={{ marginTop: 8, fontSize: 14, color: C.muted, lineHeight: 1.65 }}>
        Self-serve scheduling isn't live yet, so we book these by hand. Email us with a
        couple of windows that work and we'll confirm within one business day.
      </p>

      <a
        href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent("Geozane walkthrough")}`}
        style={{
          marginTop: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          background: C.brand,
          color: C.bg,
          fontWeight: 700,
          fontSize: 15,
          padding: "14px 20px",
          borderRadius: 8,
          textDecoration: "none",
          transition: "background 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = C.brandHover)}
        onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
      >
        <Mail size={16} />
        {SITE.contactEmail}
      </a>

      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0" }}>
        <div style={{ height: 1, background: C.border, flex: 1 }} />
        <span style={{ fontFamily: C.mono, fontSize: 10, letterSpacing: "0.15em", color: C.dimmer }}>OR</span>
        <div style={{ height: 1, background: C.border, flex: 1 }} />
      </div>

      <p style={{ margin: 0, fontSize: 14, color: C.muted, lineHeight: 1.65 }}>
        Leave your details on the pilot application instead and we'll come back to you with
        times — it takes about five minutes.
      </p>

      <Link
        to="/pilot#apply"
        style={{
          marginTop: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          background: "transparent",
          border: `1px solid ${C.borderStrong}`,
          color: C.text,
          fontWeight: 600,
          fontSize: 15,
          padding: "13px 20px",
          borderRadius: 8,
          textDecoration: "none",
          transition: "border-color 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)")}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = C.borderStrong)}
      >
        Apply for the pilot
        <ArrowRight size={15} />
      </Link>
    </>
  );
}
