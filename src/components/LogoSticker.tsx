export function LogoSticker({ mark }: { mark: string }) {
  return mark === 'cribl'
    ? <i className="mark cribl-mark" aria-hidden="true" />
    : <img className="mark" src={`/marks/${mark}.png`} alt="" draggable={false} />
}
