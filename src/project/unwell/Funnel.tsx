import { useState } from 'react'

export function Funnel() {
  const [rate, setRate] = useState(12)
  const carts = 10000 * .45 * rate / 100
  const checkouts = carts * .75
  return <>
    <label className="scenario">Add-to-cart rate <b>{rate}%</b>
      <input type="range" min="0" max="30" value={rate} onChange={e => setRate(e.target.valueAsNumber)}/>
    </label>
    <ol className="funnel" aria-live="polite">
      {[['Carts', carts], ['Checkouts', checkouts], ['Orders', checkouts * .65]].map(([label, count]) =>
        <li key={label}><strong>{Math.round(Number(count))}</strong>{label}</li>
      )}
    </ol>
  </>
}
