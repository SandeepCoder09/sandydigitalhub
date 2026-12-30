import type { Metadata } from 'next';
import { BinaryHubClient } from '@/components/binary-hub/BinaryHubClient';

export const metadata: Metadata = {
  title: 'Binary Language Hub',
  description:
    'Interactive Binary Translator, 13 computing lessons, terminal boot experience, and a 77-question quiz engine running natively on SANDY DIGITAL HUB.',
};

export default function BinaryLanguageHubPage() {
  return <BinaryHubClient />;
}
