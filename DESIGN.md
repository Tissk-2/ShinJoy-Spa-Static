# DESIGN.md — Shin Joy Spa (Malang)

## Phase 0: Brief
- **Subject:** Shin Joy Spa, a traditional and Thai massage sanctuary in Malang, East Java (`-7.98° S, 112.63° E`), open daily `09.00–21.00 WIB` (last start `20.00 WIB`). Fourteen named therapists (`Lissa`, `Cacha`, `Cia`, `Karin`, `Luna`, `Sora`, `April`, `Ivanna`, `Nadia`, `Adel`, `Naura`, `Celline`, `Vanessa`, `Olive`) and two curated massage packages (`Nezuko` and `Nezuko VIP`) across four formats (`60 menit`, `90 menit`, `120 menit`, `60 menit, 2 terapis` / four-hands synchronized care), available with warm oil or dry Thai pressure/stretching.
- **Audience:** Local Malang residents, weekend highland visitors, and professionals seeking genuine unhurried body care — mostly browsing on mobile first or planning a session on desktop before confirming via WhatsApp.
- **Job:** Make a visitor feel the physical quiet of a real Malang sanctuary within 3 seconds, let them meet the 14 therapists honestly, compare Nezuko vs Nezuko VIP clearly, and stamp their choices into a pre-filled WhatsApp reservation with zero backend cost.
- **Language:** Indonesian (`lang="id"`) authored natively in static HTML, with full live English (`EN`) switching via `i18n.js` (`?lang=en` + `localStorage`).
- **Stack:** Zero-build static HTML/CSS/JS (respecting the existing repository's zero-server-cost, zero-CDN architecture) powered by self-hosted `GSAP` (`ScrollTrigger`, `SplitText`) + `Lenis` vendored in `assets/vendor/`, plus a lightweight PJAX curtain router for continuous cross-page transitions on a single `gsap.ticker` clock.
- **Explicit placeholders / owner facts to replace before launch:**
  - WhatsApp number (`+62 812-3456-7890` / `wa.me/6281234567890`) — placeholder from v2 handoff; never promoted as giant hero display type.
  - Instagram handle (`@shinjoyspa`) — unconfirmed placeholder.
  - Exact street address — shared upon WhatsApp confirmation; Malang, Jawa Timur listed publicly.
  - Therapist portraits & specialties — cohesive studio-art-directed stand-in portraits (`assets/therapists/*.webp`) and plausible specialty labels (Traditional, Thai stretching, Neck & shoulders, Aromatherapy oil, Deep pressure, Four-hands rhythm) marked for owner swap with real staff photography.

---

## Phase 1: Concept (3 Territories)

| | A. Tempo Tekanan (Material & Craft) | B. Dua Belas Jam Malang (Place & Climate) | C. Lembar Perawatan (Formal System) |
|---|---|---|---|
| **Territory** | Craft & material of touch | Place, highland climate & opening hours | Formal system (intake slip) |
| **Idea** | The site moves at the cadence of a 60–120 minute massage session: slow pressure settling, measured duration bars, and tactile oil/dry states. | Built around Malang's cool highland light across Shin Joy Spa's 12 hourly appointment slots (`09.00–21.00 WIB`), a living sanctuary clock, calm limestone daylight, and oil-glide photography govern every page. | The whole site is a physical spa intake folio across 5 leaves; every therapist, package, duration, or hour clicked stamps straight onto a persistent WhatsApp slip. |
| **Anchor** | Four exact treatment durations (`60`, `90`, `120`, `60×2`) with oil or dry pressure | Malang highland climate (`-7.98° S, 112.63° E`) and exact `09.00–21.00 WIB` schedule | Zero-backend WhatsApp booking slip + 14 named therapists + 2 packages |
| **Layout** | Duration-proportional bands | Architectural four-corner frame + distinct editorial room per page | Ruled intake columns + persistent corner booking slip |
| **Motion verb** | Press and release | Glide and settle (like warm oil and a linen room curtain) | Fold and stamp |
| **Type voice** | Soft serif + humanist sans | Zodiak sculptural serif + Switzer Swiss grotesk | Boska + Azeret Mono |
| **Signature** | Breath tempo scrub across the hero | Live Malang WIB meridian & room-curtain transitions + pinned therapist filmstrip & cursor-preview index | Cross-page stamped intake slip synchronizing all choices into WhatsApp |
| **Screenshot** | Duration rhythm ledger | Asymmetric architectural hero: limestone daylight, sculptural serif headline, warm sanctuary ritual photo, and sleek horizontal slot bar | Corner intake slip filling in live across pages |
| **Scores (O / F / Fe / P↓)** | 4 / 4 / 4 / 3 | 4 / 5 / 5 / 2 | 5 / 5 / 5 / 2 |

**Selected concept:** **Concept B ("Dua Belas Jam Malang" — Highland Sanctuary Hours)** paired with **Concept C's live cross-page Treatment Slip** for booking utility and 404 voice.
**Reason:** Anchored squarely in Shin Joy Spa's real world (Malang's cool mountain air, twelve exact hourly slots `09.00–21.00 WIB`, fourteen therapists, and zero-backend WhatsApp intake), scaling cleanly across every page, the footer, and the 404 without gimmicks.

