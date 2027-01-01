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
