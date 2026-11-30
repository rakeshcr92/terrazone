import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

/**
 * DRAFT — NOT LEGAL ADVICE. Reviewed by no one qualified.
 *
 * The disclosures below were written by reading this repository, so they
 * describe the data flows that actually exist in the code today:
 *   - supabase auth + public.profiles          (account fields)
 *   - public.analytics_events via lib/analytics (events, incl. user email)
 *   - public.leads via lib/submit-lead          (landing page form)
 *   - supabase/functions/*                      (third-party data APIs + Gemini)
 *   - Nominatim geocoding, CARTO tiles          (client-side, third-party)
 *
 * Every [[BRACKETED]] value is a placeholder that MUST be filled in before
 * this is published, and the whole document should be reviewed by counsel who
 * can determine which regimes (GDPR, CCPA/CPRA, etc.) actually apply to you.
 *
 * If the data flows change, change this page in the same commit.
 */

const C = {
  bg: "#0C0A07",
  card: "#161310",
  border: "rgba(255,245,220,0.07)",
  brand: "#F08228",
  text: "#FAF7F0",
  muted: "#8A7D6B",
  dimmer: "#4A4035",
  mono: '"JetBrains Mono", ui-monospace, monospace',
  serif: '"Georgia", "Times New Roman", serif',
};

const EFFECTIVE_DATE = "[[EFFECTIVE DATE]]";
const ENTITY = "[[LEGAL ENTITY NAME]]";
const CONTACT = "[[PRIVACY CONTACT EMAIL]]";
const JURISDICTION = "[[STATE / COUNTRY OF INCORPORATION]]";

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontFamily: C.serif,
        fontSize: 26,
        fontWeight: 700,
        color: C.text,
        letterSpacing: "-0.02em",
        marginTop: 48,
        marginBottom: 14,
      }}
    >
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: 15, lineHeight: 1.75, color: C.muted, margin: "0 0 14px" }}>
      {children}
    </p>
  );
}

function LI({ children }: { children: React.ReactNode }) {
  return (
    <li style={{ fontSize: 15, lineHeight: 1.7, color: C.muted, marginBottom: 9 }}>
      {children}
    </li>
  );
}

function Strong({ children }: { children: React.ReactNode }) {
  return <span style={{ color: C.text, fontWeight: 600 }}>{children}</span>;
}

const THIRD_PARTIES: [string, string, string][] = [
  ["Supabase", "Authentication, database, and serverless functions", "Account details, parcel geometry, analytics, feedback, leads"],
  ["Google (Gemini API)", "AI analysis of parcel characteristics", "Parcel coordinates and derived site attributes"],
  ["Geosetta", "Geospatial site data", "Parcel coordinates"],
  ["USGS", "Groundwater and hydrology records", "Parcel coordinates"],
  ["USDA NRCS", "Soil composition (SSURGO)", "Parcel coordinates"],
  ["Open-Elevation", "Elevation and slope", "Parcel coordinates"],
  ["OpenStreetMap (Nominatim)", "Address search / geocoding", "The address text you type into search"],
  ["CARTO", "Base map tiles", "Your IP address and the map area you view"],
  ["GitHub Pages", "Website hosting", "Your IP address and request logs"],
  ["YouTube, LinkedIn, Calendly", "Embedded media and scheduling", "Only if you click or interact with them"],
];

