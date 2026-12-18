import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

interface UniversePageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  index?: string;
}

export function UniversePageIntro({ eyebrow, title, description, index = '01' }: UniversePageIntroProps) {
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
          </div>
        </div>
      </div>
    </section>
  );
}
