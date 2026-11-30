import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Check, Layers, FileText, MessageSquare, Zap, MapPin } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE } from "@/config/site";
import { submitLead } from "@/lib/submit-lead";

/**
 * NOTE: the original Lovable /pilot page could not be recovered (see the note
 * in src/router.tsx), so this page is written fresh against the landing page's
 * design language. Copy below -- cohort size, timeline, pricing -- is the
 * program as currently described to prospects; update it here when the terms
 * change rather than in a second place.
 */

const C = {
  bg: "#0C0A07",
  card: "#161310",
  cardHover: "#1C1915",
  border: "rgba(255,245,220,0.07)",
  borderStrong: "rgba(255,245,220,0.13)",
  borderBrand: "rgba(240,130,40,0.22)",
  green: "#4ADE80",
  brand: "#F08228",
  amber: "#FBBF24",
  red: "#F87171",
  text: "#FAF7F0",
  muted: "#8A7D6B",
  dimmer: "#4A4035",
  mono: '"JetBrains Mono", ui-monospace, monospace',
  serif: '"Georgia", "Times New Roman", serif',
};

const STATS: [string, string][] = [
  ["10", "spots in cohort one"],
  ["8", "weeks of full access"],
  ["$0", "during the pilot"],
  ["NJ", "statewide coverage"],
];

const INCLUDED = [
  {
    icon: Layers,
    title: "Unlimited parcel screening",
    body: "Run every New Jersey site you're looking at through the full pipeline — soil, groundwater, elevation and slope, flood exposure, and municipal zoning — with no cap during the pilot.",
  },
  {
    icon: Zap,
    title: "Verdicts in about a minute",
    body: "Drop a pin or draw a boundary and get a GO / NO-GO / CONDITIONAL call with the reasoning and the source layer behind each factor.",
  },
  {
    icon: FileText,
    title: "Investment-grade reports",
    body: "Export a shareable PDF for each parcel — the buildable envelope, risk scoring, and ROI model — ready to put in front of partners or an IC.",
  },
  {
    icon: MessageSquare,
    title: "A direct line to the team",
    body: "A shared channel with the founders. Questions get answered same day, and pilot bugs jump the queue.",
  },
  {
    icon: MapPin,
    title: "Onboarding on your own pipeline",
    body: "We set you up on parcels you're actively evaluating, not a canned demo, so the first session produces something usable.",
  },
  {
    icon: Check,
    title: "Influence over the roadmap",
    body: "Pilot feedback sets build order. The data layers and report fields cohort one asks for are the ones we ship next.",
  },
];

const FIT = [
  "You're actively evaluating land in New Jersey",
  "You screen at least a handful of parcels a month",
  "You're a developer, investor, or broker making pursue / pass calls",
  "You can spare two 30-minute feedback calls over the eight weeks",
];

const NOT_FIT = [
  "You need coverage outside New Jersey today",
  "You're looking for stamped engineering or a substitute for due diligence",
  "You can't share any feedback on whether the verdicts were right",
];

const STEPS = [
  {
    n: "01",
    title: "Apply",
    body: "Five minutes on the form below. Tell us where you're looking and what you're trying to decide.",
  },
  {
    n: "02",
    title: "Intro call",
    body: "Thirty minutes. We run Geozane live on a parcel you pick and you tell us whether the verdict matches what you already know about the site.",
  },
  {
    n: "03",
    title: "Onboard",
    body: "Accounts for your team within two business days, set up against your live pipeline.",
  },
  {
    n: "04",
    title: "Eight weeks of use",
    body: "Screen freely, with two short checkpoints where we go through what held up and what didn't.",
  },
];

const FAQ: [string, string][] = [
  [
    "What does the pilot cost?",
    "Nothing. Cohort one is free for the full eight weeks. If you continue afterwards you keep pilot pricing, and there's no obligation to continue.",
  ],
  [
    "Who sees the parcels I search?",
    "Only you and your team. We don't share, sell, or publish the sites you screen, and we don't use your search list to source deals.",
  ],
  [
    "Does this replace a soils report or a zoning attorney?",
    "No. Geozane is a first-pass screen against public records so you can drop weak parcels before spending consultant budget. Anything that clears the bar still goes to real diligence.",
  ],
  [
    "Do you cover states other than New Jersey?",
    "Not yet. New Jersey is fully live; other states are on the roadmap and pilot feedback influences the order.",
  ],
  [
    "How much time does the pilot take?",
    "The intro call, plus two 30-minute checkpoints. Everything else is you using the product on work you were doing anyway.",
  ],
];

