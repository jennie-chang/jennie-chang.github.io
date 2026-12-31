import { LogoSticker } from './LogoSticker'
import { Metric } from './Metric'
import { useEffect, useRef, useState } from 'react'
import './journey.css'

const scenes = [
  ['2022','TV Reporter','Eastern Broadcasting','Explained market moves live on air to 210K+ viewers.','/images/ai-server.jpg','ebc'],
  ['2024','Podcast Host','Hua Nan Bank','Answered banking questions on a podcast averaging 45K views per episode.','/images/podcast-host.jpg','hncb'],
  ['2025','Marketing Analyst','USC Marshall','Featured 12 students in an internship series that drew 64K+ views.','/images/usc-team.jpg','usc'],
  ['2026','Growth Intern','Sonia AI','Tested creator content and boosted select posts for 94K+ Instagram views in 60 days.','/images/sonia-team.jpg','sonia'],
  ['2026','Customer Advocacy Intern','Cribl','Built an AI search tool that finds customer stories and quotes in 20–50 seconds.','/images/cribl-full.jpg','cribl'],
]
const years = [...new Set(scenes.map(([year])=>year))]
const lastIndex = scenes.length - 1

// Reserve the last part of the pinned scroll for reading the final card.
const slideFraction = 0.76

export function Journey(){
  const reel=useRef<HTMLDivElement>(null)
  const track=useRef<HTMLDivElement>(null)
  const drag=useRef<{id:number,x:number,start:number,step:number,native:boolean,moved:boolean}|null>(null)
  const wheel=useRef({time:0,distance:0,locked:false})
  const [level,setLevel]=useState(0)
  useEffect(()=>{
    const el=track.current!
    const sync=()=>{
      const span=el.offsetHeight-el.firstElementChild!.clientHeight
      if(span>0)setLevel(Math.round(lastIndex*Math.min(1,Math.max(0,(Math.max(74,innerHeight*.1)-el.getBoundingClientRect().top)/(span*slideFraction)))))
    }
    sync()
    addEventListener('scroll',sync,{passive:true})
    addEventListener('resize',sync)
    return ()=>{removeEventListener('scroll',sync);removeEventListener('resize',sync)}
  },[])
  function slideOnWheel(e:React.WheelEvent<HTMLDivElement>){
    // Let vertical gestures drive the page and its sticky timeline.
    if(e.ctrlKey || getComputedStyle(e.currentTarget).overflowX==='auto') return
    const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY)
    const free=track.current!.offsetHeight===track.current!.firstElementChild!.clientHeight
    if(!horizontal && !e.shiftKey && !free) return
    const delta=horizontal ? e.deltaX : e.deltaY
    const gesture=wheel.current
    if(e.timeStamp-gesture.time>160 || gesture.distance*delta<0){
      gesture.distance=0
      gesture.locked=false
    }
    gesture.time=e.timeStamp
    gesture.distance+=delta*(e.deltaMode===0 ? 1 : 32)
    if(gesture.locked || Math.abs(gesture.distance)<30) return
    gesture.locked=true
    const next=level+Math.sign(gesture.distance)
    if(next>=0 && next<=lastIndex) jump(next)
  }
  function startDrag(e:React.PointerEvent<HTMLDivElement>){
    if(e.pointerType!=='mouse' || e.button!==0) return
    const row=e.currentTarget
    const native=getComputedStyle(row).overflowX==='auto'
    const step=native ? (row.scrollWidth-row.clientWidth)/lastIndex : row.children[0].clientWidth*1.12
    drag.current={id:e.pointerId,x:e.clientX,start:level,step,native,moved:false}
    // Keep ordinary clicks on the card until the pointer actually moves.
    const target=(e.target as Element).closest('button') ?? row
    target.setPointerCapture(e.pointerId)
  }
  function moveDrag(e:React.PointerEvent<HTMLDivElement>){
    const d=drag.current
    if(!d || d.id!==e.pointerId) return
    const dx=e.clientX-d.x
    if(!d.moved && Math.abs(dx)<5) return
    const row=e.currentTarget
    if(!d.moved){
      d.moved=true
      row.setPointerCapture(e.pointerId)
      row.classList.add('dragging')
    }
    const shift=Math.max((d.start-lastIndex)*d.step,Math.min(d.start*d.step,dx))
    if(d.native) row.scrollLeft=d.start*d.step-shift
    else row.style.setProperty('--drag',shift+'px')
  }
  function endDrag(e:React.PointerEvent<HTMLDivElement>){
    const d=drag.current
    if(!d || d.id!==e.pointerId) return
    drag.current=null
    const row=e.currentTarget
    row.classList.remove('dragging')
    row.style.removeProperty('--drag')
    if(!d.moved) return
    const dx=d.x-e.clientX
    const steps=e.type==='pointercancel' || Math.abs(dx)<40 ? 0 :
      Math.sign(dx)*Math.max(1,Math.round(Math.abs(dx)/d.step))
    const next=Math.max(0,Math.min(lastIndex,d.start+steps))
    if(d.native || next!==level) jump(next)
  }
  function jumpToYear(year:string){
    const next = scenes[level+1]?.[0]===year && scenes[level][0]===year
    jump(next ? level+1 : scenes.findIndex(scene=>scene[0]===year))
  }
  function jump(i:number){
    const el=track.current!
    const span=el.offsetHeight-el.firstElementChild!.clientHeight
    const row=reel.current!
    if(getComputedStyle(row).overflowX==='auto'){
      const left=(row.scrollWidth-row.clientWidth)*i/lastIndex
      row.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
      return
    }
    setLevel(i)
    if(span>0)window.scrollTo({top:scrollY+el.getBoundingClientRect().top-Math.max(74,innerHeight*.1)+span*slideFraction*i/lastIndex,behavior:'instant'})
  }
  return <div className="journey" ref={track}>
    <div className="console" role="group" aria-label="Career stages">
      <div className="reel" ref={reel} onWheel={slideOnWheel}
        onPointerDown={startDrag} onPointerMove={moveDrag}
        onPointerUp={endDrag} onPointerCancel={endDrag}
        onScroll={({currentTarget:row})=>{
        const range=row.scrollWidth-row.clientWidth
        if(range>0 && getComputedStyle(row).overflowX==='auto'){
          setLevel(Math.round(lastIndex*Math.min(1,Math.max(0,row.scrollLeft/range))))
        }
      }}>
        {scenes.map(([,role,place,,photo,mark],i)=>
          <button key={place} className="pass" data-brand={mark} aria-label={role+' at '+place+(mark==='ebc'?', AI Server':'')} aria-pressed={i===level}
            style={{'--offset':((i-level)*112-50)+'%'} as React.CSSProperties}
            onClick={()=>jump(i)}>
            <img src={photo} alt="" draggable="false" />
            {mark==='ebc' && <span className="server-label">
              AI Server
              <svg viewBox="0 0 36 30" aria-hidden="true">
                <path d="M30 1Q29 18 6 25M10 16L5 25L15 27" />
              </svg>
            </span>}
            <span className="pass-copy"><strong>{role}</strong><LogoSticker mark={mark}/>{place}</span>
          </button>)}
      </div>
      <div className="years">{years.map(year=>
        <button key={year} aria-pressed={year===scenes[level][0]} onClick={()=>jumpToYear(year)}>{year}</button>)}</div>
      <p aria-live="polite" key={level}><Metric text={scenes[level][3]}/></p>
    </div>
  </div>
}
