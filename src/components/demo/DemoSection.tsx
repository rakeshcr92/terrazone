import { lazy, Suspense, useState } from "react";
import { SectionHead } from "@/components/PageHero";
import { Reveal } from "@/components/motion";
import { C } from "@/config/theme";

/**
 * The landing page's interactive demo: a globe that hands off to a map-and-
 * analysis walkthrough.
 *
 * Both phases are lazy so three.js and leaflet stay out of the initial bundle.
 * The heavy version is desktop-only; below 900px a static fallback renders
 * INSTEAD of it, not alongside it -- the previous implementation relied on CSS
 * classes that were never defined, so mobile loaded both.
 */

const GlobePanel = lazy(() => import("@/components/demo/GlobePanel"));
const MapDemo = lazy(() => import("@/components/demo/MapDemo"));

export function DemoSection() {
  const [phase, setPhase] = useState<"globe" | "map">("globe");

  return (
    <section id="demo" style={{ maxWidth: 1360, margin: "0 auto", padding: "24px 28px 88px" }}>
      <SectionHead
        eyebrow="Demo"
        title="Try It "
        accent="Yourself."
        sub="A simplified preview of the product. The real thing runs on live USGS, USDA, elevation, and zoning data."
      />

      <Reveal delay={0.08}>
        <div
          className="gz-demo-desktop"
          style={{
            marginTop: 40,
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            overflow: "hidden",
            minHeight: 520,
          }}
        >
          <Suspense fallback={<DemoLoading />}>
            {phase === "globe" ? <GlobePanel onStart={() => setPhase("map")} /> : <MapDemo onBack={() => setPhase("globe")} />}
          </Suspense>
        </div>

        <MobileFallback />
      </Reveal>
    </section>
  );
}

function DemoLoading() {
  return (
    <div style={{ minHeight: 520, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: C.mono, fontSize: 12, letterSpacing: "0.16em", color: C.dimmer }}>LOADING…</span>
    </div>
  );
}

function MobileFallback() {
  return (
    <div
      className="gz-demo-mobile"
      style={{
        marginTop: 40,
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        padding: 24,
        textAlign: "center",
      }}
    >
      <div
        style={{
          height: 200,
          background: "linear-gradient(135deg, #150E08, #0A0705)",
          borderRadius: 10,
          border: `1px solid ${C.border}`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <svg viewBox="0 0 300 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden>
          {[30, 60, 90, 120].map((r, i) => (
            <ellipse key={i} cx="150" cy="100" rx={r * 1.3} ry={r * 0.8} fill="none" stroke="rgba(240,130,40,0.16)" />
          ))}
          <polygon points="110,70 190,65 200,130 150,140 100,120" fill="rgba(240,130,40,0.15)" stroke={C.brand} strokeWidth="1.5" />
        </svg>
      </div>
      <p style={{ marginTop: 16, fontSize: 13, color: C.muted }}>The interactive demo is best experienced on desktop.</p>
    </div>
  );
}
