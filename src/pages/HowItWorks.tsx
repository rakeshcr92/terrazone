import { useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Layers, Gauge, FileDown } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SplitHero, SectionHead } from "@/components/PageHero";
import { ParcelVisual, AnalysisCard } from "@/components/ParcelVisual";
import { TopoBand } from "@/components/TopoBand";
import { Stagger, StaggerItem } from "@/components/motion";
import { useHoverLift } from "@/lib/motion";
import { C } from "@/config/theme";
import { ANALYSIS_ROWS } from "@/config/data-layers";

const STEPS = [
  {
    icon: MapPin,
    title: "Add Your Parcel",
    body: "Drop a pin or draw a polygon on the map, or enter the parcel address or ID. Geozane instantly identifies the location and pulls the relevant data layers for your site in New Jersey.",
  },
  {
    icon: Layers,
    title: "We Analyze the Data",
    body: "Our platform pulls from trusted public sources — USGS, USDA, NOAA/SRTM, FEMA — and runs a multi-layer analysis of your parcel.",
  },
  {
    icon: Gauge,
    title: "Get Your Result",
    body: "In about 60 seconds, we score the parcel and deliver a clear GO / NO-GO / CONDITIONAL verdict, with a breakdown of each data layer and any potential risks.",
  },
  {
    icon: FileDown,
    title: "Export & Move Forward",
    body: "Download an investment-grade PDF with the full analysis, including maps, data sources, and methodology. Then use the results to decide whether to pursue the parcel or move on.",
  },
];

export default function HowItWorksPage() {
  useEffect(() => {
    document.title = "How It Works — Geozane";
  }, []);

  const lift = useHoverLift();

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteNav />

      <main style={{ flex: 1 }}>
        <SplitHero
          eyebrow="How it works"
          title="From a Pin to a"
          accent="Clear Answer."
          body="Geozane turns complex, multi-layered environmental and regulatory data into a simple, actionable verdict — so you can know if a parcel is worth pursuing, in about 60 seconds."
          aside={<ParcelVisual card={<AnalysisCard rows={ANALYSIS_ROWS} />} height={400} />}
        />

        <section style={{ maxWidth: 1360, margin: "0 auto", padding: "24px 28px 88px" }}>
          <SectionHead eyebrow="The process" title="Four " accent="Simple Steps." sub="Go from parcel to decision with a streamlined, data-driven workflow." />

          <Stagger
            className="gz-steps"
            style={{
              marginTop: 44,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 18,
            }}
          >
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <StaggerItem key={title}>
                <motion.div
                  whileHover={lift}
                  style={{
                    height: "100%",
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    borderRadius: 14,
                    padding: 24,
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                    <span
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: "50%",
                        border: `1px solid ${C.borderBrand}`,
                        background: "rgba(240,130,40,0.08)",
                        color: C.brand,
                        fontFamily: C.mono,
                        fontSize: 12,
                        fontWeight: 700,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {i + 1}
                    </span>
                    <Icon size={20} color={C.brand} />
                  </div>
                  <h3 style={{ fontSize: 15.5, fontWeight: 700, color: C.text, margin: "0 0 10px", letterSpacing: "-0.01em" }}>{title}</h3>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: C.muted }}>{body}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <TopoBand title="Find out if your next site is worth it." />
      </main>

      <SiteFooter />
    </div>
  );
}
