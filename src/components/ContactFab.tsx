import { navigate } from '../scroll'

export function ContactFab() {
  return (
    <a href="/contact" onClick={(event) => navigate(event, 'contact')} className="fab" id="fab" aria-label="Contact Jennie">
      <span className="pulse" aria-hidden="true" />
      Contact Me
      <span className="arr" aria-hidden="true">↗</span>
    </a>
  )
}
