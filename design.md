# Design: Shin Joy Spa

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Bento Grid (landing pages open on a bento board: Counter hero inside the first screen, tiles of real content below)
- Theme: brand (vibe: "crisp white paper, rosewood accent, warm ink")
- Axes: pure white paper/editorial display/rosewood accent · posture: Restrained

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(100% 0 0);  --color-paper-2: oklch(97.5% 0.002 35);  --color-paper-3: oklch(94.5% 0.003 35);
  --color-ink: oklch(22% 0.012 35);  --color-ink-2: oklch(30% 0.012 35);  --color-muted: oklch(42% 0.012 35);  --color-rule: oklch(90% 0.003 35);
  --color-accent: oklch(44% 0.11 15);  --color-accent-ink: oklch(100% 0 0);  --color-focus: oklch(44% 0.12 15);
  --font-display: "Marcellus", Georgia, "Times New Roman", serif;  --font-body: "Mulish", ui-sans-serif, system-ui, sans-serif;  --font-outlier: var(--font-body);
  --radius-card: 6px;  --radius-pill: 999px;  --rule-hair: 1px;  --shadow-card: none;
}
```
The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`. Shape lock: 0px editorial portraits in `#terapis`, 6px panels/inputs/slots, pill actions/toggles. Only `.site-footer` is dark, with lightened rosewood; the canvas stays pure white.

## Controls
- Primary: rosewood fill (`--color-accent`), `--color-accent-ink` text · pill · 48px height
- Secondary: outline or typographic link, same radius and height family; 44px minimum hit area

## Motion
- Character: calm; one one-shot hero settle at most; `#terapis` keeps its own damped stage engine. Under reduced motion everything ends at once.

## Exports
`tokens.css` in this project. Tailwind, DTCG or shadcn blocks are added here on request, per `export-formats.md`.
