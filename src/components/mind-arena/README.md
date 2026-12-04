# SANDY DIGITAL HUB — Mind Arena Components Boundary

- `src/components/mind-arena/` holds interactive client components for the six Mind Arena games, HUD overlays, countdowns, and result screens.
- Pure game state transitions, timers, seed generation, and score calculation belong strictly in `src/lib/mind-arena/` (zero React imports).
- All user-visible scores displayed here are preview/local feedback until validated by the server via `POST /api/mind-arena/scores`.
