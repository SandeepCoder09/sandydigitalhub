/**
 * Server-side environment capability detection for SANDY DIGITAL HUB.
 * Never log or expose secret values to client components.
 */

export interface PlatformCapabilities {
  mongodb: boolean;
  authSecret: boolean;
  googleOAuth: boolean;
  emailTransport: boolean;
  paymentsConfigured: boolean;
}

export function getPlatformCapabilities(): PlatformCapabilities {
  return {
    mongodb: Boolean(process.env.MONGODB_URI?.trim()),
    authSecret: Boolean(process.env.NEXTAUTH_SECRET?.trim() || process.env.JWT_SECRET?.trim()),
    googleOAuth: Boolean(
      process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim()
    ),
    emailTransport: Boolean(
      process.env.RESEND_API_KEY?.trim() ||
        (process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim())
    ),
    paymentsConfigured: Boolean(
      process.env.RAZORPAY_KEY_ID?.trim() && process.env.RAZORPAY_KEY_SECRET?.trim()
    ),
  };
}
