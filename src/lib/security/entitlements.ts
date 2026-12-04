/**
 * Centralized server-side RBAC role normalization & Premium Entitlements.
 * Never trust roles, scores, or subscription status supplied by the client.
 */

export type PlatformRole = 'user' | 'moderator' | 'admin';

export type SubscriptionTier = 'free' | 'premium';

export interface PlatformEntitlements {
  tier: SubscriptionTier;
  coreGames: boolean;
  dailyChallenges: boolean;
  basicLeaderboards: boolean;
  basicStatistics: boolean;
  advancedAnalytics: boolean;
  extendedHistoryDays: number;
  exclusiveCosmeticThemes: boolean;
  enhancedDashboard: boolean;
  competitiveScoreAdvantage: false; // Strictly prohibited by product invariant
}

const ROLE_BRIDGE_MAP: Record<string, PlatformRole> = {
  USER: 'user',
  CUSTOMER: 'user',
  PARTNER_STAFF: 'user',
  PARTNER_ADMIN: 'moderator',
  MODERATOR: 'moderator',
  ADMIN: 'admin',
  SUPER_ADMIN: 'admin',
  user: 'user',
  moderator: 'moderator',
  admin: 'admin',
};

export function normalizePlatformRole(rawRole?: string | null): PlatformRole {
  if (!rawRole) return 'user';
  return ROLE_BRIDGE_MAP[rawRole] ?? 'user';
}

export function hasPlatformRole(rawRole: string | null | undefined, required: PlatformRole): boolean {
  const rank: Record<PlatformRole, number> = { user: 1, moderator: 2, admin: 3 };
  return rank[normalizePlatformRole(rawRole)] >= rank[required];
}

export function resolveEntitlements(tier: SubscriptionTier = 'free'): PlatformEntitlements {
  const isPremium = tier === 'premium';
  return {
    tier,
    coreGames: true,
    dailyChallenges: true,
    basicLeaderboards: true,
    basicStatistics: true,
    advancedAnalytics: isPremium,
    extendedHistoryDays: isPremium ? 365 : 30,
    exclusiveCosmeticThemes: isPremium,
    enhancedDashboard: isPremium,
    competitiveScoreAdvantage: false,
  };
}