/* ---------------- Page ---------------- */
export default function PilotPage() {
  useEffect(() => {
    document.title = "Pilot Program — Geozane";
  }, []);

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh" }}>
      <SiteNav />
      <Hero />
      <Included />
      <Fit />
      <Steps />
      <Faq />
      <Apply />
      <SiteFooter />
      <style>{`
        @media (max-width: 768px) {
          .gz-pilot-hero-cta { flex-direction: column !important; align-items: stretch !important; }
          .gz-pilot-stats { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section style={{ textAlign: "center", padding: "80px 24px 56px", maxWidth: 900, margin: "0 auto" }}>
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
          Pilot Program — Cohort One
        </span>
      </div>

      <h1
        style={{
          fontSize: "clamp(36px, 6vw, 64px)",
          fontWeight: 800,
          fontFamily: C.serif,
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          marginBottom: 20,
        }}
      >
        Screen your next New Jersey site{" "}
        <span style={{ color: C.brand }}>before you spend a dollar on it.</span>
      </h1>

      <p style={{ fontSize: 18, color: C.muted, maxWidth: 600, margin: "0 auto", lineHeight: 1.65 }}>
        We're taking ten teams into the first Geozane pilot. Eight weeks of unlimited
        parcel screening across New Jersey, free, in exchange for telling us where the
        verdicts hold up and where they don't.
      </p>

      <div
        className="gz-pilot-hero-cta"
        style={{ marginTop: 36, display: "flex", gap: 12, justifyContent: "center", alignItems: "center" }}
      >
        <a
          href="#apply"
          style={{
            background: C.brand,
            color: C.bg,
            fontWeight: 700,
            fontSize: 15,
            padding: "13px 28px",
            borderRadius: 8,
            textDecoration: "none",
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#D06010")}
          onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
        >
          Apply for the pilot
        </a>
        <Link
          to="/book"
          style={{
            background: C.card,
            color: C.text,
            fontWeight: 600,
            fontSize: 15,
            padding: "13px 28px",
            borderRadius: 8,
            border: `1px solid ${C.borderStrong}`,
            textDecoration: "none",
          }}
        >
          Book a call instead ↗
        </Link>
      </div>

      <div
        className="gz-pilot-stats"
        style={{
          marginTop: 64,
          paddingTop: 40,
          borderTop: `1px solid ${C.border}`,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
        }}
      >
        {STATS.map(([value, label]) => (
          <div key={label}>
            <div style={{ fontFamily: C.serif, fontSize: 34, fontWeight: 700, color: C.text, letterSpacing: "-0.02em" }}>
              {value}
            </div>
            <div style={{ marginTop: 6, fontSize: 13, color: C.muted, lineHeight: 1.4 }}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- What's included ---------------- */
function Included() {
  return (
    <Section eyebrow="what you get" title="Everything, for eight weeks" sub="No feature gates and no per-parcel billing during the pilot.">
      <div
        style={{
          marginTop: 48,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 20,
        }}
      >
        {INCLUDED.map(({ icon: Icon, title, body }) => (
          <IncludedCard key={title} icon={Icon} title={title} body={body} />
        ))}
      </div>
    </Section>
  );
}

function IncludedCard({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Check;
  title: string;
  body: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? C.cardHover : C.card,
        border: `1px solid ${hovered ? C.borderStrong : C.border}`,
        borderRadius: 14,
        padding: 28,
        transition: "background 0.2s, border-color 0.2s, transform 0.2s",
        transform: hovered ? "translateY(-3px)" : "none",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: "rgba(240,130,40,0.1)",
          border: `1px solid ${C.borderBrand}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 18,
        }}
      >
        <Icon size={18} color={C.brand} />
      </div>
      <h3 style={{ fontSize: 17, fontWeight: 700, color: C.text, letterSpacing: "-0.01em", marginBottom: 10 }}>{title}</h3>
      <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.65 }}>{body}</p>
    </div>
  );
}

