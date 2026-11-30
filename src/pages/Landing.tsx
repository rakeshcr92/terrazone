import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type {
  LatLngTuple,
  LayerGroup,
  LeafletMouseEvent,
  Map as LeafletMap,
  Polygon as LeafletPolygon,
  Polyline,
} from "leaflet";
import {
  MapPin,
  Pencil,
  Trash2,
  Search,
  Check,
  Mail,
  Calendar,
  ArrowRight,
  Clock,
  Database,
  FileText,
  Layers,
  Zap,
  Target,
} from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SplitHero, SectionHead } from "@/components/PageHero";
import { ParcelVisual, AnalysisCard } from "@/components/ParcelVisual";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { useHoverLift } from "@/lib/motion";
import { ANALYSIS_ROWS } from "@/config/data-layers";
import { C } from "@/config/theme";
import { motion } from "framer-motion";
import { DemoSection } from "@/components/demo/DemoSection";
import { SITE } from "@/config/site";
import { submitLead } from "@/lib/submit-lead";


/* ---------------- Config ---------------- */
const LINKS = {
  demo: "#get-started",
  get call() { return SITE?.calendly ?? ""; },
  youtube: "https://www.youtube.com/watch?v=zlquYUPCopI",
  linkedin: "https://www.linkedin.com/company/geozane/",
  github: "https://github.com/geozane",
};


/* ---------------- Page ---------------- */
export default function Landing() {
  useEffect(() => {
    document.title = 'Geozane — land feasibility screening for New Jersey';
  }, []);

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteNav />
      <main style={{ flex: 1 }}>
        <Hero />
        <SmarterFirstStep />
        <DemoSection />
        <CTASection />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------------- Hero ---------------- */
const HERO_STATS = [
  { icon: Clock, k: "60 Seconds", v: "to a clear verdict" },
  { icon: Database, k: "Multiple Public Data", v: "sources" },
  { icon: FileText, k: "Exportable PDF", v: "report" },
];

function Hero() {
  return (
    <SplitHero
      eyebrow="Land feasibility screening for New Jersey"
      title="Know Before You"
      accent="Build."
      body="Geozane analyzes public data — groundwater, soil, elevation, flood exposure, and zoning — to deliver a GO / NO-GO / CONDITIONAL verdict for your parcel in about 60 seconds."
      actions={
        <>
          <a
            href="#get-started"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: C.brand, color: C.bg, fontWeight: 700, fontSize: 14,
              padding: "12px 22px", borderRadius: 8, textDecoration: "none",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = C.brandHover)}
            onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
          >
            Submit Lead Form <ArrowRight size={15} />
          </a>
          <Link
            to="/book"
            style={{
              display: "inline-flex", alignItems: "center",
              background: C.card, border: `1px solid ${C.borderStrong}`,
              color: C.text, fontWeight: 600, fontSize: 14,
              padding: "12px 22px", borderRadius: 8, textDecoration: "none",
            }}
          >
            Book a Call
          </Link>
        </>
      }
      below={
        <div style={{ marginTop: 40, display: "flex", gap: 28, flexWrap: "wrap" }}>
          {HERO_STATS.map(({ icon: Icon, k, v }, i) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: i === 0 ? 0 : 28, borderLeft: i === 0 ? "none" : `1px solid ${C.border}` }}>
              <Icon size={17} color={C.muted} />
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: C.text }}>{k}</div>
                <div style={{ fontSize: 11.5, color: C.dimmer }}>{v}</div>
              </div>
            </div>
          ))}
        </div>
      }
      aside={<ParcelVisual card={<AnalysisCard rows={ANALYSIS_ROWS} />} legend height={420} />}
    />
  );
}

