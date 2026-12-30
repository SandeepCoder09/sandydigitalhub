import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { PerspectiveGrid } from "@/components/sdh/PerspectiveGrid";
import { ActionLink, SdhBadge, SectionHeading } from "@/components/sdh/PlatformUI";

export const metadata: Metadata = {
  title: "Pricing & Access",
  description:
    "Free core platform access for everyone, with optional account extras and custom engineering services.",
};

const TIERS = [
  {
    name: "Free Core",
    price: "₹0",
    cadence: "Always free",
    highlight: false,
    description:
      "Open to everyone on the internet — play, learn, convert, and explore with no credit card.",
    features: [
      "All 6 Mind Arena cognitive games",
      "Full Binary Language Hub (13 lessons + 77 quiz questions)",
      "All 12 browser-based utility tools",
      "Sandy Coder Portfolio & project archive",
      "Learning paths & developer articles",
    ],
    cta: { label: "Start Exploring", href: "/mind-arena" },
  },
  {
    name: "Member Account",
    price: "₹0",
    cadence: "Free signup",
    highlight: true,
    description:
      "Create a free account to unlock your personal dashboard, saved requests, and future synced game stats.",
    features: [
      "Everything in Free Core",
      "Personal Dashboard workspace",
      "Notifications & announcements",
      "Legacy service request tracking",
      "Account security controls",
      "Ready for future synced leaderboards",
    ],
    cta: { label: "Create Free Account", href: "/signup" },
  },
  {
    name: "Custom Studio / Pro",
    price: "Custom",
    cadence: "Per project",
    highlight: false,
    description:
      "Need a custom web application, UI/UX redesign, or dedicated digital build? Request an honest project quote.",
    features: [
      "Full-stack Next.js & React development",
      "Custom UI/UX design systems",
      "Responsive & accessible engineering",
      "Transparent scope & timeline",
      "Direct communication with Sandeep",
    ],
    cta: { label: "Start a Conversation", href: "/contact" },
  },
];

export default function PricingPage() {
  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            align="center"
            eyebrow="Open Access Model"
            title="Free core."
            accent="Optional upgrades."
            description="No pay-to-win walls inside Mind Arena and no hidden fees for Binary Language Hub or browser tools."
          />
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] shadow-[0_28px_60px_-24px_rgba(91,33,182,0.5)]">
            <div className="relative aspect-[21/7] w-full">
              <Image
                src="/hero-dashboard.png"
                alt="SANDY DIGITAL HUB platform overview"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090810]/85 via-[#090810]/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                <span className="font-bold">Play · Learn · Build — Free Core Included</span>
                <span className="sdh-mono rounded-full border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-200">
                  ₹0 Forever Core
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between gap-8 rounded-3xl border p-7 sm:p-8 ${
                  tier.highlight
                    ? "border-[#8B5CF6] bg-[#111019] text-white shadow-[0_32px_68px_-28px_rgba(91,33,182,0.6)]"
                    : "border-[var(--sdh-border)] bg-[var(--sdh-surface)] text-[var(--sdh-text)] shadow-[var(--sdh-shadow-sm)]"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="sdh-display text-xl font-bold">
                      {tier.name}
                    </h2>
                    {tier.highlight && (
                      <SdhBadge tone="purple">
                        <Sparkles size={11} /> Recommended
                      </SdhBadge>
                    )}
                  </div>
                  <div>
                    <span className="sdh-display text-4xl font-extrabold">
                      {tier.price}
                    </span>
                    <span
                      className={`ml-2 text-xs font-semibold uppercase tracking-wider ${
                        tier.highlight
                          ? "text-[#A78BFA]"
                          : "text-[var(--sdh-text-muted)]"
                      }`}
                    >
                      / {tier.cadence}
                    </span>
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      tier.highlight
                        ? "text-[#C6BEDA]"
                        : "text-[var(--sdh-text-secondary)]"
                    }`}
                  >
                    {tier.description}
                  </p>
                  <ul className="space-y-2.5 border-t border-current/10 pt-5 text-sm">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          size={16}
                          className={`mt-0.5 shrink-0 ${
                            tier.highlight ? "text-[#A78BFA]" : "text-[#7C3AED]"
                          }`}
                        />
                        <span
                          className={
                            tier.highlight
                              ? "text-[#E4DEF2]"
                              : "text-[var(--sdh-text-secondary)]"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <ActionLink
                  href={tier.cta.href}
                  variant={tier.highlight ? "light" : "primary"}
                  className="w-full"
                >
                  {tier.cta.label} <ArrowRight size={15} />
                </ActionLink>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[var(--sdh-border)] bg-[var(--sdh-surface)] p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck
                size={22}
                className="mt-0.5 shrink-0 text-[#7C3AED]"
              />
              <div>
                <h3 className="sdh-display text-base font-bold text-[var(--sdh-text)]">
                  Looking for utility service estimates?
                </h3>
                <p className="text-sm text-[var(--sdh-text-secondary)]">
                  Our interactive project estimator and legacy utility service
                  catalog remain available whenever you need them.
                </p>
              </div>
            </div>
            <ActionLink href="/calculator" variant="secondary" className="shrink-0">
              <Zap size={14} /> Open Estimator
            </ActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