/* ---------------- Who it's for ---------------- */
function Fit() {
  return (
    <Section eyebrow="fit" title="Who we're looking for" sub="The pilot is small on purpose. It works best for teams already making land calls every month.">
      <div
        style={{
          marginTop: 48,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 20,
        }}
      >
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderLeft: `3px solid ${C.green}`,
            borderRadius: 12,
            padding: 32,
          }}
        >
          <div style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 20 }}>A good fit if</div>
          {FIT.map((t) => (
            <Bullet key={t} text={t} tone="green" />
          ))}
        </div>

        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderLeft: `3px solid ${C.dimmer}`,
            borderRadius: 12,
            padding: 32,
          }}
        >
          <div style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 20 }}>Probably not yet if</div>
          {NOT_FIT.map((t) => (
            <Bullet key={t} text={t} tone="muted" />
          ))}
        </div>
      </div>
    </Section>
  );
}

function Bullet({ text, tone }: { text: string; tone: "green" | "muted" }) {
  const color = tone === "green" ? C.green : C.dimmer;
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: tone === "green" ? "rgba(74,222,128,0.14)" : "rgba(255,245,220,0.05)",
          color,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flex: "0 0 18px",
          marginTop: 2,
          fontSize: 12,
          lineHeight: 1,
        }}
      >
        {tone === "green" ? <Check size={11} /> : "—"}
      </span>
      <span style={{ fontSize: 14, color: C.muted, lineHeight: 1.6 }}>{text}</span>
    </div>
  );
}

/* ---------------- How it works ---------------- */
function Steps() {
  return (
    <Section eyebrow="process" title="From application to onboarded in a week" sub="Four steps, and only one of them needs time on your calendar.">
      <div
        style={{
          marginTop: 48,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 20,
        }}
      >
        {STEPS.map(({ n, title, body }) => (
          <div
            key={n}
            style={{
              background: C.card,
              border: `1px solid ${C.border}`,
              borderRadius: 12,
              padding: 28,
              position: "relative",
            }}
          >
            <div style={{ fontFamily: C.mono, fontSize: 12, color: C.brand, letterSpacing: "0.18em", marginBottom: 16 }}>
              {n}
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 10, letterSpacing: "-0.01em" }}>
              {title}
            </h3>
            <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.65 }}>{body}</p>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 32,
          background: "rgba(240,130,40,0.05)",
          border: `1px solid ${C.borderBrand}`,
          borderRadius: 12,
          padding: "22px 26px",
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, color: C.brand, marginBottom: 8 }}>What we ask in return</div>
        <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.65, maxWidth: 720 }}>
          Two 30-minute feedback calls, and an honest read on verdict accuracy — the parcels
          where Geozane agreed with what you already knew, and the ones where it didn't.
          A case study or logo is welcome but never required.
        </p>
      </div>
    </Section>
  );
}

