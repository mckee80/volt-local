# Volt Local TODO

## Infrastructure
- [x] Set up staging site on Netlify (noindex via X-Robots-Tag header) [high] @bl
- [ ] Remove X-Robots-Tag noindex header from netlify.toml at launch [high] @bl
- [ ] Verify Astro 7 / Tailwind 4.3 upgrade builds and renders on staging [high] @bl [blocker: no local build, Windows Application Control blocks native binaries]
- [ ] Fix local builds: allow Tailwind oxide and rolldown native binaries, or turn off Smart App Control [med] @bl
- [ ] Add og-image.jpg (referenced in site.ts, missing from public/images) [med] @bl
- [ ] Review npm audit warnings (5 moderate, via @astrojs/mdx) [low] @bl

## Content
- [ ] Rewrite site copy for home services vertical [high] @bl
- [ ] Update site.ts tagline, descriptions, SEO keywords for home services [high] @bl
