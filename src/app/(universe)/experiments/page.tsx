import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Clock3, FlaskConical, Sparkles } from 'lucide-react';
import { UniversePageIntro } from '@/components/universe/UniversePageIntro';
import { FUTURE_EXPERIENCE_MODULES } from '@/lib/mind-arena/types';

export const metadata: Metadata = {
  title: 'Experiments & Discoveries',
  description: 'Explore the future module roadmap and in-progress creative technology ideas at Sandy Digital Hub.',
};

export default function ExperimentsPage() {
  return (
    <div className="universe-page">
      <UniversePageIntro eyebrow="An open-ended workbench" title="Ideas still becoming." description="Experiments are the interesting things not quite ready to call finished. Here’s the current roadmap, clearly labeled so you can tell what’s real and what’s planned." index="07" />
      <section className="universe-container universe-experiments-directory" id="content">
        <div className="universe-experiment-lead"><span><FlaskConical size={26} /></span><div><p className="universe-eyebrow"><span>IN THE WORKS</span> An honest roadmap</p><h2>Make room for<br /><em>the next question.</em></h2></div><p>These are ideas for future experiences, not demos available today. The roadmap changes as new things are built and tested.</p></div>
        <div className="universe-roadmap-list">{FUTURE_EXPERIENCE_MODULES.map((module, index) => <article key={module.slug}><span className="universe-roadmap-index">0{index + 1}</span><div><h3>{module.title}</h3><p>{module.tagline}</p></div><span className="universe-coming-soon-pill"><Clock3 size={12} /> Coming soon</span></article>)}</div>
        <div className="universe-experiment-footnote"><Sparkles size={16} /><p>A growing universe is a work in progress. <Link href="/contact">Have an idea? Say hello <ArrowUpRight size={13} /></Link></p></div>
      </section>
    </div>
  );
}
