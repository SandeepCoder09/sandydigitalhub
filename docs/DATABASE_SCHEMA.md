# Database Schema — SANDY DIGITAL HUB (MongoDB Atlas + Mongoose)

## Connection Management
- Handled cleanly via `src/lib/db.ts` (`connectDB`) using a global cached connection pool (`maxPoolSize: 10`, `minPoolSize: 2`, `serverSelectionTimeoutMS: 5000`).
- Indexes are enforced in schemas while guarding runtime overhead (`autoIndex: process.env.NODE_ENV !== "production"`).

## Auth.js Adapter Isolation
When Auth.js database adapters or OAuth account linking are configured:
- Dedicated adapter collections: `auth_accounts`, `auth_sessions`, `auth_verification_tokens`.
- Application user metadata remains cleanly separated in `UserProfile` / `UserCredential` (and bridged safely with existing `User` documents so existing customer/partner login continues working without schema collisions).

## Core Mind Arena & Platform Collections (Phase 4 Target)

1. **`UserProfile`**
   - `_id`, `userId` (unique ref/string, indexed), `displayName`, `username` (unique sparse index), `avatarUrl`, `role` (`user | moderator | admin`), `bio`, `preferences` (`reducedMotion`, `soundEnabled`, `theme`), `favoriteGames: string[]`, `createdAt`, `updatedAt`.
2. **`UserCredential`** (Password / Security Auth Layer)
   - `userId` (unique ref), `email` (unique lowercase index), `passwordHash`, `emailVerifiedAt: Date | null`, `verificationTokenHash`, `verificationExpiresAt`, `resetTokenHash`, `resetTokenExpiresAt`, `failedLoginAttempts`, `lockedUntil`, `updatedAt`.
3. **`Game`**
   - `slug` (unique index), `title`, `category`, `shortDescription`, `instructions`, `difficulties`, `isActive`, `isFeatured`, `config`, `createdAt`, `updatedAt`.
4. **`GameSession`**
   - `sessionId` (unique UUID index), `userId` (nullable for guests), `guestId`, `gameSlug` (indexed), `difficulty`, `seed`, `signature`, `status` (`active | completed | expired | flagged`), `startedAt`, `expiresAt`, `completedAt`, `ipHash`.
   - TTL / compound index on `{ gameSlug: 1, status: 1, startedAt: -1 }`.
5. **`Score`**
   - `sessionId` (unique index to guarantee 1 score per session), `userId` (nullable/guest flagged `isGuest`), `gameSlug`, `difficulty`, `score` (numeric, indexed desc), `accuracy`, `durationMs`, `isValidated`, `flaggedReason`, `createdAt`.
   - Leaderboard index: `{ gameSlug: 1, difficulty: 1, isValidated: 1, score: -1, createdAt: 1 }`.
6. **`Achievement`** & **`UserAchievement`**
   - `Achievement`: `code` (unique), `title`, `description`, `gameSlug` (optional), `criteria`, `icon`, `isActive`.
   - `UserAchievement`: `{ userId: 1, achievementCode: 1 }` unique compound index, `unlockedAt`.
7. **`DailyChallenge`**
   - `dateKey` (`YYYY-MM-DD`, unique with `gameSlug`), `gameSlug`, `difficulty`, `targetScore`, `seed`, `title`, `isActive`.
8. **`Subscription`**
   - `userId` (unique index), `tier` (`free | premium`), `status` (`active | canceled | past_due | none`), `provider`, `externalCustomerId`, `currentPeriodEnd`, `updatedAt`.
   - **Rule:** Payment providers remain inactive until owner approves provider selection & configures keys.
9. **`UserGameStatistics`**
   - `{ userId: 1, gameSlug: 1 }` unique compound index, `gamesPlayed`, `bestScore`, `averageScore`, `totalDurationMs`, `currentStreak`, `lastPlayedAt`.

## Preserved Existing Collections
Existing Sandy Digital Hub collections (`users`, `orders`, `services`, `partners`, `transactions`, `quotes`, `supporttickets`, `contactenquiries`, `announcements`, `visitorlogs`, `securitylogs`, `sitecontrols`, `sara_ai_*`) remain completely untouched and compatible.
