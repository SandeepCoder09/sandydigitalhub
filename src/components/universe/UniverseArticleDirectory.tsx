'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Clock3, Search, X } from 'lucide-react';
import { universeArticles } from '@/data/universe';
import { UniversePageIntro } from './UniversePageIntro';

const categories = ['All topics', ...Array.from(new Set(universeArticles.map((article) => article.category)))];

export function UniverseArticleDirectory() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All topics');
  const articles = useMemo(() => universeArticles.filter((article) => {
    const matchesCategory = category === 'All topics' || article.category === category;
    return matchesCategory && `${article.title} ${article.category} ${article.excerpt} ${article.level}`.toLowerCase().includes(query.trim().toLowerCase());
  }), [category, query]);
  const featured = articles[0];

  return (
    <div className="universe-page">
      <UniversePageIntro eyebrow="Read / learn / build" title="Field notes from the web." description="Readable, beginner-friendly guides and practical ideas about how the web is built. Search by topic and explore at your own pace." index="06" />
      <section className="universe-container universe-article-directory" id="content">
        <div className="universe-directory-controls">
          <label className="universe-search"><Search size={17} /><span className="sr-only">Search articles</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the journal…" />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={15} /></button>}</label>
          <div className="universe-filter-list" aria-label="Filter articles by topic">{categories.map((item) => <button key={item} type="button" className={category === item ? 'is-selected' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
        </div>
        {featured && !query && category === 'All topics' && <Link href={`/articles/${featured.slug}`} className="universe-article-featured"><span className="universe-article-featured-label">FEATURED FIELD NOTE</span><small>{featured.category} · {featured.level}</small><h2>{featured.title}</h2><p>{featured.excerpt}</p><span className="universe-article-read"><Clock3 size={14} />{featured.readTime}<b>Read the guide <ArrowUpRight size={14} /></b></span></Link>}
        <div className="universe-section-heading universe-article-list-heading"><div><p className="universe-eyebrow"><span>THE JOURNAL</span> {articles.length} {articles.length === 1 ? 'note' : 'notes'}</p><h2>Explore by <em>idea.</em></h2></div></div>
        {articles.length ? <div className="universe-article-list">{articles.map((article, index) => <Link href={`/articles/${article.slug}`} key={article.slug} className="universe-article-row"><span className="universe-article-index">0{index + 1}</span><div><small>{article.category} · {article.level} · {article.readTime}</small><h3>{article.title}</h3><p>{article.excerpt}</p></div><ArrowUpRight size={17} /></Link>)}</div> : <div className="universe-empty-state"><Search size={22} /><h2>No notes found</h2><p>Try a different search or topic.</p><button type="button" onClick={() => { setQuery(''); setCategory('All topics'); }}>Clear filters</button></div>}
        <p className="universe-honest-note">Original learning guides, not placeholder post listings. More topics will be added when their articles are ready.</p>
      </section>
    </div>
  );
}