/* ---------------- The smarter first step ---------------- */
const VALUE_PROPS = [
  { icon: Layers, t: "Public Data, Real Insights", d: "USGS groundwater, USDA SSURGO soil, NOAA/SRTM elevation & slope, FEMA-style flood exposure, and municipal zoning." },
  { icon: Zap, t: "Fast, Objective, Repeatable", d: "Consistent analysis across every parcel, with a clear GO / NO-GO / CONDITIONAL result." },
  { icon: FileText, t: "Investment-Grade Reports", d: "Export a detailed PDF with sources, methodology, and a clear verdict." },
  { icon: Target, t: "Built for Decision Makers", d: "Made for land developers, real-estate investors and LPs, and brokers who make pursue/pass decisions — often several a month." },
];

function SmarterFirstStep() {
  const lift = useHoverLift();
  return (
    <section style={{ maxWidth: 1360, margin: "0 auto", padding: "24px 28px 88px" }}>
      <div
        className="gz-split"
        style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.15fr)", gap: 56, alignItems: "start" }}
      >
        <div>
          <SectionHead eyebrow="The smarter first step" title="From Parcel to" accent=" Pursue or Pass." />
          <Reveal delay={0.08}>
            <p style={{ marginTop: 18, fontSize: 14.5, lineHeight: 1.75, color: C.muted, maxWidth: 420 }}>
              Finding out if you can build on a site usually means weeks of consultant reports before you even know if
              it's worth deeper diligence. Geozane does the first-pass checks, so you can drop the bad parcels early
              and focus your consultant budget on the ones that clear the bar.
            </p>
            <p style={{ marginTop: 26, fontSize: 12, color: C.dimmer, fontStyle: "italic" }}>
              Not a substitute for stamped engineering.
            </p>
          </Reveal>
        </div>

        <Stagger style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 28 }}>
          {VALUE_PROPS.map(({ icon: Icon, t, d }) => (
            <StaggerItem key={t}>
              <motion.div whileHover={lift} style={{ height: "100%" }}>
                <Icon size={19} color={C.brand} />
                <h3 style={{ fontSize: 14.5, fontWeight: 700, color: C.text, margin: "14px 0 8px", letterSpacing: "-0.01em" }}>{t}</h3>
                <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.65, color: C.muted }}>{d}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------- Ticker ---------------- */
function Ticker() {
  const text =
    "SITE SCREENING · ACQUISITION INTELLIGENCE · PURSUE OR REJECT IN 60 SECONDS · SOIL · GROUNDWATER · ELEVATION · ZONING · ROI MODELING · RISK SCORING · BUILDABLE ENVELOPE · ";
  return (
    <div style={{
      borderTop: `1px solid ${C.border}`,
      borderBottom: `1px solid ${C.border}`,
      background: "rgba(34,197,94,0.03)",
      overflow: "hidden",
      padding: "14px 0",
      position: "relative",
    }}>
      <div style={{
        display: "flex",
        whiteSpace: "nowrap",
        animation: "gz-ticker 40s linear infinite",
        fontFamily: C.mono,
        fontSize: 12,
        letterSpacing: "0.18em",
        color: C.green,
      }}>
        <span style={{ paddingRight: 40 }}>{text.repeat(3)}</span>
        <span style={{ paddingRight: 40 }}>{text.repeat(3)}</span>
      </div>
      <style>{`@keyframes gz-ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}

/* ---------------- New CTA Section ---------------- */
type FormState = {
  name: string; email: string; company: string; role: string; message: string;
};
const INITIAL_FORM: FormState = { name: "", email: "", company: "", role: "", message: "" };

function CTASection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const submit = submitLead;

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    try {
      await submit({ data: form });
      setStatus("success");
    } catch (err) {
      console.error(err);
      setErrorMsg(`Something went wrong. Please email us at ${SITE.contactEmail}`);
      setStatus("error");
    }
  };

  return (
    <section id="get-started" style={{ padding: "120px 10vw", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: C.mono, fontSize: 11, color: C.dimmer, letterSpacing: "0.15em" }}>GET STARTED</div>
        <h2 style={{
          marginTop: 12, fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700,
          fontFamily: C.serif, letterSpacing: "-0.02em", lineHeight: 1.1, color: C.text,
        }}>Find out if your next site is worth it</h2>
        <p style={{
          marginTop: 16, fontSize: 18, color: C.muted,
          maxWidth: 520, margin: "16px auto 0", lineHeight: 1.6,
        }}>
          Join the early access list, or book a call and we'll run the
          platform on a parcel you're actually looking at.
        </p>
      </div>

      <div className="gz-cta-grid" style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 20,
        maxWidth: 900,
        margin: "64px auto 0",
      }}>
        {/* LEFT: Form */}
        <div style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          borderLeft: `3px solid ${C.brand}`,
          borderRadius: 12,
          padding: 36,
        }}>
          <Mail size={24} color={C.green} />
          <div style={{ marginTop: 12, fontSize: 22, fontWeight: 700, color: C.text }}>Get early access</div>
          <p style={{ marginTop: 8, fontSize: 14, color: C.muted, lineHeight: 1.6 }}>
            Leave your details and we'll reach out as pilot spots open up in New Jersey.
          </p>

          {status === "success" ? (
            <div style={{
              marginTop: 28, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", textAlign: "center", padding: "20px 0",
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: "50%",
                background: "rgba(34,197,94,0.1)", display: "inline-flex",
                alignItems: "center", justifyContent: "center",
              }}>
                <Check size={20} color={C.green} />
              </div>
              <div style={{ marginTop: 14, fontSize: 22, fontWeight: 700, color: C.text }}>You're on the list.</div>
              <p style={{ marginTop: 6, fontSize: 14, color: C.muted }}>
                We'll be in touch within 24 hours with next steps.
              </p>
              <p style={{ marginTop: 16, fontSize: 13, color: C.dimmer, fontStyle: "italic" }}>The Geozane Team</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 14 }}>
              <CTAInput name="name" placeholder="Full name" value={form.name} onChange={update("name")} required maxLength={100} />
              <CTAInput name="email" type="email" placeholder="Work email" value={form.email} onChange={update("email")} required maxLength={254} />
              <CTAInput name="company" placeholder="Company (optional)" value={form.company} onChange={update("company")} maxLength={120} />
              <CTASelect value={form.role} onChange={update("role")} />
              <CTATextarea value={form.message} onChange={update("message")} maxLength={2000} />
              {status === "error" && (
                <div style={{ fontSize: 13, color: C.red }}>{errorMsg}</div>
              )}
              <button type="submit" disabled={status === "submitting"} style={{
                marginTop: 4, width: "100%", background: C.brand, color: C.bg,
                fontWeight: 700, fontSize: 15, padding: 14, borderRadius: 8,
                border: "none", cursor: status === "submitting" ? "wait" : "pointer",
                transition: "background 0.15s", opacity: status === "submitting" ? 0.7 : 1,
              }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#D06010")}
                onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
              >
                {status === "submitting" ? "Sending..." : "Request early access"}
              </button>
            </form>
          )}
        </div>

        {/* RIGHT: Calendly */}
        <div style={{
          background: C.card,
          border: `1px solid ${C.border}`,
          borderLeft: `3px solid ${C.amber}`,
          borderRadius: 12,
          padding: 36,
        }}>
          <Calendar size={24} color={C.amber} />
          <div style={{ marginTop: 12, fontSize: 22, fontWeight: 700, color: C.text }}>Book a walkthrough</div>
          <p style={{ marginTop: 8, fontSize: 14, color: C.muted, lineHeight: 1.6 }}>
            Schedule a 30-minute call with the Geozane team. We'll run the platform live on a parcel of your choosing.
          </p>

          <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              "Live parcel analysis on a site you pick",
              "Full walkthrough of the 5-phase pipeline",
              "See GO / NO-GO / CONDITIONAL in real time",
              "Q&A with the founding team",
            ].map((t) => (
              <div key={t} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <span style={{
                  width: 16, height: 16, borderRadius: "50%", background: "rgba(34,197,94,0.15)",
                  color: C.green, display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "0 0 16px",
                  marginTop: 2,
                }}>
                  <Check size={10} />
                </span>
                <span style={{ fontSize: 14, color: "#94A3B8", lineHeight: 1.5 }}>{t}</span>
              </div>
            ))}
          </div>

          <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "28px 0" }} />

          <CalendlyEmbed url={SITE.calendly} />

          <p style={{ marginTop: 12, fontSize: 12, color: C.dimmer, textAlign: "center" }}>
            Prefer email? Reach us at{" "}
            <a href={`mailto:${SITE.contactEmail}`} style={{ color: C.green, textDecoration: "none" }}>
              {SITE.contactEmail}
            </a>
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .gz-cta-grid { grid-template-columns: 1fr !important; }
          .gz-cta-grid > div { padding: 24px !important; }
          .gz-cta-grid h2 { font-size: 36px !important; }
          .gz-calendly-wrap { height: 500px !important; }
        }
      `}</style>
    </section>
  );
}

function CTAInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(240,130,40,0.4)")}
      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
      style={{
        background: "#080B0E",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 8,
        padding: "12px 16px",
        color: C.text,
        fontSize: 14,
        width: "100%",
        outline: "none",
        fontFamily: "inherit",
      }}
    />
  );
}

