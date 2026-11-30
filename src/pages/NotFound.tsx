import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { C } from "@/config/theme";

/**
 * The 404 previously rendered a bare light-grey page with a single "Return to
 * Home" link and no site chrome, so any bad link -- including the nav's own
 * "Book a Call" before /book existed -- left users with no way to reach the
 * rest of the site. It now carries the shared nav and footer.
 */
const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Page not found — Geozane";
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteNav />

      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "96px 24px",
        }}
      >
        <div style={{ fontFamily: C.mono, fontSize: 11, color: C.brand, letterSpacing: "0.18em" }}>ERROR 404</div>

        <h1
          style={{
            marginTop: 16,
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 700,
            fontFamily: C.serif,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
          }}
        >
          That page isn't here
        </h1>

        <p style={{ marginTop: 16, fontSize: 17, color: C.muted, maxWidth: 460, lineHeight: 1.65 }}>
          We couldn't find{" "}
          <span style={{ fontFamily: C.mono, fontSize: 15, color: C.text }}>{location.pathname}</span>. It may have
          moved, or the link may be out of date.
        </p>

        <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            to="/"
            style={{
              background: C.brand,
              color: C.bg,
              fontWeight: 700,
              fontSize: 15,
              padding: "13px 28px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            Back to home
          </Link>
          <Link
            to="/book"
            style={{
              background: "transparent",
              border: `1px solid ${C.borderStrong}`,
              color: C.text,
              fontWeight: 600,
              fontSize: 15,
              padding: "13px 28px",
              borderRadius: 8,
              textDecoration: "none",
            }}
          >
            Book a call
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
};

export default NotFound;
