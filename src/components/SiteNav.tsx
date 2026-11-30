import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { C, NAV_HEIGHT } from "@/config/theme";
import { Wordmark } from "@/components/Wordmark";

/**
 * The one nav for every public page.
 *
 * Two rules keep it from shifting between routes, which it used to do:
 *   1. The link set is identical everywhere -- rendered from LINKS below.
 *   2. Nothing about the active state changes layout. The current page gets an
 *      absolutely-positioned underline at constant font weight, so the text
 *      never re-measures.
 */

const LINKS: [string, string][] = [
  ["Home", "/"],
  ["How It Works", "/how-it-works"],
  ["Data", "/data"],
  ["Pilot", "/pilot"],
  ["Team", "/team"],
  ["Privacy", "/privacy"],
];

const linkBase: React.CSSProperties = {
  position: "relative",
  fontSize: 13,
  fontWeight: 400, // constant across states: a weight change would reflow the row
  color: C.muted,
  textDecoration: "none",
  transition: "color 0.15s",
  whiteSpace: "nowrap",
};

const ghostBtn: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 600,
  color: C.text,
  background: C.card,
  border: `1px solid ${C.borderStrong}`,
  padding: "7px 15px",
  borderRadius: 7,
  textDecoration: "none",
  whiteSpace: "nowrap",
};

const solidBtn: React.CSSProperties = {
  fontSize: 12.5,
  fontWeight: 700,
  color: C.bg,
  background: C.brand,
  padding: "8px 16px",
  borderRadius: 7,
  textDecoration: "none",
  whiteSpace: "nowrap",
};

export function SiteNav() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname, hash]);

  // Section links point at "/#id". On a client-side navigation the browser does
  // not scroll for us, so do it here, offset by the sticky nav.
  //
  // The target cannot be measured on the first frame: the destination page is
  // still laying out, so an immediate scroll lands short. Wait until the
  // computed offset repeats on two consecutive frames -- meaning layout has
  // settled -- then scroll once. Gives up after ~1s.
  useEffect(() => {
    if (!hash) return;

    let raf = 0;
    let frames = 0;
    let lastTop: number | null = null;

    const tick = () => {
      const el = document.querySelector(hash);
      if (el) {
        const top = Math.round(el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT - 8);
        if (lastTop !== null && top === lastTop) {
          window.scrollTo({ top, behavior: "smooth" });
          return;
        }
        lastTop = top;
      }
      if (++frames < 60) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);

  const renderLink = ([label, to]: [string, string], onNavigate?: () => void) => {
    const active = pathname === to;
    return (
      <Link
        key={to}
        to={to}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        style={{ ...linkBase, color: active ? C.text : C.muted }}
        onMouseEnter={(e) => {
          if (!active) e.currentTarget.style.color = C.text;
        }}
        onMouseLeave={(e) => {
          if (!active) e.currentTarget.style.color = C.muted;
        }}
      >
        {label}
        {active && (
          // Absolutely positioned so the indicator costs no layout width.
          <span
            aria-hidden
            style={{ position: "absolute", left: 0, right: 0, bottom: -7, height: 2, borderRadius: 1, background: C.brand }}
          />
        )}
      </Link>
    );
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(10,8,5,0.82)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: `1px solid ${C.border}`,
        height: NAV_HEIGHT,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: 1360,
          margin: "0 auto",
          height: "100%",
          padding: "0 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <Link to="/" style={{ textDecoration: "none", flex: "0 0 auto" }} aria-label="Geozane home">
          <Wordmark />
        </Link>

        {/* No inline `display` here -- it would override Tailwind's `hidden`
            and leave the row overflowing on small screens. */}
        <div className="hidden lg:flex" style={{ alignItems: "center", gap: 26 }}>
          {LINKS.map((l) => renderLink(l))}
        </div>

        <div className="hidden lg:flex" style={{ alignItems: "center", gap: 10, flex: "0 0 auto" }}>
          <Link to="/book" style={ghostBtn}>
            Book a Call
          </Link>
          <Link to="/#get-started" style={solidBtn}>
            Submit Lead Form
          </Link>
        </div>

        <div className="flex lg:hidden" style={{ alignItems: "center", gap: 10 }}>
          <Link to="/book" style={ghostBtn}>
            Book a Call
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              background: "transparent",
              border: `1px solid ${C.borderStrong}`,
              borderRadius: 7,
              color: C.text,
              cursor: "pointer",
              padding: 0,
            }}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="lg:hidden"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "100%",
            borderTop: `1px solid ${C.border}`,
            // Opaque: the bar's backdrop-filter only covers its own box, so a
            // translucent panel here shows the page content through it.
            background: C.bg,
            boxShadow: "0 12px 24px -8px rgba(0,0,0,0.6)",
            padding: "8px 28px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {LINKS.map((l) => (
            <div key={l[1]} style={{ padding: "11px 0", borderBottom: `1px solid ${C.border}` }}>
              {renderLink(l, () => setOpen(false))}
            </div>
          ))}
          <Link to="/#get-started" style={{ ...solidBtn, marginTop: 14, textAlign: "center", padding: "12px 16px" }}>
            Submit Lead Form
          </Link>
        </div>
      )}
    </nav>
  );
}
