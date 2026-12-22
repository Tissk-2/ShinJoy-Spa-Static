# Handoff - Shin Joy Spa v2 (static)

Last updated: 2026-12-22 · Repo: `Tissk-2/ShinJoy-Spa-Static` · Live files: this folder.

## What this is

A static, no-database version of the Shin Joy Spa website (v1 was Laravel + Inertia +
Vue with bookings, admin and Telegram). The goal here: zero server cost, the therapists
as the main attraction, and reservations that hand off to WhatsApp with the customer's
choices pre-filled.

No build step, no dependencies, no CDN requests. Open `index.html` in a browser and it
runs. Deploy the folder to any static host (GitHub Pages, Vercel, Netlify).

## Files

| File | What it does |
|---|---|
| `index.html` | Home: Counter booking hero, therapist stage, menu, reservation builder, footer |
| `services.html` | Nezuko and Nezuko VIP breakdown, catalogue prices, comparison, duration guide |
| `about.html` | Grounded approach copy, 3-step visit flow, all 14 therapist links |
| `faq.html` | 8 honest Q&As in 3 groups, native `<details>` with Expand/Collapse all |
| `contact.html` | Contact details plus a quick WhatsApp message composer |
| `styles.css` | Shared styles. Opens with the Hallmark stamp (shape, theme, gates, waivers) |
| `tokens.css` | Token layer: spacing, type scale, brand colours (OKLCH), faces |
| `base.css` | Resets and base element styles shared across pages |
| `script.js` | Therapist stage engine (pinned scroll on desktop, swipe carousel otherwise) |
| `reservation.js` | Reservation builder, WhatsApp message, live price, hero counter sync |
| `i18n.js` | Indonesian baked into HTML, English swapped via `?lang=` or `localStorage` |
| `site.js` | Responsive navbar, FAQ toggle-all, contact composer |
| `assets/fonts/` | Marcellus + Mulish (self-hosted woff2) |
| `assets/therapists/` | 14 portraits, 4:5 framing (Lissa through Olive) |
| `anti-slop/` | Two audit reports (findings with rule references) |
| `.hallmark/` | Hallmark's before-record, screenshots, compare page and run log for the 2026-12-22 redesign |
| `design.md` | Locked editorial/brand system written from `tokens.css` for later Hallmark runs |

## Locked owner decisions

1. **Primary colour is pure white** (`oklch(100% 0 0)`), including `#terapis` (no dark
   band mid-page, no cream paper). Only `.site-footer` is dark (`--color-ink`), with
   lightened rosewood (`--color-accent-on-dark`).
2. **Hero is a Hallmark `Counter` booking-time hero**: hairline booking well, 2-line
   `<h1>`, synced two-way with `#reservasi`.
3. **`#terapis` gallery**:
   - Full `100dvh` edge-to-edge white stage; home header is `position: relative`, not
     sticky, so nothing slices the top sphere.
   - Bright, natural, un-dimmed portraits. Captions sit on a 72px pure-white strip
     directly below each portrait.
   - Two 3-tone upper-left-lit rosewood spheres sit behind the cards; single-hue
     blush-to-rosewood Title-Case "Terapis" backdrop word; pale rosewood cursor ring
     with side chevrons in pinned mode.
   - Motion: Lenis-style exponential scroll damping, pre-entry approach, brief resting
     breath, `easeInOutCubic` centre-to-left opaque fan-out, ramped horizontal pan,
     drag scrubbing, keyboard arrows/Home/End, polite `aria-live` status, and native
     swipe carousel fallback on mobile, no-JS or reduced motion.
4. **Zero-build static HTML/CSS/JS** (no React/Tailwind/Motion migration, no external
   CDN deps).
5. **Palette and copy constraints**: Marcellus + Mulish self-hosted; rosewood accent
   (`hue 15`); shape lock (`0px` editorial portraits, `6px` panels/inputs/slots, `pill`
   buttons/toggles); zero em-dashes, en-dashes, ASCII ellipses, eyebrows or `01/02/03`
   step prefixes.

## What works

- **Hero**: Counter booking-time hero, white canvas, 2-line headline on desktop and
  phone.
- **Therapist stage**: 14 cards on a white stage. Desktop: the section pins and the row
  fans out sideways as you scroll. Mobile, no-JS or reduced motion: a native snap
  carousel with visible portraits. Keyboard: arrow keys / Home / End step the row, and
  a polite live region announces position.
- **Menu and services**: both packages and every duration variant with the real
  catalogue prices, plus the dedicated services page.
