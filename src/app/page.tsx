import { PlatformHero } from '@/components/platform/PlatformHero';
import { MindArenaShowcase } from '@/components/platform/MindArenaShowcase';
import { PlatformWorldsSection } from '@/components/platform/PlatformWorldsSection';
import { FeaturedDiscoverySection } from '@/components/platform/FeaturedDiscoverySection';
import { PlatformIntroSection } from '@/components/platform/PlatformIntroSection';

export default function Home() {
  return (
    <div className="sdh-platform min-h-screen">
      <PlatformHero />
      <MindArenaShowcase />
      <PlatformWorldsSection />
      <FeaturedDiscoverySection />
      <PlatformIntroSection />
    </div>
  );
}
