import { ExternalArrow } from './Icons'
import { email } from '../data'

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>Let&apos;s Connect.</h2>
        <div className="contact-actions">
          <a className="btn btn-primary" href="https://www.linkedin.com/in/jennie-chang1/" target="_blank" rel="noopener">
            LinkedIn <ExternalArrow/>
          </a>
          <a className="btn btn-ghost" href={`mailto:${email}`}>
            Email Me <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
        <p className="availability">
          Open to marketing, strategy, analytics, CRM, and growth roles — graduating December 2026.
        </p>
      </div>
    </section>
  )
}
