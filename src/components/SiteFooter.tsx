import { Link } from "react-router-dom";
import { Linkedin } from "lucide-react";
import { C } from "@/config/theme";
import { Wordmark } from "@/components/Wordmark";

/**
 * The one footer for every public page, including the 404.
 *
 * Landing and Pilot each declared their own with different link sets, and Team,
 * Privacy and NotFound had none at all -- so several routes offered no way out
 * except the browser back button.
 */

const LINKEDIN = "https://www.linkedin.com/company/geozane/";

const LINKS: [string, string][] = [
  ["Home", "/"],
  ["How It Works", "/how-it-works"],
  ["Data", "/data"],
  ["Pilot", "/pilot"],
  ["Team", "/team"],
  ["Privacy", "/privacy"],
  // Not in the mockup's footer, but the nav no longer carries it and /login
  // must stay reachable.
  ["Sign in", "/login"],
];

export function SiteFooter() {
  return (
    <footer style={{ borderTop: `1px solid ${C.border}`, padding: "40px 24px", marginTop: "auto" }}>
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <Link to="/" style={{ textDecoration: "none" }} aria-label="Geozane home">
          <Wordmark size={20} />
        </Link>

        <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          {LINKS.map(([label, to]) => (
            <Link
              key={to}
              to={to}
              style={{ color: C.muted, fontSize: 13, textDecoration: "none", transition: "color 0.15s" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = C.text)}
              onMouseLeave={(e) => (e.currentTarget.style.color = C.muted)}
            >
              {label}
            </Link>
          ))}
          <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="Geozane on LinkedIn" style={{ color: C.muted }}>
            <Linkedin size={16} />
          </a>
        </div>

        <div style={{ color: C.dimmer, fontSize: 12 }}>
          © {new Date().getFullYear()} Geozane. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
