import { useEffect, useRef, useState } from "react";
import type { LatLngTuple, Map as LeafletMap, LayerGroup } from "leaflet";
import { ArrowLeft, MapPin, Pencil, RotateCcw, Check, AlertTriangle, X as XIcon } from "lucide-react";
import { C } from "@/config/theme";
import { DATA_LAYERS } from "@/config/data-layers";
import { SITE } from "@/config/site";

/**
 * Phase two of the landing demo: drop a pin or draw a boundary on a New Jersey
 * map, then watch a simulated five-phase screening run to a verdict.
 *
 * Rebuilt from scratch. Every number here is SIMULATED -- derived
 * deterministically from the clicked coordinates so a given parcel always
 * returns the same result -- and the panel says so. The live product calls the
 * real USGS/USDA/elevation/zoning services.
 */

const NJ_CENTER: LatLngTuple = [40.15, -74.5];

/**
 * A deliberately simplified New Jersey outline, drawn when no tile key is
 * configured so the demo still gives geographic context without calling a
 * third-party tile server. Not survey-accurate and not used for any analysis.
 */
const NJ_OUTLINE: LatLngTuple[] = [
  [41.36, -74.7], [41.25, -74.36], [41.09, -73.9], [40.93, -73.9], [40.7, -74.02],
  [40.49, -74.26], [40.42, -74.02], [40.1, -74.03], [39.75, -74.1], [39.36, -74.42],
  [39.0, -74.8], [38.93, -74.96], [39.2, -75.15], [39.45, -75.35], [39.65, -75.5],
  [39.83, -75.42], [40.15, -74.85], [40.55, -75.19], [40.98, -75.13],
];

const PHASES = [
  "Locating parcel",
  "Pulling groundwater & soil",
  "Modeling elevation & flood",
  "Checking municipal zoning",
  "Scoring verdict",
];

type Status = "Pass" | "Caution" | "Fail";
type Verdict = "GO" | "CONDITIONAL" | "NO-GO";
type Result = { verdict: Verdict; confidence: number; rows: { label: string; status: Status; note: string }[] };

/** Deterministic pseudo-random in [0,1) from a pair of coordinates. */
function hash01(lat: number, lng: number, salt: number) {
  const x = Math.sin(lat * 12.9898 + lng * 78.233 + salt * 37.719) * 43758.5453;
  return x - Math.floor(x);
}

const NOTES: Record<Status, string[]> = {
  Pass: ["Within normal range", "No constraints found", "Meets thresholds"],
  Caution: ["Near threshold — verify", "Partial constraint", "Review before pursuing"],
  Fail: ["Exceeds risk threshold", "Constraint blocks build", "Disqualifying on this layer"],
};

function analyze(lat: number, lng: number): Result {
  const rows = DATA_LAYERS.map((layer, i) => {
    const r = hash01(lat, lng, i + 1);
    const status: Status = r > 0.78 ? "Fail" : r > 0.55 ? "Caution" : "Pass";
    return { label: layer.name, status, note: NOTES[status][Math.floor(hash01(lat, lng, i + 20) * 3)] };
  });

  const fails = rows.filter((r) => r.status === "Fail").length;
  const cautions = rows.filter((r) => r.status === "Caution").length;
  const verdict: Verdict = fails > 0 ? "NO-GO" : cautions >= 2 ? "CONDITIONAL" : "GO";
  const confidence = Math.round(74 + hash01(lat, lng, 99) * 22);

  return { verdict, confidence, rows };
}

const VERDICT_COLOR: Record<Verdict, string> = { GO: C.green, CONDITIONAL: C.amber, "NO-GO": C.red };
const STATUS_ICON: Record<Status, typeof Check> = { Pass: Check, Caution: AlertTriangle, Fail: XIcon };
const STATUS_COLOR: Record<Status, string> = { Pass: C.green, Caution: C.amber, Fail: C.red };

