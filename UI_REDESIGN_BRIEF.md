# Geozane — Public Marketing UI Redesign Brief

**Hand this entire document to the model generating the new UI.** It contains the
locked design tokens, the exact copy, the technical constraints, and the defects
the redesign must not inherit. Everything below was read out of the repository —
where a claim is a judgement call rather than a fact, it says so.

---

## 0. The ask, in one line

Redesign the **layout** of Geozane's four public marketing pages. **Keep the
existing color palette exactly as specified in §3.** The current pages are
competent but generic — a centered hero over a stack of `auto-fit` card grids,
repeated four times. We want a genuinely different spatial structure, not a
recolor and not a reshuffle of the same centered stack.

---

## 1. Product context

**Geozane** does land feasibility screening for New Jersey. A user drops a pin or
draws a polygon on a parcel; the product pulls public data (USGS groundwater,
USDA SSURGO soil, NOAA/SRTM elevation and slope, FEMA-style flood exposure, and
municipal zoning), scores it, and returns a **GO / NO-GO / CONDITIONAL** verdict
in roughly 60 seconds, with an exportable investment-grade PDF.

**The value proposition to hold onto:** answering "can I build here?" normally
means weeks of consultant reports before you even know if a site deserves real
diligence. Geozane runs the first-pass checks so bad parcels get dropped early
and consultant budget goes only to the ones that clear the bar. It is explicitly
**not** a substitute for stamped engineering.

**Audience:** land developers/builders, real-estate investors and LPs, and
brokers. They are making pursue/pass decisions on parcels, often several a month.
They are not consumers, and they are skeptical of software that claims certainty.
The tone should read as an instrument, not a marketing site: precise, sourced,
unexcited. The current copy achieves this — preserve that register.

**Stage:** pre-revenue, recruiting a first pilot cohort. The two conversion
actions on the whole site are (a) submit the lead form and (b) book a call.

---

## 2. Technical constraints — these are hard requirements

| Constraint | Detail |
| --- | --- |
| Framework | React 19 + TypeScript, Vite 7 |
| Routing | `react-router-dom` v7, routes declared as an array in `src/router.tsx` |
| Styling convention | **Inline `style={{}}` objects.** All four marketing pages are written this way, with a local `const C = {...}` palette object per file. Tailwind is installed and configured but is used only for two utility classes in the nav. shadcn/ui + Radix are installed and used by the signed-in app, not by these pages. |
| Icons | `lucide-react` (already a dependency) |
| Animation | `framer-motion` is a dependency and is available but currently unused on these pages |
| Base path | Production builds deploy to GitHub Pages under `/terrazone/`. The router is mounted with `basename={import.meta.env.BASE_URL}`. **Every internal link must be a react-router `<Link to="...">`, never `<a href="/...">`** — a plain anchor bypasses the basename and breaks in production. |
| Hosting | Static SPA. **There is no server.** No server-side rendering, no API routes, no server-only secrets. |
| Data writes | The lead form writes to Supabase via `submitLead()` in `src/lib/submit-lead.ts` |
| Fonts | See §3 — the intended mono font is *not currently loaded*; fix this rather than perpetuating it |

**You may restructure freely within those constraints.** Introducing a shared
`<SiteNav>` / `<SiteFooter>` / shared tokens module is not just allowed, it is
wanted — see §7. Moving from inline styles to CSS modules or Tailwind is
acceptable *if* applied consistently across all four pages; a half-migration is
worse than what exists now.

---

## 3. Design tokens — KEEP THESE

### Palette (locked — do not change these values)

```
bg            #0C0A07   near-black warm brown, page ground
card          #161310   surface / card fill
cardHover     #1C1915   card fill on hover
border        rgba(255,245,220,0.07)   hairline, default
borderStrong  rgba(255,245,220,0.13)   hairline, emphasized
borderBrand   rgba(240,130,40,0.22)    hairline, brand-tinted

brand         #F08228   burnt orange — primary action, eyebrows, accents
brandHover    #D06010   primary button hover
green         #4ADE80   positive / GO / checkmarks
amber         #FBBF24   caution / CONDITIONAL / secondary panel accent
red           #F87171   error / NO-GO

text          #FAF7F0   warm off-white, primary type
muted         #8A7D6B   warm grey, body copy
dimmer        #4A4035   warm dark grey, captions and de-emphasis
```

This is a **dark-only, warm-neutral palette with a single orange accent.** There
is no light mode and none is wanted. The warmth matters — the greys are brown-
shifted, not blue-shifted, and the off-white is cream rather than pure white.
Do not introduce a second accent hue. Green/amber/red are *semantic status*
colors tied to the GO/CONDITIONAL/NO-GO verdict language; do not use them
decoratively.