export default function Privacy() {
  useEffect(() => {
    document.title = "Privacy Policy — Geozane";
  }, []);

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteNav />

      <main style={{ maxWidth: 760, margin: "0 auto", padding: "72px 24px 96px" }}>
        <div style={{ fontFamily: C.mono, fontSize: 11, color: C.dimmer, letterSpacing: "0.15em" }}>
          LEGAL
        </div>
        <h1
          style={{
            fontFamily: C.serif,
            fontSize: "clamp(34px, 5vw, 52px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            margin: "12px 0 0",
          }}
        >
          Privacy Policy
        </h1>
        <p style={{ marginTop: 16, fontSize: 14, color: C.dimmer, fontFamily: C.mono }}>
          Effective {EFFECTIVE_DATE}
        </p>

        <div
          style={{
            marginTop: 36,
            background: C.card,
            border: `1px solid ${C.border}`,
            borderLeft: `3px solid ${C.brand}`,
            borderRadius: 8,
            padding: "18px 20px",
          }}
        >
          <P>
            <Strong>In short.</Strong> Geozane is a land feasibility screening tool
            operated by {ENTITY}. We collect the account details you give us, the
            parcels and addresses you analyze, and how you use the product. We send
            parcel coordinates to third-party geospatial and AI services in order to
            produce a feasibility verdict. We do not sell your personal information.
          </P>
        </div>

        <H2>1. Information we collect</H2>

        <P>
          <Strong>Account information.</Strong> When you create an account we collect
          your email address and password, and optionally your full name, company, and
          role. Passwords are handled and stored by our authentication provider,
          Supabase; we never see or store your password ourselves.
        </P>

        <P>
          <Strong>Parcels and locations you analyze.</Strong> When you draw a parcel or
          search an address, we process the geographic coordinates of that parcel, the
          address text you enter, and the analysis results generated for it.
        </P>

        <P>
          <Strong>Usage analytics.</Strong> We record product events such as selecting a
          parcel, starting a report, and completing a report, along with timestamps and
          details like how long an analysis took and what verdict was returned. Please
          note that these analytics records also include{" "}
          <Strong>your account email address and user ID</Strong>, so this usage data is
          identifiable rather than anonymous. Some events may also be recorded before
          you sign in.
        </P>

        <P>
          <Strong>Feedback.</Strong> If you submit pilot feedback, we collect your
          usefulness and trust ratings and any comment you write, associated with your
          account.
        </P>

        <P>
          <Strong>Contact and early access requests.</Strong> If you submit the form on
          our website, we collect your name, email, and optionally your company, role,
          and message.
        </P>

        <P>
          <Strong>Technical data.</Strong> Our hosting provider and third-party services
          receive standard technical information, including your IP address, browser
          type, and request time.
        </P>

        <H2>2. How we use information</H2>
        <ul style={{ paddingLeft: 20, margin: "0 0 14px" }}>
          <LI>To provide feasibility analysis for the parcels you submit.</LI>
          <LI>To create and secure your account and keep you signed in.</LI>
          <LI>To understand how the product is used and improve it.</LI>
          <LI>To respond to your enquiries and manage the pilot programme.</LI>
          <LI>To meet legal obligations and enforce our terms.</LI>
        </ul>
        <P>
          We do not sell your personal information, and we do not use it for advertising.
        </P>

        <H2>3. Who we share information with</H2>
        <P>
          Producing a feasibility verdict requires sending parcel coordinates to external
          data providers. The table below lists every third party the product currently
          relies on and what reaches them.
        </P>

        <div style={{ overflowX: "auto", margin: "20px 0 8px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5, minWidth: 560 }}>
            <thead>
              <tr>
                {["Service", "Purpose", "What it receives"].map((h) => (
                  <th
                    key={h}
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      color: C.dimmer,
                      fontFamily: C.mono,
                      fontSize: 10.5,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      borderBottom: `1px solid ${C.border}`,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {THIRD_PARTIES.map(([name, purpose, receives]) => (
                <tr key={name}>
                  <td style={{ padding: "11px 12px", color: C.text, borderBottom: `1px solid ${C.border}`, verticalAlign: "top" }}>
                    {name}
                  </td>
                  <td style={{ padding: "11px 12px", color: C.muted, borderBottom: `1px solid ${C.border}`, verticalAlign: "top" }}>
                    {purpose}
                  </td>
                  <td style={{ padding: "11px 12px", color: C.muted, borderBottom: `1px solid ${C.border}`, verticalAlign: "top" }}>
                    {receives}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <P>
          We may also disclose information where required by law, or in connection with a
          merger, acquisition, or sale of assets.
        </P>

        <H2>4. International transfers</H2>
        <P>
          Several of the services above are operated from the United States and other
          countries. If you access Geozane from outside {JURISDICTION}, your information
          may be transferred to and processed in jurisdictions with different data
          protection laws than your own.
        </P>

        <H2>5. Retention</H2>
        <P>
          We keep account information for as long as your account is active. Parcel
          analyses, analytics records, feedback, and contact submissions are retained for
          as long as needed for the purposes described above, unless you ask us to delete
          them. When you delete your account, your profile is removed; associated
          analytics records may persist unless you also request their deletion.
        </P>

        <H2>6. Your choices and rights</H2>
        <P>
          Depending on where you live, you may have the right to access, correct, delete,
          or export your personal information, to object to or restrict certain
          processing, and to withdraw consent. To make a request, contact us at{" "}
          <span style={{ color: C.brand }}>{CONTACT}</span>. We will respond within the
          time required by applicable law. You may also have the right to complain to
          your local data protection authority.
        </P>

        <H2>7. Security</H2>
        <P>
          Access to stored data is restricted using database-level row security, and
          traffic is encrypted in transit. No system is perfectly secure, and we cannot
          guarantee absolute security. If you believe your account has been compromised,
          contact us at <span style={{ color: C.brand }}>{CONTACT}</span>.
        </P>

        <H2>8. Children</H2>
        <P>
          Geozane is a professional tool intended for business use. It is not directed to
          children, and we do not knowingly collect personal information from anyone
          under 16. If you believe a child has provided us information, contact us and we
          will delete it.
        </P>

        <H2>9. Changes to this policy</H2>
        <P>
          We may update this policy as the product changes. We will revise the effective
          date above, and for material changes we will provide additional notice.
        </P>

        <H2>10. Contact</H2>
        <P>
          {ENTITY}
          <br />
          <span style={{ color: C.brand }}>{CONTACT}</span>
        </P>

        <div style={{ marginTop: 56, paddingTop: 24, borderTop: `1px solid ${C.border}` }}>
          <Link to="/" style={{ color: C.muted, fontSize: 14, textDecoration: "none" }}>
            ← Back to Geozane
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
