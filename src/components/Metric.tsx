const metric = /\b(?:20–50 seconds|[\d,.]+K\+?|[\d,.]+%|600\+|12-month|six years|five-year)(?!\w)/

export function Metric({ text }: { text: string }) {
  const match = metric.exec(text)
  if (!match) return text
  const { index, 0: value } = match
  return <>{text.slice(0,index)}<mark className="metric">{value}</mark>{text.slice(index+value.length)}</>
}
