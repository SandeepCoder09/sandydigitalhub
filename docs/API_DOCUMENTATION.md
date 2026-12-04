# API Documentation — SANDY DIGITAL HUB

All endpoints live under Next.js App Router Route Handlers (`src/app/api/**`) using Zod request validation, standardized JSON envelopes, centralized error handling, and server-side RBAC.

## Health & Existing Platform Endpoints (Preserved)
- `GET /api/health` — Returns `{ success: true, status: "healthy", timestamp, uptime, service }` (`Cache-Control: no-store`).
- Existing `/api/orders/*`, `/api/services/*`, `/api/partner/*`, `/api/admin/*`, `/api/track-order`, `/api/quotes`, `/api/support/tickets`, and [api/admin/sara/route.ts](../src/app/api/admin/sara/route.ts) remain intact and operational.

## Planned Mind Arena & Platform Endpoints (Phases 4–6)

### 1. Game Catalog & Sessions
- `GET /api/mind-arena/games` — Public list of the 6 Mind Arena games, difficulties, categories, and instructions (paginated/filtered).
- `POST /api/mind-arena/sessions` — Starts a validated game run (supports guest tokens & authenticated users).
  - **Body (Zod):** `{ gameSlug, difficulty }`
  - **Response:** `{ sessionId, seed, expiresAt, signature, config }`
- `POST /api/mind-arena/scores` — Completes a session and computes the authoritative server score.
  - **Body (Zod):** `{ sessionId, signature, clientDurationMs, metrics, events }`
  - **Response:** `{ accepted, score, rank, isPersonalBest, unlockedAchievements }`

### 2. Leaderboards & Daily Challenges
- `GET /api/mind-arena/leaderboards` — Query params: `gameSlug`, `difficulty`, `period` (`daily|weekly|all-time`), `page`, `limit` (max 50). Returns sanitized display names + scores + timestamps (zero PII).
- `GET /api/mind-arena/daily-challenge` — Returns today's seeded challenge specification and completion status for the active user.

### 3. Authentication & User Profile (Phase 5)
- `POST /api/auth/register` — Email/password registration with strong password validation & verification token issue.
- `POST /api/auth/verify-email` — Consumes verification token safely (never auto-marks unverified users as verified).
- `POST /api/auth/forgot-password` & `POST /api/auth/reset-password` — Expiring hashed reset flow.
- `GET / PATCH / DELETE /api/user/profile` — Profile details, avatar URL/safe upload, preferences, and authenticated account deletion.
- `GET /api/user/mind-arena/stats` — Personal statistics, match history (tiered by `free` vs `premium` entitlement window), achievements, and favorite games.

### 4. Admin Endpoints (Phase 6 — Server Role `admin` Required)
- `GET /api/admin/mind-arena/analytics` — Real aggregated MongoDB telemetry (zero fabricated numbers).
- `GET / POST / PATCH / DELETE /api/admin/mind-arena/games` — Game & category configuration.
- `GET / POST / PATCH / api/admin/mind-arena/challenges` — Daily challenge management.
- `GET / POST / PATCH /api/admin/mind-arena/achievements` — Achievement catalog management.
- `GET / PATCH /api/admin/mind-arena/moderation` — Flagged score review, audit log inspection, and user/subscription management.

## Standard Error Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable message",
    "details": []
  }
}
```
HTTP codes: `400` Zod validation failure, `401` Unauthenticated, `403` Insufficient role/entitlement, `404` Missing resource, `422` Rejected/invalid game telemetry, `429` Rate limit exceeded, `500` Internal error (without stack leakage).
