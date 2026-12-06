# Design guidelines ("Trusted Office")

A calm, formal look that suits clients and employers: navy and gold, plenty of space, clear type.

## Colours (defined in `assets/css/base.css`)
| Name | Light mode | Dark mode | Use |
|---|---|---|---|
| Background `--bg` | #FFFFFF | #0B1626 | Page |
| Text `--ink` | #12263F | #E8EEF6 | Body text |
| Soft `--soft` | #F3F6FA | #13243A | Cards, info boxes |
| Muted `--mut` | #4A5B72 | #A9B8CC | Secondary text |
| Navy `--navy` | #12263F | #0F2036 | Header, hero, footer |
| Gold `--gold` | #C9A24B | same | Accents, main buttons, water fill |
| Line `--line` | #D5DCE7 | #2A3D57 | Borders |
| Red `--red` | #B3261E | #FF8A80 | Closed days |
| Green | #1F7A3F | same | Today in the calendar |
Change a colour once in `base.css` and the whole site follows. When the logo arrives, adjust navy and gold to match it and check text contrast.

## Type
Headings: Fraunces (Noto Serif Devanagari for Nepali). Body: Inter (Noto Sans Devanagari for Nepali). Loaded from Google Fonts with system fonts as backup. Body text 17 px, line height 1.6. Headings scale smoothly with the screen width.

## Layout
Content is at most 1,120 px wide with 20 px side padding. Cards use an auto-fitting grid, so they stack to one column on phones. The popup is a centred panel on desktop and full screen on phones.

## Components
- **Buttons:** at least 48 px tall, gold border. The main button is filled gold. Other buttons are outlined.
- **Service cards:** soft background, gold top line, title and processing-time label.
- **Popup:** gold top line, close button, no visible scroll bar, background page locked while open.
- **Calendar:** Sunday first, Nepali date large, English date small at the corner, closed days red, today green.
- **Chat:** gold button in the bottom corner, panel with quick questions.

## Water hover effect
Add the class `water` to any element to give it the effect: gold water rises from the bottom on hover or keyboard focus, and text turns navy for contrast. Set `--w` (water colour) and `--ow` (text colour on the water) on the element to change colours, as the gold buttons do. On touch screens a ripple appears where you tap. With the "reduce motion" setting on, the effect becomes a simple colour change.

## Accessibility rules
Visible focus ring, skip link, buttons and links at least 44 px for touch, colour never the only signal (closed days also say "Closed"), dark mode that keeps contrast, and `lang` set to match the chosen language.
