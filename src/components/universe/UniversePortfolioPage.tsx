import Link from 'next/link';
import { ArrowUpRight, Code2, Compass, Layers3, Sparkles } from 'lucide-react';
import { universeProjects } from '@/data/universe';
import { UniversePageIntro } from './UniversePageIntro';
import { ProjectArtwork } from './UniverseProjectDirectory';

const skills = [
  { title: 'Frontend craft', description: 'Responsive, considered interfaces built with modern web tools.', icon: Layers3 },
  { title: 'Full-stack systems', description: 'From interactive UI to APIs, authentication, and persistent data.', icon: Code2 },
  { title: 'Creative technology', description: 'Browser games, small utilities, and thoughtful experiments.', icon: Sparkles },
];

export function UniversePortfolioPage() {
  return (
    <div className="universe-page">
      <UniversePageIntro eyebrow="The maker / the making" title="Behind the universe." description="A developer’s open workbench — selected projects, technology interests, and the ideas that keep the browser tabs multiplying." />
      <section className="universe-container universe-portfolio-profile" id="content">
        <div className="universe-portfolio-monogram"><span>S</span><i>✦</i><small>CREATOR · SDH-01</small></div>
        <div className="universe-portfolio-story">
          <p className="universe-eyebrow"><span>HELLO, I’M SANDEEP</span> Developer / Technology enthusiast</p>
          <h2>Building for the<br /><em>joy of figuring it out.</em></h2>
          <p>I’m a developer drawn to the space between useful software and delightful experiences. I build web applications, explore AI and automation, make browser games, and keep a corner of the internet for everything I’m curious about.</p>
          <p>Sandy Digital Hub brings those threads together. Some things here are polished and ready; others are honest works in progress.</p>
          <div className="universe-profile-links">
            <a href="https://www.instagram.com/sandycoder01/" target="_blank" rel="noreferrer" className="universe-button universe-button-primary">Instagram · @sandycoder01 <ArrowUpRight size={14} /></a>
            <Link href="/contact" className="universe-text-link">Start a conversation <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </section>
      <section className="universe-container universe-skill-section">
        <p className="universe-eyebrow"><span>WORKING INTERESTS</span> What I like to make</p>
        <div className="universe-skill-grid">
          {skills.map(({ title, description, icon: Icon }, index) => <article key={title}><span className="universe-skill-number">0{index + 1}</span><Icon size={21} /><h3>{title}</h3><p>{description}</p></article>)}
        </div>
        <div className="universe-skills universe-portfolio-tags">{['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'APIs', 'AI exploration', 'Interaction design'].map((skill) => <span key={skill}>{skill}</span>)}</div>
      </section>
      <section className="universe-container universe-portfolio-work">
        <div className="universe-section-heading"><div><p className="universe-eyebrow"><span>SELECTED WORK</span> Project files</p><h2>Ideas in <em>motion.</em></h2></div><Link href="/projects" className="universe-text-link">Browse all projects <ArrowUpRight size={14} /></Link></div>
        <div className="universe-portfolio-project-grid">
          {universeProjects.filter((project) => project.status === 'Live').map((project) => <Link href={`/projects/${project.slug}`} key={project.slug}><ProjectArtwork visual={project.visual} name={project.name} /><span>{project.category}</span><h3>{project.name}</h3></Link>)}
        </div>
      </section>
      <section className="universe-portfolio-journey"><div className="universe-container universe-journey-content"><Compass size={21} /><p className="universe-eyebrow">A living portfolio</p><h2>Still learning.<br /><em>Still making.</em></h2><p>New projects and learning notes appear as they’re ready to share. For now, explore the live tools and Mind Arena challenges across the hub.</p><div><Link href="/projects" className="universe-button universe-button-light">Explore project files <ArrowUpRight size={14} /></Link><Link href="/contact" className="universe-text-link">Get in touch <ArrowUpRight size={14} /></Link></div></div></section>
    </div>
  );
}
