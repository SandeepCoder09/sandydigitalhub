"use client";

import {
  useRef,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
  type MouseEvent,
} from "react";
import { cn } from "@/lib/utils";

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
}

/**
 * Pointer-tracking 3D perspective card with subtle radial specular glare.
 * Automatically degrades to flat static elevation on touch screens or reduced-motion.
 */
export function TiltCard3D({
  children,
  className,
  maxTilt = 7,
  glareColor = "rgba(167, 139, 250, 0.18)",
}: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(finePointer.matches && !reduced.matches);
    sync();
    finePointer.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      finePointer.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  const handleMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      if (!enabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;

      setStyle({
        transform: `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`,
      });
      setGlareStyle({
        background: `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${glareColor}, transparent 62%)`,
      });
    },
    [enabled, maxTilt, glareColor],
  );

  const handleLeave = useCallback(() => {
    setStyle({
      transform: "perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0)",
    });
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={style}
      className={cn("sdh-tilt-card relative", className)}
    >
      {children}
      {enabled && (
        <span
          aria-hidden="true"
          className="sdh-tilt-card-glare"
          style={glareStyle}
        />
      )}
    </div>
  );
}
