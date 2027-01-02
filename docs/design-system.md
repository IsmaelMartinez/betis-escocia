# Peña Bética Escocesa - Design System

Colours and fonts are defined in `src/app/globals.css` (`@theme`) and `src/app/layout.tsx`. The current look is "Tartán bético", chosen by the peña in December 2026. Spanish is the primary language and English the secondary; the tone is friendly, family-oriented and welcoming.

## Colours

Each token is a normal Tailwind colour, so `bg-`, `text-`, `border-`, `hover:` and `/20` opacity variants all work. Build new UI with the tartán colours.

| Token               | Hex       | Usage                                          |
| ------------------- | --------- | ---------------------------------------------- |
| `tartan-blue`       | `#0065bd` | Saltire blue: header, section heads            |
| `tartan-green`      | `#007f40` | Primary buttons, active nav, Betis row         |
| `tartan-purple`     | `#6b2c91` | Thistle: eyebrows, highlight bands             |
| `tartan-navy`       | `#0e1b3d` | Text, footer                                   |
| `tartan-page`       | `#f2f5fb` | Page background                                |
| `tartan-muted`      | `#4b5a7a` | Secondary text                                 |
| `betis-verde`       | `#048d47` | Betis green for fills and borders (see below)  |
| `betis-verde-dark`  | `#036b38` | Green button hover, green text on tinted fills |
| `betis-verde-light` | `#e8f5ed` | Light backgrounds                              |
| `betis-verde-pale`  | `#f0f9f4` | Very subtle backgrounds                        |
| `betis-oro`         | `#d4af37` | Gold accent                                    |
| `betis-negro`       | `#000000` | Black headings                                 |
| `scotland-navy`     | `#0b1426` | Dark headings                                  |
| `scotland-blue`     | `#005eb8` | Scottish accents                               |

`text-betis-verde` is deliberately `#036b38`, not `#048d47`, set by `--text-color-betis-verde`.

Do not use Tailwind's generic greens (`bg-green-600`, `text-green-700` and so on). Do not add hand-written colour classes to `globals.css`: unlayered CSS beats Tailwind's `hover:` variants.

## Typography

| Class                       | Face          | Usage      |
| --------------------------- | ------------- | ---------- |
| `font-display`              | Oswald        | Headings   |
| `font-body`, `font-heading` | Source Sans 3 | All others |

Source Sans 3 is set on `body`, so `font-body` is only needed to switch back inside a `font-display` element. Sizes are Tailwind's defaults.

## Tartán

`.bg-tartan` and `.bg-saltire` (the flag band) are frames only: header strip, page hero band, footer strip. Never put running text on them; titles sit on white cards (`PageHeader`). Add no other decorative layers, such as pattern overlays, glows or gradients. The seasonal greeting, snow and fireworks (`SeasonalBanner`) are the one exception, and they respect `prefers-reduced-motion`.

## Buttons

```html
<a
  class="rounded-lg bg-tartan-green px-6 py-3 font-semibold text-white transition-colors hover:bg-betis-verde-dark"
>
  Ver partidos
</a>
```

## Layout

Design for mobile first and scale up with Tailwind's breakpoints.

## Accessibility

Normal text needs a contrast of at least 4.5:1 (WCAG AA).

| Combination                 | Ratio | Use for normal text? |
| --------------------------- | ----- | -------------------- |
| White on `tartan-green`     | 5.1:1 | Yes                  |
| White on `betis-verde-dark` | 6.6:1 | Yes                  |
| White on `betis-verde`      | 4.3:1 | No                   |
| White on `tartan-blue`      | 5.8:1 | Yes                  |
| `tartan-muted` on page      | 6.3:1 | Yes                  |
| `tartan-green` on page      | 4.7:1 | Yes                  |
| `betis-oro` on white        | 2.1:1 | No                   |
