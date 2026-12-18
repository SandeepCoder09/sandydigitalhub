import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Clock3, Copy } from 'lucide-react';
import { universeArticles } from '@/data/universe';
import { ArticleCopyButton } from '@/components/universe/ArticleCopyButton';

export function generateStaticParams() {
  return universeArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = universeArticles.find((item) => item.slug === slug);
  return article ? { title: article.title, description: article.excerpt } : { title: 'Field note not found' };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = universeArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  const canonicalUrl = `https://sandydigitalhub.org/articles/${article.slug}`;
  const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(canonicalUrl)}`;

  return (
    <article className="universe-page universe-article-detail">
      <div className="universe-container">
        <Link href="/articles" className="universe-back-link"><ArrowLeft size={14} /> Back to field notes</Link>
        <header className="universe-article-header">
          <p className="universe-eyebrow"><span>{article.category}</span> {article.level} guide</p>
          <h1>{article.title}</h1>
          <p className="universe-article-excerpt">{article.excerpt}</p>
          <div className="universe-article-meta"><span><Clock3 size={14} />{article.readTime}</span><span>{article.published}</span><a href={shareUrl} target="_blank" rel="noreferrer">Share <ArrowUpRight size={13} /></a></div>
        </header>
        <div className="universe-article-body">
          {article.sections.map((section, index) => <section key={section.heading}><span className="universe-article-section-index">0{index + 1}</span><div><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.code && <div className="universe-code-block"><div><span>EXAMPLE / {article.category.toUpperCase()}</span><ArticleCopyButton text={section.code}><Copy size={13} /> Copy code</ArticleCopyButton></div><pre><code>{section.code}</code></pre></div>}</div></section>)}
          <div className="universe-article-end"><span>END OF FIELD NOTE</span><Link href="/learning">Explore learning paths <ArrowUpRight size={14} /></Link></div>
        </div>
      </div>
    </article>
  );
}
