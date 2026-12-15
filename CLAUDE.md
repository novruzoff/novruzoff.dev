# novruzoff.dev

Personal portfolio for Murad Novruzov. CS student at McGill (expected May 2027), Founding Developer at True Competency, based in Montreal.

> **Redesign (branch `redesign`).** Panel-layout homepage, Geist Mono (Geist Sans for reading text on /projects and /resume), normal-case copy with a lowercase header bar, footer and homepage panels, two muted blues. Everything below describes the new system and is binding. The old hero, Lenis, scroll reveals and the Cormorant font are deleted; don't bring any of them back or "fix" new code toward the old rules.

## Stack

- Astro 6.x (static site generation). View Transitions planned, not wired yet (no `<ClientRouter />`).
- URLs have no trailing slash. `astro.config.mjs` sets `build: { format: 'file' }` (so `src/pages/penknife/privacy.astro` builds `dist/penknife/privacy.html`, and `penknife/index.astro` builds `dist/penknife.html`) and `trailingSlash: 'never'`. `vercel.json` sets `cleanUrls: true` (serves `/penknife/privacy` from that `.html` file with a 200, and 308s `*.html` to the clean URL) and `trailingSlash: false` (308s `/penknife/` to `/penknife`). These URLs are in App Store Connect, so don't change the scheme. Two side effects:
  - With `format: 'file'`, `Astro.url.pathname` is `/index.html` or `/penknife/privacy.html`. `Layout.astro` strips `(/index)?.html` before building the canonical and `og:url`, and `Header.astro` does the same before setting `aria-current`. Use that `pathname`, not `Astro.url.pathname`, for anything URL-shaped.
  - `@astrojs/sitemap` writes the root as `https://novruzoff.dev` (no slash) under either option; `serialize` can't change it. It's the same URL as the canonical `https://novruzoff.dev/`.
  - `astro preview` 404s the slash forms (it doesn't read `vercel.json`); only a Vercel deploy shows the 308s.
- TypeScript strict mode; `pnpm check` runs `astro check` (`@astrojs/check` needs TypeScript 5–6, so it's pinned to `^6` — TS 7 isn't supported yet)
- Tailwind CSS v4 (via Vite plugin)
- React and MDX: **not installed** (removed as unused). Add `@astrojs/react` if an interactive island is ever needed, `@astrojs/mdx` when case studies or writing land.
- GSAP: **removed** (never used). All motion is vanilla (WAAPI, IntersectionObserver, CSS).
- No smooth-scroll library (Lenis was removed with the old home page): native scrolling everywhere.
- Deployed on Vercel
- **Version** (`package.json`): the major number is the design generation. 1.x was the first site (May–Nov 2026: animated amber hero, sentence case); **2.0.0** is the panel redesign (Geist Mono, lowercase, two muted blues). Bump the minor for new pages, sections or features, the patch for fixes and copy changes, and the major only for the next redesign.
- Domain: novruzoff.dev

## Design direction

The homepage is a full-viewport row of vertical, full-height panels side by side: photos, one looping abstract video, and two text panels (a greeting, a one-line identity statement), under a minimal header and over a social footer. It's the vibe page: no metrics, no experience timeline, no project list. The substance lives on sub-pages: `/projects`, `/resume`, `/contact`. The structural reference is jonahseguin.com — study the pattern, don't clone it. Our own type (Geist Mono), color (Barça blue on near-black) and media are what make it ours.

Everything is monospace (see Typography), except the reading text on /projects and /resume, which is Geist Sans. Copy is normally cased, except the header bar, the footer links and the homepage's two text panels, which are lowercase (see Case). Dark-only.

**Retired: the "creative-developer, motion is a feature" direction.** The name-morph hero entrance, the cursor glow, the dot-grid mesh, Lenis smooth scroll and the scroll choreography (reveals, progress hairline, drawing section rules) belonged to the old home page and were deleted with it. Don't add them back or build new work on them. Motion in the new design is small and specific: a short load-in of the panels, the video loop, and hover states (see Motion system).

### Color system

Dark-only. Near-black, not pure black. **Exactly two blues**, one muted hue; nothing else is colored.

```
--bg-page:       #0f0f10
--bg-elevated:   #161618
--bg-hover:      #1c1c1e

--border-subtle: rgba(255, 255, 255, 0.06)
--border:        rgba(255, 255, 255, 0.10)
--border-strong: rgba(255, 255, 255, 0.15)

--text-primary:   rgba(255, 255, 255, 0.95)
--text-secondary: rgba(255, 255, 255, 0.55)
--text-tertiary:  rgba(255, 255, 255, 0.48)

--panel-dark:     #0B141E                     /* very dark navy */
--panel-muted:    #6A8BAF                     /* muted mid blue */
--accent:         var(--panel-muted)          /* links, accent text, focus rings */
--accent-bg:      rgba(106, 139, 175, 0.20)   /* selection background */
--accent-border:  rgba(106, 139, 175, 0.35)   /* link underlines */
```

**Two blues, one hue.** `--panel-dark` (`#0B141E`, HSL 211.6° / 46% / 8%) and `--panel-muted` (`#6A8BAF`, 211.3° / 30% / 55%) are the site's only colors besides the neutrals. Both are muted: no saturated fills anywhere. (They replaced an earlier saturated Barça blue and a separate brighter link blue; don't reintroduce either, or add a third blue.)

