# Shin Joy Spa (`http://127.0.0.1:4186/`): jury score (Pass 2)
Estimate, not affiliated with Awwwards. Independent blind critic (fresh reviewer, never shown Pass 1), from 1 page (landing page `/`, with hero/top-fold focus and 5-page `audit.mjs` crawl) on 2026-12-26.

**The idea, as the critic read it:** An editorial, unhurried landing page and direct WhatsApp booking desk for Shin Joy Spa in Malang that showcases live local opening hours, 14 individual therapists by specialty, and two transparent Javanese/Thai massage packages with upfront Rupiah pricing and no prepayment.
**Critic overall: 7.05** (0.4 Design + 0.3 Usability + 0.2 Creativity + 0.1 Content, on the critic's strict scale; up from `6.65` in `scorecard-1.md`, **+0.40**)
**Jury estimate: about 8.2** (critic + 1.1, measured on two recent Sites of the Day; up from about `7.8`)
**Band, from the estimate:** Site of the Day range (7.2 and up)

| Criterion | Score | vs Pass 1 | Evidence |
|---|---:|---:|---|
| Design (40%) | 7.0 | +0.5 | Disciplined plaster/travertine/oxblood/obsidian palette (`d-01-hero.png`, `d-05-scroll.png`, `d-07-scroll.png`), crisp serif/sans hierarchy and hairline pricing (`d-05`, `d-91`), strong dark footer still-life (`d-07`, `m-06`), crisp focus rings (`k-01..04`), and strong button/card hovers (`h-01..04`, `h-08`). Held below 8 by the blank left column in `d-02-scroll.png`, 70% blank right void in `r-02-mid.png`, safe split-hero top spacing and misaligned `GULIR` (`d-01-hero.png`), visually color-only hover on `h-05`, competing solid burgundy CTAs on mobile (`m-01-hero.png`), and centered `-` bullets on wrapped lines (`m-03`, `m-04`). |
| Usability (30%) | 7.5 | +0.5 | Instant orientation under 1 s (`desktop.vitals.lcpMs: 236`, throttled `mobile.vitals.lcpMs: 1904`, `cls: 0`, `loaderMs: null`), clear bilingual nav (`ID / EN`), 60 fps scroll on desktop and throttled mobile (`worstFrameMs: 17`), zero overflow or small targets (`mobile.overflowX: false`, `smallTargets: []`), clean mobile hero (`m-01-hero.png`), frictionless WhatsApp builder (`m-05`), continuous non-blocking transitions (`d-90..92`), and zero axe violations. Held below 8 by desktop scroll height (`9668 px` across `d-02..04`), `h-05` hover subtlety, `keyboard.skipLinkFirst: false`, and `mobile.loadMs: 6748 ms`. |
| Creativity (20%) | 6.5 | +0.5 | Live Malang WIB clock woven across hero, curtain transition, and footer (`d-01`, `d-90-transition-a`, `d-07`), selectable 14-therapist strip with rotated `PILIH` badge (`h-01-hover.png`) tied to booking (`m-05`), and minute-by-minute session pacing widget on `/services.html` (`d-91`). Held below 7.5 by static 45/55 hero with zero entrance/idle motion (`d-00` == `d-01`, `desktop.idleMotion: false`) and long pinned horizontal gallery (`d-02..04`). |
| Content (10%) | 7.0 | -0.5 | Specific, non-fluffy Indonesian copy with upfront Rupiah pricing, no-prepayment policy, individual specialties, real Malang address, WhatsApp number, and concrete timelines (`d-01`, `d-05`, `m-02`, `m-05`, `d-91`). Held below 8 by synthetic/uniform sheen across the 14 studio portraits (`d-02..04`), tropical ravine hero backdrop beside an urban address (`d-01`), and duplicate `WIB` typo (`MALANG · WIB 14.59 WIB` in `d-07`, `m-06`, `d-91`). |

| Developer | Score | vs Pass 1 | Evidence |
|---|---:|---:|---|
| Semantics/SEO | 8.0 | 0.0 | `audit.txt`: 5 pages crawled, `0 FAIL, 0 WARN`; single `<h1>` desktop/mobile, distinct titles across `/` and `/services.html`. |
| Animations/Transitions | 7.0 | +1.0 | Continuous dark curtain transition (`d-90..92`, clean Back state), 60 fps scroll on desktop and throttled mobile, tactile card zoom + `PILIH` badge (`h-01`), full button fill floods (`h-02..04`), and pill fill (`h-08`). Docked for subtle `h-05` visual delta, static hero (`d-00` == `d-01`, `idleMotion: false`), and overlong pinned gallery (`d-02..04`). |
| Accessibility | 7.5 | +0.5 | `a11y.violations: []`, `serious: 0`, `contrastNeedsReview: 0`; `noVisibleFocus: []`, `invisibleFocus: []`, `stuck: false`; crisp burgundy focus rings (`k-01..04`); `reduced.hiddenText: 0`, `reduced.moving: false`. Docked 0.5 for `keyboard.skipLinkFirst: false` in `report.json` (Indonesian skip link `"Lewati ke konten utama"` is stop 1 in `k-01-focus.png`) and narrow left column under reduced motion (`r-02-mid.png`). |
| WPO | 8.0 | 0.0 | Throttled mobile LCP `1904 ms` (< 2.5 s), desktop LCP `236 ms`, CLS `0`, `loaderMs: null`, throttled mobile `60 fps` (`worstFrameMs: 17`), heaviest page `~857 KB`, `JS 98 KB (gz)`, `CSS 19 KB (gz)`. Minor drag: `mobile.loadMs: 6748 ms` (`images 608 KB`). |
| Responsive | 7.5 | +0.5 | `mobile.overflowX: false`, `offenders: []`, `smallTargets: []`; `m-01-hero.png` fits photo, live clock, 2-line H1, copy, CTAs, and price ledger cleanly within `390x844`. Docked 0.5 for missing left heading in `m-02-scroll.png`, vertically centered `-` markers on wrapped items (`m-03`, `m-04`), competing solid burgundy header CTA (`m-01`), and slight glass-rim crop (`m-06`). |
| Markup/Meta-data | 8.0 | 0.0 | `audit.txt`: `0 FAIL, 0 WARN` across 5 pages; `report.json`: `errors: []`, `failed: []`. |

## Fixes, most score first

1. **[Design / Usability] `d-02-scroll.png`..`d-04-scroll.png`, `r-02-mid.png`, `m-02-scroll.png`, `desktop.height: 9668`:** Remove the double top hairline and address the blank left column / 4,000+ px desktop scroll travel; fix reduced-motion `r-02-mid.png` so the closing CTA spans cleanly instead of leaving a 70% right void; align a left `KENALI TERAPIS` label opposite `LIHAT SEMUA 14 TERAPIS` on mobile (`m-02`).
2. **[Design / Creativity] `d-00-firstpaint.png`, `d-01-hero.png`, `desktop.idleMotion: false`:** Align `GULIR` to the bottom value baseline (`Rp199.000 · 60 mnt`), tighten vertical spacing above the desktop H1, and add a restrained non-blocking entrance + quiet ambient cue (such as a gentle open-status pulse, disabled under reduced motion).
3. **[Animations / Usability] `h-05-rest.png`, `h-05-hover.png`, `h-06`, `h-07`:** Add an animated hairline draw or arrow reveal to the footer address link (`h-05`) so it matches the tactile response of `h-01..04` and `h-08`.
4. **[Accessibility] `report.json: keyboard.skipLinkFirst`, `k-01-focus.png`:** Verify skip-link semantics/landmark binding (automated check only matches English `/skip|#main|#content/i`, while visible label is Indonesian `"Lewati ke konten utama"`).
5. **[Responsive / Design] `m-01-hero.png`, `m-03-scroll.png`, `m-04-scroll.png`, `m-06-scroll.png`:** Outline the mobile header `Reservasi` button so the hero CTA owns the sole solid burgundy accent, top-align `-` bullets on wrapped package lines (`m-03`, `m-04`), and slightly inset the `m-06` still-life image.
6. **[Content / WPO] `d-07-scroll.png`, `m-06-scroll.png`, `d-91-after-nav.png`, `mobile.loadMs: 6748`:** Fix the duplicate `WIB` string (`MALANG · WIB 14.59 WIB` -> `MALANG | 14.59 WIB`), rebalance desktop footer column spacing toward `Reservasi`, and add responsive `srcset` / lazy loading on below-fold portraits.
7. **[Content] `d-01-hero.png`, `d-02..04`:** When real on-location room and therapist photography is available, swap it in while preserving the limewash/linen/teak tonal palette.

## Measured
- Mobile (4x CPU, slow 4G): LCP `1904 ms` (`img.hero__img`), CLS `0`, `loaderMs: null`, `loadMs: 6748 ms`, `settledMs: 8932 ms`, `scrollFps: 60` (`worstFrameMs: 17 ms`), `overflowX: false`, `smallTargets: []`.
- Desktop (1440 px): LCP `236 ms`, CLS `0`, `loaderMs: null`, `loadMs: 542 ms`, `settledMs: 3400 ms`, `scrollFps: 60`, `height: 9668 px`, `overflowX: false`, `idleMotion: false`.
- Accessibility & Keyboard: `0` serious/critical axe violations, `0` contrast review items, `reduced.hiddenText: 0`, `reduced.moving: false`, `noVisibleFocus: []`, `stuck: false`, `skipLinkFirst: false` (stop 1 is `"Lewati ke konten utama"`).
- Hover: `noHoverChange: []`, `colorOnly: []`, `cursorFollower: true`.
- Audit (`audit.mjs`, 5 pages): `0 FAIL, 0 WARN`, heaviest page `/` `~857 KB` (`JS 98 KB gz`, `CSS 19 KB gz`, `fonts 124 KB`, `images 608 KB`).

Not scored: anything stills can't show (how motion feels, sound).