/* ---------------- FAQ ---------------- */
function Faq() {
  return (
    <Section eyebrow="questions" title="Before you apply">
      <div style={{ marginTop: 40, maxWidth: 760 }}>
        {FAQ.map(([q, a]) => (
          <FaqItem key={q} q={q} a={a} />
        ))}
      </div>
    </Section>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${C.border}` }}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          padding: "20px 0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          cursor: "pointer",
          textAlign: "left",
          color: C.text,
          fontSize: 16,
          fontWeight: 600,
          fontFamily: "inherit",
          letterSpacing: "-0.01em",
        }}
      >
        {q}
        <span style={{ color: C.brand, fontSize: 20, lineHeight: 1, flex: "0 0 auto" }}>{open ? "−" : "+"}</span>
      </button>
      {open && (
        <p style={{ margin: 0, padding: "0 0 22px", fontSize: 14, color: C.muted, lineHeight: 1.7, maxWidth: 660 }}>
          {a}
        </p>
      )}
    </div>
  );
}

/* ---------------- Apply ---------------- */
type FormState = {
  name: string;
  email: string;
  company: string;
  role: string;
  message: string;
};
const INITIAL_FORM: FormState = { name: "", email: "", company: "", role: "", message: "" };

function Apply() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const update =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    try {
      await submitLead({ data: form, source: "pilot-application" });
      setStatus("success");
    } catch (err) {
      console.error(err);
      setErrorMsg(`Something went wrong. Please email us at ${SITE.contactEmail}`);
      setStatus("error");
    }
  };

  return (
    <section id="apply" style={{ padding: "96px 24px", borderTop: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 620, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontFamily: C.mono, fontSize: 11, color: C.brand, letterSpacing: "0.18em", textTransform: "uppercase" }}>
          apply
        </div>
        <h2
          style={{
            marginTop: 12,
            fontSize: "clamp(30px, 4.5vw, 44px)",
            fontWeight: 700,
            fontFamily: C.serif,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            color: C.text,
          }}
        >
          Take one of the ten spots
        </h2>
        <p style={{ marginTop: 16, fontSize: 17, color: C.muted, lineHeight: 1.6 }}>
          Five minutes now, and we'll come back within one business day with either an
          intro call slot or a straight answer about timing.
        </p>
      </div>

      <div
        style={{
          maxWidth: 620,
          margin: "40px auto 0",
          background: C.card,
          border: `1px solid ${C.border}`,
          borderLeft: `3px solid ${C.brand}`,
          borderRadius: 12,
          padding: 36,
        }}
      >
        {status === "success" ? (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: "rgba(74,222,128,0.1)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Check size={20} color={C.green} />
            </div>
            <div style={{ marginTop: 16, fontSize: 22, fontWeight: 700, color: C.text }}>Application received.</div>
            <p style={{ marginTop: 8, fontSize: 14, color: C.muted, lineHeight: 1.6 }}>
              We read every one. Expect a reply within one business day — if it's a fit,
              it'll come with a link to book the intro call.
            </p>
            <p style={{ marginTop: 18, fontSize: 13, color: C.dimmer, fontStyle: "italic" }}>The Geozane Team</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Input name="name" placeholder="Full name" value={form.name} onChange={update("name")} required maxLength={100} />
            <Input name="email" type="email" placeholder="Work email" value={form.email} onChange={update("email")} required maxLength={254} />
            <Input name="company" placeholder="Company" value={form.company} onChange={update("company")} maxLength={120} />
            <RoleSelect value={form.role} onChange={update("role")} />
            <Textarea value={form.message} onChange={update("message")} maxLength={2000} />
            {status === "error" && <div style={{ fontSize: 13, color: C.red }}>{errorMsg}</div>}
            <button
              type="submit"
              disabled={status === "submitting"}
              style={{
                marginTop: 4,
                width: "100%",
                background: C.brand,
                color: C.bg,
                fontWeight: 700,
                fontSize: 15,
                padding: 14,
                borderRadius: 8,
                border: "none",
                cursor: status === "submitting" ? "wait" : "pointer",
                transition: "background 0.15s",
                opacity: status === "submitting" ? 0.7 : 1,
                fontFamily: "inherit",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#D06010")}
              onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
            >
              {status === "submitting" ? "Sending..." : "Apply for the pilot"}
            </button>
            <p style={{ margin: 0, fontSize: 12, color: C.dimmer, textAlign: "center", lineHeight: 1.6 }}>
              Prefer email?{" "}
              <a href={`mailto:${SITE.contactEmail}`} style={{ color: C.green, textDecoration: "none" }}>
                {SITE.contactEmail}
              </a>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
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

function RoleSelect({ value, onChange }: { value: string; onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void }) {
  return (
    <select
      name="role"
      value={value}
      onChange={onChange}
      required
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
      <option value="" disabled>
        Your role
      </option>
      <option value="Developer / Builder">Developer / Builder</option>
      <option value="Investor / LP">Investor / LP</option>
      <option value="Broker / Agent">Broker / Agent</option>
      <option value="Other">Other</option>
    </select>
  );
}

function Textarea({
  value,
  onChange,
  maxLength,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  maxLength?: number;
}) {
  return (
    <textarea
      name="message"
      rows={4}
      maxLength={maxLength}
      placeholder="Where in New Jersey are you looking, and roughly how many parcels do you screen a month?"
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

/* ---------------- Section wrapper ---------------- */
function Section({
  id,
  eyebrow,
  title,
  sub,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} style={{ padding: "80px 24px", maxWidth: 1120, margin: "0 auto" }}>
      {eyebrow && (
        <div style={{ fontFamily: C.mono, fontSize: 11, color: C.brand, letterSpacing: "0.18em", textTransform: "uppercase" }}>
          {eyebrow}
        </div>
      )}
      {title && (
        <h2
          style={{
            marginTop: 12,
            fontSize: "clamp(30px, 4.5vw, 44px)",
            fontWeight: 700,
            fontFamily: C.serif,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            color: C.text,
          }}
        >
          {title}
        </h2>
      )}
      {sub && <p style={{ marginTop: 16, fontSize: 17, color: C.muted, maxWidth: 620, lineHeight: 1.6 }}>{sub}</p>}
      {children}
    </section>
  );
}
