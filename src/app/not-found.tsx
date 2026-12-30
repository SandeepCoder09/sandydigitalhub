import Link from "next/link";
import { ArrowLeft, BrainCircuit, Compass, FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="sdh-state-page">
      <section className="sdh-state-panel" aria-labelledby="not-found-title">
        <div className="sdh-state-icon">
          <FileQuestion size={25} aria-hidden="true" />
        </div>
        <p className="sdh-state-eyebrow">404 · Page not found</p>
        <h1 id="not-found-title">This page isn’t here.</h1>
        <p className="sdh-state-copy">
          The address may be out of date, or this page hasn’t been added yet.
        </p>
        <div className="sdh-state-actions">
          <Link href="/" className="sdh-state-primary">
            <ArrowLeft size={15} aria-hidden="true" /> Go home
          </Link>
          <Link href="/explore" className="sdh-state-secondary">
            <Compass size={15} aria-hidden="true" /> Explore
          </Link>
          <Link href="/mind-arena" className="sdh-state-secondary">
            <BrainCircuit size={15} aria-hidden="true" /> Mind Arena
          </Link>
        </div>
      </section>
    </div>
  );
}
