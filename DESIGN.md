# DESIGN.md - Shin Joy Spa (Malang)

## Design Dials (Anti-Slop Direction)
- **Dial:** `ENERGY 2 / RHYTHM 2 / MOTION 2`
  - `ENERGY 2` (Quiet sanctuary hospitality: restrained limestone palette, calm typography, zero visual noise or badges)
  - `RHYTHM 2` (Steady architectural measure across split hero, editorial diptych, filmstrip, ledger, booking slip, and dark curtain footer)
  - `MOTION 2` (Hardware-accelerated scroll, curtain page transitions, and oil-fill hover states; zero permanent `will-change` and full `prefers-reduced-motion: reduce` support)

---

## Brief & Verified Facts
- **Subject:** Shin Joy Spa, a traditional Javanese and Thai massage house at `Jl. Terusan Batu Bara No. 12, Lantai 2, Kota Malang` (`2nd Floor` in EN), East Java, open daily `10.30` to `22.00 WIB` (last booking start `21.00 WIB`, 12 slots from `10:30` to `21:00`).
- **Brand Identity:** Official Shin Joy Spa three-drops organic mark (`viewBox="0 0 776 859"`) rendered in rosewood accent (`--c-accent`) beside the `SHIN JOY SPA` wordmark in the header and mobile menu, in dark/light curtain transitions (`#curtain`), and across favicons (`assets/favicon.svg`, `assets/favicon-32.png`, `favicon.ico`).
- **Contacts (Two Official WhatsApp Admins):**
  - **Admin 1 (Primary booking, composer, JSON-LD):** `0877-7789-2888` (`+62 877-7789-2888` / `https://wa.me/6287777892888`).
  - **Admin 2:** `0811-3331-232` (`+62 811-3331-232` / `https://wa.me/628113331232`).
- **Offer:** Fourteen named therapists (`Lissa`, `Cacha`, `Cia`, `Karin`, `Luna`, `Sora`, `April`, `Ivanna`, `Nadia`, `Adel`, `Naura`, `Celline`, `Vanessa`, `Olive`) and two focused packages across four formats (`60 menit`, `90 menit`, `120 menit`, `60 menit, 2 terapis`), available with warm oil or dry no-oil Thai pressure:
  - `Nezuko`: traditional Javanese strokes and light Thai stretching (`Rp199.000` / `Rp265.000` / `Rp315.000`; `Rp250.000` for 60 min, 2 therapists).
  - `Nezuko VIP`: pre-session tight-spot check-in, warm aromatic oil, and a private second-floor room with a personal soaking bathtub (`Rp299.000` / `Rp349.000` / `Rp499.000`; `Rp350.000` for 60 min, 2 therapists).
  - **Extra time (`.packages-ext`):** `Rp100.000` for `+60 menit` (1 terapis) or `+30 menit` (2 terapis), applicable to both `Nezuko` and `Nezuko VIP`.
- **Audience:** Local Malang residents and visitors planning an unhurried massage session on mobile or desktop and confirming directly via WhatsApp with zero prepayment.
- **Language:** Indonesian (`lang="id"`) authored natively in static HTML, with live English (`EN`) switching via `i18n.js` (`?lang=en` + `localStorage`).
- **Stack:** Zero-build static HTML/CSS/JS hosted on GitHub Pages (`/ShinJoy-Spa-Static/`), using self-hosted `Zodiak` and `Switzer` fonts, vendored `GSAP` + `ScrollTrigger` + `Lenis` (`assets/vendor/`), and a PJAX room-curtain router in `engine.js`.
- **Real Media & Tracked Owner-Swap Placeholders:**
  - **Real venue media live:** Official three-drops logo mark + favicons, and the real second-floor VIP room walkthrough video (`assets/media/shin-joy-tour.mp4`, `preload="none"`, + `assets/media/shin-joy-tour-poster.webp`) on `about.html#ruang-vip`.
  - **Remaining items tracked for owner swap (intentionally deferred):** `@shinjoyspa` Instagram handle confirmation; studio stand-in therapist portraits (`assets/therapists/*.webp`), illustrative specialties (`site-data.js`), and general architectural room photos (`assets/img/sanctuary-*.webp`) awaiting real Malang staff and standard-room photography.

---

