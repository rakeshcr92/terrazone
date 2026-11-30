import { useEffect } from "react";
import { motion } from "framer-motion";
import { Cpu, Globe2, Scale, UserRound } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionHead } from "@/components/PageHero";
import { TopoBand } from "@/components/TopoBand";
import { Stagger, StaggerItem, Reveal } from "@/components/motion";
import { useHoverLift } from "@/lib/motion";
import { C } from "@/config/theme";

/**
 * NOTE: the mockup's team cards carry placeholder names (Alex Carter, Priya
 * Nair, ...). The real founding team is below and is what ships -- the layout
 * is taken from the mockup, the people are not invented.
 */
const TEAM = [
  { role: "CEO", name: "Sravya", title: "Chief Executive Officer", body: "Sets the vision and drives Geozane's growth strategy." },
  { role: "COO", name: "Varshi", title: "Chief Operating Officer", body: "Keeps operations running smoothly and scales execution." },
  { role: "CTO", name: "Surya", title: "Chief Technology Officer", body: "Architects the intelligence platform powering every verdict." },
  { role: "CMO", name: "Samanvaya", title: "Chief Marketing Officer", body: "Shapes Geozane's brand and go-to-market presence." },
  { role: "CDO", name: "Rakesh", title: "Chief Data Officer", body: "Curates and governs the data layers that make 60-second insights possible." },
  { role: "CBO", name: "Udaya", title: "Chief Business Officer", body: "Builds partnerships and opens new revenue channels." },
];

const EXPERTISE = [
  { icon: Cpu, title: "Data Science", sub: "& Engineering" },
  { icon: Globe2, title: "Environmental", sub: "& GIS Experts" },
  { icon: Scale, title: "Land Use &", sub: "Regulatory Knowledge" },
];

/** Contour line-art used behind the team hero, generated rather than shipped. */
const CONTOURS = Array.from({ length: 16 }, (_, i) => {
  const amp = 10 + i * 2.6;
  const yBase = 6 + i * 15;
  const pts: string[] = [];
  for (let x = 0; x <= 600; x += 24) {
    const y = yBase + Math.sin((x / 600) * Math.PI * 2.2 + i * 0.5) * amp + Math.sin((x / 600) * Math.PI * 5 + i) * (amp * 0.3);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return { d: `M ${pts.join(" L ")}`, op: 0.08 + (i % 6) * 0.03 };
});

export default function TeamPage() {
  useEffect(() => {
    document.title = "Team — Geozane";
  }, []);

  const lift = useHoverLift();

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteNav />

      <main style={{ flex: 1 }}>
        {/* Hero */}
        <section
          className="gz-hero"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            alignItems: "center",
            gap: 40,
            maxWidth: 1360,
            margin: "0 auto",
            padding: "72px 28px 56px",
          }}
        >
          <Reveal style={{ maxWidth: 560 }}>
            <div style={{ fontFamily: C.mono, fontSize: 11, color: C.brand, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 18 }}>
              Our team
            </div>
            <h1
              style={{
                fontSize: "clamp(34px, 4.6vw, 52px)",
                fontWeight: 700,
                fontFamily: C.serif,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                margin: 0,
              }}
            >
              People, Expertise,
              <br />
              <span style={{ color: C.brand }}>Real-World Impact</span>.
            </h1>
            <p style={{ marginTop: 20, fontSize: 15.5, lineHeight: 1.7, color: C.muted, maxWidth: 500 }}>
              Geozane is built by a team of engineers, data scientists, and land use experts with a shared mission:
              make land feasibility faster, smarter, and more transparent.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div style={{ position: "relative", minHeight: 240 }}>
              <svg viewBox="0 0 600 250" preserveAspectRatio="none" aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                {CONTOURS.map((c, i) => (
                  <path key={i} d={c.d} fill="none" stroke={C.brand} strokeWidth="1" opacity={c.op} />
                ))}
              </svg>
              <div
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 16,
                  paddingTop: 120,
                }}
              >
                {EXPERTISE.map(({ icon: Icon, title, sub }) => (
                  <div key={title} style={{ textAlign: "center" }}>
                    <Icon size={22} color={C.brand} />
                    <div style={{ marginTop: 12, fontSize: 12.5, fontWeight: 600, color: C.text, lineHeight: 1.45 }}>
                      {title}
                      <br />
                      {sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* Cards */}
        <section style={{ maxWidth: 1360, margin: "0 auto", padding: "0 28px 88px" }}>
          <SectionHead title="Our Team" />

          <Stagger
            style={{
              marginTop: 32,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 16,
            }}
          >
            {TEAM.map(({ role, name, title, body }) => (
              <StaggerItem key={role}>
                <motion.div
                  whileHover={lift}
                  style={{
                    height: "100%",
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 14,
                    padding: 22,
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <UserRound size={19} color={C.brand} />
                    <span
                      style={{
                        fontFamily: C.mono,
                        fontSize: 9.5,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        color: C.brand,
                        background: "rgba(240,130,40,0.09)",
                        border: `1px solid ${C.borderBrand}`,
                        borderRadius: 4,
                        padding: "2px 7px",
                      }}
                    >
                      {role}
                    </span>
                  </div>
                  <h3 style={{ fontSize: 15.5, fontWeight: 700, color: C.text, margin: "18px 0 3px", letterSpacing: "-0.01em" }}>{name}</h3>
                  <div style={{ fontSize: 12, color: C.brand, marginBottom: 10 }}>{title}</div>
                  <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.65, color: C.muted }}>{body}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <TopoBand />
      </main>

      <SiteFooter />
    </div>
  );
}
