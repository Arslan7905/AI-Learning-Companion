# Design system

Status: proposed visual specification. Approved layout/product decisions are retained; tokens are recommendations subject to visual review. See [screens](SCREEN_SPECIFICATIONS.md) and [requirements](../Product-Blueprint/PRODUCT_REQUIREMENTS.md).

## Identity and tokens

Friendly, modern, colorful and professional: quiet surfaces, subtle course colors, clear typography and restrained motion. Never rely on childish mascots, color alone or dense jargon to explain recording/sync.

| Token | Proposed value/use |
| --- | --- |
| Primary | #4338CA; white label for primary actions |
| Background / surface | #F8FAFC / #FFFFFF |
| Text / secondary text | #0F172A / #475569 |
| Border | #CBD5E1; decorative borders are not sufficient focus indicators |
| Success / warning / danger | #166534 / #92400E / #B91C1C with labels/icons |
| Course accents | #E0E7FF, #DCFCE7, #FEF3C7, #FCE7F3 backgrounds with dark text |
| Focus | 3-pixel #1D4ED8 outline with surface separation |
| Spacing | 4, 8, 12, 16, 24, 32, 48 pixels/dp equivalents |
| Radius | 8 inputs, 12 cards, 16 sheets; consistent restrained elevation |

Use system/Inter-compatible Latin sans serif; Urdu Noto Sans Arabic or reviewed Noto Nastaliq Urdu where appropriate with locally available fallback and font-license review. Body 16 px minimum (Android sp), captions 14, headings 20/24/32; line height 1.5 Latin and ≥1.8 Urdu after clipping checks. Support 200% text scaling without content/control loss. Notes permit readable maximum width around 72 Latin characters with wider Urdu line-height. Font choice must pass mixed Urdu/English numerals, punctuation and ligatures.

## Components and states

Buttons: primary, secondary, danger, quiet; min 48dp Android/44px Web tap targets. Every icon button has an accessible name. Record is prominent and labeled; active capture has text/timer/indicator, Pause and Stop with stable positions. Do not use only a pulsing dot. Course cards show title, recent activity, item count and sync state with subtle accent/icon. Floating assistant uses a scope chip and cannot cover bottom navigation, consent, errors or recording controls.

Inputs have persistent labels, required state, help and inline errors. Sheets/dialogs trap focus, support keyboard/Escape where safe, restore focus on close and distinguish destructive confirmation. Toasts supplement durable status, never contain the only recovery action. Upload/job cards show queued/running/retry/failed/cancelled/complete with specific recovery. Notes show version origin, stale state and save/conflict status. Confidence uses uncertain-text indicators with explanation, never decorative percentages.

## Responsive, language and accessibility

Proposed Web breakpoints: <768px bottom navigation and single column; 768–1199 collapsible sidebar; ≥1200 persistent 240px sidebar plus content. Mobile uses Dashboard, Library/Workspaces, Activity and Settings; Record is a prominent central action. Android uses bottom navigation on phones and adaptive side navigation on tablets. Dashboard remains universal across modes. Panels collapse to full-screen details rather than shrinking editors.

Urdu app locale sets RTL layout; content direction follows each block's language. Use logical start/end spacing; mirror directional navigation arrows, never media playback icons, charts or numbers indiscriminately. Isolate mixed-direction filenames, timestamps and Latin codes. Date/number display follows locale, while source timestamps retain consistent media-time meaning.

Target WCAG 2.2 AA on Web and equivalent accessible Android journeys. Verify contrast ≥4.5:1 normal text, ≥3:1 large text and meaningful controls, keyboard order, visible unobscured focus, screen-reader labels, status announcements and reduced motion. Token values are candidate pairs, not a claim of complete contrast certification. No audio-only notification. All generation, permission denial and recovery states must be screen-reader accessible. Dark mode is a future option requiring its own reviewed token/contrast set, not an automatic color inversion.
