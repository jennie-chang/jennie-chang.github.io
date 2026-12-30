import { asset } from '../asset'
import { email } from '../data'
import { scrollToId } from '../scroll'

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <div className="eyebrow">Marketing Analytics & Growth Strategy</div>
          <h1 className="name">
            Jennie
            <br />
            Chang.
          </h1>
          <p className="role-line">
            Growth Marketing <span className="sep">·</span> CRM Analytics <span className="sep">·</span>Brand Strategy
          </p>
          <p className="bio">
            <strong>
              <em style={{ color: '#c0305a' }}>
                Marketing starts with a story. I use data to make it sharper, smarter, and measurable.
              </em>
            </strong>
          </p>
          <div className="cta-row">
            <a
              className="btn btn-primary"
              href="#work"
              onClick={(event) => {
                event.preventDefault()
                scrollToId('work')
              }}
            >
              View My Work <span className="arr" aria-hidden="true">↓</span>
            </a>
            <a className="btn btn-ghost" href={`mailto:${email}`}>
              Contact Me <span className="arr" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-halo" aria-hidden="true" />
          <div className="portrait">
            <img src={asset('profile.png')} alt="Jennie Chang" fetchPriority="high" />
          </div>
        </div>
      </div>
    </section>
  )
}
