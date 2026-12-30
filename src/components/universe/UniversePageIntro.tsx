import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SceneFrame } from '@/components/immersive3d/SceneFrame';
import type { SceneVariant } from '@/lib/immersive3d/registry';

const INTRO_SCENES: Record<string, { variant: SceneVariant; sceneKey: string; accent: string; secondary: string }> = {
  '01': { variant: 'project', sceneKey: 'universe', accent: '#8B5CF6', secondary: '#22D3EE' },
  '02': { variant: 'project', sceneKey: 'universe', accent: '#8B5CF6', secondary: '#22D3EE' },
  '03': { variant: 'game', sceneKey: 'reaction-rush', accent: '#22D3EE', secondary: '#8B5CF6' },
  '04': { variant: 'tools', sceneKey: 'toolbox', accent: '#62E1ED', secondary: '#A78BFA' },
  '05': { variant: 'learning', sceneKey: 'learning-path', accent: '#A78BFA', secondary: '#2DD4BF' },
  '06': { variant: 'reading', sceneKey: 'field-notes', accent: '#71DCE6', secondary: '#A78BFA' },
  '07': { variant: 'workshop', sceneKey: 'idea-lab', accent: '#A78BFA', secondary: '#22D3EE' },
};

interface UniversePageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  index?: string;
}

export function UniversePageIntro({ eyebrow, title, description, index = '01' }: UniversePageIntroProps) {
  const scene = INTRO_SCENES[index] ?? INTRO_SCENES['01'];

  return (
    <section className="universe-page-intro">
      <div className="universe-container">
        <Link href="/" className="universe-back-link"><ArrowLeft size={14} /> Back to the universe</Link>
        <div className="universe-page-intro-grid">
          <div>
            <p className="universe-eyebrow"><span>{index}</span>{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          <div className="universe-page-intro-side">
            <p>{description}</p>
            <a href="#content" className="universe-scroll-link">Scroll to explore <ArrowUpRight size={15} /></a>
            <SceneFrame
              className="universe-page-intro-world"
              variant={scene.variant}
              sceneKey={scene.sceneKey}
              accent={scene.accent}
              secondary={scene.secondary}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