export default function MapDemo({ onBack }: { onBack: () => void }) {
  const holder = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const drawn = useRef<LayerGroup | null>(null);

  const [mode, setMode] = useState<"pin" | "draw">("pin");
  const [picked, setPicked] = useState<LatLngTuple | null>(null);
  const [phase, setPhase] = useState(-1);
  const [result, setResult] = useState<Result | null>(null);

  // Leaflet is imported dynamically: it touches `window` at module scope and it
  // keeps ~150kB off the initial bundle.
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const L = await import("leaflet");
      if (disposed || !holder.current || map.current) return;

      const m = L.map(holder.current, { zoomControl: false, attributionControl: false, scrollWheelZoom: false }).setView(
        NJ_CENTER,
        8,
      );
      if (SITE.cartoApiKey) {
        L.tileLayer(`https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?api_key=${SITE.cartoApiKey}`, {
          maxZoom: 18,
          attribution: "© OpenStreetMap contributors, © CARTO",
        }).addTo(m);
        L.control.attribution({ position: "bottomleft", prefix: false }).addTo(m);
      } else {
        // No key: draw our own ground rather than show CARTO's watermarked tiles.
        for (let lat = 38; lat <= 42; lat += 0.5) {
          L.polyline([[lat, -76.5], [lat, -72.5]], { color: C.brand, weight: 1, opacity: 0.07, interactive: false }).addTo(m);
        }
        for (let lng = -76.5; lng <= -72.5; lng += 0.5) {
          L.polyline([[38, lng], [42, lng]], { color: C.brand, weight: 1, opacity: 0.07, interactive: false }).addTo(m);
        }
        L.polygon(NJ_OUTLINE, {
          color: C.brand,
          weight: 1.5,
          opacity: 0.55,
          fillColor: C.brand,
          fillOpacity: 0.07,
          interactive: false,
        }).addTo(m);
      }
      L.control.zoom({ position: "bottomright" }).addTo(m);

      const group = L.layerGroup().addTo(m);
      map.current = m;
      drawn.current = group;

      const vertices: LatLngTuple[] = [];

      const onClick = (e: { latlng: { lat: number; lng: number } }) => {
        const pt: LatLngTuple = [e.latlng.lat, e.latlng.lng];

        if (mode === "pin") {
          group.clearLayers();
          vertices.length = 0;
          L.circleMarker(pt, { radius: 7, color: C.brand, fillColor: C.brand, fillOpacity: 0.85, weight: 2 }).addTo(group);
          setPicked(pt);
          return;
        }

        vertices.push(pt);
        group.clearLayers();
        L.circleMarker(pt, { radius: 4, color: C.brand, fillColor: C.brand, fillOpacity: 1, weight: 1 }).addTo(group);
        if (vertices.length >= 2) {
          L.polygon(vertices, { color: C.brand, weight: 2, fillColor: C.brand, fillOpacity: 0.16 }).addTo(group);
        }
        if (vertices.length >= 3) {
          const lat = vertices.reduce((a, v) => a + v[0], 0) / vertices.length;
          const lng = vertices.reduce((a, v) => a + v[1], 0) / vertices.length;
          setPicked([lat, lng]);
        }
      };

      m.on("click", onClick);
      cleanup = () => {
        m.off("click", onClick);
        m.remove();
        map.current = null;
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [mode]);

  // Step through the simulated pipeline once a parcel is chosen.
  useEffect(() => {
    if (phase < 0 || phase >= PHASES.length) return;
    const t = setTimeout(() => {
      if (phase === PHASES.length - 1) {
        if (picked) setResult(analyze(picked[0], picked[1]));
        setPhase(PHASES.length);
      } else {
        setPhase(phase + 1);
      }
    }, 620);
    return () => clearTimeout(t);
  }, [phase, picked]);

  const reset = () => {
    drawn.current?.clearLayers();
    setPicked(null);
    setPhase(-1);
    setResult(null);
  };

  return (
    <div className="gz-demo-grid" style={{ display: "grid", gridTemplateColumns: "1.55fr 1fr", minHeight: 520 }}>
      {/* Map */}
      <div style={{ position: "relative", borderRight: `1px solid ${C.border}` }}>
        <div ref={holder} style={{ position: "absolute", inset: 0, background: "#0A0705" }} />

        <div style={{ position: "absolute", top: 14, left: 14, zIndex: 500, display: "flex", gap: 8 }}>
          <button type="button" onClick={onBack} style={toolStyle(false)} aria-label="Back to globe">
            <ArrowLeft size={14} />
          </button>
          <button type="button" onClick={() => { setMode("pin"); reset(); }} style={toolStyle(mode === "pin")}>
            <MapPin size={14} /> Pin
          </button>
          <button type="button" onClick={() => { setMode("draw"); reset(); }} style={toolStyle(mode === "draw")}>
            <Pencil size={14} /> Draw
          </button>
          <button type="button" onClick={reset} style={toolStyle(false)} aria-label="Clear">
            <RotateCcw size={14} />
          </button>
        </div>

        {!picked && (
          <div
            style={{
              position: "absolute",
              bottom: 16,
              left: 14,
              zIndex: 500,
              background: "rgba(10,7,5,0.9)",
              border: `1px solid ${C.borderStrong}`,
              borderRadius: 8,
              padding: "9px 13px",
              fontSize: 12,
              color: C.muted,
            }}
          >
            {mode === "pin" ? "Click the map to drop a pin." : "Click three or more points to draw a boundary."}
          </div>
        )}
      </div>

      {/* Analysis panel */}
      <div style={{ padding: 24, display: "flex", flexDirection: "column", background: C.card }}>
        <div style={{ fontFamily: C.mono, fontSize: 10.5, letterSpacing: "0.16em", color: C.brand, textTransform: "uppercase" }}>
          Analysis
        </div>

        {!picked && <Idle />}

        {picked && phase < 0 && (
          <div style={{ marginTop: 20, flex: 1, display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 14, color: C.text, fontWeight: 600 }}>Parcel selected</div>
            <div style={{ marginTop: 6, fontFamily: C.mono, fontSize: 12, color: C.muted }}>
              {picked[0].toFixed(4)}, {picked[1].toFixed(4)}
            </div>
            <button
              type="button"
              onClick={() => setPhase(0)}
              style={{
                marginTop: 20,
                background: C.brand,
                color: C.bg,
                fontWeight: 700,
                fontSize: 14,
                padding: "12px 18px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Run analysis
            </button>
          </div>
        )}

        {phase >= 0 && phase < PHASES.length && <Running phase={phase} />}

        {result && <Results result={result} onReset={reset} />}

        <p style={{ marginTop: "auto", paddingTop: 18, fontSize: 11, color: C.dimmer, fontStyle: "italic", lineHeight: 1.5 }}>
          Simulated data, for illustration. The live product connects to real USGS, USDA, elevation and zoning sources.
        </p>
      </div>
    </div>
  );
}

function toolStyle(active: boolean): React.CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: active ? C.brand : "rgba(10,7,5,0.9)",
    color: active ? C.bg : C.text,
    border: `1px solid ${active ? C.brand : C.borderStrong}`,
    borderRadius: 7,
    padding: "7px 11px",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "inherit",
  };
}

