# System Architecture — SANDY DIGITAL HUB

## Architectural Pattern
**Modular Monolith** built on **Next.js 16.2.10 App Router**, **React 19.2.4**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, and **MongoDB Atlas (Mongoose 9.7.4)**.

- **Server Components by default** for pages, metadata, initial data loading, and session verification.
- **Client Components (`"use client"`)** strictly isolated to interactive game canvases, HUD timers, audio/animation controls, modals, and stateful forms.
- **Next.js Route Handlers (`src/app/api/**`)** for all REST APIs, Zod payload validation, authorization, and MongoDB persistence.

## Current Baseline Environment (Phase 1 Verified)
- **Runtime:** Node.js `v24.19.0`, npm `11.17.0`, Git `2.50.1` (`main` @ `9ffa38f`)
- **Framework:** `next@16.2.10` (`tsconfig.json` `strict: true`)
- **UI & Motion:** `tailwindcss@^4`, `shadcn@^4.13.0` (`base-nova`), `framer-motion@^12.42.2`, `lucide-react@^1.23.0`
- **Data & Validation:** `mongoose@^9.7.4`, `zod@^4.4.3`, `next-auth@^4.24.14` (`Auth.js` v4)
- **State:** `zustand@^5.0.14`, `react-hook-form@^7.81.0`
- **Local Ports:** Port `3000` is currently used by the sibling `sara` workspace; `sandydigitalhub` dev verification runs cleanly on port `3001` (`npm run dev -- -p 3001`).

## Directory Architecture
```
src/
├── app/                      # Next.js App Router pages & Route Handlers
│   ├── mind-arena/           # [Planned Phase 2-3] Mind Arena hub + 6 games
│   ├── explore/              # [Planned Phase 2] Platform & future experiences
│   ├── discover/             # [Planned Phase 2] Leaderboards & highlights
│   ├── api/                  # REST Route Handlers (existing + Mind Arena APIs)
│   ├── admin/                # Existing Admin Console + Mind Arena admin modules
│   └── dashboard/            # Existing + User Game Dashboard & stats
├── components/
│   ├── mind-arena/           # [Phase 1 Created] Game HUD, boards, result overlays
│   ├── platform/             # [Phase 1 Created] Futuristic dark UI shell
│   └── ...                   # Preserved existing components (home, services, admin, ui)
├── lib/
│   ├── mind-arena/           # [Phase 1 Created] Pure deterministic game engine & validators
│   ├── security/             # [Phase 1 Created] RBAC bridge & centralized entitlements
│   ├── validation/           # Zod schemas & sanitizers
│   ├── env.ts                # [Phase 1 Created] Safe server capability flags
│   ├── db.ts                 # Cached Mongoose MongoDB Atlas connector
│   ├── authOptions.ts        # Auth.js / NextAuth configuration
│   └── rateLimit.ts          # Rate limiter utilities
└── models/                   # Mongoose models (existing + Phase 4 Mind Arena schemas)
```

## Pure Game Engine vs UI Separation
1. **Engine (`src/lib/mind-arena/`):** Pure TypeScript modules per game (deterministic seeded generators, rule evaluation, accuracy/speed math, plausibility limits) with zero DOM or React dependencies so every game module is unit-testable in Node.
2. **Authoritative Server Session & Scoring Boundary:**
   - Client requests `POST /api/mind-arena/sessions` -> server creates `GameSession` with HMAC-signed token, deterministic seed, start timestamp, and difficulty config.
   - Client plays round locally (necessary for sub-10ms reaction/animation smoothness) -> submits structured event telemetry + duration on completion.
   - Server verifies session signature, single-use status, realistic minimum/maximum elapsed time bounds, seed reproduction / sequence validity, and computes authoritative `Score` server-side before saving to MongoDB.
   - **Honest Client-Side Game Limitation:** For pure millisecond-latency client games (e.g., Reaction Rush), client clocks or DOM instrumentation could theoretically be forged by a determined attacker with browser devtools; therefore, we combine signed short-lived sessions, server-elapsed wall-clock bounds, move-sequence verification for deterministic games (Memory Matrix, Pattern Detective, Odd One Out, Memory Match, Number Sprint), anomaly rejection thresholds, rate limiting, and optional moderation audit flags.

## Role & Auth Strategy
- **Existing Roles Preserved:** `CUSTOMER`, `PARTNER_STAFF`, `PARTNER_ADMIN`, `ADMIN`, `SUPER_ADMIN`.
- **Platform RBAC Normalized via `normalizePlatformRole()` (`src/lib/security/entitlements.ts`):** Maps cleanly to `user | moderator | admin` without breaking legacy order/partner routes.
- **Auth Collections:** When Auth.js database adapters are enabled, `accounts`, `sessions`, and `verification_tokens` stay strictly isolated from application `UserProfile` / `UserCredential` collections to prevent ownership conflicts.
