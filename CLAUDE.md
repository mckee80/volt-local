# Volt Local

Marketing site for Volt Local, Sean's local SEO agency for **home services** businesses (sibling to Beacon Local, which serves pelvic floor PT). Agency copy rules from the global CLAUDE.md apply: no em dashes, no banned agency phrases or hype words.

**Read `VOICE.md` before writing any copy.** It holds the positioning, pricing, proof and word rules. Proof comes from Temp Control (`c:\source\tempcontrol-astro`, nameable). Beacon Local (`c:\source\beacon-local`) is the reference for structure and patterns.

Home services is not YMYL. The healthcare content bar doesn't apply, but generic copy is still the thing to avoid: "could this sentence be lifted onto a competitor agency's site?"

## Stack
- Astro 7, Tailwind 4 (via `@tailwindcss/vite`), MDX, sitemap. Static output.
- Hosting: Netlify (`netlify.toml`), Node 24. Not GitHub Pages.
- Business details, pricing, services, nav, and SEO defaults live in `src/config/site.ts`.
- Blog: content layer collection in `src/content.config.ts`, posts go in `src/content/blog/` (`.md`/`.mdx`). Post URLs use `post.id`.
- Internal links use `import.meta.env.BASE_URL` (currently `/`).

## Local build
`npm run build` currently fails on this machine: Windows Application Control blocks native Node binaries (Tailwind oxide, rolldown). Verify builds on staging until that's resolved.

## Tasks
Tracked in `TODO.md` (beacon-workspace dashboard format).
