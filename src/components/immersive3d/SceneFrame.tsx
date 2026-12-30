'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { SceneVariant } from '@/lib/immersive3d/registry';

const SceneCanvas = dynamic(() => import('./SceneCanvas'), {
  ssr: false,
  loading: () => <span className="sdh-3d-loading" aria-hidden="true" />,
});

interface SceneFrameProps {
  variant: SceneVariant;
  sceneKey?: string;
  accent?: string;
  secondary?: string;
  className?: string;
}

/** Defers WebGL setup until a scene is near the viewport. */
export function SceneFrame({ variant, sceneKey = 'default', accent, secondary, className = '' }: SceneFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [inViewport, setInViewport] = useState(false);

  useEffect(() => {
    const element = frameRef.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') {
      const fallback = window.requestAnimationFrame(() => setInViewport(true));
      return () => window.cancelAnimationFrame(fallback);
    }

    const observer = new IntersectionObserver(([entry]) => {
      setInViewport(Boolean(entry?.isIntersecting));
    }, { rootMargin: '180px 0px', threshold: 0.01 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className={`sdh-3d-frame ${className}`} aria-hidden="true" data-scene={variant}>
      {!inViewport && <span className="sdh-3d-loading" />}
      {inViewport && <SceneCanvas variant={variant} sceneKey={sceneKey} accent={accent} secondary={secondary} />}
    </div>
  );
}
