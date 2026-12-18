import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, CircleDashed } from 'lucide-react';
import { universeProjects } from '@/data/universe';
import { ProjectArtwork } from '@/components/universe/UniverseProjectDirectory';

export function generateStaticParams() {
  return universeProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = universeProjects.find((item) => item.slug === slug);
  return project
    ? { title: project.name, description: project.description }
    : { title: 'Project not found' };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = universeProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  const live = project.status === 'Live';

  return (
    <div className="universe-page universe-project-detail">
      <div className="universe-container">
        <Link className="universe-back-link" href="/projects"><ArrowLeft size={14} /> All project files</Link>
        <div className="universe-detail-layout">
          <div className="universe-detail-main">
            <p className="universe-eyebrow"><span>PROJECT FILE</span>{project.category}</p>
            <h1>{project.name}</h1>
            <p className="universe-detail-description">{project.description}</p>
            <div className={`universe-status-pill ${live ? 'is-live' : 'is-progress'}`}>
              {live ? <Check size={13} /> : <CircleDashed size={13} />}{project.status}
            </div>
            {project.technologies.length > 0 && (
              <div className="universe-detail-tech"><span>Technology</span><div>{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>
            )}
            {live && (
              <div className="universe-detail-actions">
                <a className="universe-button universe-button-primary" href={project.demoUrl} target={project.demoUrl?.startsWith('http') ? '_blank' : undefined} rel={project.demoUrl?.startsWith('http') ? 'noreferrer' : undefined}>Open experience <ArrowUpRight size={15} /></a>
                {project.sourceUrl && <a className="universe-button universe-button-quiet" href={project.sourceUrl} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15} /></a>}
              </div>
            )}
            {!live && <p className="universe-project-note">This project is part of the creator’s featured collection. More details will appear here as they are ready to share.</p>}
          </div>
          <ProjectArtwork visual={project.visual} name={project.name} />
        </div>
      </div>
    </div>
  );
}
