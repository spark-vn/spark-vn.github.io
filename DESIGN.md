# Design spec — Spark website

Style reference: **beside.com** (only the style is borrowed: layout rhythm, type, spacing. No logo, text or images from Beside are used).
Content: everything comes from the old site **sparktech.top** (17 pages + its own EN/VI/ZH translation table).

## Look
| Element | Value |
|---|---|
| Background | White `#ffffff`, light grey bands `#f5f5f3` |
| Text | Near-black `#1e1d1c`, secondary grey `#6b6966` |
| Accent | Spark blue `#2350f0` (from the Spark logo), used sparingly for links and highlights |
| Dark band | Navy `#0d1024` (Lark section on the home page) |
| Font | Inter (400 headings with tight tracking −0.035em, 500 body); Noto Sans SC for Chinese |
| Title sizes | Display 38–68px, section 28–44px, card 19px, body 16–18px |
| Shape | Pill buttons and tabs (radius 999px), 22px-radius cards, thin `#e7e5e2` borders |
| Motion | Only the hero's floating chips (off when the system asks for reduced motion) |

## Layout patterns (taken from the reference)
- Centred hero: small chip above, large light headline, grey subline, dark pill button + ghost button, then one big visual.
- Small grey label above each section heading ("eyebrow").
- Split sections: heading on the left (sticky), numbered list with dividers on the right.
- Calm card grids: grey cards or white cards with a hairline border.
- Footer: contact block + QR codes, then link columns.

## Breakpoints
- ≤1080px: main menu collapses into the ☰ button.
- ≤960px: 3–4 column grids become 2 columns.
- ≤720px: everything stacks into one column.
