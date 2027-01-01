import { useState } from 'react'

type Perspective = {
  label: string
  question: string
  detail: string
  action: string
}

export function Perspectives({ label, items }: { label: string; items: Perspective[] }) {
  const [selected, select] = useState(0)
  const item = items[selected]
  return <div className="perspectives">
    <div className="story-options" role="group" aria-label={label}>
      {items.map(({ label }, index) => (
        <button type="button" key={label} aria-pressed={selected === index}
          onClick={() => select(index)}>{label}</button>
      ))}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <strong>{item.question}</strong>
      <p>{item.detail}</p>
      <p>{item.action}</p>
    </div>
  </div>
}

export function Comparison({ label, rows }: {
  label: string
  rows: [string, number, string][]
}) {
  const max = Math.max(...rows.map(row => row[1]))
  return <figure className="comparison">
    <figcaption>{label}</figcaption>
    {rows.map(([name, value, amount]) => (
      <div key={name}>
        <b>{name}</b>
        <div className="bar-track" aria-hidden="true">
          <div style={{ width: value / max * 100 + '%' }}/>
        </div>
        <b>{amount}</b>
      </div>
    ))}
  </figure>
}
