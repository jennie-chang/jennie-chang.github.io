import { navItems } from '../data'
import { navigate, pathFor } from '../scroll'

export function Navigation({ current, home = false }: { current: string; home?: boolean }) {
  return <div className="site-nav"><nav>
    {navItems.map(({ id, label }) => (
      <a key={id} href={id === 'project' ? '/projects' : pathFor(id)}
        onClick={(home || id === 'contact') && id !== 'project' ? event => navigate(event, id) : undefined}
        aria-current={current === id ? 'location' : undefined}>{label}</a>
    ))}
  </nav></div>
}