function CTASelect({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <select
      name="role"
      value={value}
      onChange={onChange}
      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(240,130,40,0.4)")}
      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
      style={{
        background: "#080B0E",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 8,
        padding: "12px 40px 12px 16px",
        color: value ? C.text : "#334155",
        fontSize: 14,
        width: "100%",
        outline: "none",
        fontFamily: "inherit",
        appearance: "none",
        WebkitAppearance: "none",
        MozAppearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='none' stroke='%23F08228' stroke-width='2' d='M1 1l5 5 5-5'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 16px center",
      }}
    >
      <option value="" disabled>Your role</option>
      <option value="Developer / Builder">Developer / Builder</option>
      <option value="Investor / LP">Investor / LP</option>
      <option value="Broker / Agent">Broker / Agent</option>
      <option value="Other">Other</option>
    </select>
  );
}

function CTATextarea({ value, onChange, maxLength }: { value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void; maxLength?: number }) {
  return (
    <textarea
      name="message"
      rows={3}
      maxLength={maxLength}
      placeholder="What are you building or acquiring? (optional)"
      value={value}
      onChange={onChange}
      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(240,130,40,0.4)")}
      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
      style={{
        background: "#080B0E",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 8,
        padding: "12px 16px",
        color: C.text,
        fontSize: 14,
        width: "100%",
        outline: "none",
        fontFamily: "inherit",
        resize: "vertical",
      }}
    />
  );
}

