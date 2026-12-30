import type { Metadata } from 'next';
import { SandyCoderPortfolioClient } from '@/components/portfolio/SandyCoderPortfolioClient';

export const metadata: Metadata = {
  title: 'SANDY CODER — Developer Portfolio',
  description:
    'Integrated developer portfolio of Sandeep (SANDY CODER): UI/UX design, fullstack engineering, real project archive, and contact.',
};

export default function PortfolioPage() {
  return <SandyCoderPortfolioClient />;
}
