import { LinkedInButton } from './Contact'
import { ExternalArrow } from './Icons'
export function NotFound() {
  return <main className="missing">
    <div className="digits" aria-label="404">
      4
      <a href="/" className="rider" aria-label="Back to Jennie’s homepage">
        <div className="portrait"><img src="/profile.webp" alt="" draggable="false"/></div>
      </a>
      4
      <svg viewBox="0 0 500 80" aria-hidden="true">
        <path d="M5 60 Q70 -2 180 38 T315 25 C324 -5 266 14 305 41 S445 13 496 52"/>
      </svg>
    </div>
    <h1>This page slipped away<span>.</span></h1>
    <div><a href="/">Back home</a><a href="/projects">View projects <ExternalArrow/></a></div>
    <div className="actions contact-actions">
      <LinkedInButton label="Let’s talk on LinkedIn" />
    </div>
  </main>
}
