# Volt Local TODO

## Infrastructure
- [x] Set up staging site on Netlify (noindex via X-Robots-Tag header) [high] @bl
- [ ] Remove X-Robots-Tag noindex header from netlify.toml at launch [high] @bl
- [ ] Verify Astro 7 / Tailwind 4.3 upgrade builds and renders on staging [high] @bl [blocker: no local build, Windows Application Control blocks native binaries]
- [ ] Fix local builds: allow Tailwind oxide and rolldown native binaries, or turn off Smart App Control [med] @bl
- [ ] Add og-image.jpg (referenced in site.ts, missing from public/images) [med] @bl
- [ ] Review npm audit warnings (5 moderate, via @astrojs/mdx) [low] @bl

## Content
- [ ] Rewrite site copy for home services vertical, following VOICE.md [high] @bl
- [ ] Update site.ts tagline, descriptions, SEO keywords for home services [high] @bl
- [x] Update pricing to $1,000/month, no setup fee [high] @bl
- [x] Rewrite homepage and services page for home services, following VOICE.md [high] @bl
- [x] Rewrite About page [high] @bl
- [x] Rewrite contact page @bl
- [ ] Rewrite blog index, 404 and blog CTA copy for home services [med] @bl
- [x] Temp Control case study page (the work so far) [high] @bl
- [ ] Add Temp Control call and ranking results to the case study once there's data and they OK it [med] @both
- [x] Temp Control page breakdown: AC repair page, old vs new (/results/temp-control/ac-repair/) [high] @bl
- [x] Embed booking calendar on /book/, like Beacon [high] @bl
- [ ] Set up a Volt Local appointment schedule and swap it into site.ts (using Beacon's for now) [med] @bl
- [ ] "The math I priced around": what one job is worth vs. $1,000/mo, with real ticket numbers [med] @bl
- [ ] Free site analysis offer as a second CTA [med] @bl
- [ ] Replace card-grid layouts with an editorial layout like Beacon's Dec 2026 redesign [med] @bl