You may add tints and shades derived from these values (e.g. `rgba(240,130,40,0.05)`
washes, gradient stops between `brand` and `bg`). You may not add new hues.

### Typography

```
serif   'Georgia', 'Times New Roman', serif      → all headlines and stat numerals
mono    'JetBrains Mono', ui-monospace, monospace → eyebrows, step numbers, tickers
sans    (browser default: ui-sans-serif, system-ui) → body copy
```

The serif-headline / mono-eyebrow / sans-body pairing is the site's strongest
existing signature. **Keep the three-role structure.**

⚠️ **Known defect to fix:** `index.html` preconnects to Google Fonts but never
loads a stylesheet, so **JetBrains Mono is not actually loaded** — every "mono"
element currently renders in the system UI sans, silently. There is also no
custom body sans. Load real webfonts (JetBrains Mono, and a body sans of your
choosing that reads as neutral and technical) or deliberately commit to system
stacks — but do not leave a font named that isn't loaded.

### Geometry, as currently used

- Border radius: `6–8px` buttons and inputs, `12–16px` cards, `20px` pill badges
- Nav height: `56px`, sticky, `rgba(5,7,9,0.8)` + `blur(20px) saturate(180%)`
- Content max-widths: `1280px` nav/footer, `1120px` sections, `620px` prose
- Section padding: `80–120px` vertical, `24px` horizontal
- Signature motif: a 5×5px `brand` square rotated 45° — used as the logo mark and
  as the eyebrow bullet. **Keep this motif**; it is the closest thing to a logo.

---

## 4. The four pages — current structure and full copy

Copy is reproduced verbatim so the redesign does not invent product claims.
**Do not fabricate new statistics, customer names, testimonials, logos, or
capabilities.** If a layout needs a slot the copy can't fill, leave the slot out
or ask.

### 4.1 `/` — Landing (`src/pages/Landing.tsx`, ~1519 lines)

Current order: Nav → Hero → About → HowItWorks → Demo → DataSources → CTA → Footer,
with 1px dividers between sections.

**Hero** — eyebrow `LAND FEASIBILITY SCREENING`; H1 "Know what the land will
allow"; body: *"Drop a pin on a New Jersey parcel and Geozane checks the soil,
groundwater, zoning, flood exposure, and slope for you — then tells you whether
the site is worth pursuing, in about a minute."*; buttons "Request a live demo"
(→ `#get-started`) and "Watch the demo ↗" (→ YouTube). Stat strip: **60s** Time to
verdict · **5** Data layers checked · **NJ** Coverage today.

**About** (`#about`) — "Built for developers, investors, and brokers", followed by
the value-proposition paragraph quoted in §1.

**How it works** (`#how`) — "From parcel to verdict", sub *"Search an address, draw
the boundary, and read the result. The whole pass takes about a minute."* Four
numbered steps: `01 Pick a parcel` (search an address or click the map; drop a pin
or draw a polygon) · `02 Pull live data` (USGS groundwater, USDA soil, NOAA
elevation, municipal zoning, fetched in parallel) · `03 Model the risk` (scores
soil stability, water depth, elevation flood risk, zoning fit) · `04 Get the
verdict` (GO / NO-GO / CONDITIONAL, with an executive summary and the cost of
going further).

**Demo** (`#demo`) — "Try it yourself". An interactive two-phase widget: a
Three.js globe that transitions into a simulated Leaflet map + analysis panel
running a fake 5-phase pipeline to a verdict. Disclaimer: *"Demo uses simulated
data for illustration. The live product connects to real USGS, USDA, elevation,
and zoning APIs."* **This widget is ~600 lines and is the single most distinctive
thing on the site.** Treat it as a component to be re-framed by the new layout,
not rewritten — unless you are explicitly improving it.

**Data sources** (`#data`) — "Where the data comes from", sub *"Every verdict is
traceable back to a public, authoritative source."* Four cards: **USGS**
(groundwater levels, hydrology, water table depth across NJ) · **USDA** (soil
composition, stability scores, bearing capacity from SSURGO) · **NOAA / SRTM**
(elevation, slope, flood exposure, topographic risk modeling) · **Municipal
Zoning** (live zoning records, FAR, setback rules, permitted use, overlays).

**CTA** (`#get-started`) — "Find out if your next site is worth it". Two panels
side by side: left = the lead form (name, work email, company, role select,
message) with an orange left border; right = a Calendly embed with an amber left
border and four bullets (live parcel analysis on a site you pick · full
walkthrough of the 5-phase pipeline · see GO / NO-GO / CONDITIONAL in real time ·
Q&A with the founding team).

A marquee **ticker** component exists (`SITE SCREENING · ACQUISITION INTELLIGENCE
· PURSUE OR REJECT IN 60 SECONDS · …` scrolling in mono green) but is **currently
not rendered anywhere.** Either use it or delete it.

