import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'SANDY DIGITAL HUB | Explore Beyond Ordinary.',
    template: '%s | SANDY DIGITAL HUB',
  },
  description:
    'A futuristic technology platform by Sandeep — explore Mind Arena games, Binary Language Hub, free browser tools, software projects, and the SANDY CODER portfolio.',
  openGraph: {
    title: 'SANDY DIGITAL HUB | Explore Beyond Ordinary.',
    description: 'Beyond Technology. Beyond Imagination.',
    url: 'https://sandydigitalhub.org',
    siteName: 'SANDY DIGITAL HUB',
    type: 'website',
  },
};

export default function UniverseLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
