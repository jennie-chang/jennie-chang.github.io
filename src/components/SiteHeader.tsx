import { useEffect, useState } from 'react'
import { navItems } from '../data'
import { navigate, pathFor } from '../scroll'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onClick = (event: MouseEvent) => {
      const menu = document.getElementById('mob-menu')
      const button = document.querySelector('.nav-burger')
      const target = event.target
      if (!(target instanceof Node)) return
      if (menu && !menu.contains(target) && button && !button.contains(target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [menuOpen])

  return (
    <>
      <header className="nav" id="nav">
        <div className="wrap nav-inner">
          <a href="/" onClick={(event) => navigate(event, 'top')} className="logo">
            <span className="dot" />
            Jennie Chang
          </a>
          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={pathFor(item.id)}
                onClick={(event) => {
                  navigate(event, item.id)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            className="nav-burger"
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="burger-line" />
            <span className="burger-line" />
            <span className="burger-line" />
          </button>
        </div>
      </header>

      <div id="mob-menu" style={{ display: menuOpen ? 'block' : 'none' }}>
        {navItems.map((item) => (
          <a
            key={item.id}
            href={pathFor(item.id)}
            onClick={(event) => {
              setMenuOpen(false)
              navigate(event, item.id)
            }}
          >
            {item.mobileLabel}
          </a>
        ))}
      </div>
    </>
  )
}
