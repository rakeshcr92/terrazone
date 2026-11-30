import { C } from "@/config/theme";

/**
 * The layered-stack mark + GEOZANE wordmark from the mockups. The three offset
 * planes read as map layers stacked in oblique projection.
 */
export function Wordmark({ size = 22, showText = true }: { size?: number; showText?: boolean }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 3.2 21 8l-9 4.8L3 8l9-4.8Z" fill={C.brand} fillOpacity="0.9" />
        <path d="M3 12.2 12 17l9-4.8" stroke={C.brand} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
        <path d="M3 16.2 12 21l9-4.8" stroke={C.brand} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      </svg>
      {showText && (
        <span
          style={{
            color: C.text,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.16em",
          }}
        >
          GEOZANE
        </span>
      )}
    </span>
  );
}
