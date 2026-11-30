import { C } from "@/config/theme";
import { Reveal } from "@/components/motion";

/**
 * The split hero shared by Landing, How It Works and Data: eyebrow, two-tone
 * headline and copy on the left, a visual bleeding off the right edge.
 */
export function SplitHero({
  eyebrow,
  title,
  accent,
  body,
  actions,
  aside,
  below,
}: {
  eyebrow: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  body: string;
  actions?: React.ReactNode;
  aside: React.ReactNode;
  below?: React.ReactNode;
}) {
  return (
    <section
      className="gz-hero"
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.02fr)",
        alignItems: "center",
        gap: 40,
        maxWidth: 1440,
        margin: "0 auto",
        padding: "72px 0 72px 28px",
      }}
    >
      <Reveal style={{ maxWidth: 560, paddingRight: 12 }}>
        <div
          style={{
            fontFamily: C.mono,
            fontSize: 11,
            color: C.brand,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          {eyebrow}
        </div>

        <h1
          style={{
            fontSize: "clamp(34px, 4.6vw, 54px)",
            fontWeight: 700,
            fontFamily: C.serif,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            color: C.text,
            margin: 0,
          }}
        >
          {title}
          {accent && (
            <>
              <br />
              <span style={{ color: C.brand }}>{accent}</span>
            </>
          )}
        </h1>

        <p style={{ marginTop: 20, fontSize: 15.5, lineHeight: 1.7, color: C.muted, maxWidth: 480 }}>{body}</p>

        {actions && <div style={{ marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" }}>{actions}</div>}
        {below}
      </Reveal>

      <Reveal delay={0.12} style={{ minWidth: 0 }}>
        {aside}
      </Reveal>
    </section>
  );
}

/** Left-aligned section header used above every content block. */
export function SectionHead({
  eyebrow,
  title,
  accent,
  sub,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  sub?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal style={{ textAlign: align, maxWidth: align === "center" ? 640 : undefined, margin: align === "center" ? "0 auto" : undefined }}>
      {eyebrow && (
        <div
          style={{
            fontFamily: C.mono,
            fontSize: 11,
            color: C.brand,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          {eyebrow}
        </div>
      )}
      <h2
        style={{
          fontSize: "clamp(26px, 3.4vw, 38px)",
          fontWeight: 700,
          fontFamily: C.serif,
          letterSpacing: "-0.025em",
          lineHeight: 1.12,
          color: C.text,
          margin: 0,
        }}
      >
        {title}
        {accent && <span style={{ color: C.brand }}>{accent}</span>}
      </h2>
      {sub && <p style={{ marginTop: 14, fontSize: 15, lineHeight: 1.7, color: C.muted, maxWidth: 560 }}>{sub}</p>}
    </Reveal>
  );
}
