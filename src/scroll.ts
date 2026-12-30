import type { MouseEvent } from 'react'

export function pathFor(id: string) {
  return id === 'about' || id === 'top' ? '/' : '/' + id
}

export function navigate(event: MouseEvent, id: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  const path = pathFor(id)
  if (location.pathname !== path || location.hash) history.pushState(null, '', path)
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
