"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, LifeBuoy, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Root Error Boundary Caught]:", error);
  }, [error]);

  return (
    <div className="sdh-state-page">
      <section className="sdh-state-panel" role="alert" aria-labelledby="page-error-title">
        <div className="sdh-state-icon sdh-state-icon-error">
          <AlertTriangle size={25} aria-hidden="true" />
        </div>
        <p className="sdh-state-eyebrow">A page didn’t load</p>
        <h1 id="page-error-title">Give it another try.</h1>
        <p className="sdh-state-copy">
          The page ran into a problem. Try again in a moment, or return home.
        </p>

        <div className="sdh-state-actions">
          <Button onClick={reset} className="sdh-state-primary">
            <RefreshCw size={15} aria-hidden="true" /> Try again
          </Button>
          <Link href="/" className="sdh-state-secondary">
            <Home size={15} aria-hidden="true" /> Home
          </Link>
        </div>

        <p className="sdh-state-help">
          <LifeBuoy size={14} aria-hidden="true" /> Need help? <Link href="/support">Contact support</Link>
        </p>
      </section>
    </div>
  );
}