function Idle() {
  return (
    <div style={{ marginTop: 20, flex: 1 }}>
      <div style={{ fontSize: 14, color: C.text, fontWeight: 600 }}>No parcel selected</div>
      <p style={{ marginTop: 8, fontSize: 13, color: C.muted, lineHeight: 1.6 }}>
        Choose a site on the map and Geozane will screen it against five public data layers.
      </p>
      <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
        {DATA_LAYERS.map(({ icon: Icon, name }) => (
          <div key={name} style={{ display: "flex", alignItems: "center", gap: 9, opacity: 0.45 }}>
            <Icon size={14} color={C.muted} />
            <span style={{ fontSize: 12.5, color: C.muted }}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Running({ phase }: { phase: number }) {
  return (
    <div style={{ marginTop: 20, flex: 1 }}>
      <div style={{ fontSize: 14, color: C.text, fontWeight: 600 }}>Screening…</div>
      <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
        {PHASES.map((p, i) => (
          <div key={p} style={{ display: "flex", alignItems: "center", gap: 10, opacity: i <= phase ? 1 : 0.35 }}>
            <span
              style={{
                width: 15,
                height: 15,
                borderRadius: "50%",
                border: `1.5px solid ${i < phase ? C.green : i === phase ? C.brand : C.dimmer}`,
                background: i < phase ? "rgba(74,222,128,0.16)" : "transparent",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "0 0 15px",
              }}
            >
              {i < phase && <Check size={9} color={C.green} />}
            </span>
            <span style={{ fontSize: 12.5, color: i <= phase ? C.text : C.muted }}>{p}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 22, height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
        <div
          style={{
            width: `${((phase + 1) / PHASES.length) * 100}%`,
            height: "100%",
            background: C.brand,
            transition: "width 0.5s ease",
          }}
        />
      </div>
    </div>
  );
}

function Results({ result, onReset }: { result: Result; onReset: () => void }) {
  const color = VERDICT_COLOR[result.verdict];
  return (
    <div style={{ marginTop: 20, flex: 1 }}>
      <div
        style={{
          border: `1px solid ${color}44`,
          background: `${color}14`,
          borderRadius: 10,
          padding: "14px 16px",
        }}
      >
        <div style={{ fontFamily: C.mono, fontSize: 22, fontWeight: 700, color, letterSpacing: "0.04em" }}>
          {result.verdict}
        </div>
        <div style={{ marginTop: 4, fontSize: 12, color: C.muted }}>{result.confidence}% confidence</div>
      </div>

      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 11 }}>
        {result.rows.map(({ label, status, note }) => {
          const Icon = STATUS_ICON[status];
          return (
            <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: 9 }}>
              <Icon size={13} color={STATUS_COLOR[status]} style={{ marginTop: 2, flex: "0 0 13px" }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12.5, color: C.text, fontWeight: 600 }}>{label}</div>
                <div style={{ fontSize: 11.5, color: C.muted }}>{note}</div>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onReset}
        style={{
          marginTop: 20,
          width: "100%",
          background: "transparent",
          border: `1px solid ${C.borderStrong}`,
          color: C.text,
          fontWeight: 600,
          fontSize: 13,
          padding: "10px 16px",
          borderRadius: 8,
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        Screen another parcel
      </button>
    </div>
  );
}
