"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Global Error Boundary Caught]:", error);
  }, [error]);

  return (
    <html lang="en" data-theme="purple" className="dark">
      <body className="sdh-global-error">
        <main className="sdh-state-page">
          <section className="sdh-state-panel" role="alert" aria-labelledby="global-error-title">
            <div className="sdh-state-icon sdh-state-icon-error">
              <AlertTriangle size={25} aria-hidden="true" />
            </div>
            <p className="sdh-state-eyebrow">Something went wrong</p>
            <h1 id="global-error-title">Sandy Digital Hub couldn’t open.</h1>
            <p className="sdh-state-copy">Refresh the page or return home and try again.</p>
            <div className="sdh-state-actions">
              <button type="button" className="sdh-state-primary" onClick={reset}>
                <RefreshCw size={15} aria-hidden="true" /> Reload
              </button>
              <Link href="/" className="sdh-state-secondary">
                <Home size={15} aria-hidden="true" /> Home
              </Link>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
