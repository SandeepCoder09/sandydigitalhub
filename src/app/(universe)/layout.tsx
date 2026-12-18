import type { Metadata } from 'next';
import { UniverseFooter } from '@/components/universe/UniverseFooter';
import { UniverseHeader } from '@/components/universe/UniverseHeader';

export const metadata: Metadata = {
  title: {
    default: 'SANDY DIGITAL HUB | Explore Beyond Ordinary',
    template: '%s | SANDY DIGITAL HUB',
  },
  description:
    'A personal technology universe by Sandeep — explore browser games, software projects, practical tools, learning resources, and experiments.',
  openGraph: {
    title: 'SANDY DIGITAL HUB | Explore Beyond Ordinary',
    description: 'Explore. Learn. Build. Play. Create.',
    url: 'https://sandydigitalhub.org',
    siteName: 'SANDY DIGITAL HUB',
    type: 'website',
  },
};

export default function UniverseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="universe-shell">
      <a href="#main-content" className="universe-skip-link">Skip to content</a>
      <UniverseHeader />
      <main id="main-content">{children}</main>
      <UniverseFooter />
    </div>
  );
}
