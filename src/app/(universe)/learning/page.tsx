import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Compass, GraduationCap, Sparkles } from 'lucide-react';
import { UniversePageIntro } from '@/components/universe/UniversePageIntro';
import { learningTracks, universeArticles } from '@/data/universe';

export const metadata: Metadata = {
  title: 'Learning',
  description: 'Beginner-friendly web development roadmaps and original guides for HTML, CSS, JavaScript, and building for the web.',
};

export default function LearningPage() {
  return (
    <div className="universe-page">
      <UniversePageIntro eyebrow="Build a mental model" title="Make the web make sense." description="Start with the foundations, follow a learning thread, and use short, original guides to keep moving." index="05" />
      <section className="universe-container universe-learning-directory" id="content">
        <div className="universe-learning-intro-band"><span><GraduationCap size={23} /></span><div><p className="universe-eyebrow"><span>START ANYWHERE</span> A path, not a race</p><p>Learning tracks are a gentle guide through related topics. There’s no account or progress tracker needed—just pick a place to begin.</p></div><Link href="/articles" className="universe-text-link">All field notes <ArrowUpRight size={14} /></Link></div>
        <div className="universe-learning-track-grid">
          {learningTracks.map((track, index) => <Link href={`/articles/${track.article}`} key={track.title} className="universe-learning-track-card" data-tone={track.tone}><span>0{index + 1} — LEARNING PATH</span><Compass size={21} /><h2>{track.title}</h2><p>{track.description}</p><div>{track.topics.map((topic) => <small key={topic}>{topic}</small>)}</div><b>Begin this path <ArrowUpRight size={14} /></b></Link>)}
        </div>
        <div className="universe-section-heading universe-learning-guides-heading"><div><p className="universe-eyebrow"><span>ORIGINAL GUIDES</span> Read, try, repeat</p><h2>Field notes for <em>curious minds.</em></h2></div><Sparkles size={20} /></div>
        <div className="universe-article-list">{universeArticles.map((article, index) => <Link href={`/articles/${article.slug}`} key={article.slug} className="universe-article-row"><span className="universe-article-index">0{index + 1}</span><div><small>{article.category} · {article.level} · {article.readTime}</small><h3>{article.title}</h3><p>{article.excerpt}</p></div><ArrowUpRight size={17} /></Link>)}</div>
      </section>
    </div>
  );
}
