import { asset } from '../asset'
import { work, type WorkItem } from '../data'
import { GlobeIcon, InstagramIcon, LinkedInIcon, SoniaInstagramIcon } from './Icons'

function WorkCopy({ item }: { item: WorkItem }) {
  return (
    <div className="work-main">
      <div className="work-meta">
        <div>
          <span className="work-company">{item.company}</span>
          <span className="work-role"> · {item.role}</span>
        </div>
        <div className="work-date">{item.date}</div>
      </div>
      <ul className="work-bullets">
        {item.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <div className="work-skills">
        {item.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </div>
  )
}

function WorkAction({ item }: { item: WorkItem }) {
  if (item.action === 'sonia') {
    return (
      <nav className="work-action sonia-links" aria-label="Sonia AI links">
        <a
          href="https://soniahealth.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Sonia AI official website (opens in a new tab)"
        >
          <GlobeIcon />
          Official Website <span aria-hidden="true">↗</span>
        </a>
        <a
          href="https://www.instagram.com/talktosonia/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Sonia AI Instagram (opens in a new tab)"
        >
          <SoniaInstagramIcon />
          Instagram <span aria-hidden="true">↗</span>
        </a>
      </nav>
    )
  }

  if (item.action === 'links') {
    return (
      <div className="work-action">
        {item.links.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener" className="work-link-btn work-link-btn--lg">
            {link.icon === 'linkedin' ? <LinkedInIcon /> : <InstagramIcon />}
            {link.label}
          </a>
        ))}
      </div>
    )
  }

  return (
    <div className="work-action work-action--media">
      <div className="work-thumb-link work-thumb-link--static" aria-label={item.ariaLabel}>
        <img src={asset(item.image)} alt={item.imageAlt} className="work-thumb-img" />
        <div className="work-thumb-play">▶</div>
      </div>
      <a href={item.href} target="_blank" rel="noopener" className="btn-link work-media-btn">
        {item.cta} <span aria-hidden="true">↗</span>
      </a>
    </div>
  )
}

export function Experience() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-head reveal">
          <div>
            <div className="section-tag">02 — Experience</div>
            <h2 className="section-title">
              Where I&apos;ve <em>worked.</em>
            </h2>
          </div>
          <p className="section-sub">
            <span className="exp-highlight">4 years</span> across media, banking, and marketing, connected by one thread:
            clear, data-informed storytelling.
          </p>
        </div>

        <div className="work-list">
          {work.map((item) => (
            <article key={item.company} className="work-card" id={item.action === 'sonia' ? item.id : undefined}>
              <WorkCopy item={item} />
              <WorkAction item={item} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
