'use client';

import { useEffect, useRef } from 'react';

/**
 * Purple/Lavender matrix-style falling binary rain canvas scoped strictly inside Binary Language Hub.
 * Respects prefers-reduced-motion, caps DPR at 2, pauses on document.hidden.
 */
export function BinaryRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number | null = null;
    let paused = false;
    let width = 0;
    let height = 0;
    let lastTime = 0;

    interface Drop {
      x: number;
      y: number;
      speed: number;
      fontSize: number;
      opacity: number;
      length: number;
      chars: string[];
      char: string;
    }

    let drops: Drop[] = [];
    const bit = () => (Math.random() > 0.5 ? '1' : '0');
    const isMobile = () => window.innerWidth < 768;

    function setup() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const colWidth = isMobile() ? 32 : 24;
      const numCols = Math.max(1, Math.floor(width / colWidth));
      drops = Array.from({ length: numCols }, (_, i) => {
        const fontSize = Math.random() > 0.7 ? 14 : 12;
        const length = 8 + Math.floor(Math.random() * 14);
        return {
          x: i * colWidth + (colWidth - fontSize) / 2,
          y: (Math.random() * -height) / fontSize,
          speed: 0.35 + Math.random() * 0.7,
          fontSize,
          opacity: 0.25 + Math.random() * 0.35,
          length,
          chars: Array.from({ length }, bit),
          char: bit(),
        };
      });
    }

    function draw(ts: number) {
      if (paused || !ctx) return;
      const minDelta = isMobile() ? 45 : 28;
      if (ts - lastTime < minDelta) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      lastTime = ts;

      ctx.fillStyle = 'rgba(9, 8, 16, 0.14)';
      ctx.fillRect(0, 0, width, height);
      ctx.textBaseline = 'top';

      for (const d of drops) {
        const headY = d.y * d.fontSize;
        ctx.font = `${d.fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;

        for (let j = d.length; j >= 1; j -= 1) {
          const trailY = headY - j * d.fontSize;
          if (trailY < -d.fontSize || trailY > height) continue;
          const progress = 1 - j / d.length;
          const alpha = progress * d.opacity;
          if (alpha < 0.03) continue;
          const ch = d.chars[Math.abs(Math.floor(d.y - j)) % d.chars.length];
          ctx.fillStyle = `rgba(139, 92, 246, ${alpha.toFixed(2)})`;
          ctx.fillText(ch, d.x, trailY);
        }

        if (headY >= -d.fontSize && headY <= height + d.fontSize) {
          ctx.fillStyle = `rgba(237, 231, 255, ${(d.opacity * 1.15).toFixed(2)})`;
          ctx.fillText(d.char, d.x, headY);
        }

        if (Math.random() > 0.9) d.char = bit();
        d.y += d.speed;

        if (d.y * d.fontSize > height + d.length * d.fontSize) {
          d.y = Math.random() * -18;
          d.char = bit();
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    function onVisibility() {
      if (document.hidden) {
        paused = true;
        if (rafId) cancelAnimationFrame(rafId);
      } else {
        paused = false;
        lastTime = 0;
        rafId = requestAnimationFrame(draw);
      }
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (rafId) cancelAnimationFrame(rafId);
        setup();
        if (!paused) rafId = requestAnimationFrame(draw);
      }, 200);
    }

    setup();
    rafId = requestAnimationFrame(draw);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-45"
    />
  );
}
