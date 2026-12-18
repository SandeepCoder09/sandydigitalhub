'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowDown, Heart, MoveUpRight } from 'lucide-react';

export function UniverseHeroScene() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  return (
    <section
      className="universe-hero"
      aria-labelledby="universe-hero-title"
      onPointerMove={(event) => {
        if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 10,
          y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 8,
        });
      }}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      style={{ '--scene-x': `${pointer.x}px`, '--scene-y': `${pointer.y}px` } as React.CSSProperties}
    >
      <div className="universe-hero-image" aria-hidden="true">
        <Image
          src="/background-pic/bg-image.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="universe-nebula-image"
        />
      </div>
      <div className="universe-hero-grain" aria-hidden="true" />
      <div className="universe-hero-content universe-container">
        <div className="universe-hero-copy">
          <p className="universe-eyebrow"><span className="universe-status-dot" /> A little corner of the internet, by Sandeep</p>
          <h1 id="universe-hero-title">A little space<br />for what I love<br /><em>to make.</em></h1>
          <p className="universe-hero-lede">Explore beyond ordinary.</p>
          <p className="universe-hero-description">Hi, I’m Sandeep. I build websites, playful tools, and experiments—and share what I’m learning along the way.</p>
          <div className="universe-hero-actions">
            <a href="#destinations" className="universe-button universe-button-primary">Explore the universe <MoveUpRight size={16} /></a>
            <Link href="/portfolio" className="universe-button universe-button-quiet">View my portfolio <ArrowDown size={15} /></Link>
          </div>
          <div className="universe-hero-meta">
            <span><i /> Made with curiosity</span>
            <span>Projects · play · learning</span>
          </div>
        </div>
        <div className="universe-scene-caption" aria-label="A personal project by Sandeep">
          <div className="universe-scene-caption-mark"><Heart size={16} /></div>
          <div><small>MADE BY SANDEEP</small><strong>A work in progress, always.</strong></div>
        </div>
      </div>
      <a className="universe-hero-scroll" href="#destinations" aria-label="Scroll to destinations"><span>Scroll to discover</span><ArrowDown size={15} /></a>
      <span className="universe-hero-index" aria-hidden="true">SDH — 01 / 07</span>
    </section>
  );
}