### Concept Card
- **Idea:** Shin Joy Spa is presented as a quiet Malang highland sanctuary governed by its twelve daily session hours (`09.00–21.00 WIB`), where a living sanctuary meridian breathes at rest while every choice — therapist, package, duration, and start hour — glides directly onto a live WhatsApp treatment slip.
- **Metaphor:** Entering a cool highland limestone pavilion in Malang where linen room curtains draw softly between spaces, warm oil glides without rush, and your appointment card fills itself in as you choose.
- **Signature:** One-clock **Sanctuary Meridian & Linen Curtain** driver (`engine.js` + `sanctuary.js`) — continuous room-curtain page transitions carrying the destination room title, a live Malang WIB operating-hour meridian ticking gently at rest, a compact 60fps pinned therapist portrait filmstrip on Home (`#terapis`), and an interactive 14-therapist roster index with velocity-tilting cursor preview on About (`about.html`).
- **Emotion:** Within 3 seconds, the temperature drops two degrees — crisp highland air, quiet plaster light, zero clutter, and unmistakable clarity on price, hours, and how to book.
- **Motion verb:** **Glide and settle** — viscous, zero-bounce `expo.out` entrances, smooth `expo.inOut` linen curtain sweeps, direction-aware oil-fill CTA floods, and subtle continuous meridian drift at rest.
- **Screenshot:** Desktop hero: cool highland limestone ground, monumental Zodiak serif headline optically aligned left, warm sunlit sanctuary treatment photograph right, live Malang WIB meridian bar at top, and the calm live slot-and-price counter docked cleanly below — every frame composed like an architectural spa monograph.

---

## Phase 2: Art Direction System

### Palette (Highland Limestone & Volcanic Timber)
Deliberately rejects warm cream + terracotta/blush-pink clichés in favor of cool Malang mountain limestone, dark volcanic basalt timber, and Shin Joy's deep rosewood lacquer used with restraint.

| Role | Token | Hex | Usage & Contrast |
|---|---|---|---|
| Ground | `--c-bg` | `#F3F2EE` | Cool highland limestone canvas |
| Surface | `--c-surface` | `#E8E5DD` | Honed river-stone panels, booking bar, table tint |
| Surface elevated | `--c-surface-2` | `#FAF9F6` | Inputs, subtle lifted cards |
| Ink | `--c-fg` | `#171514` | Volcanic basalt text (`16.3:1` on `--c-bg`) |
| Muted ink | `--c-muted` | `#59544E` | Weathered stone secondary text (`6.6:1` on `--c-bg`, `5.8:1` on `--c-surface`) |
| Line | `--c-line` | `rgba(23, 21, 20, 0.14)` | Crisp `1px` architectural hairlines |
| Accent | `--c-accent` | `#6E1F2A` | Shin Joy Rosewood Lacquer (`8.9:1` on `--c-bg`, `7.8:1` on `--c-surface`) |
| Accent ink | `--c-accent-ink` | `#F7F5F1` | Chalk ink on rosewood fill (`9.2:1`) |
| Curtain / Dark band | `--c-dark` | `#161412` | Nocturnal volcanic timber for room-curtain transitions & footer |
| Dark fg | `--c-dark-fg` | `#F2EFEA` | Limestone ink on dark (`15.8:1`) |
| Dark muted | `--c-dark-muted` | `#B3ABA1` | Soft stone on dark (`7.4:1`) |
| Dark accent | `--c-dark-accent` | `#DFA0A7` | Pale rosewood on dark (`8.3:1`) |

