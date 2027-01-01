import type { ReactNode } from 'react'

export function Comparison({ label, rows, scale, source }: {
  label: string
  source?: ReactNode
  scale?: number
  rows: [name: string, end: number, amount: string, start?: number][]
}) {
  const max = scale ?? Math.max(...rows.map(row => row[1]))
  return <figure className="comparison">
    <figcaption>{label} {source}</figcaption>
    {rows.map(([name, end, amount, start = 0]) => (
      <div key={name}>
        <b>{name}</b>
        <div className="bar-track" aria-hidden="true">
          <div style={{ marginLeft: start / max * 100 + '%', width: (end - start) / max * 100 + '%' }}/>
        </div>
        <b>{amount}</b>
      </div>
    ))}
  </figure>
}
