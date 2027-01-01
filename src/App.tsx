import { Contact } from './components/Contact'
import { LogoSticker } from './components/LogoSticker'
import { Metric } from './components/Metric'
import { ExternalArrow, ActionSticker } from './components/Icons'
import { Journey } from "./components/Journey"
import { Footer } from './components/Footer'
import { Thread, Portrait } from './components/Thread'
import { useState } from 'react'
import { Navigation, ProjectList } from './Projects'
import { work } from './data'


export default function App(){
 const [current,setCurrent]=useState('about')
 return <>
 <Navigation current={current} home />
 <main id="about">
 <Thread setCurrent={setCurrent} />
 <header>
 <Portrait />
 <h1>Hi, I’m Jennie<span>.</span></h1>
 <p>I’m a <mark className="metric">growth marketer</mark> based in LA.</p>
 <p>As a kid, I was told I talked too much. I took that as career advice and became a <mark className="metric">tech reporter</mark>, <mark className="metric">news anchor</mark> and <mark className="metric">podcast host</mark>.</p>
 <p>During my MS in Marketing at <b className="school"><img className="mark" src="/marks/usc.png" alt=""/>USC Marshall</b>, I learned to use <mark className="metric">data</mark> to understand what people care about. I still tell <mark className="metric">stories with heart</mark>.</p>
 </header>
 <Journey />
 <section id="work"><h2>Where I’ve worked</h2>
 <div className="work-list">
 {work.map(w=><details key={w.company} name="experience"
   onToggle={event=>{
     const row=event.currentTarget
     const panel=row.querySelector<HTMLElement>('.work-panel')
     if(row.open && panel && getComputedStyle(panel).position==='absolute'){
       panel.scrollTop=0
       panel.scrollIntoView({block:'nearest',inline:'nearest'})
     }
   }}
   onKeyDown={event=>{
     if(event.key==='Escape' && event.currentTarget.open){
       event.currentTarget.open=false
       event.currentTarget.querySelector('summary')?.focus()
     }
   }}>
 <summary><div><b><LogoSticker mark={w.mark}/>{w.company}{w.qualifier && <span className="company-qualifier"> {w.qualifier}</span>}</b><small>{w.role}</small></div><time>{w.date.replaceAll(' ', '\u00a0').replace('–\u00a0', '– ')}</time></summary>
 <div className="work-panel"><ul>{w.bullets.map(t=><li key={t}><Metric text={t}/></li>)}</ul>
 {(w.action!=='links' || w.links.length>0) && <div className="actions work-actions">
 {(w.action==='sonia' ? [
   {label:'Instagram',href:'https://www.instagram.com/talktosonia/',icon:'instagram' as const},
   {label:'Website',href:'https://soniahealth.com',icon:'website' as const},
 ] : w.action==='media' ? [{label:w.cta,href:w.href,icon:'youtube' as const}] : w.links).map(l=>
   <a className={l.icon} key={l.href} href={l.href} target="_blank" rel="noreferrer">
     {l.icon==='website' ? <LogoSticker mark={w.mark}/> : <ActionSticker icon={l.icon}/>}{l.label} <ExternalArrow/>
   </a>
 )}
 </div>}</div></details>)}</div></section>
 <section id="project">
   <h2>Selected projects</h2>
   <ProjectList featured />
   <a className="see-more" href="/projects">See more →</a>
 </section>
 <Contact />
 </main>
 <Footer />
 </>
}
