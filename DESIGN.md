# EliteStay Hospitality — Design Brief

## Purpose
Premium hotel booking platform for 3 luxury hotels in Nagpur. Corporate travel, banquets, and hospitality services.

## Visual Direction
Sophisticated warm hospitality luxury: deep navy + warm gold accents + cream/ivory backgrounds. Editorial photography-forward. Corporate elegance with approachable warmth.

## Tone
Trustworthy, professional, welcoming, premium. Heritage of hospitality excellence.

## Color Palette

| Token | OKLCH | Usage |
|-------|-------|-------|
| Primary | 0.25 0.04 310 | Deep navy: header, footer, text |
| Accent | 0.65 0.22 70 | Warm gold: buttons, highlights, CTAs |
| Background | 0.96 0.02 70 | Cream/ivory: main content |
| Secondary | 0.82 0.03 70 | Taupe neutral: subtle contrast |
| Muted | 0.88 0.02 70 | Light taupe: input backgrounds |

## Typography
- Display: Fraunces (serif, 700 weight for brand headers)
- Body: GeneralSans (sans-serif, 400–600 for copy and UI)
- Mono: GeistMono (monospace for data/performance display)

## Elevation & Depth
- `.shadow-hotel`: 0 4px 12px for card elevation
- `.shadow-elevated`: 0 8px 24px for modal/popover depth
- Subtle border: `border-border` (cream with neutral tone)

## Structural Zones

| Zone | Background | Border | Purpose |
|------|------------|--------|----------|
| Header | Primary (navy) | None | Navigation, logo, auth |
| Hero | Image overlay | None | Hotel photography, luxury hero |
| Content Grid | Background (cream) | None | Hotel cards, room listings |
| Card | Card (off-white) | Border (taupe) | Room type, booking info |
| CTA Buttons | Accent (gold) | None | "Book Now", primary actions |
| Footer | Secondary (taupe) | Border-top (cream) | Links, contact, copyright |

## Component Patterns
- Hotel hero cards: large image, hotel name (Fraunces), room count, gold CTA
- Room type cards: image thumbnail, bed type, occupancy, price, gold "Select" button
- Booking form: clean inputs on cream, gold submit CTA
- Navigation: navy header bar with cream text, gold accent underline on active link
- Badges: muted background, primary text (e.g., "AC", "WiFi", "Pool")

## Motion
- Button hover: scale 1.02, accent brightness +10%
- Card hover: shadow-elevated, subtle lift
- Page transitions: fade 0.2s ease-out
- CTA ripple on click (gold accent, subtle)

## Constraints
- Photography-centric: 16:9 aspect for hotel hero images, 4:3 for room thumbnails
- Max 5 rooms per hotel in grid view
- Accessible contrast: AA+ across all text/background pairs
- Mobile-first responsive: `sm:` 640px, `md:` 768px, `lg:` 1024px breakpoints
- No gradients on text; gold accents sparingly on interactive elements only

## Signature Detail
Gold accent line beneath header navigation: symbol of luxury welcome, hospitality warmth. Warm gold (#D4AF37 equivalent in OKLCH) paired with deep navy creates distinctive premium hotel brand presence.
