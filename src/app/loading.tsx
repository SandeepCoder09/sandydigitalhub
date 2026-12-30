export default function RootLoading() {
  return (
    <div className="sdh-loading-state" role="status" aria-label="Loading page">
      <span className="sdh-loading-sr-only">Loading the page…</span>
      <div className="sdh-loading-heading" aria-hidden="true">
        <span className="sdh-loading-bar sdh-loading-kicker" />
        <span className="sdh-loading-bar sdh-loading-title" />
        <span className="sdh-loading-bar sdh-loading-description" />
      </div>
      <div className="sdh-loading-lines" aria-hidden="true">
        <span className="sdh-loading-bar" />
        <span className="sdh-loading-bar" />
        <span className="sdh-loading-bar" />
      </div>
    </div>
  );
}