function CalendlyEmbed({ url }: { url: string }) {
  const src = `${url}?embed_domain=geozane.com&embed_type=Inline&hide_event_type_details=0&hide_gdpr_banner=1&background_color=080b0e&text_color=f8fafc&primary_color=f08228`;
  return (
    <div className="gz-calendly-wrap" style={{
      background: "#080B0E",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: 10,
      overflow: "hidden",
      height: 620,
    }}>
      <iframe
        src={src}
        title="Schedule a Geozane walkthrough"
        width="100%"
        height="100%"
        frameBorder={0}
        style={{ display: "block", border: 0 }}
      />
    </div>
  );
}

/* ---------------- Section wrapper ---------------- */
function Section({ id, eyebrow, title, sub, children }: {
  id?: string; eyebrow?: string; title?: string; sub?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} style={{ padding: "96px 24px", maxWidth: 1280, margin: "0 auto" }}>
      {eyebrow && (
        <div style={{
          fontFamily: C.mono, fontSize: 11, color: C.brand,
          letterSpacing: "0.18em", textTransform: "uppercase" as const,
        }}>{eyebrow}</div>
      )}
      {title && (
        <h2 style={{
          marginTop: 12, fontSize: "clamp(30px, 4.5vw, 44px)", fontWeight: 700,
          fontFamily: C.serif, letterSpacing: "-0.02em", lineHeight: 1.1, color: C.text,
        }}>{title}</h2>
      )}
      {sub && (
        <p style={{
          marginTop: 16, fontSize: 17, color: C.muted,
          maxWidth: 620, lineHeight: 1.6,
        }}>{sub}</p>
      )}
      {children}
    </section>
  );
}
