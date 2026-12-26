# DESIGN.md - Shin Joy Spa (Malang)

## Design Dials (Anti-Slop Direction)
- **Dial:** `ENERGY 2 / RHYTHM 2 / MOTION 2`
  - `ENERGY 2` (Quiet sanctuary hospitality: restrained limestone palette, calm typography, zero visual noise or badges)
  - `RHYTHM 2` (Steady architectural measure across split hero, editorial diptych, filmstrip, ledger, and booking slip)
  - `MOTION 2` (Hardware-accelerated scroll, curtain page transitions, and oil-fill hover states; zero infinite animations longer than 5s)

---

## Brief & Verified Facts
- **Subject:** Shin Joy Spa, a traditional Javanese and Thai massage sanctuary at `Jl. Terusan Batu Bara No. 12, Kota Malang`, East Java (`7°58′S 112°38′E`), open daily `09.00` to `21.00 WIB` (last start `20.00 WIB`).
- **Contact:** WhatsApp booking desk at `0811-3331-232` (`+62 811-3331-232` / `https://wa.me/628113331232`).
- **Offer:** Fourteen named therapists (`Lissa`, `Cacha`, `Cia`, `Karin`, `Luna`, `Sora`, `April`, `Ivanna`, `Nadia`, `Adel`, `Naura`, `Celline`, `Vanessa`, `Olive`) and two focused packages across four formats (`60 menit`, `90 menit`, `120 menit`, `60 menit, 2 terapis`), available with warm herbal oil or dry no-oil Thai pressure:
  - `Nezuko`: balanced full-body traditional and Thai massage (`Rp199.000` to `Rp315.000`; `Rp250.000` for 60 min, 2 therapists).
  - `Nezuko VIP`: targeted tension mapping, warm aromatic herbal oil blend, and a private suite with a personal soaking bathtub (`Rp299.000` to `Rp499.000`; `Rp350.000` for 60 min, 2 therapists).
- **Audience:** Local Malang residents and visitors planning an unhurried massage session on mobile or desktop and confirming directly via WhatsApp with zero prepayment.
- **Language:** Indonesian (`lang="id"`) authored natively in static HTML, with live English (`EN`) switching via `i18n.js` (`?lang=en` + `localStorage`).
- **Stack:** Zero-build static HTML/CSS/JS hosted on GitHub Pages (`/ShinJoy-Spa-Static/`), using self-hosted `Zodiak` and `Switzer` fonts, vendored `GSAP` + `ScrollTrigger` + `Lenis` (`assets/vendor/`), and a PJAX room-curtain router in `engine.js`.
- **Remaining placeholders tracked for owner swap (Audit 003 Finding 1, intentionally deferred by owner):**
  - `@shinjoyspa` Instagram handle (unconfirmed).
  - Studio stand-in therapist portraits (`assets/therapists/*.webp`), illustrative specialties (`site-data.js`), and architectural sanctuary photos (`assets/img/sanctuary-*.webp`) awaiting real Malang venue and staff photography.

---

## Concept & Opening Reference
- **Concept:** **Dua Belas Jam Malang + Live WhatsApp Treatment Slip**. The site presents Shin Joy Spa around Malang's daily `09.00` to `21.00 WIB` schedule and lets every choice (therapist, package, duration, oil/dry style, date, start hour) stamp straight onto a live WhatsApp slip.
- **Home Hero & Header Reference (Owner Override, R-30):** Strictly modeled on `aesop.com` per explicit owner direction:
  - **Header:** Plain single-row typography (`SHIN JOY SPA | Terapis Layanan Tentang FAQ Kontak | ID / EN | Reservasi`) on cool limestone ground `#F3F2EE` with a `1px` bottom rule. No pills, no badges, no meridian strip on Home.
  - **Home Hero:** Full-bleed asymmetric `44fr / 56fr` split (`min-height: clamp(580px, calc(100svh - 72px), 1008px)` so 100% zoom holds an exact viewport fold while 200% text zoom expands without clipping). Left column: `Malang · 09.00 hingga 21.00 WIB` eyebrow, monochrome Zodiak H1 (`Ketenangan yang dirawat dengan tangan yang sabar`), concise lead, and one sharp `0px` rectangular outline CTA (`Susun reservasi ->`). Right column: full-bleed edge-to-edge sanctuary treatment room photograph (`fetchpriority="high"`). No docked bottom session strip on Home.

---

## Art Direction System

### Palette (3 Neutrals + 1 Rosewood Accent)
| Role | Token | Hex | Verified Contrast |
|---|---|---|---|
| Ground | `--c-bg` | `#F3F2EE` | Highland limestone canvas |
| Surface | `--c-surface` | `#E8E5DD` | Honed river-stone panels |
| Elevated surface | `--c-surface-2` | `#FAF9F6` | Inputs, package cards |
| Primary ink | `--c-fg` | `#171514` | `16.25:1` on `--c-bg` |
| Soft ink | `--c-fg-soft` | `#302C29` | `12.52:1` on `--c-bg` |
| Muted ink | `--c-muted` | `#57524C` | `6.90:1` on `--c-bg`, `6.14:1` on `--c-surface` |
| Decorative hairline | `--c-line` | `rgb(23 21 20 / 0.14)` | Section dividers only |
| Control boundary | `--c-line-strong` | `#767169` | `4.32:1` on `--c-bg`, `3.85:1` on `--c-surface`, `4.60:1` on `--c-surface-2` (WCAG 1.4.11 PASS) |
| Accent | `--c-accent` | `#6E1F2A` | Rosewood lacquer (`9.91:1` on `--c-bg`, `8.8:1` on `--c-surface`) |
| Accent ink | `--c-accent-ink` | `#F7F5F1` | `10.19:1` on `--c-accent` |
| Dark band / Footer | `--c-dark` | `#161412` | Volcanic timber (`#F2EFEA` ink `16.02:1`, `#B5ADA3` muted `8.10:1`, `#DFA0A7` accent `8.51:1`) |