- **As a pair** (the homepage text panels, the Apple touch icon, the social cards' name panels): one is the other's text. **5.23:1 either way** (AA is 4.5:1). The greeting is `--panel-muted` on `--panel-dark`; the statement and the cards' name panels are `--panel-dark` on `--panel-muted`. `--panel-dark` is only 1.03:1 against `--bg-page`, so a `--panel-dark` panel relies on its 0.5px `--border-subtle` frame to read as a panel; keep the frame. `--panel-dark` is never a text color on the page itself.
- **As the accent** (`--accent` is `--panel-muted` under its job name): links, accent text, **all header and footer text** (the name, the nav links, the footer links), the current-page underline, the current-role dot, focus rings, the metric values on /projects. Measured: **5.41:1 on `--bg-page`, 5.10:1 on `--bg-elevated`** (metric tiles), 4.80:1 on `--bg-hover` (unused today), and on the header's translucent backdrop (94% `--bg-page` over whatever scrolls beneath) 5.41:1 over the page and **4.73:1 worst case**, over a pure-white region (a photo highlight, the App Store badge); at the old 72% it was 2.20:1, and 3.68:1 over the light statement panel. The footer is solid `--bg-page`: 5.41:1. Focus rings need 3:1 and get 5.41:1 / 5.10:1.
- **There's no lighter link blue.** Hovering an accent-colored link goes to `--text-primary`; hovering a neutral link (the Penknife page links, the header) goes to `--accent` or `--text-primary`. A link inside a line of text needs its `--accent-border` underline: `--accent` is only 1.15:1 against the surrounding `--text-secondary` grey (WCAG 1.4.1).
- **Selected text** is `--text-primary` on `--accent-bg` (13.55:1). `--accent` on `--accent-bg` would be 4.21:1, so don't use it there.
- Any new use of either blue as text must be measured against its real background and clear 4.5:1; if it doesn't, change the background or use a neutral, not a new blue.

The alpha tokens are `--panel-muted` at fixed opacities, written as rgba, not `color-mix()`: the minifier emits a full-opacity fallback for a `color-mix()` it can't resolve, which would turn a 20% tint into a solid block. Focus rings use `--accent` (5.41:1 on the page, over the 3:1 a focus indicator needs).

The background steps (page → elevated → hover) each add ~6-7 per channel and keep the same faint cool bias as `#0f0f10`. `theme-color` uses `#0f0f10` too.

`--text-tertiary` is the contrast floor for any text: 4.98:1 on `--bg-page` as shipped (the minifier rounds 0.48 to alpha 122/255) and 4.93:1 on `--bg-elevated`. Don't lower it — 0.35 failed at 3.19:1.

**Tailwind: preflight and tokens only, no utilities.** No markup uses a Tailwind utility class (checked against every class in the built pages), so `global.css` imports it with automatic scanning off: `@import "tailwindcss" source(none);`. With scanning on, Tailwind turned words in comments, prose and CSS property names into utilities nothing used (17 of them, ~6 KB raw, including `.lowercase`/`.uppercase` from this file). Tailwind still provides the preflight reset and the `@theme` wiring below. If utilities are ever wanted, register the source folders explicitly (`@source "../components"; @source "../pages";`) and keep prose-heavy sources (`src/data`, the Penknife pages, this file) out.

Wire as CSS custom properties in `global.css`, exposed to Tailwind v4 via `@theme`. Single source of truth, no duplication: color values live only in `:root`; an `@theme inline` block maps Tailwind names onto them (`--color-text-primary: var(--text-primary)`). The font stack is defined once in `@theme` as `--font-mono`; `--font-*: initial` removes Tailwind's default sans and serif stacks and `--default-font-family` points preflight at the mono stack. Components style themselves with class names and scoped `<style>` blocks using the tokens (`color: var(--text-secondary)`), not utilities and not inline `style="color: …"`. The `@theme inline` color mapping only matters if utilities are turned back on; it emits nothing today.

### Case (HARD RULE)

**Normal case everywhere, except three lowercase places.** The site started all-lowercase (Nov 2026); since Dec 2026 lowercase is kept only where it's part of the look.

- **Lowercase only:**
  1. **The site header bar:** the `novruzoff` name and the nav links (`/projects`, `/resume`, `/contact`, and the Penknife pages' `/penknife`, `/privacy`, `/support`).
  2. **The footer links:** `email` `github` `linkedin` `instagram` `x`. They read as handles, so even the brand names are lowercase there.
  3. **The homepage greeting and statement panels**, exactly as Murad wrote them: "hi." / "I'm Murad (@novruzoff)," / "a software engineer in canada." and "i build apps, websites, and other software." ("I'm Murad" is capitalized inside the greeting; leave the rest as is.)
  The social cards mirror these: their header row and the homepage card's two panels stay lowercase.
- **Everything else is normal case:** page titles (`h1`: "Projects", "Resume", "Contact", "Penknife", "Privacy policy", "Support"), section labels ("Experience", "Skills", "Tools"), sub-labels ("Languages", "Frameworks & testing"), link labels ("Live ↗", "Repo ↗", "App Store ↗", "View the True Competency project →", "Download PDF ↓"), buttons, names ("Murad Novruzov", "True Competency", "McGill University", "SSMU websites"), job titles ("Founding Developer"), descriptions and bullets (sentence case), metric labels and values ("Uptime", "Five-figure"), type labels ("Web platform", "iOS app"), dates ("Sep 2025 — present", "Expected May 2027"; "present" stays lowercase mid-label), locations ("Montreal, Canada"), placeholders ("Screenshot coming soon"), card bylines ("Murad Novruzov · Software engineer"). Titles are title case, labels and sentences are sentence case.
- **Acronyms and brand casing as written:** APSC, RLS, JWT, SEO, LCP, SSMU, ARB, SCS, RBAC, MCQ, IVUS, OCT, CSS, PDF, JSON, BSc; McGill, iOS, iPhone, iCal, GitHub, LinkedIn, WordPress, Lighthouse, PageSpeed, App Store, Next.js, TypeScript, PostgreSQL, Swift, SwiftUI, App Intents, JavaFX, CodeJam, and every name in a stack or skills list exactly as the vendor writes it (including lowercase ones: "pytest"). Handles, email addresses, domains and URLs stay as typed ("a.k.a. novruzoff", "murad@novruzoff.dev", "truecompetency.com", "github.com/novruzoff").
- **Accessible names and alt text follow the visible casing**: "True Competency: Live", "Pause background video", "Photo A" (the homepage's missing-media placeholder). JSON-LD is normally cased too.
- Write the case in the markup and data; never produce it with `text-transform` (the source is what's read aloud, copied and indexed).

Page `<title>`s and meta descriptions are normally cased on purpose: they're search and social snippets, not page copy ("Projects — Murad Novruzov").

`text-transform: uppercase` is still not allowed on body content.

### No decorative marks

- No logo marks, monograms, or graphic brand elements in the header.
- No decorative dots, chevrons, or shapes next to the name.
- The handle `novruzoff`, in Geist Mono 600, is the header's name element.
- Typographic punctuation is fine and is part of the system: the `/` before header links, drawn in CSS with empty alt text (`content: "/" / ""`) so it's never announced. Footer links are plain words separated by space: no brackets, no separators.
- Typography is the brand.

### Typography

**Geist Mono (OFL), weights 400 and 600, for everything but one block.** No serif, no other web fonts. (Cormorant Italic, the old hero's serif, is deleted.) **The one exception is Geist Sans, for reading text on /projects and /resume:** the /projects description, bullets and metric labels (`ProjectPanel.astro`), and the /resume about paragraph and role bullets (see Geist Sans below). Titles, labels, metadata, stack, links and metric values stay mono on both pages.

```
--font-mono: "Geist Mono", "Geist Mono Fallback", "Geist Mono Fallback Consolas", ui-monospace, monospace;
```

- **Files:** `public/fonts/geist-mono-400.woff2` (9.75 KB) and `geist-mono-600.woff2` (9.85 KB), with `geist-mono-OFL.txt`. Self-hosted, `font-display: swap`. **The mono 600 is preloaded on every page** (`Layout.astro`); the mono 400 is found through `global.css` (its fallback is metric-matched to the character, so a late swap can't reflow). **Geist Sans 400 is preloaded on /projects and /resume only** (see Geist Sans below).
- **Subset:** Basic Latin (U+0020–007E) plus U+00A0 nbsp, © · × é – — ‘ ’ “ ” … → ↓ ↗ − (U+2192 → for link arrows, U+2193 ↓ for "Download PDF ↓", U+2212 the true minus in "−97%"). The same list for all four files (mono 400/600, sans 400/500). The `@font-face` `unicode-range` matches the subset exactly, so any other character falls through to the fallback font instead of rendering as tofu. A new glyph in copy means re-subsetting both weights and extending the range. Source and recipe: the static `GeistMono-Regular.ttf` / `GeistMono-SemiBold.ttf` from the `geist@1.9.2` npm package (`dist/fonts/geist-mono/`), run through fontTools `subset` with `--flavor=woff2 --layout-features='kern,liga,calt,ccmp,locl,mark,mkmk' --name-IDs=0,1,2,3,4,5,6,13,14` and the `--unicodes` list above. TrueType hinting is kept on purpose (it about doubles the size, 5 → 9.7 KB, but Windows renders 11–13px mono noticeably better with it).
- **Fallback faces** (`global.css`): until Geist arrives, text renders in a metric-matched local mono so the swap doesn't reflow. `size-adjust` scales the local font's advance to Geist's 0.600em (Menlo / DejaVu Sans Mono 0.6021em → 99.66%; Consolas 0.5498em → 109.13%), and ascent/descent overrides are Geist's (1.005 / 0.295em) divided by that factor. Each fallback family has a 600 face pointing at the local bold.
- **Weights: only 400 and 600.** A 500 silently renders as 400 (the font matcher picks the nearest lighter face), and faux bold is off sitewide (`font-synthesis-weight: none`), so 700 can't be smeared out of 600. Use 600 for anything that used to be 500.
- **Tracking:** none at text sizes; never tighten small mono. At display sizes (≥ 28px), at most −0.01em.
- **Geist Sans** (`--font-sans: "Geist", "Geist Fallback", ui-sans-serif, system-ui, sans-serif`): only for reading text: the /projects description and bullets and the /resume about paragraph and role bullets (16px, line-height 1.55, `rgba(255,255,255,0.88)`, 14.79:1, max `32em` ≈ 70 characters, since Geist averages 0.458em per character over this copy), and the /projects metric labels (13px). Don't use it anywhere else without asking.
  - **Files:** `public/fonts/geist-sans-400.woff2` (12.0 KB) and `geist-sans-500.woff2` (12.2 KB), same OFL as the mono (`geist-mono-OFL.txt` is the family's license, byte-identical). Same package and recipe as the mono (`dist/fonts/geist-sans/Geist-Regular.ttf` / `Geist-Medium.ttf`), subset to exactly the mono's character list, so the `unicode-range` is the same. **The 400 is preloaded on the two pages that use it, /projects and /resume** (`<Layout preloadSans>`): its Arial fallback can't match Geist word for word, and when Geist arrived after first paint it rewrapped the /resume about paragraph (6 lines → 5 at 412px) and moved everything below ~25px, a CLS of ~0.24 on phones in about half of Lighthouse mobile runs. With the preload: 0.0000 in 5 of 5 /resume runs and 3 of 3 /projects runs, performance 100 each. Not preloaded on the homepage, /contact or the Penknife pages, which don't use Geist Sans. The 500 is declared but nothing uses it, so it's neither preloaded nor downloaded. `font-display` stays `swap`.
  - **Fallback:** one `Geist Fallback` face on local Arial / ArialMT / Liberation Sans, `size-adjust: 105.19%` (the ratio of Geist's to Arial's advance widths summed over the project copy), ascent/descent overrides 95.54% / 28.04% (Geist's 1.005 / 0.295em divided by it).
  - `--font-sans` sits in its own `@theme static` block: Tailwind only emits theme variables that `global.css` itself uses, and the only user is a component's scoped style, so without `static` it was pruned and `var(--font-sans)` resolved to nothing.
- `.mono` still exists (many components use it) but only adds tabular figures now; the font is mono everywhere.
- Mono runs wide (0.6em per character), so widths are exact and computable — use that when checking that a line fits (e.g. the header at 320px, the 144px date column).

Hierarchy:
- **Base / body:** 14px, 400, line-height 1.6.
- **Long-form prose** (/resume about, Penknife pages): 15px, line-height 1.7, **max 70ch** (`.prose p`, Penknife's `.terms` and `.faq`; in mono 1ch is exactly one character, so ~70 characters per line).
- **Metadata (dates, tertiary labels):** 11–12px, 400, `--text-tertiary`.
- **Header:** name `novruzoff` 14px/600 `--text-primary`; links 13px/400 `--text-secondary` (12px under 400px).
- **Footer:** 12px.
- **Section headers:** 14px/600, `--text-secondary`.
- **Page titles** (Penknife `h1`): `clamp(28px, 5vw, 36px)`/600, −0.01em.
- **Panel display text** (homepage greeting and statement): 600, **line-height 1.12**, −0.01em, sized to the panel's width with container-query units (each panel is `container-type: inline-size`; `cqi` is its content box, inside the padding). **Each panel is sized by its own longest word that can't wrap** (0.59em per character), so the two can differ:
  - **Greeting: `clamp(16px, 12.7cqi, 64px)`.** "(@novruzoff)," (13 characters) spans 13 × 0.59 × 12.7 = **97.4%** of the inner width (13cqi would be 100%). That word is the hard limit: the greeting can only get bigger with a shorter longest word (the old "novruzoff," at 10 characters allowed 16.5cqi, ~30% larger). 6 lines everywhere: "hi." / "I'm Murad" / "(@novruzoff)," / "a software" / "engineer in" / "canada.".
  - **Statement: `clamp(16px, 16.5cqi, 64px)`**, unchanged: "websites," (9 characters) spans 87.6%. 5 lines.
  - The 16px floor sits under the narrowest greeting's 12.7cqi (18.2px, four columns at 768px landscape), so it never pushes the long word past the panel; a 20px floor would have (103% at 1024px).
  - **The locked 2×2 also caps each by height** (inner height 50vh − 112.6px, N × 1.12 × size must fit): greeting `min(12.7cqi, 7.4vh − 17px)` (6 lines), statement `min(16.5cqi, 8.9vh − 21px)` (5 lines).
  - Measured, greeting / statement, nothing overflowing or breaking mid-word: 1920×1080 41.5 / 53.9px, 1440×900 29.3 / 38.1px, 1280×600 25.2 / 32.8px, 1024×768 18.9 / 24.6px, 1000×700 24.5 / 31.8px, 900×640 21.5 / 27.9px, 768×640 17.4 / 22.6px, 768×1024 41.1 / 53.5px, 700×900 36.8 / 47.9px, 640×640 and 767×640 30.4 / 36.0px (height cap; 2px and 5px to spare), 375×812 39.2 / 51.0px, 320×640 32.3 / 41.9px.
  - **If the copy changes, re-measure each panel's longest word and the 2×2 line counts**: the formulas depend on them.

### Motion system

Small and specific. No GSAP, no smooth scroll, no scroll-driven or scroll-triggered animation anywhere on the site.

1. **Panel entrance (home, CSS only, no gate).** Each panel fades in and rises 12px over 500ms ease-out-expo, 70ms apart left to right (`--i` on each panel, 0–4; the delay is `--i × 70ms`). **Except photo a, which doesn't animate** (`.panel-a { animation: none }`): it's the page's LCP image, and an element that starts at opacity 0 isn't an LCP candidate (with the fade, Lighthouse picked the footer text). A transform-only rise would show a large photo sliding at first paint, which reads as a shift, so it sits still and the other panels arrive beside it. Measured after: LCP element is photo a's `<img>` on mobile (1.1s) and desktop (0.2s), Lighthouse 100/100/100/100. Don't put an opacity entrance back on it. The keyframes run only under `prefers-reduced-motion: no-preference`, so reduced motion and no-JS both get the static page with nothing ever hidden. No JS gate is needed because nothing depends on a script.
2. **The video loop** (home, the page's only script, ~0.5 KB gzipped, inline):
   - The `<video>` ships with no `<source>` and `preload="none"`; the script attaches the sources on `window` `load`, so the loop never competes with the LCP image.
   - It plays only while on screen (IntersectionObserver) and while the tab is visible (`visibilitychange`).
   - Under `prefers-reduced-motion: reduce` or Save-Data (`navigator.connection.saveData`) the sources are never attached: only the poster shows, and the panel control stays hidden (not focusable: there's nothing to pause).
   - **The video panel is the pause/play control; there's no visible toggle.** WCAG 2.2.2 (Pause, Stop, Hide) requires a way to pause moving content that runs longer than 5s, but a visible button competed with the panel, so the control is invisible: a transparent `<button>` laid over the video (`.loop-control`, `inset: 0`). A click or tap anywhere on the panel, or Enter/Space when it's focused, toggles playback. It's an overlay rather than a wrapper so `hidden` can switch it off (no JS, reduced motion, Save-Data) without hiding the video. Nothing shows at rest or on hover and the cursor stays default; keyboard focus draws an inset ring (the panel clips its contents, so the global outward ring would be cut off): 1px `--accent` with a 3px `--bg-page` band outside it, a two-colour indicator (WCAG technique C40) that keeps a dark neighbour whatever frame is showing. It's the next Tab stop after the header links. Its accessible name is the action, "pause background video" / "play background video", and follows the video's real state through `play`/`pause` events, so it says "play" when the browser refuses autoplay (iOS Low Power Mode). A user's pause sticks: scrolling away and back or switching tabs doesn't resume it; an automatic off-screen pause does resume. Verified over the DevTools Protocol: mouse click, touch tap, Enter and Space each toggle; Tab reaches it with `:focus-visible`; auto-pause off screen, auto-resume on return, user pause held through the same round trip; Lighthouse accessibility 100.
   - The video itself is decorative: `aria-hidden="true"`, `tabindex="-1"`, `muted loop playsinline autoplay disablepictureinpicture disableRemotePlayback` (camelCase in source: Astro's types want it that way; HTML attributes are case-insensitive).
3. **Hover states:** color transitions at 180ms ease-out-expo; link arrows nudge 2–3px. Nothing moves on scroll.

#### Motion principles (from emil-design-eng) — still apply to new work

- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-expo, `--ease-out-expo`) for entrances. Linear for scrubbed scroll. NEVER `ease-in` for UI.
- Duration: 400-700ms for entrances.
- Stagger: 60-100ms between siblings is the sweet spot. >150ms reads as ceremonial.
- ALWAYS respect `prefers-reduced-motion: reduce` — collapse to static end-states.
- `will-change` sparingly, only on actively animating elements. Remove after animation.

### Layout

- 0.5px borders only. Background layering creates hierarchy.
- **Every page is full width.** `.wrap` (full width, `clamp(16px, 2vw, 24px)` side padding) is the one content-edge class, shared by the header, the footer and every `<main>`, home and document pages alike, so content starts under "novruzoff" and ends under the last nav link (measured 0px off at 320–1920px). There's no centred column any more (the old 828px `.wrap` and the separate `.wrap-wide` are gone).
- **Readability caps inside the full width** (document pages): every direct child of `main.doc` stops at `--measure` (720px), left-aligned to the page edge; paragraphs stop at 70ch. Three blocks opt out (`max-width: none`) and lay out across the full page edges instead:
  - **/projects:** the tabs block (`.pj`): the 300px sidebar and the panel column from 1024px, the accordion below it. The panel caps itself inside (frame and stack row 800px, text 32em).
  - **/resume, from 1024px: list | panel** (`.cv-grid`, plus `.cv-top` for the intro and Education and `.cv-lower` for skills, which share its columns): equal halves up to 1439px (471px each at 1024), then the list stops at **640px** and the panel takes the rest, capped at **720px** (at 1920 it would otherwise be a 1160px frame around ~500px of text). Gap `clamp(40px, 4vw, 72px)`. The about paragraph and skills sit in the list's column; Education sits in the panel's column, at the panel's left edge and width (measured: 532/471 at 1024, 722/694 at 1440, 736/720 at 1920). So every row on the page has the list's width. Below 1024px: one column, every block at `--measure` (720px).
  - **/contact, from 1024px: two equal columns** (`.contact-grid`): heading, line and email on the left, the links list on the right with its top hairline level with the heading. Single column below 1024px, capped at `--measure`.
  - The 70ch paragraph cap still applies inside every column. The Penknife pages stay single-column with the 720px / 70ch caps: they're documents.
- Header (`src/components/Header.astro`): sticky, 52px, 94% `--bg-page` + `backdrop-filter: blur(12px)` (94%, not more transparent, so its blue text holds 4.5:1 over anything scrolling beneath) with a 0.5px `--border-subtle` hairline. Stays on one line down to 320px: 13px links with 16px gaps; 12px with 12px gaps under 400px; the `/` prefixes drop under 360px (the widest set, the three Penknife links, measures 270px there against a 288px row).

#### Home panel grid (`src/pages/index.astro`)

Header, panel grid, footer in one flex column. Five panels: **photo a · greeting · video · statement · photo b**. Every panel has its own 0.5px `--border-subtle` frame, with a 12px gap between panels. **There's no outer frame** around the grid: its outer edges are the `.wrap` content edges, so they line up exactly with the header's ("novruzoff" on the left, the last nav link on the right; measured 0.00–0.02px at every layout). The page chrome around the locked grid (header, the 12px above and below, footer) is ~139px.

| Viewport | Layout |
|---|---|
| ≥ 1024px | Five columns: a, greeting, video, statement, b |
| 768–1023px, landscape | Four columns, photo b hidden |
| 640–1023px otherwise (portrait tablets, 640–767px) | 2×2: a + greeting over video + statement, photo b hidden. Four columns on a portrait tablet would be ~170px wide and ~900px tall: a sliver, not a panel |
| < 640px | Two columns that scroll: greeting across the top, photo a + video side by side (3:4 each), statement across the bottom, photo b hidden, no outer frame. About one phone screen (verified at 375×812 and 320×640) |

- **Height guard.** From 640px wide *and* 640px tall, the page is locked to exactly one viewport (`100dvh`) and the grid rows share what's left; media panels drop their aspect ratio and fill the cell. Below 640px tall, nothing is locked: media panels keep their aspect ratio (3:4 in 2×2 and on phones, 2:3 in the four- and five-column layouts), text panels match their row, and the page scrolls. Text panels never clip, so text can't be squeezed out.
- **Greeting:** `--panel-dark` panel, `--panel-muted` text (5.23:1), top-left, as the page's `<h1>`, one `<span>` per phrase, each starting a new line: "hi." / "I'm Murad (@novruzoff)," / "a software engineer in canada." ("I'm Murad" in normal case; see Case). It wraps to 6 lines: "hi." / "I'm Murad" / "(@novruzoff)," / "a software" / "engineer in" / "canada."
- **Statement:** the inverse, `--panel-muted` panel, `--panel-dark` text (5.23:1), bottom-right: "i build apps, websites, and other software." Pure vibe: no company names, no metrics. (The copy lives in `index.astro`; `HOME_GREETING` / `HOME_STATEMENT` in `scripts/generate-og.mjs` and the default `ogImageAlt` in `Layout.astro` mirror it, so change all three together and run `pnpm run og`.)
- **Media panels** fill their cell with `object-fit: cover`. Photos are additionally **pre-cropped per layout** (`src/components/PanelPhoto.astro`, see Homepage media) so the file's shape matches the panel's and its width-based srcset is honest; the video is only center-cropped by cover, so a native 9:16 source crops least.
- **Missing media** renders a quiet `--bg-elevated` block labelled "photo a" / "video" / "photo b" (11px, tertiary, `aria-hidden`). See Homepage media.

#### Document pages

- `/projects`, `/resume`, `/contact`, Penknife: `Header` + `<main class="wrap doc">` + `Footer`. `.doc`, `.doc-head` (h1, `.lead`, `.meta`) and `.prose` live in `global.css`. `.doc [id]` has a 76px `scroll-margin-top`, so `/projects#mindvista` lands 76px down, clear of the 52px sticky header (verified). Don't add `scroll-padding-top` to `html`: it stacks with the margin (the old home page's 32px did, landing anchors at 108px). No JS, no reveals; section rules are static.
- **/projects is vertical tabs from 1024px and an accordion below** (`src/pages/projects.astro`, one `src/components/ProjectPanel.astro` per project), full width.
  - **≥ 1024px:** a sticky sidebar (`.pj-side`, 300px, `top: 76px`) listing every project in `projects.ts` order, each row the project's `name` in normal case (16px/600 mono, see Case) over its **type label** (12px mono, `--text-secondary`), separated by 0.5px hairlines. The selected row's title is `--text-primary` with a **2px `--accent` line** under the row (the state's only non-colour cue, 5.41:1); the others are `--text-secondary`, `--text-primary` on hover and focus. No glyphs or icons in the rows. Beside it (gap `clamp(40px, 4vw, 72px)`) the selected project's panel. Switching fades the new panel in over 150ms ease-out (WAAPI); none under reduced motion.
  - **< 1024px:** no sidebar. Each project is an accordion row (an `<h2>` holding a `<button aria-expanded>`: name over type, a decorative +/− on the right) whose panel opens directly below it, one at a time; the open one can be closed. The panel's own title is hidden there (the row already names it). Opening a row keeps it where it was on screen (the script scrolls by however far the row moved when the one above closed).
  - **Type labels** (`type` in `projects.ts`): True Competency "Web platform" · Penknife "iOS app" · MindVista "Website" · OpenRobotics "Desktop app" · Brim AP Automation "Web app" · MyMeetings "Web app" · SSMU websites "Websites".
  - **The panel, top to bottom:** (1) the screenshot in a window frame: 0.5px `--border-subtle`, radius 6px, a 30px top bar with the type label (11px, tertiary) and a ↗ link: the App Store listing when the project has one (penknife: "App Store"), otherwise the live site, labelled with its host (`truecompetency.com`, `mindvista.ca`). Every project, penknife included, uses the same frame (there's no phone frame); (2) the title, the normally cased `name` (`clamp(28px, 3vw, 32px)`/600 mono, −0.01em) and the meta line (date, and for brim the award, "·"-separated, 12px tertiary); (3) the **description** (`summary`); (4) **every metric** as tiles in one wrapping row (value 19px/600 mono `--accent` on `--bg-elevated`, 5.10:1; label 13px Geist Sans `--text-secondary`, 6.12:1); (5) **every bullet** (`highlights`, same type as the description, hanging tertiary "-"); (6) a hairline, the stack (12px mono, "·" separators) and the links (live / App Store / repo, 13px `--accent`). Nothing is folded or truncated.
  - **Descriptions** (`summary`) are a short paragraph each, written by Murad: what it is, what he did, the result. Use them exactly as given; they're the one place a project is told as prose, so a bullet that only repeats the description is a candidate for removal (brim's "invoices come in by email or PDF…" bullet was removed for that reason).
  - **Screenshots:** `src/assets/projects/<slug>.(png|jpg|jpeg|webp)` (the slug, hyphens and all: `true-competency.png`), optional, found with `import.meta.glob`. All seven are present: `true-competency.png` (3024×1898), `penknife.png` (3840×1646), `mindvista.png` (4000×1802), `openrobotics.png` (3024×1738), `brim-ap-automation.jpg` (2048×1150), `mymeetings.png` (2364×1182), `ssmu-websites.png` (2642×1674); EXIF/XMP stripped with exiftool, ICC profiles kept (`exiftool -all= -tagsfromfile @ -icc_profile -overwrite_original`). The extension must match the real format (Brim's arrived as a JPEG named `.png`). A project without a file shows a quiet "Screenshot coming soon", 11px tertiary on `--bg-elevated`, in a 16:10 box. **The frame follows the screenshot's own aspect ratio:** the `<img>` is `width: 100%; height: auto` and carries the source's `width`/`height` from Astro's image metadata, so the whole image shows, uncropped, and its box is reserved before the file loads (no layout shift when switching projects; measured 0). The frame is the panel column's width, `min(800px, column)`, and never wider than the source's own pixel width (`--shot-w`, set on the `<figure>`), so a small file isn't stretched. Through `astro:assets` `<Picture>`: AVIF and WebP, the source format as fallback, widths 480–2400 capped at the source's width, `sizes` `min(800px, the panel column)` from 1024px, else the page width. Measured for all seven: an 800px frame at 1440×900 @2x gets the 1600w file for 1596 device px; 375 @3x gets 1200w for 1023. For a sharp 2x desktop a source needs ≥ 1600px wide; any shape works, though very tall ones push the text far down. Eager with `fetchpriority="high"` for the first project, lazy for the rest (hidden panels don't load theirs until selected). Strip metadata from screenshots before committing, as with photos.
  - **Without JS** the sidebar is a plain list of in-page links (sticky, ≥ 1024px), the accordion rows stay `hidden`, and all seven projects render as stacked sections, everything readable and in the HTML.
  - **The script** is the shared `src/scripts/tabs.js` (see /resume below), inlined at the end of `main` with `data-tabs-hash` on the root: ≥ 1024px the list becomes an ARIA vertical tablist (`role="tablist"`, `aria-orientation="vertical"`, `role="tab"` links with `aria-selected`/`aria-controls`, roving tabindex; panels `role="tabpanel"` with `tabindex="0"`). ArrowDown/Right and ArrowUp/Left move and select (wrapping), Home/End jump, automatic activation. Below 1024px the same panels are `role="region"`, labelled by their accordion button. Selecting replaces the hash (`history.replaceState`, `#slug`; closing the last open row clears it). `/projects#<slug>` on load or `hashchange` selects that project and scrolls its section to 76px down; no hash selects the first (open on phones too). Crossing 1024px keeps the selection (a closed accordion becomes the first tab). Verified: keyboard path header → first tab → arrows → panel; all three /resume links at 1440 and 375.
- **/resume is a list with a hover preview** (`src/pages/resume.astro`). Top (`.cv-top`): the `h1`, then the about paragraph (Geist Sans 16px, 88% white, 32em ≈ 70 characters, prose-underlined links), then "Download PDF ↓" if the PDF exists (see Resume extras). No meta line, no "about" label. **Education** sits beside the paragraph from 1024px, in the panel column, its "Education" label level with the paragraph's first line (a grid: the `h1` in row 1, the paragraph and Education in row 2, 16px apart; measured 0px off at 1024–1920): the label (the `SectionHeader` style, like "Experience"), "McGill University" in the experience rows' company style (mono `clamp(24px, 1.6vw + 16px, 32px)`/600) in `--accent`, "BSc Computer Science" like the panel's job title (mono 20px/600), "Expected May 2027" (mono 12px, secondary). Below 1024px it follows the paragraph, before Experience.
  - **Experience, ≥ 1024px:** the section label ("Experience", no count), then a list of roles on the left: each row the company (mono `clamp(24px, 1.6vw + 16px, 32px)`/600, −0.01em) with its years on the right (12px; "Sep 2025 — present" → "2025 — present", a range inside one year → that year), 0.5px dividers. The company is cut at its parenthetical in the row ("ARB (Azerbaijan Republic Broadcaster)" → "ARB"); the panel has the full name. Inactive rows are `--text-secondary`; the active row is `--text-primary` with the company in `--accent`. On the right, a **sticky panel** (`top: 76px`, 0.5px frame, radius 6px) with the active role: job title (mono 20px/600), company · full dates · location (mono 12px, secondary), every bullet (Geist Sans 16px), and "View the <project name> project →" (mono 13px `--accent`, the arrow `aria-hidden`) when the role has a `projectSlug` (ARB has none). **Hovering a row or focusing it selects it**; the panel keeps the last role when the pointer leaves (never empties); the current role (first) is selected on load; switching fades the panel in over 150ms, none under reduced motion.
  - **< 1024px:** no panel. Each row is an accordion button (`h3` > `button[aria-expanded]`; years under the company below 480px) that opens the same details directly underneath, one at a time; the current role starts open.
  - **Without JS** the list is hidden and each role renders as a plain row heading with its details under it.
  - **Skills** below, in the list's row style without interaction: three rows (label 14px/600 primary | items 13px secondary with "·" separators; label 176px wide beside the items from a 500px row, above them below).
  - **Layout shift on phones, fixed:** the about paragraph wraps differently in the Geist Sans fallback (6 lines) and Geist (5 lines) at 412px, so a late font swap moved everything below it (CLS ~0.24 in about half of Lighthouse mobile runs). /resume preloads Geist Sans 400 (see Typography); CLS is 0 in every run since.
  - **The shared tabs script** (`src/scripts/tabs.js`): one file for /projects and /resume, imported with `?raw` and inlined (`<script is:inline set:html>`, comment lines stripped), so it still runs before first paint. Plain ES5, no bundling. The markup uses data hooks (`[data-tabs]` root, `[data-tabs-list]`, `[data-tab]`, `[data-item]`, `[data-acc]`, `[data-panel]`, `[data-js-only]`, `[data-no-js]`) and two options on the root: `data-tabs-hash` (/projects: hash sync and deep links) and `data-tabs-hover` (/resume: hover and focus select). Same ARIA pattern on both pages: ≥ 1024px a vertical tablist with a roving tabindex (arrows, Home, End; automatic activation; panels `role="tabpanel"`, `tabindex="0"`); below, each panel a `role="region"` labelled by its accordion button. 3.7 KB raw / 1.3 KB gzipped, shipped inline on each of the two pages. Verified: Tab path header → about links → selected tab → arrows (wrapping, Home/End) → panel → its project link; hover holds the last role; the three /resume project links land on the right /projects entry, 76px down, at 1440 and 375; accordions on both pages at 375; no-JS stacks on both.
- Inline lists with "·" separators (stack, skills) draw the dot **after** each item but the last, so a wrapped line never starts with a separator.

## Information architecture

Routes:

| URL | File | Notes |
|---|---|---|
| `/` | `src/pages/index.astro` | The panel homepage (see Layout → Home panel grid). Vibe only |
| `/projects` | `src/pages/projects.astro` | Vertical tabs from 1024px, an accordion below (see Document pages), in `projects.ts` order (Murad's order, not by date): True Competency, Penknife, MindVista, OpenRobotics, Brim AP Automation, MyMeetings, SSMU websites. The page head is the `h1` alone (no count or tagline line). `/projects#<slug>` (`#brim-ap-automation` for brim) selects and scrolls to that project |
| `/resume` | `src/pages/resume.astro` | List with a hover preview (see Document pages): about with Education beside it, experience (list + sticky panel from 1024px, accordion below), skills |
| `/contact` | `src/pages/contact.astro` | One line, the `mailto:` link, GitHub, LinkedIn, Instagram and X. Two columns from 1024px (see Layout) |
| `/penknife` | `src/pages/penknife/index.astro` | Penknife (iOS app) landing: one line, ten tools, links |
| `/penknife/privacy` | `src/pages/penknife/privacy.astro` | App Store Privacy Policy URL. `EFFECTIVE_DATE` constant at the top |
| `/penknife/support` | `src/pages/penknife/support.astro` | App Store Support URL. Contact + FAQ |

**The homepage carries no substance; /projects carries the depth (each project's full panel); /resume does not repeat it.** A resume bullet is one line with at most a couple of numbers, then the link to the project entry. Put new detail on the project, not the role. The sub-pages ship no JS except the shared tabs/accordion script on /projects and /resume (1.3 KB gzipped each), and pass `personSchema={false}` (the Person JSON-LD stays on `/`; the sub-pages have no JSON-LD).

Old home anchors (`/#work`, `/#experience`, `/#about`, `/#contact`) no longer exist; fragments never reach the server, so they can't be redirected. They land on the homepage.

### Homepage media (`src/assets/home/`)

Optional at build time: `index.astro` finds each file with `import.meta.glob`, so a missing file is simply absent and its panel renders the placeholder. Nothing else needs changing when a file is added; rebuild.

| File | Shape | Notes |
|---|---|---|
| `photo-a.{jpg,jpeg,png,webp,avif,tif,tiff}` | any shape; **≥ 1470px tall** for a sharp 1440×900 @2x desktop, ≥ 1830px for 1920×1080 @2x | Panel 1, the LCP image (`priority`: eager, `fetchpriority="high"`). Rendered by `PanelPhoto` with five art-directed crops (below). Subject should sit in the centre third: the narrowest crop keeps only the middle 36% of a square's width |
| `photo-b.{…}` | same as photo a | Panel 5, desktop only, lazy. Two crops: the five-column locked 9:25 and the short-screen 2:3 |
| `loop.webm` and/or `loop.mp4` | portrait 9:16, ideally 720×1280 | Copied as-is (`?url` import), not transcoded. WebM (VP9/AV1) is listed first, MP4 (H.264, faststart) second. No audio track; 8–12s; seamless loop; no flashing (WCAG 2.3.1); keep detail in the center 60%; target ≤ 1 MB WebM, ≤ 2 MB MP4. A wider source still works (center-cropped), but 9:16 crops least |
| `loop-poster.{…}` | same frame as the loop's first frame | Converted to a 720w WebP poster. Shown before load, under reduced motion and Save-Data, and when autoplay is refused, so it must look intentional on its own |

**Photo pipeline (`PanelPhoto.astro`).** The panels are tall and narrow and use `object-fit: cover`, so a width-chosen variant of an uncropped source gets upscaled to the panel's *height* (a square source loaded 720×720 into a 526×1470-device-px panel at 1440×900 @2x: 2.04× upscale). `PanelPhoto` renders one art-directed `<picture>` whose sources are pre-cropped (sharp `fit: cover`, `position: center`) to each layout's panel shape:

| Layout (media condition, first match wins) | Crop (w:h) | `sizes` |
|---|---|---|
| ≥ 1024px and ≥ 640px tall (five columns, locked) | 9:25 (0.36; a 1440×900 panel is ~0.353) | `max(20vw − 19px, (100vh − 139px) × 0.36)`, fallback `20vw − 19px` |
| 768–1023px landscape, ≥ 640px tall (four columns) | 5:12 (0.417) | `max(25vw − 19px, (100vh − 139px) × 0.4167)` |
| ≥ 640px wide and tall (2×2, portrait tablets) | 6:7 (0.857) | `max(50vw − 22px, (50vh − 76px) × 0.857)` |
| ≥ 1024px, or ≥ 768px landscape, on a short screen | 2:3 (the panel's fixed ratio) | `20vw − 19px` / `25vw − 19px` |
| default: phones and short 2×2 | 3:4 (the panel's fixed ratio) | `50vw − 22px` (2×2 and phones) |

- In the locked layouts the panel's shape follows the viewport, so the image renders at `max(panel width, panel height × crop ratio)`; that's what `sizes` says. Browsers that can't parse `max()` in `sizes` skip that entry and use the panel width. The 139px is the page chrome around the locked grid (header, paddings, footer; no outer frame), measured; the column formulas match measured widths within 1–2px. If the page chrome or breakpoints change, update these together with the panel CSS.
- Variants: widths 240/360/480/640/800/960/1200/1440 under each crop's maximum, plus the maximum itself (the largest box of that shape inside the source). Never upscaled: sharp runs with `withoutEnlargement`, which would otherwise clamp and break the crop's ratio.
- Formats and quality: AVIF 60 → WebP 80 → JPEG 85 (the `<img>` fallback, default crop). The largest desktop AVIF is ~15 KB.
- **Measured with the original 1254×1254 photo-a, before the outer frame was removed** (the photos have since been replaced and the panels are ~5px wider and ~25px taller; re-measure before relying on these) (rendered device px vs file px; ≤ 1.00× is sharp): 1440×900 @2x 451×1253 for 526×1470 (**1.17×, source-limited**); 1920×1080 @2x 1.59× (source-limited); 1024×768 @2x 0.96×; 1000×700 @2x 0.93×; 1280×600 @2x 0.96×; 768×1024 @2x 0.91×; 375×812 @3x 0.77×; 1440×900 @1x 0.73×. Before the pipeline: 2.04× at 1440×900 @2x, 2.23× at 1024×768 @2x.
- Measuring it: `img.naturalWidth` with a `w`-descriptor srcset is divided by the chosen candidate's density, so it only echoes `sizes`. Read a file's real pixels by loading `currentSrc` into a plain `new Image()`.

**Strip GPS/EXIF from photos before committing**: the repo is public, and git history keeps the original files even though the served images are re-encoded. Set `PHOTO_A_ALT` / `PHOTO_B_ALT` in `index.astro` to describe the photos (they're empty, i.e. decorative, until real photos land).

### Shared chrome

- **Header** (`src/components/Header.astro`, every page, Penknife included). `novruzoff` on the left, linking to `/`; a link list on the right from the `links` prop (default: projects, resume, contact; the Penknife pages pass `PENKNIFE_NAV` from `src/data/penknife.ts`). `label` names the `<nav>` landmark (default "Primary"; Penknife passes "Penknife"). Always full width (`.wrap`); there's no width prop. No script: plain links, native keyboard behavior. Links have 6px block padding so each target is ~33px tall (WCAG 2.5.8).
  - **Colour:** everything (name, links, their `/`) is `--accent` at rest and `--text-primary` on hover and `:focus-visible`, like jonahseguin.com's single-colour chrome.
  - **Current page:** `aria-current="page"` on whichever link's `href` equals the page's served URL (the name link included, on `/`), and that link is **underlined**, since colour can't mark it any more. The underline is the site's thin link-underline shape (1px, offset 5px) but in `--accent` itself, not the 35% `--accent-border`: it's the only cue for the state, so it needs 3:1 (WCAG 1.4.11), and `--accent` is 5.41:1 where `--accent-border` is 1.67:1. The `/` is `inline-block` so the underline covers the word only.
- **Footer** (`src/components/Footer.astro`, every page): **links only, centred**, in this order: `email` (`mailto:murad@novruzoff.dev`), `github`, `linkedin`, `instagram`, `x`. No copyright line. Plain words with 16px between them, no separators; all `--accent`, hover/focus `--text-primary`. Centred at every width with `justify-content: center` on the wrapping flex list, which centres each line on its own: the five links are 273px at 12px, so they stay on one line down to 320px (8px to spare each side at 320px), and anything narrower wraps onto a second, also centred, line (verified at 300 and 260px: 0px off-centre per line). Always full width (`.wrap`). `flush` (home only) drops the top margin and hairline, since the footer sits straight under the panel grid.
- **Social profiles** (footer, /contact, and the homepage Person JSON-LD `sameAs`): GitHub `github.com/novruzoff`, LinkedIn `linkedin.com/in/novruzovmurad`, Instagram `instagram.com/novruzoffmurad`, X `x.com/novruzoffmurad`. /contact shows each as label + readable address; the contact social card lists the same four (`CONTACT_HANDLES` in `scripts/generate-og.mjs`).
- Keep link labels on the same line as their `<a>` tag in the header: whitespace inside the link renders as a gap after the CSS `/`.

Case study pages may come later under `/projects/[slug]`.

### Layout props

`src/layouts/Layout.astro` takes, with defaults that produce the home page:

- `title`, `description` — per page; also used for `og:title` / `og:description`.
- `ogImage` (`"/og.png"`), `ogImageAlt` — social card. Site-relative path; made absolute against `site`. The default alt describes `og.png` (a miniature of the home panels). `/projects`, `/resume` and `/contact` pass their own card (`/og/<page>.png`) and alt. Alt text is normally cased (names like True Competency), quoting on-card words as shown. The Penknife pages use the default.
- `title` and `description` feed `<title>`, `og:title`/`og:description` **and** `twitter:title`/`twitter:description` (stated explicitly: some clients read only `twitter:*`). Canonical and `og:url` both come from the same normalized pathname.
- `personSchema` (`true`) — Person JSON-LD for Murad.
- `appStoreId` (unset) — adds `<meta name="apple-itunes-app">` (Safari's Smart App Banner). The Penknife pages pass `PENKNIFE_APP_ID`.
- `preloadSans` (`false`) — preloads `geist-sans-400.woff2`. /projects and /resume pass it: the only pages with Geist Sans text, on their first screen.

Layout always preloads Geist Mono 600 (it carries the homepage's display text, which is the LCP element until photo a exists), and Geist Sans 400 when `preloadSans` is set. Preloaded bytes per page: 9.8 KB (mono 600) on /, /contact and the Penknife pages; 21.8 KB (mono 600 + sans 400) on /projects and /resume. There are no motion gates anywhere. The sub-pages and the Penknife pages pass `false` for `personSchema`.

### Penknife pages

Static by design: no JS at all, no reveals, no scroll-driven motion. Each page is `<Header links={PENKNIFE_NAV} label="Penknife" />` + `<main class="wrap doc">` + `<Footer />`, imports `src/styles/penknife.css` for its own pieces (`.terms`, `.tools`, `.store-badge`, `.doc-links`, `.faq`), and reuses the shared document styles in `global.css`, `SectionHeader`, `.mono`, `.contact-email` and the tokens.

- **App Store badge** on `/penknife`: Apple's official badge, unedited, from `public/badges/`, linking to `PENKNIFE_APP_STORE_URL` (no tracking parameters). The site is dark-only, so it's always the white badge (Apple's variant for dark backgrounds). Shown at its native 120×40 (Apple's minimum is 40px tall), with the base image reset's max-width overridden so it never shrinks. Don't redraw or recolor it; no other Apple logos.
- **App ID, URL and nav** live in `src/data/penknife.ts` (`PENKNIFE_APP_ID`, `PENKNIFE_APP_STORE_URL`, `PENKNIFE_NAV`), shared by the badge, the Smart App Banner, the header and `projects.ts`.
- **Copy:** US English (matches the app and iOS labels: "colors", "Favorites"). Contact is `support@novruzoff.dev` everywhere. The privacy policy states only facts the developer has confirmed; don't add claims. Change `EFFECTIVE_DATE` whenever the policy changes (a case-only or styling change isn't a policy change). Body copy is still sentence case; see Case.
- Listed in `projects.ts`: "Live" goes to `/penknife`, "App Store" to the listing.

## Content schema

**Source of truth is Murad's CV.** Don't add facts, numbers or claims that aren't on it. All data is normally cased per Case ("Sep 2025 — present", "Jul 2025 — May 2026"). Dates are a three-letter month and year joined by an em dash, or a bare year ("2026").

### Project (`src/data/projects.ts`)
```ts
{
  slug: string          // also the id on /projects: /projects#<slug>
  dates: string
  name: string          // the project's name everywhere (list, panel title, /resume links, social card, alt text): "True Competency", "SSMU websites"
  type: string          // the /projects list label: "Web platform", "iOS app"
  summary: string       // the description paragraph (a few sentences, Murad's words, used exactly as given)
  metrics?: { value: string; label: string }[]  // strongest first; /projects shows all of them
  highlights?: string[] // the detail, one fact per bullet
  stack?: string[]      // vendor casing, main technologies first
  liveUrl?: string
  repoUrl?: string
  appStoreUrl?: string  // rendered as "App Store"
  caseStudyUrl?: string // for future case studies (/projects/[slug])
  award?: string        // a recognition, shown as metadata under the title: "codejam 16 honourable mention (brim fintech challenge, McGill ECSESS)"
}
```

Only include URLs that resolve publicly; omit a link rather than ship a 404 (MyMeetings' repo is private, so it has none). **Exception: Instagram and X** block automated requests (a login wall or an error for bots), so a failed fetch there isn't a dead link; the two handles are confirmed by Murad and stay even if a link checker flags them. `ProjectPanel` renders every link present ("case study", "live", "App Store", "repo"). Absolute `http(s)` links open in a new tab; site-relative ones (`/penknife`) don't.

### Experience (`src/data/experience.ts`)
```ts
{
  role: string          // "Founding Developer"
  company: string       // "True Competency", "ARB (Azerbaijan Republic Broadcaster)"
  dates: string         // "Sep 2025 — present" ("present" marks the current role)
  location?: string     // "Montreal, Canada"
  highlights?: string[] // 1–2 short bullets for /resume
  projectSlug?: string  // links the role to /projects#<slug>
}
```

### Resume extras (`src/data/resume.ts`)
`skills` (sentence-case label + items in vendor casing), `education` ("BSc Computer Science", "McGill University", "Expected May 2027") and `RESUME_PDF_URL`, computed at build time: `/murad-novruzov-resume.pdf` if `public/murad-novruzov-resume.pdf` exists, otherwise `undefined`, so /resume's "download pdf ↓" can't point at a missing file. To add the PDF, drop it in `public/` and rebuild.

MDX comes later when there's something rich to write.

## Voice

- First person, low ceremony.
- Specific over abstract.
- Numbers when they exist, prose when they don't.
- Never marketing voice (no "passionate", "leveraging", "synergy").
- Never humble-brag; just state facts.

Right voice:
> built a competency-tracking platform for interventional cardiology training as the sole engineer. live with a paying institutional client (APSC, hong kong).

Wrong voice:
> Passionate about leveraging modern web technologies to revolutionize healthcare education.

## Code conventions

- If you start a dev or preview server to test or screenshot, stop it before you finish and report that you did. Never leave a server running on port 4321.
- A long-running `astro dev` can serve a **stale component style module**: after a page's `<style>` block was rewritten, Vite's client swapped the old CSS back in and /projects collapsed to one column on the old dev server while a fresh one and the build were fine. If a layout looks wrong in dev, compare against a fresh `pnpm dev` or `pnpm build && pnpm preview` before changing code; restart the dev server to fix it.
- TypeScript strict. No `any` without an explanatory comment.
- Astro components for static structure. React only when interactivity is needed.
- Prefer `class:list` (Astro) and `clsx` (React) for conditional classes over template literals.
- File naming: kebab-case for files, PascalCase for component exports.
- Import order: external libs → Astro/React → local components → utils → types → styles.
- Co-locate component CSS in scoped `<style>` blocks (Header, Footer, ProjectPanel and the pages do); shared document styles live in `global.css`. No Tailwind utilities (scanning is off; see Color system).
- Prefer `sticky` over `fixed` when possible.
- No `localStorage`/`sessionStorage` in islands without a clear reason.
- Motion code is vanilla JS in Astro `<script>` blocks, or CSS. If GSAP is ever adopted, it lives in React islands, not Astro components.

## Performance budgets

- Total JS shipped: ≤ 60 KB gzipped. Currently **~3.1 KB gzipped** across the site: the homepage video script (954 B raw / 542 B gzipped) and the shared tabs script on /projects and on /resume (3,720 B raw / 1,282 B gzipped each), all inline. Every other page ships no JS. No GSAP, React or Lenis is installed.
- Web fonts: Geist Mono 400 (9.75 KB) and 600 (9.85 KB; preloaded everywhere). Geist Sans 400 (12.0 KB; preloaded on /projects and /resume, the only pages that use it); its 500 (12.2 KB) is declared but unused. Preloaded per page: 9,848 B on /, /contact and Penknife; 21,840 B on /projects and /resume.
- CSS: one shared stylesheet, 11.2 KB raw / 3.0 KB gzipped (the /resume timeline rules left with the old layout), plus each page's own: /projects 7.1 KB / 1.5 KB, /resume 7.0 KB / 1.4 KB.
- Homepage transfer without media: ~26 KB gzipped (HTML 3.0 KB, CSS 3.3 KB, fonts 19.5 KB, favicon). Media adds roughly: photo a 40–150 KB at the served size, photo b similar (desktop only, lazy), poster ≤ 50 KB, loop ≤ 1 MB WebM after `load`.
- Social/meta, all in the new system and regenerated together: `public/og.png` (1200×630, ~52 KB) is a miniature of the home panels (the greeting and statement in the `--panel-dark` / `--panel-muted` pair, a `--panel-dark` → `--panel-muted` → `--panel-dark` gradient standing in for the video); **Favicon: a single "8"** in `--panel-muted` (#6A8BAF), Geist Mono SemiBold's glyph traced as a vector path (no `<text>`: favicons can't load web fonts), on a **transparent** background, no tile. `public/favicon.svg` uses a square viewBox the glyph's height plus ~1.6% padding top and bottom, so the 8 fills the full icon height (it's 12 of 16px wide at 16px). Keep its comment free of double hyphens: XML forbids them inside comments and an invalid SVG shows no icon. `public/favicon.ico` holds 16×16 and 32×32 PNG frames rendered from the SVG by headless Chromium on a transparent page. `public/apple-touch-icon.png` (180×180) is full-bleed `--panel-dark` with the muted-blue 8 centred at 65% of the height (iOS fills transparency with black). Contrast of the 8: 4.54:1 on a dark tab bar (#202124), 3.18:1 on a light one (#f1f3f4), 5.23:1 on the touch icon's navy. `Layout.astro` links all three: the .ico with `sizes="32x32"` (so SVG-capable browsers keep the SVG), the SVG, and the touch icon. **Per-page cards** in `public/og/` (`projects.png`, `resume.png`, `contact.png`, ~50–60 KB each) use the same frame: the header with the page's link highlighted, the page name large in `--panel-dark` on a `--panel-muted` panel (the statement's treatment), and that page's real content on an elevated panel (project titles and years; each role over its company; the contact line, email and handles), with `novruzoff.dev/<page>` at the bottom.
- **Social cards are generated, not drawn: `pnpm run og`** (`scripts/generate-og.mjs`) renders `public/og.png` and `public/og/{projects,resume,contact}.png`. **Re-run it after changing `projects.ts`, `experience.ts`, the homepage greeting/statement, the header links or the /contact copy, and commit the PNGs** (they're served from `public/`, not built). `pnpm run og -- --check` compares without writing and exits 1 if a card is out of date. Each run prints `unchanged` / `written` per card and never rewrites a byte-identical file.
  - **Automatic:** project names and dates (`projects.ts`, shown as years: "Sep 2025 — present" → "2025 — present", a range inside one year → that year) and roles and companies (`experience.ts`, the company cut at its parenthetical: "ARB (Azerbaijan Republic Broadcaster)" → "ARB"; normally cased, like the data). Node 24 imports the `.ts` files directly (type stripping); a small `registerHooks` resolve hook adds the `.ts` that the data files' extensionless imports leave out.
  - **Mirrored constants at the top of the script** (they live in `.astro` files Node can't import): the header links (`Header.astro`), the greeting and statement (`index.astro`), the contact line, email and handles (`contact.astro`), each page's `h1` (`PAGE_TITLES`, shown large on its card), and the card byline. Change them alongside their source.
  - **No npm dependency.** It writes each card as HTML with the Geist Mono woff2 files inlined as data URIs and screenshots it by running Chromium directly (`--headless --screenshot`, 1200×630, scale 1). Browser lookup: `CHROME_PATH`, then the newest `chrome-headless-shell` in Playwright's cache, then a system Chrome/Chromium. Byte-identical output needs a Chromium build that renders these cards the same way as the one the committed cards came from: chrome-headless-shell 1248 made them, and 1255 (picked up automatically after a Playwright cache update) reproduced all of them byte for byte. A build that antialiases differently would make `--check` report every card as changed; the design would be the same.
  - The card design (markup and CSS) lives in the script; change it there and regenerate every card. `robots.txt` points at `/sitemap-index.xml` (generated by `@astrojs/sitemap`).
- Lighthouse performance: ≥ 92 mobile, ≥ 96 desktop. Measured (Lighthouse 12.6.1, headless Chromium, local preview): 100 / 100 / 100 / 100 on every page, mobile and desktop, homepage with placeholder media. Re-run once real photos and the loop land.
- LCP: ≤ 2.0s on 4G.
- Accessibility, Best Practices, SEO: 100 each, non-negotiable.
- Homepage media: see Information architecture → Homepage media for formats and sizes. The loop never loads before `window` `load`.

## Out of scope (don't build without asking)

- Light mode
- MDX, case study sub-pages, blog routes
- Command menu (⌘K)
- Custom cursor
- WebGL / Three.js / 3D
- Contact form (mailto link only)
- Analytics beyond Vercel Speed Insights

Future, in this order: case study pages → command menu → writing/blog.

## References

Reference, don't copy:
- jonahseguin.com (the panel structure: full-height panels side by side, mono, lowercase, sub-pages for substance)
- rauno.me (density, monospace metadata, restraint)
- emilkowal.ski (component motion done right)

## Skills available

This project has design-engineering skills installed for AI agents:
- emil-design-eng (motion, interaction philosophy)
- design-taste-frontend (anti-slop frontend generation)
- web-design-guidelines (Vercel Labs UI audit checklist)
- make-interfaces-feel-better (Jakub Krehel, optical polish)

When implementing UI, audit against these explicitly: invoke their principles by name in your reasoning (easing, frequency, optical alignment, anti-slop pre-flight check). Run design-taste-frontend pre-flight BEFORE writing UI code, not after.
