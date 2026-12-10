# Design spec — Spark website

Style references (found on Mobbin, style only — no logo, text or image from them is used): **Mercury**, **Ramp**, **Dovetail**.
Content and every image come from the old site **sparktech.top** (pages, its EN/VI/ZH translation table, product screenshots, photos, icons).

## Look
| Element | Value |
|---|---|
| Background | Warm paper `#f7f7f5`, white cards and bands `#ffffff` |
| Text | Ink `#0c0e14`, secondary grey |
| Accent | Spark blue `#2350f0` (from the Spark logo) |
| Dark bands | Night navy `#070b1f` (Lark, security, awards, footer) |
| Font | Headlines Inter Tight 600, tight tracking; body Inter; Noto Sans SC for Chinese |
| Section labels | Numbered "01 — Label" with a thin line |
| Screenshots | Framed on a soft blue gradient (`.shot`) |
| Shape | Pill buttons, 20–24px-radius cards, hairline borders |

## Layout patterns
- Centred hero → stage of real product screenshots → stats row → customer logo marquee.
- Alternating image/text rows (`.row`, `.row.flip`) for features.
- Card grids with real screenshots or photos on top, numbers instead of generic icons.
- Dark bands for Lark / security / awards; dark footer with contact rows and QR cards.
- Images whose text is in Chinese (Lark structure diagrams, case cards) only show on `/zh`; EN/VI get the English versions.

## Breakpoints
- ≤1100px: main menu collapses into ☰.
- ≤1000px: 3–4 column grids become 2.
- ≤760px: one column; checked at 375px with no sideways scroll.
