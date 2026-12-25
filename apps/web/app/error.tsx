'use client';

export default function ErrorBoundary({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="app-error" role="alert" aria-live="assertive">
    <section className="app-error-card">
      <span className="section-kicker">CLINAI</span>
      <h1>This workspace needs a refresh</h1>
      <p>We couldn’t open this section just now. The view may be incomplete. Try again, or return to the ClinAI home page.</p>
      <div className="app-error-actions"><button className="primary" onClick={reset}>Try again</button><a className="ghost" href="/">Go to ClinAI home</a></div>
    </section>
  </main>;
}
