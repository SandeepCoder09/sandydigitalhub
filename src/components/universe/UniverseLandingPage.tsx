import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Binary,
  Blocks,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Cpu,
  GraduationCap,
  Gamepad2,
  Globe2,
  Image as ImageIcon,
  Lightbulb,
  MoveUpRight,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { MIND_ARENA_GAMES } from '@/lib/mind-arena/catalog';
import { FUTURE_EXPERIENCE_MODULES } from '@/lib/mind-arena/types';
import { learningTracks, universeArticles, universeDestinations, universeProjects } from '@/data/universe';
import { UniverseHeroScene } from './UniverseHeroScene';

const skillset = ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'UI engineering', 'AI exploration'];
const destinationIcons = [BriefcaseBusiness, Blocks, Gamepad2, Wrench, GraduationCap, BookOpenText, Lightbulb];

function DestinationsSection() {
  return (
    <section className="universe-section universe-destinations" id="destinations">
      <div className="universe-container">
        <div className="universe-section-heading">
          <div>
            <p className="universe-eyebrow">Take a look around</p>
            <h2>Find your own way <em>in.</em></h2>
          </div>
          <p>Start with a project, try a game, or find a tool for your next small task.</p>
        </div>
        <nav className="universe-destination-list" aria-label="Explore the universe">
          {universeDestinations.map((destination, index) => {
            const Icon = destinationIcons[index];
            return (
            <Link
              href={destination.href}
              key={destination.href}
              className="universe-destination-row"
              data-tone={destination.color}
            >
              <span className="universe-destination-glyph" aria-hidden="true"><Icon size={18} strokeWidth={1.6} /></span>
              <span className="universe-destination-name">{destination.label}</span>
              <span className="universe-destination-description">{destination.descriptor}</span>
              <ArrowUpRight size={18} className="universe-destination-arrow" aria-hidden="true" />
            </Link>
            );
          })}
          <Link href="/binary-language-hub" className="universe-destination-row" data-tone="violet">
            <span className="universe-destination-glyph" aria-hidden="true"><Binary size={18} strokeWidth={1.6} /></span>
            <span className="universe-destination-name">Binary Language Hub</span>
            <span className="universe-destination-description">Decode binary, explore lessons, and test what you know.</span>
            <ArrowUpRight size={18} className="universe-destination-arrow" aria-hidden="true" />
          </Link>
        </nav>
        <p className="universe-destination-footnote">Pick whatever sounds interesting. There’s no wrong place to start.</p>
      </div>
    </section>
  );
}

function ProjectArtwork({ visual, name }: { visual: string; name: string }) {
  const Icon = visual === 'arena' ? BrainCircuit : visual === 'learning' ? Binary : visual === 'universe' ? Globe2 : visual === 'portfolio' ? Code2 : Blocks;
  return (
    <div className={`universe-project-art universe-art-${visual}`} aria-label={`${name} visual artwork`} role="img">
      <Image src="/auth-bg.png" alt="" fill sizes="(max-width: 760px) 90vw, 45vw" />
      <div className="universe-art-grid" aria-hidden="true" />
      <div className="universe-art-orbit" aria-hidden="true" />
      <div className="universe-art-symbol" aria-hidden="true"><Icon size={34} strokeWidth={1.3} /></div>
      <span className="universe-art-wordmark">A closer look</span>
    </div>
  );
}

