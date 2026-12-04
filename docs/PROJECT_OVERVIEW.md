# SANDY DIGITAL HUB — Project Overview

## Product Identity
- **Brand:** SANDY DIGITAL HUB
- **Domain:** `sandydigitalhub.org`
- **Tagline:** Explore Beyond Ordinary.
- **Flagship Module:** **MIND ARENA** — Browser-based mental skill gaming platform
- **Audience:** Global public internet audience (guest play enabled for core games; authenticated profiles for stats, achievements, daily challenges, and leaderboards)
- **Business Model:** Free core features with optional non-pay-to-win premium analytics and cosmetic enhancements
- **Initial Language:** English (architected for future multilingual support alongside existing translation helpers)

## Existing Repository Context
The repository (`sandydigitalhub`, Next.js `16.2.10`) already houses a working live services portal (Citizen & Digital Facilitation Services, Partner Network, Studio Portfolio, Image Tools, Admin Console, Razorpay checkout, MongoDB Atlas + Mongoose, and SARA Ai widgets).

**Integration Principle:** All existing functional code is preserved cleanly while establishing the modular SANDY DIGITAL HUB interactive experience platform and **Mind Arena** flagship alongside it.

## Core Modules
1. **Home** (`/`) — Brand overview & gateway into Mind Arena and Explore
2. **Explore** (`/explore`) — Ecosystem showcase for live and coming-soon experiences
3. **Mind Arena** (`/mind-arena`) — Flagship mental skill arena featuring 6 core games:
   - Reaction Rush
   - Memory Matrix
   - Number Sprint
   - Pattern Detective
   - Odd One Out
   - Memory Match
4. **Discover** (`/discover`) — Curated challenges, leaderboards, and platform highlights
5. **User Dashboard** (`/dashboard` / `/profile`) — Overview, profile, match history, personal bests, achievements, daily challenges, preferences
6. **Admin Dashboard** (`/admin`) — Real telemetry, user/role/game/category/challenge/achievement management, moderation, audit logs, subscription controls

## Planned Future Modules (Coming Soon Only)
- Explore Universe
- Creative Studio
- Play Zone
- Digital Lab
- Time Machine
- Digital Playground
- Storyverse

Future modules must be rendered explicitly as **Coming Soon** until implemented and verified.

## Agent Coordination
- **Lead Autonomous Software Engineer (Antigravity):** Architecture, pure game engine (`src/lib/mind-arena/`), backend APIs, MongoDB models, Auth & RBAC, server-side score validation, security, QA, and tests.
- **GEMINI Agent:** Design system refinement, visual polish, homepage/arena aesthetics, card visuals, and frontend responsiveness, coordinated cleanly via `docs/*`.
