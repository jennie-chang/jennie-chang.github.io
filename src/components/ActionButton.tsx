import type { ComponentProps } from 'react'
import { ActionSticker, ExternalArrow } from './Icons'
import { LogoSticker } from './LogoSticker'

type ActionProps = { href: string; children: string } & (
  | { download: true }
  | { download?: false; icon: ComponentProps<typeof ActionSticker>['icon']; mark?: string; newTab?: boolean }
)

export function ActionButton(props: ActionProps) {
  if (props.download) return <a href={props.href} download>{props.children} ↓</a>
  const { href, children, icon, mark, newTab } = props
  return <a href={href} className={icon} target={newTab ? '_blank' : undefined} rel={newTab ? 'noreferrer' : undefined}>
    {mark ? <LogoSticker mark={mark}/> : <ActionSticker icon={icon}/>}{children} <ExternalArrow/>
  </a>
}