### 4.2 `/pilot` — Pilot Program (`src/pages/Pilot.tsx`)

Newest page; follows the landing conventions. Sections: Hero (badge "Pilot Program
— Cohort One", H1 "Screen your next New Jersey site before you spend a dollar on
it.", stat strip **10** spots / **8** weeks / **$0** / **NJ") → "What you get"
(6 cards) → "Who we're looking for" (a good-fit / not-yet-a-fit column pair) →
"From application to onboarded in a week" (4 steps + a "what we ask in return"
panel) → FAQ (5 expand/collapse items) → Apply form → Footer.

⚠️ The pilot terms in this page's copy — cohort size 10, 8 weeks, free, one
business day reply — are **drafts pending confirmation from the founders.** They
are defined as top-of-file constants. Carry them across as-is; do not present
them as more definite than they are.

### 4.3 `/team` — Team (`src/pages/Team.tsx`)

Header "Built by people who care about land." + *"Six leaders. One mission — make
land feasibility intelligence accessible to every developer in 60 seconds."*
Then six cards, each an initials avatar + role badge + name + one-line
description: **Sravya** (CEO, vision and growth strategy) · **Varshi** (COO,
operations and scaling execution) · **Surya** (CTO, architects the intelligence
platform) · **Samanvaya** (CMO, brand and go-to-market) · **Rakesh** (CDO, curates
and governs the data layers) · **Udaya** (CBO, partnerships and revenue channels).

No photos exist. Do not design a layout that requires headshots unless it
degrades gracefully to initials. **This page has no footer** — it should.

### 4.4 `/privacy` — Privacy Policy (`src/pages/Privacy.tsx`)

A long-form legal document: ten numbered sections (information we collect, how we
use it, who we share with, international transfers, retention, your rights,
security, children, changes, contact) plus a table of ten third-party processors
(Supabase, Google Gemini, Geosetta, USGS, USDA NRCS, Open-Elevation, Nominatim,
CARTO, GitHub Pages, YouTube/LinkedIn/Calendly).

⚠️ It is an unreviewed draft containing `[[BRACKETED PLACEHOLDER]]` values
(effective date, legal entity, privacy contact, jurisdiction) that must survive
the redesign visibly — do not style them into invisibility or silently fill them
in. It needs **readability work**, not visual ambition: measure, hierarchy,
scannability, a jump-to-section affordance. This is the one page where a
different treatment from the other three is correct. It currently has neither the
shared nav nor a footer.

---

## 5. What must keep working

- **Routes**: `/`, `/pilot`, `/team`, `/privacy`, `/login`, `/app` (auth-gated),
  `*` → 404. Register any new route in `src/router.tsx` **above** the `*` entry.
- **`/book` is linked from every nav but does not exist** — it currently 404s.
  Either build it or point those links at the on-page booking panel.
- **Anchor IDs** `#about`, `#how`, `#demo`, `#data`, `#get-started`, `#apply` are
  linked from navs across pages. Keep them or update every link that uses them.
- **`submitLead({ data, source })`** from `src/lib/submit-lead.ts` is the only way
  a form may submit. Fields are `name` (required), `email` (required), `company`,
  `role`, `message`. It tags rows with a `source` string — landing uses
  `"website-cta"`, pilot uses `"pilot-application"`. Preserve both the success
  state and the error state (the error message directs users to email instead).
- **`SITE` config** (`src/config/site.ts`) supplies `calendly` (currently an
  empty string, which should hide the embed — verify your layout handles that)
  and `contactEmail` (`hello@geozane.com`).
- External links: YouTube demo `https://www.youtube.com/watch?v=zlquYUPCopI`,
  LinkedIn `https://www.linkedin.com/company/geozane/`.

---

## 6. Defects in the current UI — verified, and in scope to fix

Each of these was confirmed by inspecting the running app, not inferred.

1. **The mobile nav does not collapse.** All three navs set an inline
   `style={{display:"flex"}}` on a `className="hidden md:flex"` element. Inline
   styles beat class rules, so the desktop link row renders at every width — at a
   611px viewport the link cluster measures 507px and crowds the bar off-screen.
   *(Already fixed on `/pilot`; still broken on `/` and `/team`.)* **The new design
   needs a real mobile nav** — a menu, a drawer, or a deliberate reduction.
2. **Three CSS classes are referenced but never defined anywhere:**
   `gz-fade-up` (intended entrance animation — computed `animation-name: none`,
   so it does nothing), `gz-desktop-only`, and `gz-mobile-only`. Consequence: on
   mobile the **heavy Three.js globe demo and its "best experienced on desktop"
   fallback both render simultaneously.** Verified at mobile width: both elements
   visible, 327×605 and 327×305.
