# Security & Integrity Specification — SANDY DIGITAL HUB

## Non-Negotiable Security Rules
1. **No Secret Exposure:** `.env.local` is never committed or exposed in client bundles. Only `NEXT_PUBLIC_*` variables enter client builds. All capability checks happen server-side via `src/lib/env.ts`.
2. **No Fabricated Credentials:** Never invent Google OAuth, SMTP/email, or payment gateway secrets. Missing features degrade cleanly with explicit status boundaries.
3. **Zero Trust on Client Payloads:**
   - Roles (`user | moderator | admin`) are resolved strictly server-side from verified sessions/DB (`src/lib/security/entitlements.ts` + `authOptions.ts`), never from client headers or request bodies.
   - Entitlements (`free` vs `premium`) are computed server-side from `Subscription` records; paid users receive zero competitive score advantage.
   - Scores are calculated and plausibility-checked server-side inside `POST /api/mind-arena/scores` against signed single-use `GameSession` seeds and elapsed server timestamps.
4. **Password & Auth Security:**
   - Passwords hashed with `bcryptjs` (`cost >= 10`–`12`).
   - Account lockouts / failed login throttling enforced (`src/lib/rateLimit.ts`).
   - Email verification tokens & password reset tokens stored as one-way hashes with strict TTL; unverified users are never silently marked verified.
   - Auth cookies set `HttpOnly`, `SameSite=Lax`, `Secure` in production.
5. **Input Validation & Headers:**
   - Every route validates inputs with **Zod** (`zod@^4.4.3`) and rejects unknown or malformed fields cleanly.
   - Security headers configured in `next.config.ts` (`Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).
6. **File Uploads & Moderation:**
   - Strict MIME allowlist, byte-size caps, and filename sanitization on avatar/upload endpoints (`src/lib/validation/fileUpload.ts`).
   - Admin actions verify server session + `admin` role and emit entries to audit logs (`SecurityLog` / admin audit trail).
