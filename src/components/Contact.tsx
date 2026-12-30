import { email } from '../data'

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="section-tag" style={{ marginBottom: 18 }}>
          04 — Get in Touch
        </div>
        <h2>Let&apos;s Connect.</h2>
        <div className="contact-actions">
          <a className="btn btn-primary" href="https://www.linkedin.com/in/jennie-chang1/" target="_blank" rel="noopener">
            LinkedIn <span className="arr" aria-hidden="true">↗</span>
          </a>
          <a className="btn btn-ghost" href={`mailto:${email}`}>
            Email Me <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
        <p className="availability">
          <span className="live">
            <span className="live-dot" />
            Available
          </span>
          Open to marketing, strategy, analytics, CRM, and growth roles — graduating December 2026.
        </p>
      </div>
    </section>
  )
}
