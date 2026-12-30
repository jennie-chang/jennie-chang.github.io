import { useEffect } from 'react'

import { navItems } from '../data'
import { pathFor } from '../scroll'

const sectionIds = navItems.map(item => item.id)

export function usePageEffects() {
  useEffect(() => {
    const nav = document.getElementById('nav')
    const fab = document.getElementById('fab')
    const contactSection = document.getElementById('contact')
    const heroEl = document.querySelector('.hero')
    const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-links a')
    const mobLinks = document.querySelectorAll<HTMLAnchorElement>('#mob-menu a')

    const onScroll = () => {
      nav?.classList.toggle('scrolled', window.scrollY > 8)
      const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : 0
      const isMobile = window.innerWidth <= 720
      const threshold = isMobile ? 0.9 : 0.4
      fab?.classList.toggle('show', heroBottom < window.innerHeight * threshold)

      const scrollY = window.scrollY + window.innerHeight * 0.35
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollY) current = id
      }
      navLinks.forEach((link) => {
        link.classList.toggle('nav-active', link.getAttribute('href') === pathFor(current))
      })
      mobLinks.forEach((link) => {
        const active = link.getAttribute('href') === pathFor(current)
        link.style.color = active ? '#c0305a' : '#1a1a1a'
        link.style.fontWeight = active ? '600' : '500'
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    const restoreSection = () => {
      const id = location.hash.slice(1) || location.pathname.split('/')[1] || 'top'
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    }
    restoreSection()
    window.addEventListener('popstate', restoreSection)
    onScroll()

    let contactObs: IntersectionObserver | undefined
    let revealObs: IntersectionObserver | undefined
    if ('IntersectionObserver' in window) {
      if (contactSection && fab) {
        contactObs = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              fab.classList.toggle('hide-on-contact', entry.isIntersecting)
            }
          },
          { threshold: 0.25 },
        )
        contactObs.observe(contactSection)
      }

      revealObs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in')
              revealObs?.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      )
      document.querySelectorAll('.reveal').forEach((el) => revealObs?.observe(el))
    } else {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'))
    }

    let raf = 0
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    const blobs = document.querySelectorAll<HTMLElement>('.blob')
    const finePointer = window.matchMedia('(pointer: fine)').matches

    const onMove = (event: MouseEvent) => {
      tx = (event.clientX / window.innerWidth - 0.5) * 30
      ty = (event.clientY / window.innerHeight - 0.5) * 30
    }

    const tick = () => {
      cx += (tx - cx) * 0.04
      cy += (ty - cy) * 0.04
      blobs.forEach((blob, index) => {
        const factor = (index + 1) * 0.6
        blob.style.translate = `${cx * factor}px ${cy * factor}px`
      })
      raf = requestAnimationFrame(tick)
    }

    if (finePointer) {
      window.addEventListener('mousemove', onMove, { passive: true })
      raf = requestAnimationFrame(tick)
    }

    return () => {
      window.removeEventListener('popstate', restoreSection)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      contactObs?.disconnect()
      revealObs?.disconnect()
    }
  }, [])
}
