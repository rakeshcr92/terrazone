import Index from "./pages/Index";
import Landing from "./pages/Landing";
import Team from "./pages/Team";
import HowItWorks from "./pages/HowItWorks";
import DataPage from "./pages/DataPage";
import Pilot from "./pages/Pilot";
import Book from "./pages/Book";
import Privacy from "./pages/Privacy";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import { ProtectedRoute } from "./components/ProtectedRoute";

/**
 * Landing page and app share one origin, so "/" is public marketing and the
 * authenticated product lives under "/app".
 *
 * NOTE: /pilot and /book could not be recovered from Claude Code's transcripts
 * (it never opened the originals), so both were rewritten from scratch against
 * the landing page's design language. If the Lovable copies turn up, prefer
 * them — see the notes at the top of src/pages/Pilot.tsx and src/pages/Book.tsx.
 */
export const routers = [
  {
    path: "/",
    name: "landing",
    element: <Landing />,
  },
  {
    path: "/how-it-works",
    name: "how-it-works",
    element: <HowItWorks />,
  },
  {
    path: "/data",
    name: "data",
    element: <DataPage />,
  },
  {
    path: "/team",
    name: "team",
    element: <Team />,
  },
  {
    path: "/pilot",
    name: "pilot",
    element: <Pilot />,
  },
  {
    path: "/book",
    name: "book",
    element: <Book />,
  },
  {
    path: "/privacy",
    name: "privacy",
    element: <Privacy />,
  },
  {
    path: "/login",
    name: "login",
    element: <Login />,
  },
  {
    path: "/app",
    name: "app",
    element: (
      <ProtectedRoute>
        <Index />
      </ProtectedRoute>
    ),
  },
  /* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */
  {
    path: "*",
    name: "404",
    element: <NotFound />,
  },
];

declare global {
  interface Window {
    __routers__: typeof routers;
  }
}

window.__routers__ = routers;