### Typography (Self-hosted via Fontshare `font.mjs`)
- **Display (`--f-display`):** **Zodiak** (`400`, `400 italic`, `500`) — sharp, contemporary sculptural serif with crisp wedge serifs and refined italics (zero Playfair/Fraunces/Instrument Serif reflex).
- **Body & UI (`--f-body`):** **Switzer** (`400`, `500`, `600`) — neutral Swiss neo-grotesk with crisp `tabular-nums` for Rupiah prices, session durations, and Malang `WIB` timestamps.
- **Fluid Scale:**
  - `--t-mega: clamp(3.1rem, 1.4rem + 5.8vw, 6.75rem)` (`line-height: 0.96`, `letter-spacing: -0.035em`, mobile `line-height: 1.04` so descenders never collide)
  - `--t-xl: clamp(2.25rem, 1.35rem + 3.2vw, 4.25rem)` (`line-height: 1.02`, `letter-spacing: -0.028em`)
  - `--t-l: clamp(1.55rem, 1.2rem + 1.3vw, 2.35rem)` (`line-height: 1.12`, `letter-spacing: -0.02em`)
  - `--t-m: clamp(1.18rem, 1.06rem + 0.45vw, 1.45rem)` (`line-height: 1.3`)
  - `--t-body: clamp(1rem, 0.96rem + 0.16vw, 1.0625rem)` (`line-height: 1.6`, max measure `58ch`)
  - `--t-s: 0.875rem` | `--t-xs: 0.75rem`

### Grid, Rhythm & Shape
- **Grid:** 12-column fluid desktop grid (`--gutter: clamp(1.125rem, 0.6rem + 1.8vw, 2.75rem)`, max container `1440px`), 4-column mobile grid at `390px`. Primary vertical alignment hangs strictly on column lines `1`, `5`, and `8`.
- **Shape lock (1 rule):** Structure and imagery are **sharp architectural stone (`0px` radius)**; interactive touch pills and toggles are **smooth river pebbles (`999px` pill)**. Zero mixed `6px`/`12px` card-kit rounding.
- **Vertical rhythm moods:** Hero (`100svh` architectural composition), Ritual Diptych (airy `clamp(5rem, 9vw, 9rem)`), Pinned Therapist Filmstrip (`100dvh` stage, compact ~`3,400px` total pin runway instead of `13,756px`), Package Ledger (normal `clamp(4rem, 7vw, 7rem)`), Reservation Ticket (airy), Footer Finale (dark full-bleed).

### Motion Language & Micro-interactions (1 treatment per role)
- **Single clock:** All scroll (`Lenis`), triggers (`ScrollTrigger`), reveals (`SplitText`), idle meridian drift, and hover physics run on `gsap.ticker` (zero standalone `requestAnimationFrame` loops, zero `addEventListener('scroll')` jitter).
- **Eases:** `ease.out = 'expo.out'`, `ease.inOut = 'expo.inOut'`, `ease.soft = 'power3.out'`.
- **Continuity:**
  - **No blocking loader** (hospitality booking needs instant `< 1.5s` throttled mobile LCP); orchestrated `data-intro` hero reveal finishes within ~`1.3s`.
  - **Linen Room Curtain transition (`#curtain`):** Intercepting internal links fetches the target HTML in parallel while a full-bleed dark-timber curtain carrying the destination room name & Malang WIB hour glides up (`0.65s expo.inOut`), swaps `<main>` + `<head>` metadata + nav state, resets scroll to `0`, and lifts off smoothly (`0.72s expo.inOut`) as the new hero intro plays. Instant short fade (`0.18s`) under `prefers-reduced-motion`.
