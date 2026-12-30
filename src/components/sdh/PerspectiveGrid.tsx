import { cn } from "@/lib/utils";

interface PerspectiveGridProps {
  animated?: boolean;
  className?: string;
}

export function PerspectiveGrid({
  animated = true,
  className,
}: PerspectiveGridProps) {
  return (
    <div aria-hidden="true" className={cn("sdh-perspective-grid", className)}>
      <div
        className={cn(
          "sdh-perspective-plane",
          animated && "sdh-perspective-plane-animated",
        )}
      />
    </div>
  );
}
