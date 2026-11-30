import { motion, useReducedMotion } from "framer-motion";
import { MapPin } from "lucide-react";
import { C } from "@/config/theme";
import { EASE } from "@/lib/motion";

/**
 * The dark aerial-with-highlighted-parcel visual from the mockups, drawn
 * procedurally as SVG -- there is no satellite imagery asset in the repo, and
 * embedding one would mean licensing it. A seeded PRNG generates the block
 * layout at module load so the "imagery" is identical on every render and
 * between sessions.
 */

/** mulberry32 -- small deterministic PRNG, so the layout never shuffles. */
function seeded(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 520;
const H = 420;

type Block = { x: number; y: number; w: number; h: number; fill: string; op: number };

const BLOCKS: Block[] = (() => {
  const rnd = seeded(20260907);
  const out: Block[] = [];
  // Street grid: bands of blocks separated by gaps, skewed for an oblique look.
  for (let row = 0; row < 9; row++) {
    let x = -40 + rnd() * 30;
    const y = -20 + row * 50 + rnd() * 6;
    while (x < W + 40) {
      const w = 18 + rnd() * 54;
      const h = 20 + rnd() * 26;
      const warm = rnd();
      out.push({
        x,
        y,
        w,
        h,
        fill: warm > 0.82 ? "#5A3316" : warm > 0.55 ? "#2E1E12" : "#1A130D",
        op: 0.5 + rnd() * 0.5,
      });
      x += w + 6 + rnd() * 12;
    }
  }
  return out;
})();

/** The highlighted parcel, as an oblique quadrilateral. */
const PARCEL = "M 196 150 L 356 132 L 388 246 L 236 286 Z";

export type AnalysisRow = { icon: React.ComponentType<{ size?: number; color?: string }>; label: string; value: string };

export function ParcelVisual({
  card,
  legend = false,
  height = 420,
}: {
  card: React.ReactNode;
  legend?: boolean;
  height?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <div
      style={{
        position: "relative",
        height,
        borderRadius: 16,
        overflow: "hidden",
        background: "#0A0705",
        border: `1px solid ${C.border}`,
      }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden>
        <defs>
          <radialGradient id="pv-glow" cx="55%" cy="48%" r="58%">
            <stop offset="0%" stopColor="#F08228" stopOpacity="0.30" />
            <stop offset="55%" stopColor="#8A4110" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#0A0705" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pv-parcel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F08228" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F08228" stopOpacity="0.10" />
          </linearGradient>
          <filter id="pv-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <rect width={W} height={H} fill="#0A0705" />
        <g transform={`skewY(-6) translate(0, 22)`}>
          {BLOCKS.map((b, i) => (
            <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx={1.5} fill={b.fill} opacity={b.op} />
          ))}
        </g>
        <rect width={W} height={H} fill="url(#pv-glow)" />

        {/* Parcel: soft halo, then the drawn boundary. */}
        <path d={PARCEL} fill="#F08228" opacity="0.22" filter="url(#pv-blur)" />
        <path d={PARCEL} fill="url(#pv-parcel)" />
        <motion.path
          d={PARCEL}
          fill="none"
          stroke="#F08228"
          strokeWidth="2"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
        />
        {/* Corner markers */}
        {[
          [196, 150],
          [356, 132],
          [388, 246],
          [236, 286],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill={C.bg} stroke="#F08228" strokeWidth="1.5" />
        ))}

        {/* Vignette */}
        <rect width={W} height={H} fill="none" />
      </svg>

      {/* Pin */}
      <motion.div
        style={{ position: "absolute", left: "55%", top: "45%", transform: "translate(-50%,-100%)" }}
        initial={reduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1, ease: EASE }}
      >
        <MapPin size={26} color={C.brand} fill="rgba(240,130,40,0.35)" strokeWidth={2} />
      </motion.div>

      {/* Floating card */}
      <motion.div
        style={{ position: "absolute", top: 20, right: 20, width: 246, maxWidth: "calc(100% - 40px)" }}
        initial={reduce ? false : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
      >
        {card}
      </motion.div>

      {legend && (
        <div style={{ position: "absolute", right: 20, bottom: 18, display: "flex", flexDirection: "column", gap: 7 }}>
          {(
            [
              ["Low Risk", C.green],
              ["Moderate Risk", C.amber],
              ["High Risk", C.red],
            ] as [string, string][]
          ).map(([label, color]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 7, justifyContent: "flex-end" }}>
              <span style={{ width: 7, height: 7, borderRadius: 2, background: color }} />
              <span style={{ fontSize: 10, color: C.muted }}>{label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Left-edge fade so the panel reads as bleeding out of the copy column. */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `linear-gradient(90deg, ${C.bg} 0%, rgba(12,10,7,0) 22%)`,
        }}
      />
    </div>
  );
}

/** The "Parcel Analysis" card: a verdict badge over a list of passing checks. */
export function AnalysisCard({ rows, verdict = "GO" }: { rows: AnalysisRow[]; verdict?: string }) {
  return (
    <div
      style={{
        background: "rgba(18,15,11,0.94)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid ${C.borderStrong}`,
        borderRadius: 10,
        padding: 14,
        boxShadow: "0 20px 40px -16px rgba(0,0,0,0.8)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: C.text }}>Parcel Analysis</span>
        <span
          style={{
            fontFamily: C.mono,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: C.bg,
            background: C.brand,
            borderRadius: 4,
            padding: "2px 8px",
          }}
        >
          {verdict}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Icon size={13} color={C.brand} />
            <span style={{ fontSize: 11, color: C.muted, flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {label}
            </span>
            <span style={{ fontSize: 10, fontWeight: 600, color: C.green }}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The "Data Layers" variant used on the Data page. */
export function LayersCard({ rows }: { rows: { icon: React.ComponentType<{ size?: number; color?: string }>; label: string }[] }) {
  return (
    <div
      style={{
        background: "rgba(18,15,11,0.94)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: `1px solid ${C.borderStrong}`,
        borderRadius: 10,
        padding: 14,
        boxShadow: "0 20px 40px -16px rgba(0,0,0,0.8)",
      }}
    >
      <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginBottom: 12 }}>Data Layers</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {rows.map(({ icon: Icon, label }) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Icon size={13} color={C.brand} />
            <span style={{ fontSize: 11, color: C.muted, flex: 1 }}>{label}</span>
            <span style={{ color: C.brand, fontSize: 12, lineHeight: 1 }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}
