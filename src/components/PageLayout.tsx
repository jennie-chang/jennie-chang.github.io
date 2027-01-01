import { useState, type ReactNode } from 'react'
import { Contact } from './Contact'
import { Footer } from './Footer'
import { Navigation } from './Navigation'
import { Thread } from './Thread'

export function PageLayout({ home = false, children }: { home?: boolean; children: ReactNode }) {
  // Keep scroll-driven navigation updates separate from the page content.
  const [current, setCurrent] = useState(home ? 'about' : 'project')
  return <>
    <Navigation current={current} home={home}/>
    <main id={home ? 'about' : 'top'} className={home ? undefined : 'portfolio'}>
      <Thread catalogue={!home} setCurrent={setCurrent}/>
      {children}
      <Contact/>
    </main>
    <Footer/>
  </>
}
