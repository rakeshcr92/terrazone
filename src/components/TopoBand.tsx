import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { C } from "@/config/theme";
import { Reveal } from "@/components/motion";

/**
 * The contour-line CTA band that closes most pages in the mockups. The
 * topography is generated as sine-perturbed paths rather than shipped as an
 * image, so it scales and re-tints with the palette.
 */

const LINES = Array.from({ length: 14 }, (_, i) => {
  const amp = 16 + i * 2.2;
  const yBase = 20 + i * 13;
  const pts: string[] = [];
  for (let x = 0; x <= 1200; x += 40) {
    const y =
      yBase +
      Math.sin((x / 1200) * Math.PI * 2 + i * 0.55) * amp +
      Math.sin((x / 1200) * Math.PI * 5 + i * 0.9) * (amp * 0.28);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return { d: `M ${pts.join(" L ")}`, op: 0.05 + (i % 5) * 0.022 };
});

export function TopoBand({
  title = "Ready to see if your next site is worth it.",
  cta = "Request a live demo",
  to = "/#get-started",
}: {
  title?: string;
  cta?: string;
  to?: string;
}) {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
        background: "linear-gradient(180deg, #120D08 0%, #0C0A07 100%)",
        padding: "64px 24px",
        textAlign: "center",
      }}
    >
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
        aria-hidden
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {LINES.map((l, i) => (
          <path key={i} d={l.d} fill="none" stroke={C.brand} strokeWidth="1" opacity={l.op} />
        ))}
      </svg>

      <Reveal style={{ position: "relative" }}>
        <h2
          style={{
            fontSize: "clamp(20px, 2.6vw, 26px)",
            fontWeight: 600,
            color: C.text,
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          {title}
        </h2>
        <Link
          to={to}
          style={{
            marginTop: 24,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: C.brand,
            color: C.bg,
            fontWeight: 700,
            fontSize: 14,
            padding: "12px 24px",
            borderRadius: 8,
            textDecoration: "none",
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = C.brandHover)}
          onMouseLeave={(e) => (e.currentTarget.style.background = C.brand)}
        >
          {cta}
          <ArrowRight size={15} />
        </Link>
      </Reveal>
    </section>
  );
}
