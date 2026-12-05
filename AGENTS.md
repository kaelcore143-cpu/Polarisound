# AGENTS.md

## Repo snapshot

Single-page static marketing site for "Polarisound" (nanoceramic window tint / security film for cars & homes in Medellín, Colombia). Spanish-language content (`lang="es"`).

- `index.html` — markup + `<head>` only (meta, fonts, Schema.org JSON-LD). No inline CSS or JS.
- `css/styles.css` — all custom CSS (previously the inline `<style>` block).
- `js/main.js` — all JS: mobile menu, lightbox, scroll-reveal. Classic script, not a module: inline `onclick` attributes in the HTML call its global functions.
- `js/tailwind.config.js` — Tailwind Play CDN config; must stay a plain synchronous `<script>` immediately after `cdn.tailwindcss.com` (no `defer`/`async`), or custom colors/fonts (`bg-noir`, `text-gold`, `font-display`...) stop generating.
- `imagenes/` — 13 local WhatsApp screenshot assets referenced by URL-encoded filename (e.g. `imagenes/WhatsApp%20Image%202026-11-12%20at%208.47.05%20PM%20(2).jpeg`).

## Tooling / commands

- **No build step, no framework, no package manager, no tests, no lint, no typecheck, no CI.** Do not look for scripts or manifests — none exist.
- To preview: open `index.html` directly, or serve statically (e.g. `npx serve`, `python -m http.server`).

## Stack quirks

- Tailwind via CDN (`https://cdn.tailwindcss.com`) with runtime config in `js/tailwind.config.js` (custom palette: `noir`, `carbon`, `graphite`, `gold`, `gold-light`, `cream`; fonts `Montserrat` for display + `Inter` for body).
- Brand aesthetic (from owner's reference flyer): black + gold, heavy italic uppercase headings, gold gradient buttons; accents are subtle (soft gold glow `.soft-glow`, thin `.gold-hairline` divider) — no thick decorative ribbons.
- Custom CSS in `css/styles.css`: `glass`, `gold-gradient`, `hero-overlay`, `whatsapp-float`, `section-divider`, `scroll-reveal` (+ `is-visible`), `btn-gold` (gold gradient button), `num` (upright Montserrat 900 for prices/phone), `icon-ring` (gold circle outline icon), `frame` (gold 1px card border), `soft-glow` (subtle radial gold glow), `gold-hairline` (56px thin divider line).
- `h1.font-display, h2.font-display` get `900 italic uppercase` from a CSS rule — do not re-add those utilities per heading.
- All JS lives in `js/main.js`: mobile menu toggle, lightbox open/close, scroll-reveal via `IntersectionObserver` with stagger delay `(index % 3) * 150ms`. Reveal elements start at `opacity: 0` — screenshots need `is-visible` forced or real scrolling.
- WhatsApp CTAs point to `https://wa.me/573145511685` with prefilled quote text (`?text=...`).

## Responsive / mobile-first

- The site was made mobile-first **without touching desktop**: every adjustment is a `sm:`/`md:`/`lg:` variant or a `max-width` media query, so anything ≥640px renders exactly as before. When editing, never change base (unprefixed) values that already look right on desktop — add a prefixed variant instead.
- Typical patterns in `index.html`: sections `py-16 sm:py-24 lg:py-32`, cards `p-6 sm:p-8 lg:p-10`, section headers `mb-10 sm:mb-16`, eyebrows `tracking-[0.15em] sm:tracking-[0.3em]`, `h2` `text-2xl sm:text-3xl lg:text-*`, hero `px-5 sm:px-8` + full-width CTAs on mobile, hero text capped `max-w-[17ch]`/`max-w-[34ch]` on mobile.
- Mobile-only CSS at the end of `css/styles.css`: `.hero-section` (`min-height: 100svh` so the hero doesn't jump with the mobile URL bar), `.hero-split`/`.hero-split-line` (shifts the diagonal photo split right below 640px — the line keeps its 2px `calc(...)` offset, don't remove it or the gold band covers the photo), gallery captions always visible below 768px (no hover on touch), lighter `scroll-reveal` translate on mobile.
- Verified at 375–390px: no horizontal overflow, hamburger menu works, gallery lazy-loads. To re-check mobile, temporarily open an HTML file with an `<iframe src="index.html" style="width:390px;height:844px">` (media queries follow the iframe viewport) and delete it afterwards.

## Conventions / gotchas

- Sections use anchor ids: `servicios`, `beneficios`, `galeria`, `precios`, `contacto` (plus navbar/footer links).
- Remote images from Unsplash are also used (hero background, contact overlay); local gallery images are in `imagenes/`.
- SEO/social meta and Schema.org JSON-LD (AutomotiveBusiness) are inline in `<head>`.
- Keep new content in Spanish, in the existing style/structure; don't introduce external asset paths that break the URL-encoded local filenames.

## Sources worth reading first

- `index.html` for structure/SEO, `css/styles.css` for all styling, `js/main.js` for all behavior.
