# Mobile Sitemap Canvas

Standalone prototype for exploring the BAM mobile app IA as draggable sitemap cards.

## Open It

Open `index.html` directly in your browser. No build step or local server is required for this first pass.

## What It Includes

- A large scrollable board seeded from `docs/ia/bam-mobile-app-ia.md`
- Draggable HTML cards for sitemap nodes
- SVG connectors that update live while dragging
- Compact content summaries inside each card

## Current Scope

- Uses the merged `Profile & Settings 4.0` structure from the current IA
- Keeps card positions in memory only
- Is intentionally framework-free for fast iteration

## Next Ideas

- Add localStorage persistence for card positions
- Add collapse / expand controls by branch
- Add filtering by IA section or phase