- **Reservation builder**: package, duration, therapist, date, time and name feed a
  summary, a live price, and a `wa.me` link rebuilt on every change. URL query
  pre-selection works for `?package=`, `?duration=`, `?time=` and `?therapist=`.
- **Bilingual**: Indonesian is baked into the HTML (zero-flash, SEO and no-JS safe);
  English swaps through `?lang=en` or the toggle, persisted in `localStorage`.
- **Accessibility**: skip link, 44px minimum touch targets, control contrast, forced
  colors styles, reduced-motion path.

## Placeholders to replace before launch

1. **WhatsApp number**: displayed `+62 812-3456-7890`, linked `wa.me/6281234567890`.
   Live in `index.html`, `services.html`, `about.html`, `faq.html`, `contact.html`,
   `site.js` (`WA_NUMBER`) and `reservation.js` (`WA_NUMBER`).
2. **Therapist photos**: AI-generated stand-ins (Lissa, Cacha, Cia, Karin, Luna, Sora,
   April, Ivanna, Nadia, Adel, Naura, Celline, Vanessa, Olive). Replace each file at
   `assets/therapists/<name>.jpg` keeping 4:5 or 3:4 framing.
3. **Therapist specialties**: every card says "Terapis". Real specialties can replace
   the shared label when supplied.
4. **Hours and address**: "Setiap hari, 09.00-21.00" and "Malang, Jawa Timur" are
   unconfirmed; the exact street address is shared on WhatsApp confirmation.
5. **Instagram**: `@shinjoyspa` is a guess.

## Known open issues

- Five unused legacy portraits remain in `assets/therapists/`: `ayu.jpg`, `bayu.jpg`,
  `dimas.jpg`, `putri.jpg`, `sekar.jpg`.
- Hero time shortcuts show 6 even hours (10:00 to 20:00) while `#reservasi` offers all
  12 hours (09:00 to 20:00). Choosing an odd hour in the form clears the hero
  selection; expanding the hero to 12 slots is a design decision still open.
- Copy, contact facts and portraits are placeholders (see above).
- Review tooling in `anti-slop/` still lists older findings; contrast and touch-target
  items were addressed in `tokens.css`, `base.css` and `styles.css`.

## How the therapist stage works (if you touch it)

`script.js` is progressive enhancement: the base layout is a swipe carousel with
portraits visible by default. With JS active it adds `.is-enhanced` to the section; on
viewports >= 761px with motion allowed it adds `.is-pinned`. Everything it needs is in
the markup as `data-team-*` attributes plus the `.team__card`, `.team__frame`,
`.team__photo`, `.team__caption` classes. The row's width, height and scroll distance
are measured from the DOM, so adding or removing cards needs no JS changes. Scroll
damping uses `lambda = 8.5` (`1 - Math.exp(-8.5 * dt)`); tune between 6.5 (floatier)
and 10.5 (snappier).

## Where things stand in review tooling

- Full redesign (editorial, Bento Grid, brand): all 5 pages rebuilt on `tokens.css`
  and `base.css`. `#terapis` and its CSS stay byte-identical; `index.html` is untouched.
- Hallmark linter across all 5 pages (`--genre editorial --render --kept`): 0 FAIL,
  0 open REFLEX, 0 WARN, 38 WAIVED (house-style gates 7b, 22, 29, 2b), 5 NOTE (58
  word counts). `kept`: links 31/32 (1 dropped: the live WhatsApp URL embeds today's
  date and is rebuilt by `reservation.js`), fields 8/8, script hooks 83/83, headings
  42/42, figures 23/23; before 0 FAIL, 13 REFLEX. Hero review: `ship` (generic
  headline carried to the owner, counter panel at 60.4% of the fold). Finish review:
  `fix`, 3 findings resolved on recapture. Compare: `.hallmark/compare.html`.
- Impeccable critique for the homepage: `.impeccable/critique/2026-12-19T17-24-55Z__index-html.md`
  (predates the Counter hero and white `#terapis` redesign).
- `node --check` passes for all four scripts; 375/1440/1920, no-JS and `?lang=en`
  smoke tests show no console errors or horizontal overflow.

## Next steps, in order of value

1. Real contact facts (number, Instagram, hours, address) across the 5 pages and 2 JS
   files.
2. Real therapist photos and specialties.
3. Decide whether the hero time picker should expose all 12 hourly slots.
4. Delete or archive the 5 unused legacy portraits once confirmed.
5. Deploy to a static host and re-test on mobile, no-JS and reduced motion.
