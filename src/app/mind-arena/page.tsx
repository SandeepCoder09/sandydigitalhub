import type { Metadata } from 'next';
import { MindArenaCatalogClient } from '@/components/mind-arena/MindArenaCatalogClient';

export const metadata: Metadata = {
  title: 'MIND ARENA | SANDY DIGITAL HUB',
  description:
    'Play six interactive cognitive games in Mind Arena: Reaction Rush, Memory Matrix, Number Sprint, Pattern Detective, Odd One Out, and Memory Match.',
};

export default function MindArenaPage() {
  return <MindArenaCatalogClient />;
}