- **Micro-interactions (strictly 1 treatment per role, all reachable on `:focus-visible`, wrapped in `@media (hover: hover)`):**
  1. **Primary CTAs & filled/outline pills (`[data-fill]`):** Direction-aware **oil-fill flood** (`clip-path: circle()` expanding from pointer entry coordinates) inverting foreground/background cleanly at AA contrast.
  2. **Header nav links & brand mark (`.roll`):** Vertical **text glide** inside a clipped line (`.roll` twin span gliding `-105% → 0%`) + drawn `1px` rosewood underline for `aria-current="page"`.
  3. **Inline editorial links (`.link-glide`):** Rest-state `1px` underline that sweeps full width + rises into a crisp `2px` hairline while its trailing `→` glides `+5px`.
  4. **Interactive toggle pills / slots / language switch (`.chip`, `.lang-switch__btn`):** Even when `aria-pressed="true"`, hovering lifts (`translateY(-2px)`), tightens the hairline outline (`outline/border` shift), and glides a subtle inner accent fill so `noHoverChange` is strictly `0` across all pages.
  5. **Photography & therapist frames:** `scale(1.045)` glide inside `overflow: clip` + subtle `#cursor` follower pill (`Lihat` / `Pilih` / `Geser`) that augments the native cursor on fine pointers.
- **Idle state (`desktop.idleMotion: true` across pages):** A quiet architectural **Malang Sanctuary Meridian** (a live hairline progress rule + pulsing `WIB` hour marker and subtle breathing light-wave line anchored in the hero/header band) moves continuously on `gsap.ticker`, paused off-screen and frozen under `prefers-reduced-motion`. It carries real operational meaning (where we are in the `09.00–21.00 WIB` day).

### Composition Plan (Every section uses a distinct layout family)

1. **`/` (`index.html` — Beranda)**
   - **Hero (Split Architectural Monograph):** Left 6 cols: live Malang WIB meridian status (`09.00–21.00 WIB · Malang`), monumental 2-line Zodiak H1 (`Ketenangan yang dirawat / dengan sepenuh hati`), concise subcopy, primary CTA (`Reservasi`) + quiet link (`Layanan & harga`). Right 6 cols: full-bleed sunlit Malang sanctuary ritual photograph (`fetchpriority="high"`). Docked along the bottom hairline: horizontal **Quick Session Strip** (Package toggle `Nezuko / Nezuko VIP`, Start hour chips `10:00..20:00`, live `Rp199.000` readout, and `Lanjut ke reservasi →`) — zero giant empty box, instant orientation above the fold!
   - **Section 2 — Ritual Craft (Asymmetric Editorial Diptych):** 5 cols tactile warm-stone & oil ritual photograph + 6 cols statement typography contrasting Traditional & Thai techniques, with oil or dry freedom, plus real concrete facts (14 terapis, 2 paket, 09.00–21.00 WIB).
   - **Section 3 — The 14 Therapists (Compact Pinned Filmstrip on desktop / Native Snap Strip on mobile):** Full-bleed limestone stage, subtle live counter `01 / 14` + hairline progress bar, 14 distinct studio-lit therapist portraits in unified dark-linen tunics (`64px` generous gap from card 1, 100% opaque high-contrast captions showing Name + real Specialty, zero 3D orbs, zero overlapping frames), clicking any card locks that therapist straight into `#reservasi`! Total pin height strictly capped (~`3,400px`) for effortless 60fps flow.
   - **Section 4 — Packages & Durations (Aligned Subgrid Ledger):** Two-column CSS `subgrid` comparison of `Nezuko` vs `Nezuko VIP` where all 4 duration rows align to the pixel horizontally, with concrete differentiators for VIP and 1-click "Pilih paket ini" buttons.
   - **Section 5 — Live Treatment Slip (`#reservasi`):** Left 7 cols tactile form (Package pills, Duration pills, Oil/Dry preference, Therapist select, Date, Time 09:00–20:00, Name); Right 5 cols dark-ink or honed-stone **Live WhatsApp Treatment Ticket** updating in real time with `Kirim via WhatsApp`.
   - **Footer (Volcanic Timber Finale):** Dark `#161412` ground, monumental `SHIN JOY SPA` wordmark, 4-column structured navigation, Malang coordinates `-7.98° S, 112.63° E`, hours, links, colophon.

