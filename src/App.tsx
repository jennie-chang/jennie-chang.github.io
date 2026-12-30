import { Journey } from "./components/Journey"
import { Footer } from './components/Footer'
import { useEffect } from 'react'
import { work, projectGroups, email, navItems } from './data'
import { navigate, pathFor } from './scroll'

export default function App(){
 useEffect(()=>{
 const restore=()=>document.getElementById(location.pathname.split('/')[1]||'about')?.scrollIntoView({behavior:'instant'})
 const main=document.querySelector('main')!
 const line=main.querySelector('path')!
 const sticker=main.querySelector<HTMLElement>('.rider')!
 const tag=main.querySelector<HTMLButtonElement>('footer button')!
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let length=0,start=0,end=0
 let points:DOMPoint[]=[]
 let frame=0,position=scrollY,base=0,margin=0,width=0,max=1
 const draw=()=>{
   frame=0
   position+=.32*(scrollY-position)
   if(Math.abs(scrollY-position)<.25)position=scrollY
   else frame=requestAnimationFrame(draw)

   const t=Math.min(1,Math.max(0,position/max))
   const progress=Math.min(1,t*1.05)
   const distance=start+(length-start)*progress
   const index=Math.floor(distance/2)
   const a=points[index],b=points[index+1]
   const f=distance/2-index
   const pt={x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f}
   const shrink=Math.min(1,(distance-start)/155)

   const scale=.84-shrink*(.84-Math.min(.46,width/1250))
   // Anchor the bottom of the portrait first, then its right edge.
   const cx=Math.max(94*scale-margin,pt.x-shrink*90*scale)
   const cy=pt.y-(1-shrink)*85*scale

   const reveal=reduced.matches?1:Math.min(1,Math.max(0,(distance-length+75)/75))
   line.style.strokeDashoffset=String(reduced.matches?0:length-distance)
   sticker.style.transform=reduced.matches?'none':`translate(${cx-82.5}px,${cy-base-89}px) scale(${scale})`
   sticker.style.opacity=String(reduced.matches?1:1-reveal)
   tag.style.setProperty('--drop',String(reveal))
   tag.style.visibility=reveal>0?'visible':'hidden'
 }
 const schedule=()=>{if(!frame) frame=requestAnimationFrame(draw)}
 const layout=()=>{
   margin=main.getBoundingClientRect().left
   width=main.clientWidth
   max=Math.max(1,document.documentElement.scrollHeight-innerHeight)
   base=main.querySelector('header')!.offsetTop+sticker.offsetTop
   points=[]
   const y=main.querySelector('header')!.offsetTop+135
   end=main.querySelector('footer')!.offsetTop
   const x=Math.min(64,main.clientWidth*.105)
   const loop=(at:number)=>`C${-x*1.45} ${at-130} ${-x*.35} ${at+36} ${-x} ${at+24} S${-x*.65} ${at-76} ${-x} ${at+70}`
   line.setAttribute('d',`M${main.clientWidth*.94} ${y} c-45 -42 -102 32 -182 0 s-10 -74 10 -25 Q195 ${y+42} 85 ${y} Q${-x} ${y-45} ${-x} ${y+105} ${loop(document.getElementById('work')!.offsetTop+100)} ${loop(document.getElementById('projects')!.offsetTop+100)} C${-x*1.6} ${end-380} ${-x*.35} ${end-280} ${-x} ${end-145} C${-x} ${end-35} ${main.clientWidth/2} ${end-125} ${main.clientWidth/2} ${end}`)
   length=line.getTotalLength()
   line.style.strokeDasharray=String(length)
   start=0
   let best=Infinity
   for(let d=0;d<=length+2;d+=2){
     const pt=line.getPointAtLength(d)
     points.push(pt)
     const delta=Math.hypot(pt.x-82,pt.y-y)
     if(delta<best){best=delta;start=d}

   }
   schedule()
 }
 const observer=new ResizeObserver(layout)
 observer.observe(main)
 layout()
 restore()
 position=scrollY
 schedule()
 addEventListener("scroll",schedule,{passive:true})
 addEventListener("resize",layout)
 addEventListener('popstate',restore)
 return ()=>{cancelAnimationFrame(frame);frame=0;observer.disconnect();removeEventListener("scroll",schedule);removeEventListener("resize",layout);removeEventListener('popstate',restore)}
 },[])
 return <main id="about">
 <svg className="thread" aria-hidden="true"><path /></svg>
 <nav>{navItems.map(n=><a key={n.id} href={pathFor(n.id)} onClick={e=>navigate(e,n.id)}>{n.label}</a>)}</nav>
 <header>
 <div className="rider"><div className="portrait"><img src="/profile.png" alt="Jennie Chang" draggable="false"/></div></div>
 <h1>Hi, I’m Jennie<span>.</span></h1>
 <p>I’m a former TV reporter turned marketing analyst in Los Angeles.</p>
 <p>I used to ask what makes someone stop and watch. Now I study what makes them click, sign up, and come back.</p>
 <p>I’m studying marketing analytics at <b>USC Marshall</b>.</p>
 </header>
 <Journey />
 <section id="work"><h2>Where I’ve worked</h2>
 {work.map(w=><details key={w.company}><summary><div><b>{w.company}</b><small>{w.role}</small></div><time>{w.date}</time></summary>
 <ul>{w.bullets.map(t=><li key={t}>{t}</li>)}</ul>
 {(w.action==='sonia'?[{label:'Website',href:'https://soniahealth.com'},{label:'Instagram',href:'https://www.instagram.com/talktosonia/'}]:w.action==='media'?[{label:w.cta,href:w.href}]:w.links).map(l=><a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}</details>)}</section>
 <section id="projects"><h2>Selected projects</h2>{projectGroups.flatMap(g=>g.projects).map(p=><a className="project" key={p.title} href={p.href} target="_blank" rel="noreferrer"><div><b>{p.title}</b><small>{p.description}</small></div>↗</a>)}</section>
 <section id="contact"><h2>Let’s talk<span>.</span></h2><a href={'mailto:'+email}>Email me ↗</a><a href="https://www.linkedin.com/in/jennie-chang1/">LinkedIn ↗</a></section>
 <Footer />
 </main>
}
