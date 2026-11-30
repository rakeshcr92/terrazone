import { useEffect } from "react";
import { motion } from "framer-motion";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SplitHero, SectionHead } from "@/components/PageHero";
import { ParcelVisual, LayersCard } from "@/components/ParcelVisual";
import { Stagger, StaggerItem, Reveal } from "@/components/motion";
import { useHoverLift } from "@/lib/motion";
import { DATA_LAYERS } from "@/config/data-layers";
import { C } from "@/config/theme";

export default function DataPage() {
  useEffect(() => {
    document.title = "Data — Geozane";
  }, []);

  const lift = useHoverLift();

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteNav />

      <main style={{ flex: 1 }}>
        <SplitHero
          eyebrow="The data behind the decision"
          title="Trusted Public Data."
          accent="One Clear Picture."
          body="Geozane brings together reliable, authoritative public data from multiple sources — so you get a complete view of a parcel's real-world conditions, risks, and constraints."
          aside={<ParcelVisual card={<LayersCard rows={DATA_LAYERS.map((l) => ({ icon: l.icon, label: l.label }))} />} height={380} />}
        />

        <section style={{ maxWidth: 1360, margin: "0 auto", padding: "24px 28px 88px" }}>
          <div
            className="gz-data-head"
            style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)", gap: 48, alignItems: "end" }}
          >
            <SectionHead eyebrow="Public data sources" title="Authoritative Data." accent=" Proven Sources." />
            <Reveal delay={0.1}>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.75, color: C.muted }}>
                We aggregate and analyze data from trusted federal, state, and local sources to give you the full
                picture — from environmental risk to zoning compliance.
              </p>
            </Reveal>
          </div>

          <Stagger
            style={{
              marginTop: 44,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 16,
            }}
          >
            {DATA_LAYERS.map(({ icon: Icon, name, source, body }) => (
              <StaggerItem key={name}>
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
                  <Icon size={20} color={C.brand} />
                  <h3 style={{ fontSize: 14.5, fontWeight: 700, color: C.text, margin: "18px 0 2px", letterSpacing: "-0.01em" }}>
                    {name}
                  </h3>
                  <div style={{ fontFamily: C.mono, fontSize: 11, color: C.dimmer, marginBottom: 10 }}>{source}</div>
                  <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.65, color: C.muted }}>{body}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
