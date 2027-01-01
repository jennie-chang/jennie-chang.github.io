import type { MouseEvent } from 'react'

export function pathFor(id: string) {
  return id === 'about' || id === 'top' ? '/' : '/' + id
}

export function navigate(event: MouseEvent, id: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  target.scrollIntoView()
}