### Typography
- **Display (`--f-display`):** `Zodiak` (`400`, `400 italic`, `500`), self-hosted WOFF2.
- **Body & UI (`--f-body`):** `Switzer` (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums` on Rupiah prices, session durations, and Malang `WIB` times.
- **Scale:** `--t-mega`, `--t-xl`, `--t-l`, `--t-m`, `--t-body`, `--t-s` (`0.875rem`), `--t-xs` (`0.75rem`). Headings use `overflow-wrap: break-word` so 200% text zoom never overflows narrow mobile screens.

### Shape & Interaction Discipline
- **Unified Shape Lock:** `0px` (`--radius-stone`) across all structural frames, buttons (`.btn`, `.hero-cta`), toggles (`.chip`, `.choice span`, `.lang-switch__btn`, `.menu-toggle`, `.mobile-menu__close`), skip link, inputs, and cursor follower. Zero mixed pill rounding.
- **Tap Targets & Cursors:** Every interactive control meets at least `44x44px` (`ID`/`EN` toggles, desktop nav links including `FAQ`, `services.html` duration chips, footer links). Base CSS assigns `cursor: pointer` to all clickable controls including `label[for]` and `cursor: not-allowed` to `:disabled` and `[aria-disabled="true"]`.
- **Directional Arrows (R-08):** Arrows (`icon-arrow`) are reserved strictly for purposeful directional handoffs: Home Aesop hero CTA, external WhatsApp submit buttons, FAQ downward section jumps, and the 404 return-home CTA (9 total across 6 pages).
- **Subpage Operating Hours Strip:** Subpages display a calm static single-line Malang `WIB` status (`Malang · WIB`, current clock, open/closed status) refreshed every 30s in text only, with zero pulsing dot and zero looping gradient animation.
- **Form Validation (R-27):** Both the Home reservation date input (`#reservation-date`) and Contact quick composer (`#contact-message`) expose inline `role="alert"` / `aria-live="polite"` error messages, `aria-invalid` borders, and focus restoration when submitted incomplete or with a past date.

### Motion Language
- **Single scroll clock:** `Lenis` runs on `gsap.ticker` (disabled automatically under `prefers-reduced-motion: reduce`).
- **Transitions:** Linen Room Curtain (`#curtain`) carries the destination room title during PJAX swaps; instant short fade under reduced motion.
- **No infinite loops >5s:** Removed all continuous idle drift, wave, and pulse loops. No permanent `will-change: transform` on resting layers.

---

## Page Architecture & Structural Justifications (R-31 / R-05)

1. **`index.html` (Beranda):** Split Aesop hero -> Ritual craft diptych -> **Pinned Editorial Team Gallery** (`#terapis`, modeled strictly on `duo-studio.co/studio` per explicit owner selection under R-30: vertically centered sticky stage, masked uppercase eyebrow + quiet roster link on one hairline row, alternating vertical `clip-path` entry reveal on odd/even slides, all 14 sharp `0px` `4:5` studio portraits with `10px` gutter starting and ending centered while vertical downward scroll glides the rail linearly right to left at `1.15x` runway ratio with `±15%` viewport-normalized internal counter-parallax (`transform-origin: 50% 10%`) and minimal 2-line name + specialty captions; native horizontal swipe rail on tablet/mobile `< 900px`; unclipped responsive grid under reduced motion and 200% zoom) -> Subgrid `Nezuko` vs `Nezuko VIP` rate ledger (`#layanan`) -> Live treatment slip & WhatsApp builder (`#reservasi`).
2. **`services.html` (Layanan & Harga):** Interactive duration finder hero (`60`, `90`, `120`, `2 Terapis`) -> Side-by-side package ledger -> Warm oil vs dry Thai split -> Proportional 4-row duration tempo guide.
3. **`about.html` (Tentang & Terapis):** Statement + corridor banner hero -> Philosophy & 3 numbered principles -> 3-step visit cadence -> Sticky portrait stage + 14-therapist roster index (`#daftar-terapis`).
4. **`faq.html` (FAQ):** Dossier header with Expand/Collapse all -> Sticky category index (`3` groups) paired with `8` native `<details>` answers.
5. **`contact.html` (Kontak & Lokasi):** Courtyard architecture hero + direct WhatsApp CTA -> `4`-column (desktop) / `2x2` (tablet `561px` to `960px`) / `1`-column (phone `<= 560px`) direct channels ledger -> Quick WhatsApp composer with live preview and empty-message validation.
6. **`404.html` (Halaman Tidak Ditemukan):** Subpath-safe base resolution via `document.createElement("base")` (no `document.write`), static Malang hours line, and direct links back to Home and Services.

### Written Justifications (R-31 / R-05)
- **Why `about.html` Section 3 uses 3 horizontal visit steps (`.cadence-grid`):** A Shin Joy Spa appointment consists of 3 actual chronological phases (1. send WhatsApp slip and confirm room, 2. select warm oil or dry pressure on arrival, 3. post-session tea and unhurried departure). Reducing or splitting those stages would obscure the real guest sequence.
- **Why all 6 pages use a 4-column footer (`.footer__grid`):** The footer organizes 4 distinct reference groups required by a local venue without filler: (1) concise venue summary, (2) 5 internal site routes, (3) 3 external direct links (WhatsApp `0811-3331-232`, Instagram, Google Maps), and (4) Malang daily hours plus street address (`Jl. Terusan Batu Bara No. 12`). At tablet widths (`<= 900px`) it shifts to `2x2`, and at phone widths (`<= 540px`) to `1` column.
