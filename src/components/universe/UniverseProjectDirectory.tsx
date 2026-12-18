'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { UniversePageIntro } from './UniversePageIntro';
import { universeProjects } from '@/data/universe';

export function ProjectArtwork({ visual, name }: { visual: string; name: string }) {
  return (
    <div className={`universe-project-art universe-art-${visual}`} role="img" aria-label={`${name} artwork`}>
      <Image src="/auth-bg.png" alt="" fill sizes="(max-width: 760px) 90vw, 45vw" />
      <div className="universe-art-grid" aria-hidden="true" />
      <div className="universe-art-orbit" aria-hidden="true" />
      <span className="universe-art-wordmark">{visual.replace('-', ' ')} / 01</span>
      <span className="universe-art-corner">SDH · PROJECT FILE</span>
    </div>
  );
}

const categories = ['All', ...Array.from(new Set(universeProjects.map((project) => project.category)))];

export function UniverseProjectDirectory() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const projects = useMemo(() => universeProjects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    const text = `${project.name} ${project.description} ${project.category} ${project.technologies.join(' ')}`.toLowerCase();
    return matchesCategory && text.includes(query.trim().toLowerCase());
  }), [category, query]);

  return (
    <div className="universe-page">
      <UniversePageIntro eyebrow="An evolving collection" title="Projects, in orbit." description="A searchable directory of the applications, browser experiences, and creative builds connected to this hub. Project details are labeled honestly as they evolve." index="02" />
      <section className="universe-container universe-project-directory" id="content">
        <div className="universe-directory-controls">
          <label className="universe-search"><Search size={17} /><span className="sr-only">Search projects</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search project files…" />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}><X size={15} /></button>}</label>
          <div className="universe-filter-list" aria-label="Filter projects by category">{categories.map((item) => <button key={item} type="button" className={category === item ? 'is-selected' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
        </div>
        <p className="universe-results-count">{projects.length} {projects.length === 1 ? 'project' : 'projects'} in this collection</p>
        {projects.length ? <div className="universe-project-directory-grid">{projects.map((project) => <Link className="universe-directory-project" href={`/projects/${project.slug}`} key={project.slug}><ProjectArtwork visual={project.visual} name={project.name} /><div className="universe-directory-project-info"><div><span>{project.category}</span><b className={project.status === 'Live' ? 'is-live' : 'is-progress'}>{project.status}</b></div><h2>{project.name}</h2><p>{project.description}</p>{project.technologies.length > 0 && <div className="universe-project-tech">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>}<div className="universe-directory-project-link">Project details <ArrowUpRight size={15} /></div></div></Link>)}</div> : <div className="universe-empty-state"><Search size={22} /><h2>No project files found</h2><p>Try a different search or category.</p><button type="button" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}
      </section>
    </div>
  );
}
