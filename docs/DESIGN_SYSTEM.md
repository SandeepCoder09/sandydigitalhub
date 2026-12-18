# Design System — SANDY DIGITAL HUB & MIND ARENA

## Brand Aesthetic
Purple-first, polished digital hub: deep plum platform surfaces, soft lavender service canvases, crisp typography, restrained gradients, and readable controls at every viewport. Use violet as the primary brand signal; cyan is reserved for Mind Arena telemetry.

## Color Palette Tokens
| Token | Hex | Usage |
|-------|-----|-------|
| Deep Plum (`--sdh-bg`) | `#090D18` | Purple-theme platform canvas |
| Midnight Purple (`--sdh-surface`) | `#17152B` | Elevated panels, game cards, navigation rails |
| Violet Accent (`--sdh-primary`) | `#C4B5FD` (purple theme) / `#6D28D9` (light theme) | Brand highlights and active states |
| Accessible Purple Action (`--sdh-button`) | `#6D28D9` | Primary action surfaces with white text |
| Cyan (`--sdh-accent`) | `#22D3EE` | Precision highlights, timers, telemetry metrics |
| Crisp Ink (`--sdh-text`) | `#F8FAFC` | Primary text (WCAG AAA on `#090D18`) |
| Muted Text (`--sdh-text-muted`) | `#B8C2D2` (purple) / `#625D70` (light) | Secondary labels and metadata |
| Lavender Canvas (`--sdh-page-bg`) | `#F7F5FC` (light) | Public service and conversion pages |

> **Theme Note:** Purple mode is the default dark plum platform theme. Light mode uses a soft lavender canvas for service and conversion flows. The theme switcher preserves purple, light, and black preferences.

## Layout & Surface Language
- Shared app shell: `.sdh-app-shell`; platform routes add `.sdh-platform`; shared content column uses `.sdh-content-shell`.
- Use `.sdh-glass` and `.sdh-glass-elevated` for translucent layered panels; keep glows subtle and rely on surface contrast first.
- The homepage and Studio use distinct editorial hero treatments, but share the same violet gradient, heading scale, and primary CTA style.
- Public service catalogs use calm lavender canvases with white cards; keep their task-oriented density and searchable/filterable interactions intact.
- Use `.sdh-button-primary` or `--sdh-button` for primary actions instead of bright violet fills with white text.

## Shared Primitives (`src/components/platform/DesignPrimitives.tsx`)
- `PlatformMotionProvider` — Wraps root app with Framer Motion `<MotionConfig reducedMotion="user">`.
- `PlatformBadge` — `tone?: 'purple' | 'cyan' | 'emerald' | 'amber' | 'slate'`.
- `GlassPanel` — `elevated?: boolean` applying `.sdh-glass` or `.sdh-glass-elevated`.
- `SectionHeader` — `eyebrow?: string`, `eyebrowTone`, `title: string`, `description?: string`, `align?: 'left' | 'center'`, `action?: ReactNode`.
- `EmptyTelemetryCard` — Standardized empty-state panel used wherever backend endpoints (`Phase 4–6`) are pending.

## Typography
- **Headings:** `Space Grotesk` (`--font-heading` / `.font-display`) — geometric precision
- **Body:** `Inter` (`--font-sans`) — clean readable UI text
- **Telemetry / Scores / Timers / Seeds:** `JetBrains Mono` (`--font-mono`) with `tabular-nums`

## Interaction & Motion Rules
- Respect `prefers-reduced-motion: reduce` globally — disable parallax/orbital/pulse loops and replace with clean opacity transitions.
- Restrained glow: maximum 1 soft border glow or top specular highlight per card; avoid heavy multi-layer drop shadows.
- Mobile-first controls: minimum `44x44px` tap targets on all game tiles, start/pause controls, and numeric keypads; full keyboard accessibility (`Tab`, `Space`/`Enter`, arrow/number keys where applicable) and ARIA live announcements for round state and score results.
