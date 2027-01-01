import type { ReactNode } from 'react'

export function Decision({ reason, choice, source, quote, children, open }: {
  reason: string
  choice: string
  source?: ReactNode
  quote?: string
  children: ReactNode
  open?: boolean
}) {
  return <details className="decision" open={open}>
    <summary>
      <span>{reason} {source}</span>
      <svg viewBox="0 0 64 24" aria-hidden="true">
        <path d="M3 16 Q26 5 60 12 M49 3 L60 12 47 20"/>
      </svg>
      <strong>{choice}</strong>
    </summary>
    {quote && <blockquote>“{quote}”</blockquote>}
    {children}
  </details>
}
