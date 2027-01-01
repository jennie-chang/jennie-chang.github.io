import { LogoSticker } from './components/LogoSticker'
import { Metric } from './components/Metric'
import { ExternalArrow, ActionSticker } from './components/Icons'
import { Journey } from "./components/Journey"
import { Footer } from './components/Footer'
import { useLayoutEffect, useState } from 'react'
import { navigate, pathFor } from './scroll'
import { work, projectGroups, email, navItems } from './data'


export default function App(){
 const [current,setCurrent]=useState('about')
 useLayoutEffect(()=>{
 const sections=navItems.map(({id})=>document.getElementById(id)!)
 const main=document.querySelector('main')!
 const line=main.querySelector('path')!
 const pin=main.querySelector<SVGSVGElement>('.pinned-thread')!
 const sticker=main.querySelector<HTMLElement>('.rider')!
 const footer=document.querySelector('footer')!
 const tag=footer.querySelector<HTMLAnchorElement>('.badge-link')!
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let length=0,start=0,end=0
 let frame=0,position=scrollY,base=0,margin=0,width=0,max=1
 let enter=0,exit=0,anchor=0,first=0,last=0
 let approach='',route=''
 const contact=main.querySelector<HTMLElement>('.contact-cta')!
 let circleStart=0,circleScroll=0,circleMid=0,circleCenter=0
 const draw=()=>{
   frame=0
   position=Math.max(0,scrollY)
   const atBottom=position+innerHeight>=document.documentElement.scrollHeight-2
   const threshold=Math.max(80,innerHeight*.25)
   let visible='about'
   for(const section of sections){
     if(atBottom || section.getBoundingClientRect().top<=threshold) visible=section.id
   }
   setCurrent(visible)
   const cruising=exit>enter && position>=enter && position<=exit
   const pinned=cruising && !reduced.matches
   sticker.classList.toggle('cruising',pinned)
   line.style.visibility=pinned?'hidden':'visible'
   pin.style.visibility=pinned?'visible':'hidden'
   // Draw the entry curl before handing it off to the identical fixed curl.
   const approaching=exit>enter && position<enter && !reduced.matches
   const path=approaching ? approach : route
   if(line.getAttribute('d')!==path) line.setAttribute('d',path)
   const activeLength=approaching ? first : length
   // Give the extra lap its own scroll interval so it doesn't speed up earlier sections.
   const sticky=exit>enter
   const from=sticky ? last : start
   const scrollFrom=sticky ? exit : 0
   let distance
   if(sticky && position<enter) distance=start+(first-start)*position/enter
   else if(cruising) distance=first+position-enter
   else if(position<circleScroll) distance=from+(circleStart-from)*(position-scrollFrom)/(circleScroll-scrollFrom)
   else distance=circleStart+(length-circleStart)*Math.min(1,(position-circleScroll)/Math.max(1,max-circleScroll))
   const pt=line.getPointAtLength(distance)
   const shrink=Math.min(1,(distance-start)/155)

   const scale=.84-shrink*(.84-Math.min(.46,width/1250))
   // Anchor the bottom of the portrait first, then its right edge.
   // Keep the portrait outside the contact labels while its edge traces the loop.
   const orbit=Math.min(1,Math.max(0,(distance-circleStart)/80),Math.max(0,(length-distance)/120))
   const side=Math.min(1,Math.max(0,(pt.x-circleCenter)/100))
   const lift=Math.max(-1,Math.min(1,(pt.y-circleMid)/65))
   const cx=Math.max(94*scale-margin,Math.min(innerWidth-margin-85*scale,pt.x-shrink*90*scale+orbit*side*125*scale))
   const cy=pt.y-(1-shrink)*85*scale+orbit*lift*54*scale
   sticker.style.pointerEvents=orbit>0 ? 'none' : ''

   const reveal=reduced.matches?1:Math.min(1,Math.max(0,(distance-length+75)/75))
   if(!pinned){
     line.style.strokeDasharray=String(activeLength)
     line.style.strokeDashoffset=String(reduced.matches?0:activeLength-distance)
   }
   sticker.style.transform=reduced.matches?'none':cruising
     ? `translate(${Math.max(94*scale,margin-Math.min(64,width*.105)-90*scale)-82.5}px,${anchor-89}px) scale(${scale})`
     : `translate(${cx-82.5}px,${cy-base-89}px) scale(${scale})`
   sticker.style.opacity=String(reduced.matches?1:1-reveal)
   tag.style.setProperty('--drop',String(reveal))
   tag.style.visibility=reveal>0?'visible':'hidden'
 }
 const schedule=()=>{if(!frame) frame=requestAnimationFrame(draw)}
 const layout=()=>{
   margin=main.getBoundingClientRect().left
   width=main.clientWidth
   base=main.querySelector('header')!.offsetTop+main.querySelector<HTMLElement>('.sticker-space')!.offsetTop
   const y=main.querySelector('header')!.offsetTop+135
   const bounds=footer.getBoundingClientRect()
   end=bounds.top-main.getBoundingClientRect().top
   const badgeX=bounds.left+bounds.width/2-margin
   const x=Math.min(64,main.clientWidth*.105)
   const journey=main.querySelector<HTMLElement>('.journey')!
   const reel=journey.querySelector<HTMLElement>('.console')!
   const top=Math.max(74,innerHeight*.1)
   anchor=top+145
   // Keep the endpoint in viewport coordinates while the badge deck is sticky.
   pin.style.setProperty("--fixed-x",(margin-x)+"px")
   pin.style.setProperty('--fixed-y',anchor+'px')
   enter=journey.offsetTop-anchor
   exit=journey.offsetTop+journey.offsetHeight-reel.offsetHeight-top
   if(journey.offsetHeight<=reel.offsetHeight)exit=enter
   const loop=(at:number)=>`C${-x*1.45} ${at-130} ${-x*.35} ${at+36} ${-x} ${at+24} S${-x*.65} ${at-76} ${-x} ${at+70}`
   // End the same loop above the sticker in both coordinate systems.
   const curl=pin.querySelector<SVGPathElement>('.curl')!
   curl.setAttribute('d',`M${-x} -240 ${loop(-70)}`)
   curl.setAttribute('transform',`translate(${x} 0)`)
   const career=exit>enter ? `V${exit+anchor-240} ${loop(exit+anchor-70)}` : ''
   const intro=`M${main.clientWidth*.94} ${y} c-45 -42 -102 32 -182 0 s-10 -74 10 -25 Q195 ${y+42} 85 ${y}`
   const turn=intro+` Q${-x} ${y-45} ${-x} ${y+105}`
   const measure=document.createElementNS('http://www.w3.org/2000/svg','path')
   measure.setAttribute('d',intro)
   start=measure.getTotalLength()
   approach=turn+` V${enter+anchor-240} ${loop(enter+anchor-70)}`
   measure.setAttribute('d',approach)
   first=measure.getTotalLength()
   measure.setAttribute('d',turn+career)
   last=measure.getTotalLength()
   const box=contact.getBoundingClientRect()
   const upper=box.top-main.getBoundingClientRect().top-26
   const lower=upper+box.height+30
   const mid=(upper+lower)/2
   const right=box.width+Math.min(28,innerWidth-margin-box.width-5)
   const left=-Math.min(30,x*.65)
   const center=box.width/2
   circleMid=mid
   circleCenter=center
   max=Math.max(1,Math.min(document.documentElement.scrollHeight-innerHeight,mid-innerHeight*.31))
   circleScroll=Math.max(exit>enter ? exit : 0,Math.min(max-1,mid-innerHeight*.78))
   const lead=`${turn} ${career} ${loop(document.getElementById('work')!.offsetTop+100)} ${loop(document.getElementById('project')!.offsetTop+100)} C${-x*1.6} ${upper-180} ${-x} ${upper-90} ${-x} ${mid}`
   measure.setAttribute('d',lead)
   circleStart=measure.getTotalLength()
   // One continuous stroke: under the buttons, around the heading, then down to the badge.
   route=lead+`
     C${-x} ${lower} ${left} ${lower+5} ${center} ${lower}
     C${right-38} ${lower-4} ${right} ${lower} ${right} ${mid}
     C${right} ${upper+8} ${right-60} ${upper-5} ${center} ${upper}
     C${left+34} ${upper+3} ${left} ${upper+8} ${left} ${mid}
     C${left} ${lower+55} ${badgeX} ${lower+12} ${badgeX} ${end}`
   line.setAttribute('d',route)
   length=line.getTotalLength()
   cancelAnimationFrame(frame)
   draw()
 }
 const observer=new ResizeObserver(layout)
 observer.observe(main)
 observer.observe(footer)
 observer.observe(contact)
 const target=location.hash.slice(1) || location.pathname.split('/')[1]
 if(target) {
   history.replaceState(history.state,'','/'+location.search)
   sections.find(section=>section.id===target)?.scrollIntoView({behavior:'instant'})
 }
 layout()
 const photo=sticker.querySelector('img')!
 let active=true
 photo.decode().then(()=>{
   if(active) photo.parentElement?.classList.add('ready')
 }).catch(()=>{
   if(active && photo.naturalWidth) photo.parentElement?.classList.add('ready')
 })
 addEventListener("scroll",schedule,{passive:true})
 addEventListener("resize",layout)
 return ()=>{active=false;cancelAnimationFrame(frame);frame=0;observer.disconnect();removeEventListener("scroll",schedule);removeEventListener("resize",layout)}
 },[])
 return <>
 <div className="site-nav"><nav>{navItems.map(n=><a key={n.id} href={pathFor(n.id)} onClick={event=>navigate(event,n.id)} aria-current={current===n.id?'location':undefined}>{n.label}</a>)}</nav></div>
 <main id="about">
 <svg className="thread" aria-hidden="true">
   <defs>
     {/* Tile the pigment grain so scrolling only changes the existing stroke reveal. */}
     <filter id="wax-grain" x="0" y="0" width="100%" height="100%">
       <feTurbulence type="fractalNoise" baseFrequency=".53 .38" numOctaves="3" stitchTiles="stitch"/>
       <feComponentTransfer>
         <feFuncA type="linear" slope="3.5" intercept="-.87"/>
       </feComponentTransfer>
       <feComposite in="SourceGraphic" operator="in"/>
     </filter>
     <pattern id="red-crayon" patternUnits="userSpaceOnUse" width="96" height="96">
       <rect width="96" height="96" fill="var(--red)" stroke="none" filter="url(#wax-grain)"/>
     </pattern>
   </defs>
   <path />
 </svg>
 <svg className="pinned-thread" aria-hidden="true">
   <path d="M0 -3000 V-240"/>
   <path className="curl"/>
 </svg>
 <header>
 <div className="sticker-space"><div className="rider"><div className="portrait"><img src="/profile.jpg" alt="Jennie Chang" fetchPriority="high" draggable="false"/></div></div></div>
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
 <section id="project"><h2>Selected projects</h2>{projectGroups.flatMap(g=>g.projects).map(p=>{
   const content = <div><b><img className="mark" src={`/marks/${p.mark}.png`} alt=""/>{p.title}</b><small><Metric text={p.description}/></small></div>
   return p.href
     ? <a className="project" key={p.title} href={p.href} target="_blank" rel="noreferrer">{content}<ExternalArrow/></a>
     : <div className="project" key={p.title}>{content}</div>
 })}</section>
 <section id="contact">
 <div className="contact-cta">
   <h2>Let’s talk<span>.</span></h2><div className="actions contact-actions">
   <a href={'mailto:'+email}><ActionSticker icon="email"/>Email me <ExternalArrow/></a>
   <a className="linkedin" href="https://www.linkedin.com/in/jennie-chang1/"><ActionSticker icon="linkedin"/>LinkedIn <ExternalArrow/></a>
 </div>
 </div>
 <div className="people-sticker">
   I’m a people person.<br/>I don’t bite!
 </div>
 </section>
 </main>
 <Footer />
 </>
}
