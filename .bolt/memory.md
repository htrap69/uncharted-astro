# Project memory

## Product intent & audience

- Vedic astrology app ("Convergence") built with Vite + React (JSX), Tailwind, lucide-react, `@/` alias per `.bolt/prompt`.
- Features: birth-data onboarding, sidereal chart computation (Lahiri ayanamsa), 16 divisional (varga) charts, Vimshottari dasha, BNN progression system, knowledge base, freemium monetization (Free / Credit Pack / Pro upgrade drawer).
- Audience: astrology practitioners; demo chart available for one-click exploration without signup.

## Brand personality & voice

- Insight-led, citation-backed tone: interpretations surface "Show the Rule" expanders with sources.
- Premium but approachable; monetization framed as timing/insight gating, not hard paywalls.

## Visual design & UX direction

- Custom dark theme using Tailwind theme extension: `obsidian` color scale (e.g. `bg-obsidian-900`) — configured via Tailwind theme config, verified present in compiled CSS.
- App shell: sidebar navigation on desktop, bottom navigation on mobile.
- Dashboard: summary tiles, progress meters (Career/Wealth/Relationships), layered insight cards, shimmer-highlighted "Timing Window" card opening the pricing drawer.
- Parashari view: 16 varga pill selector, side-by-side chart compare, birth-time-sensitivity badges, dignity matrix (Exalted/Own/Debilitated/Vargottama/Neech Bhanga), MD→AD dasha accordion.
- BNN view: four trine groups, clickable planets that dim non-linked cards, color-coded relationship badges, retrograde/exchange flags, age 1–80 progression slider.
- Knowledge base: searchable rule cards with citations, mock Ask box that consumes credits and opens upgrade drawer at zero.
- Onboarding: birth data form, 40-city autocomplete, focus/track selectors, milestone input; data saved locally on device.

## Decisions, constraints & rationale

- Astronomy/astrology computed in-house via approximations (no ephemeris package): planetary positions, ascendant from birth time/place, all varga rules, Vimshottari dasha truncated by Moon's nakshatra degree, BNN progression (Jupiter 1 yr/sign, Saturn 2.5 yr/sign). Verified against demo chart: Leo ascendant, Moon in Krittika pada 1 truncating Sun Mahadasha.
- Accepted trade-off: positions may differ slightly from professional software; swapping in a full ephemeris is the path to publication-grade accuracy.
- Checkout/payments are demo-only (no real payment processing).
- User profile data stored locally on device; keep auth/local-storage references but never store secrets in memory.
- Fixed prior issues: `bg-obsidian-900` dev-overlay error was a stale-cache race (config written mid-startup), not a real config problem; restored an accidentally removed polygon map layer; typed mapped houses properly; moved a React hook out of JSX after an early return to satisfy rules-of-hooks.

## Open questions & assumptions

- Whether to replace in-house astronomy approximations with a full ephemeris library for accuracy.
- Whether onboarding auth should move beyond device-local storage later.
- Real payment integration is assumed out of scope for now (demo checkout only).