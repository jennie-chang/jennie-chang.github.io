import { useState, type ReactNode } from 'react'
import { Comparison } from '../../Story'

export function Membership({ source }: { source: ReactNode }) {
  const [months, setMonths] = useState(12)
  const monthly = months * 188
  const annual = 1888
  const price = (value: number) => 'NT$' + value.toLocaleString('en-US')
  return <>
    <label className="scenario">Months of use <b>{months}</b>
      <input type="range" min="1" max="12" value={months} onChange={e => setMonths(e.target.valueAsNumber)}/>
    </label>
    <Comparison label="Proposed membership costs" source={source} scale={2256} rows={[
      [months + ' × NT$188', monthly, price(monthly)],
      ['Annual plan', annual, price(annual)]
    ]}/>
    <p aria-live="polite">Paying {monthly > annual ? 'annually' : 'monthly'} saves <b>{price(Math.abs(monthly - annual))}</b>.</p>
  </>
}