## Concept & Opening Reference
- **Concept:** **Live Malang WIB Schedule + Direct WhatsApp Treatment Slip**. Every page reflects Malang's daily `10.30` to `22.00 WIB` schedule in real time, and every selection (therapist, package, duration, warm oil/dry Thai, date, start slot) updates a live WhatsApp slip ready to send to Admin 1.
- **Home Hero & Header Reference (`aesop.com`):**
  - **Header:** Single-row typography (`[mark] SHIN JOY SPA | Terapis Layanan Tentang FAQ Kontak | ID / EN | Reservasi`) on cool limestone ground `#F3F2EE` with a `1px` bottom hairline. On desktop and mobile, `Reservasi` stays outlined so the hero primary CTA owns the single solid rosewood accent above the fold.
  - **Home Hero:** Full-bleed asymmetric `44fr / 56fr` split (`min-height: clamp(580px, calc(100svh - 72px), 1008px)` so 100% zoom holds an exact viewport fold while 200% text zoom expands without clipping). Left column: live Malang WIB status row (`MALANG | HH.MM WIB` + open/last-start/closed phase), Zodiak H1 (`Pijat tradisional dan Thai, tanpa tergesa`), concise lead, solid rosewood primary CTA (`Pilih paket & jadwal ->`) + quiet secondary link (`Kenali 14 terapis ->`), and a bottom stat ledger (`Rp199.000 · 60 mnt`, `Tanpa bayar di muka`, baseline-aligned `GULIR` cue). Right column: full-bleed treatment room photograph (`fetchpriority="high"`, responsive `600w / 1040w`).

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
- **Body & UI (`--f-body`):** `Switzer` (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums` on Rupiah prices, session durations, phone digits, and Malang `WIB` times.
- **Scale:** `--t-mega`, `--t-xl`, `--t-l`, `--t-m`, `--t-body`, `--t-s` (`0.875rem`), `--t-xs` (`0.75rem`). Headings use `overflow-wrap: break-word` so 200% text zoom never overflows narrow mobile screens.

### Shape, Media & Interaction Discipline
- **Unified Shape Lock:** `0px` (`--radius-stone`) across all structural frames, buttons (`.btn`, `.hero-cta`), toggles (`.chip`, `.choice__box`, `.lang-switch__btn`, `.menu-toggle`, `.mobile-menu__close`), skip link, inputs, video frame, and cursor follower. Zero mixed pill rounding.
- **Tap Targets, Focus & WCAG 2.1 AA:** Every interactive control meets at least `44x44px`. Verified `0` `axe-core` violations and `0` incomplete contrast items across all 5 main pages in both ID and EN (including WCAG 2.5.3 Label in Name on all Admin 1 / Admin 2 copy buttons).
- **Cursor Follower Restraint:** Custom tilted cursor tags (`PILIH` / `SELECT`) appear strictly on portrait/roster targets (`.team__link`, `.roster-row__link`) offset clear of text; resting cursor hides on scroll and idle so buttons and phone numbers are never occluded.
- **Responsive Portraits & WPO:**
  - All 14 therapist portraits ship in 4 sizes: `640x800` (desktop 2x stage & gallery), `480x600` (2x mobile / 1x desktop gallery), `320x400` (1x mobile swipe rail), and `132x165` (`-132.webp`, 3x Retina thumbnails for `about.html` mobile `.roster-row__thumb` and `engine.js` picker/slip thumbnails, cutting thumbnail weight by `~91%`).
  - Mobile touch-rail warming preloads only the first 4 visible/adjacent therapist slides so offscreen cards remain natively lazy-loaded.
  - Landscape sanctuary images (`sanctuary-hero`, `sanctuary-ritual`, `sanctuary-oil-detail`, `sanctuary-corridor`, `sanctuary-courtyard`) serve responsive `srcset` (`600w / 640w / 800w / full`).
  - The VIP room tour video (`about.html#ruang-vip`) uses `preload="none"`, `poster`, `controls`, and `playsinline` with zero autoplay so initial page weight adds only the `22 KB` poster until played.
- **Form Validation:** Both the Home reservation date input (`#reservation-date`) and Contact quick composer (`#contact-message`) expose inline `role="alert"` / `aria-live="polite"` errors, `aria-invalid` borders, and focus restoration.
- **Subpage Operating Hours Strip:** Static single-line Malang `WIB` status (`MALANG | HH.MM WIB`, open/last/closed phase) refreshed every 30s in text only.

### Motion Language
- **Single scroll clock:** `Lenis` runs on `gsap.ticker` (disabled automatically under `prefers-reduced-motion: reduce`).
- **Transitions:** Linen/Dark Room Curtain (`#curtain`) carries the three-drops mark and destination room title during PJAX swaps; Back navigation settles hover state cleanly (`html.is-nav-settling`).
- **Reduced motion & efficiency:** Zero permanent `will-change`; footer sculpture drift pauses offscreen via `IntersectionObserver` and disables under `prefers-reduced-motion: reduce`.

---

## Page Architecture & Structural Justifications

1. **`index.html` (Beranda):** Split Aesop hero -> Ritual craft diptych (`10.30 · 22.00` hours) -> **Pinned Editorial Team Gallery** (`#terapis`, modeled on `duo-studio.co/studio`: sticky stage, bottom-left scroll cue `Geser untuk melihat semua ->`, 14 `4:5` responsive studio portraits with `10px` gutter, alternating 4-value integer `clip-path` reveals at `visRatio >= 0.36`, `±15%` viewport-normalized counter-parallax, and closing `.team__outro` booking plate beside `Olive`; native horizontal swipe rail on `< 900px`; balanced 2-column closing grid under reduced motion) -> Subgrid `Nezuko` vs `Nezuko VIP` ledger + `.packages-ext` extra-time strip + 3-column venue info strip (`#layanan`) -> Live treatment slip & WhatsApp reservation builder routed to Admin 1 (`#reservasi`).
2. **`services.html` (Layanan & Harga):** Interactive duration finder hero (`60`, `90`, `120`, `2 Terapis`) -> Side-by-side package ledger + `.packages-ext` extra-time strip -> Warm oil vs dry Thai split -> Proportional 4-row duration tempo guide.
3. **`about.html` (Tentang & Terapis):** Statement + corridor banner hero -> Philosophy & 3 numbered principles (`21.00` last start / `22.00` close) -> **Second-floor VIP room walkthrough video** (`#ruang-vip`, `9:16` click-to-play video + architectural facts ledger + Nezuko VIP CTA) -> 3-step visit cadence (`.cadence-grid`) -> Sticky `640x800` portrait stage + 14-therapist roster index with `132x165` mobile thumbnails (`#daftar-terapis`).
4. **`faq.html` (FAQ):** Dossier header with Expand/Collapse all -> Sticky category index (`03 / 04 / 02`) + Malang hours card (`10.30 - 22.00 WIB`) paired with `9` native `<details>` answers (including extra-time rates and `Lantai 2` address).
5. **`contact.html` (Kontak & Lokasi):** Courtyard architecture hero + Admin 1 WhatsApp CTA -> `4`-column (desktop) / `2x2` (tablet) / `1`-column (phone) direct channels ledger featuring both Admin 1 (`0877-7789-2888`) and Admin 2 (`0811-3331-232`) with direct WA + copy buttons, `@shinjoyspa`, `10.30 - 22.00 WIB` hours, and `Lantai 2` address -> Quick WhatsApp composer with live preview and empty-message validation.
6. **`404.html` (Halaman Tidak Ditemukan):** Subpath-safe base resolution via `document.createElement("base")`, live Malang hours line, and direct links back to Home and Services.

### Written Justifications
- **Why `about.html` uses 3 horizontal visit steps (`.cadence-grid`):** A Shin Joy Spa visit follows 3 real chronological stages (1. send WhatsApp details and confirm a room at `Lantai 2`, 2. choose warm oil or dry pressure in the room, 3. unhurried close before stepping back out).
- **Why all 6 pages share the dark editorial curtain footer (`.site-footer`, Exo Ape reference):** Grounded in `#161412` with the `Ruang Tenang` display lockup and travertine stone-tray sculpture, the footer organizes location (`Jl. Terusan Batu Bara No. 12, Lantai 2`, `10.30 - 22.00 WIB`, plus Admin 1 and Admin 2 click-to-copy numbers), 5 internal routes, 4 utility links (WhatsApp, Instagram, Google Maps, Back to top), and a direct `Reservasi` arrow action above the live Malang WIB colophon.
