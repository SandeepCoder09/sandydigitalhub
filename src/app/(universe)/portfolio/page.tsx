import type { Metadata } from 'next';
import { UniversePortfolioPage } from '@/components/universe/UniversePortfolioPage';

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Meet Sandeep, the developer behind Sandy Digital Hub, and explore selected software projects and technology interests.',
};

export default function PortfolioPage() {
  return <UniversePortfolioPage />;
}