2. **`/services.html` (Layanan & Harga)**
   - **Hero (Interactive Live Package Comparator):** Left 6 cols display headline & lead; Right 6 cols **compact interactive rate toggle** (switch live between `Nezuko` and `Nezuko VIP` pills to inspect all 4 duration rates immediately — zero ambiguity, zero cavernous empty box!).
   - **Section 2 — Architectural Side-by-Side Comparison (Subgrid):** Aligned `Nezuko` vs `Nezuko VIP` breakdowns explaining exact differences (room cadence, pressure tailoring, aroma/oil blend, focus areas) + aligned price rows.
   - **Section 3 — Oil vs Dry Ritual Strip (Full-bleed Split Visual):** Editorial ritual photograph paired with crisp comparison of *Dengan minyak hangat* vs *Tanpa minyak (Thai dry pressure)*.
   - **Section 4 — Duration Tempo Guide (4-Row Data Index):** `60`, `90`, `120`, `60 × 2` set in large tabular numerals with proportional horizontal tempo bars and concise single-line guidance.

3. **`/about.html` (Tentang)**
   - **Hero (Full-Width Statement + Sanctuary Frame):** Monumental typographic hero (`Perawatan tenang, tangan yang sabar`) with live Malang sanctuary meridian & full-bleed architectural massage photograph below — completely different layout family from Services/FAQ/Contact!
   - **Section 2 — Philosophy (Asymmetric Narrative + Architectural Detail):** Two-column quiet manifesto paired with warm stone/botanical sanctuary still-life.
   - **Section 3 — Visit Cadence (3-Column Ruled Steps):** Horizontal architectural cadence (*Pesan lewat WhatsApp*, *Atur tekanan & minyak*, *Sesi tanpa tergesa*).
   - **Section 4 — 14 Therapists Index (Obys-style Hover Preview List):** Full-width hairline index of all 14 therapists (`01`..`14`, Name, Specialty, `Pilih terapis →`). On desktop fine pointers, hovering any row glides a smooth GSAP `quickTo` floating portrait card that tilts with pointer velocity. On mobile, clean inline thumbnails sit right inside each row!

4. **`/faq.html` (FAQ)**
   - **Hero (Editorial Dossier Header):** Clean typographic opening with quick category jump pills (`Reservasi & jadwal`, `Perawatan & pilihan`, `Terapis & pembayaran`) + `Buka semua / Tutup semua` control.
   - **Section 2 — Sticky-Index Accordion Layout:** Left 4 cols sticky category navigation & live Malang hours note; Right 8 cols grouped native `<details>` accordions with smooth height/icon glide.

5. **`/contact.html` (Kontak & Lokasi)**
   - **Hero (Malang Highland Status & Sanctuary Light):** Left 6 cols headline + live Malang WIB open/closed pill (`Sedang buka · 09.00–21.00 WIB` computed live in WIB) + `Buka WhatsApp` CTA; Right 6 cols sunlit Malang courtyard/pavilion architectural photograph (NO giant dummy phone number!).
   - **Section 2 — Direct Channels & Hours Ledger:** Crisp 2×2 architectural definition grid (WhatsApp, Instagram, Jam buka, Area Malang + Google Maps link).
   - **Section 3 — WhatsApp Quick Composer:** Asymmetric split with live message preview updating as the visitor selects topic, name, and message.

6. **`/404.html` (Halaman Tidak Ditemukan)**
   - Designed in the exact concept voice: *"Ruang ini sedang kosong"* with live Malang meridian, `<html lang="id">`, `<title>Halaman tidak ditemukan | Shin Joy Spa</title>`, single `<h1>`, full header/footer, and tactile pill links back to `/` (`Kembali ke beranda`) and `/services.html` (`Lihat layanan`).

---

## Genericness Test
*"If I gave a similar prompt to a generic model, would it land here?"*
- **Generic landing:** Warm cream `#F6F2EA` + Playfair Display + blush-pink rounded cards + identical right-hand stat box on every page + floating glowing orbs + hard HTML cuts.
- **What we deliberately changed:**
  1. Shifted palette to cool **Malang highland limestone `#F3F2EE` + volcanic basalt `#171514` + rare rosewood lacquer `#6E1F2A`** with a `0px` architectural stone / `999px` touch pebble shape discipline.
  2. Replaced reflexive serifs with self-hosted **Zodiak + Switzer** (`tabular-nums` everywhere).
  3. Replaced generic static pages with a **single-clock GSAP + Lenis engine**, live **Malang WIB sanctuary meridian**, **dark-timber linen room-curtain transitions**, a compact 60fps pinned therapist filmstrip on Home, and a **velocity-tilting portrait preview index** on About.
  4. Eliminated cloned subpage hero stat boxes — every page opens with its own distinct layout family and real bespoke sanctuary/portrait photography.
