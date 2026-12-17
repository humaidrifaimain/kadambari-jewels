<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Kadambari storefront

- App Router routes live in `src/app`; shared storefront UI in `src/components`, and the static catalogue in `src/data`.
- Approved visual QA covers the home, Connoisseur’s Collection, and Athena’s Medallion Necklace at mobile and desktop widths. Keep the dark palette, copper script, editorial hero art, and curved image bands.
- Checkout and mailing-list/contact actions prepare an email draft, not a payment, reservation, or mailing-list submission. Do not claim success without a connected provider response. Confirm catalogue imagery and concierge contact details before publishing.
- The homepage bust is the existing portrait, framed with a desktop silhouette mask on the title only, so the portrait is rendered once without a seam. The Connoisseur’s hero is editorial illustration, not SKU imagery; its image is `public/images/connoisseur-pedestal-hero.jpg`. Keep original product photography in detail galleries.
- About and Sold Archive have their own editorial hero assets. The home showcases move persistent photo nodes; product links pair the catalogue image with its detail photo using a named React ViewTransition. Do not substitute generated imagery for sellable pieces.

- Scroll reveals are shared in the root layout. Use direct sections or `data-scroll-reveal` for individual groups and respect reduced motion.
