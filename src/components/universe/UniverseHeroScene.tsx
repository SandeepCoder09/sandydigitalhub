'use client';

import Link from 'next/link';
import { ArrowDown, Heart, MoveUpRight } from 'lucide-react';
import { SceneFrame } from '@/components/immersive3d/SceneFrame';

export function UniverseHeroScene() {
  return (
    <section className="universe-hero" aria-labelledby="universe-hero-title">
      <SceneFrame className="universe-hero-image" variant="universe" sceneKey="home-universe" />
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