function ProjectsSection() {
  const projects = universeProjects.slice(0, 3);
  return (
    <section className="universe-section universe-projects" id="featured-projects">
      <div className="universe-container">
        <div className="universe-section-heading">
          <div>
            <p className="universe-eyebrow">On my workbench</p>
            <h2>A few things I’ve been <em>making.</em></h2>
          </div>
          <Link href="/projects" className="universe-text-link">All project files <ArrowUpRight size={15} /></Link>
        </div>
        <div className="universe-project-feature">
          <Link href={`/projects/${projects[0].slug}`} className="universe-featured-project">
            <ProjectArtwork visual={projects[0].visual} name={projects[0].name} />
            <div className="universe-project-caption">
              <div><span className="universe-project-category">{projects[0].category}</span><h3>{projects[0].name}</h3></div>
              <span className="universe-round-arrow"><ArrowUpRight size={18} /></span>
            </div>
          </Link>
          <div className="universe-project-side">
            <p className="universe-project-side-intro">Some are ready to try; a few are still taking shape. Here’s what I’ve been working on lately.</p>
            {projects.slice(1).map((project, index) => (
              <Link href={`/projects/${project.slug}`} className="universe-project-listing" key={project.slug}>
                <span className="universe-project-listing-index">0{index + 2}</span>
                <span><small>{project.category}</small><strong>{project.name}</strong></span>
                <ArrowUpRight size={16} />
              </Link>
            ))}
            <Link href="/projects" className="universe-projects-more">Browse the collection <ArrowRight size={15} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function DeveloperSection() {
  return (
    <section className="universe-section universe-developer" id="behind-the-universe">
      <div className="universe-container universe-developer-layout">
        <div className="universe-developer-portrait" aria-label="Sandeep, developer and creator" role="img">
          <div className="universe-portrait-glow" />
          <div className="universe-portrait-ring universe-portrait-ring-a" />
          <div className="universe-portrait-ring universe-portrait-ring-b" />
          <div className="universe-portrait-mark"><span>S</span><i>✦</i></div>
          <span className="universe-portrait-label">A little about me</span>
        </div>
        <div className="universe-developer-copy">
          <p className="universe-eyebrow">A quick introduction</p>
          <h2>I’m Sandeep.<br /><em>I like making things.</em></h2>
          <p className="universe-developer-text">I’m Sandeep — a developer and technology enthusiast building useful web experiences, playful interfaces, and experiments that make the digital world feel a little more human.</p>
          <p className="universe-developer-text">This is my open workbench: a place for full-stack builds, browser games, practical tools, and ideas still taking shape.</p>
          <div className="universe-skills" aria-label="Technology interests">
            {skillset.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
          <div className="universe-profile-links">
            <Link href="/portfolio" className="universe-button universe-button-primary">More about the maker <ArrowUpRight size={15} /></Link>
            <a href="https://github.com/SandeepCoder09" target="_blank" rel="noreferrer" className="universe-text-link">GitHub <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function GamesSection() {
  return (
    <section className="universe-section universe-games" id="games">
      <div className="universe-container">
        <div className="universe-section-heading">
          <div><p className="universe-eyebrow">A little break for your brain</p><h2>Come play in the <em>arena.</em></h2></div>
          <Link href="/games" className="universe-text-link">Discover all games <ArrowUpRight size={15} /></Link>
        </div>
        <div className="universe-games-feature">
          <div className="universe-games-copy">
            <span className="universe-live-label"><i /> LIVE AND PLAYABLE</span>
            <BrainCircuit size={32} strokeWidth={1.2} className="universe-game-icon" />
            <h3>Mind Arena</h3>
            <p>Six quick challenges for focus, memory, reflexes, logic, and perception. Practice is open in your browser.</p>
            <Link href="/mind-arena" className="universe-button universe-button-light">Enter Mind Arena <MoveUpRight size={15} /></Link>
          </div>
          <div className="universe-game-radar" aria-hidden="true">
            <div className="universe-radar-circle universe-radar-circle-one" />
            <div className="universe-radar-circle universe-radar-circle-two" />
            <div className="universe-radar-circle universe-radar-circle-three" />
            <span className="universe-radar-core"><Gamepad2 size={26} /></span>
            <span className="universe-radar-point universe-radar-point-one" />
            <span className="universe-radar-point universe-radar-point-two" />
            <span className="universe-radar-point universe-radar-point-three" />
            <span className="universe-radar-label">SIGNAL FOUND</span>
          </div>
        </div>
        <div className="universe-game-chips" aria-label="Available Mind Arena games">
          {MIND_ARENA_GAMES.map((game) => <Link key={game.slug} href={`/mind-arena/${game.slug}`}><span>{game.category}</span>{game.title}<ArrowUpRight size={13} /></Link>)}
        </div>
      </div>
    </section>
  );
}

function ToolsSection() {
  return (
    <section className="universe-section universe-toolbox" id="toolbox">
      <div className="universe-container universe-toolbox-layout">
        <div className="universe-toolbox-copy">
          <p className="universe-eyebrow">For the little jobs that add up</p>
          <h2>Useful little<br /><em>helpers.</em></h2>
          <p>Resize a photo, count some words, or turn a few images into a PDF. Handy things that work right in your browser.</p>
          <Link href="/tools" className="universe-button universe-button-primary">Open the toolbox <ArrowUpRight size={15} /></Link>
        </div>
        <div className="universe-tool-index">
          <Link href="/image-tools" className="universe-tool-row"><span className="universe-tool-icon tone-cyan"><ImageIcon size={19} /></span><span><small>01 / VISUALS</small><strong>Image & photo tools</strong><em>Compress · crop · resize</em></span><ArrowUpRight size={16} /></Link>
          <Link href="/image-tools/image-to-pdf" className="universe-tool-row"><span className="universe-tool-icon tone-violet"><Blocks size={19} /></span><span><small>02 / DOCUMENTS</small><strong>PDF & file tools</strong><em>Convert · combine · export</em></span><ArrowUpRight size={16} /></Link>
          <Link href="/tools/word-counter" className="universe-tool-row"><span className="universe-tool-icon tone-amber"><Code2 size={19} /></span><span><small>03 / TEXT</small><strong>Writing utilities</strong><em>Count · analyze · refine</em></span><ArrowUpRight size={16} /></Link>
          <Link href="/calculator" className="universe-tool-row"><span className="universe-tool-icon tone-green"><Wrench size={19} /></span><span><small>04 / WORKFLOW</small><strong>More practical helpers</strong><em>Browse the complete directory</em></span><ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

function LearningSection() {
  return (
    <section className="universe-section universe-learning" id="learning">
      <div className="universe-container">
        <div className="universe-section-heading">
          <div><p className="universe-eyebrow">Notes from the learning curve</p><h2>Things I’m figuring <em>out.</em></h2></div>
          <Link href="/learning" className="universe-text-link">Explore learning paths <ArrowUpRight size={15} /></Link>
        </div>
        <div className="universe-learning-layout">
          <Link href={`/articles/${universeArticles[0].slug}`} className="universe-reading-feature">
            <span className="universe-reading-mark"><Lightbulb size={20} /></span>
            <span className="universe-reading-kicker">START HERE · {universeArticles[0].readTime.toUpperCase()}</span>
            <h3>{universeArticles[0].title}</h3>
            <p>{universeArticles[0].excerpt}</p>
            <span className="universe-reading-action">Read the guide <ArrowRight size={15} /></span>
          </Link>
          <div className="universe-learning-paths">
            {learningTracks.slice(0, 3).map((track, index) => (
              <Link href={`/articles/${track.article}`} key={track.title} className="universe-learning-path" data-tone={track.tone}>
                <span>0{index + 1}</span><div><small>{track.topics.join(' / ')}</small><strong>{track.title}</strong><p>{track.description}</p></div><ArrowUpRight size={16} />
              </Link>
            ))}
            <Link href="/articles" className="universe-learning-all">Read the journal <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperimentsSection() {
  return (
    <section className="universe-section universe-experiments" id="experiments">
      <div className="universe-container universe-experiments-layout">
        <div>
          <p className="universe-eyebrow">A peek at what might come next</p>
          <h2>Still scribbling<br />in the <em>margins.</em></h2>
          <p className="universe-experiment-copy">Not every idea is ready for the world yet. These are a few I’d love to explore when the time is right.</p>
          <Link href="/experiments" className="universe-text-link">See my someday list <ArrowUpRight size={14} /></Link>
        </div>
        <div className="universe-horizon-list">
          {FUTURE_EXPERIENCE_MODULES.slice(0, 4).map((module) => (
            <div key={module.slug} className="universe-horizon-row"><strong>{module.title}</strong><small>JUST AN IDEA FOR NOW</small></div>
          ))}
          <div className="universe-horizon-foot"><Cpu size={15} /> A list of maybes, not promises</div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="universe-final-cta">
      <div className="universe-final-cta-art" aria-hidden="true"><Image src="/background-pic/bg-image.png" alt="" fill sizes="100vw" /></div>
      <div className="universe-container universe-final-cta-content">
        <span className="universe-final-spark"><Sparkles size={18} /></span>
        <p className="universe-eyebrow">Got something on your mind?</p>
        <h2>Let’s see what<br />we can <em>make.</em></h2>
        <p>Have an idea, a question, or just want to say hello? I’d love to hear from you.</p>
        <div className="universe-final-actions">
          <Link href="/projects" className="universe-button universe-button-light">Explore projects <ArrowUpRight size={15} /></Link>
          <Link href="/tools" className="universe-button universe-button-outline">Discover tools</Link>
          <Link href="/learning" className="universe-button universe-button-outline">Start learning <ArrowDownRight size={15} /></Link>
          <Link href="/contact" className="universe-button universe-button-outline">Say hello</Link>
        </div>
      </div>
    </section>
  );
}

export function UniverseLandingPage() {
  return (
    <div className="sdh-universe">
      <UniverseHeroScene />
      <DestinationsSection />
      <ProjectsSection />
      <DeveloperSection />
      <GamesSection />
      <ToolsSection />
      <LearningSection />
      <ExperimentsSection />
      <FinalCta />
    </div>
  );
}