3. **JetBrains Mono is never loaded** (§3) — all "mono" type is silently system sans.
4. **The palette is copy-pasted four times.** Four separate `const C` objects that
   have already drifted (`Landing` has `red`/`borderGreen`, `Team` does not).
   Extract one shared tokens module.
5. **Nav and Footer are duplicated**, not shared: Nav exists three times (Landing,
   Team, Pilot) and inline in Privacy; Footer exists twice (Landing, Pilot) and is
   **missing from Team and Privacy** entirely.
6. **The logo link is a plain `<a href="/">` on Team and Pilot** but a `<Link>` on
   Landing. Under the `/terrazone/` production base path the plain anchors leave
   the app. Same problem for every `<a href="/#about">`-style nav link.
7. **`index.html` still carries the scaffold's metadata** — `<title>Enter</title>`,
   description "Enter Generated Project", author "Enter", and Open Graph tags
   pointing at an unrelated Supabase-hosted image. Every social share and every
   search result is currently branded as someone else's template. Fix the title,
   description, canonical OG/Twitter tags, and favicon.
8. **`index.css` has two `@import` statements after other rules** (MapLibre and
   mapbox-gl-draw CSS), which PostCSS rejects with a warning — **those two
   stylesheets are being dropped from the build.** Map controls render unstyled.
   Move both imports to the top of the file.
9. **No entrance motion, no scroll behavior, no focus-visible styles.** Framer
   Motion is installed and unused. Keyboard focus rings are removed on inputs
   (`outline: none`) with only a border-color change on focus — that is an
   accessibility regression that the redesign should correct.

---

## 7. Direction for the new layout

**Keep:** the palette, the serif/mono/sans role split, the rotated-square motif,
the sourced-and-precise copy register, and the interactive demo as a centerpiece.

**Change:** the spatial logic. Every section on every page currently follows the
same recipe — *left-aligned or centered eyebrow, headline, sub, then a
`repeat(auto-fit, minmax(240–300px, 1fr))` card grid*. Four pages, one rhythm.
The result is even and forgettable.

Some directions worth exploring (pick one and commit — do not mix):

- **Editorial / instrument-panel.** Asymmetric two-column with a sticky left rail
  carrying the section index; content set on a strong baseline grid; data
  presented in tables and rules rather than cards. Plays to the "precise
  instrument" positioning and to Georgia's editorial feel.
- **Map-as-substrate.** The parcel/geospatial subject is literal and unused as
  visual structure. Let a map, a parcel boundary, or a contour field be the page
  ground, with content in floating panels that read like the product's own UI.
  Highest risk, highest payoff — it must not slow the page down.
- **Sequential / narrative scroll.** The product is a pipeline (pick → pull →
  model → verdict). Structure the page as that pipeline, one full step at a time,
  with pinned visuals and progressive disclosure instead of a card grid.

**Non-negotiables for whichever direction:**

- Mobile-first correctness. Every layout must work at 375px, and the mobile nav
  must actually collapse. No horizontal overflow at any width.
- Keyboard accessible: visible focus states, real `<button>`/`<a>` semantics,
  labelled form fields, and the FAQ accordion operable without a mouse.
- Text contrast: `muted` `#8A7D6B` on `bg` `#0C0A07` passes AA for body sizes;
  `dimmer` `#4A4035` does **not** and is only safe for decorative text. Do not
  set meaningful copy in `dimmer`.
- The lead form and the booking action must remain reachable from every page
  without hunting — they are the only two conversions on the site.
- Do not invent proof. No fake logos, testimonials, counts, or case studies.
- Performance: the Three.js globe is already the heaviest thing on the page.
  Do not add a second WebGL scene, and lazy-load whatever you can.

---

## 8. Deliverable

Produce the four page components in the repository's existing shape
(`src/pages/{Landing,Pilot,Team,Privacy}.tsx`), plus:

- a shared tokens module (the palette + type stack, one source of truth),
- shared `<SiteNav>` and `<SiteFooter>` components used by **all four** pages,
- an updated `index.html` with correct Geozane metadata and real font loading.

**Acceptance:** `npx tsc --noEmit -p tsconfig.app.json` and `npx eslint src`
report no *new* errors (the repo has pre-existing type errors in `MapView.tsx`,
`ReportGenerator.tsx`, `LegalGhost3D.tsx`, `LocationSearch.tsx` and `App.tsx` —
leave those alone); every route renders; no horizontal overflow at 375px; the
lead form still writes through `submitLead`.

If any instruction here conflicts with something you find in the code, the code
is the authority on *how things work* and this document is the authority on
*what to build*. Flag the conflict rather than guessing.
