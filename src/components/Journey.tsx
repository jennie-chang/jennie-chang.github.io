import { useEffect, useRef, useState } from 'react'
import './journey.css'

const scenes = [
  ['2022','TV Reporter','Eastern Broadcasting','I covered business and technology live for 210K+ viewers.','/profile.png'],
  ['2024','Podcast Host','Hua Nan Bank','I took the mic again, this time for a banking podcast averaging 45K views per episode.','/profile.png'],
  ['2025','Marketing Analyst','USC Marshall','I used social data to shape our stories and grew Instagram reach by 254%.','/profile.png'],
  ['2026','Growth Intern','Sonia AI','I tested creator content that drew 94K+ Instagram views in 60 days.','/profile.png'],
]

export function Journey(){
  const track=useRef<HTMLDivElement>(null)
  const [level,setLevel]=useState(0)
  const previous=useRef(0)
  useEffect(()=>{
    const direction=Math.sign(level-previous.current)
    previous.current=level
    if(!direction || matchMedia('(prefers-reduced-motion: reduce)').matches)return
    track.current?.querySelectorAll<HTMLElement>('.pass').forEach(pass=>{
      pass.animate([0,-9,5,-2,0.7,0].map(angle=>({rotate:angle*direction+'deg'})),
        {duration:1100,easing:'ease-out'})
    })
  },[level])
  useEffect(()=>{
    const el=track.current!
    const sync=()=>{
      const span=el.offsetHeight-el.firstElementChild!.clientHeight
      if(span>0)setLevel(Math.round(3*Math.min(1,Math.max(0,(Math.max(74,innerHeight*.1)-el.getBoundingClientRect().top)/span))))
    }
    sync()
    addEventListener('scroll',sync,{passive:true})
    addEventListener('resize',sync)
    return ()=>{removeEventListener('scroll',sync);removeEventListener('resize',sync)}
  },[])
  function jump(i:number){
    const el=track.current!
    const span=el.offsetHeight-el.firstElementChild!.clientHeight
    setLevel(i)
    if(span>0)window.scrollTo({top:scrollY+el.getBoundingClientRect().top-Math.max(74,innerHeight*.1)+span*i/3,behavior:'instant'})
  }
  return <div className="journey" ref={track}>
    <div className="console" role="group" aria-label="Career stages">
      <div className="reel">
        {scenes.map(([year,role,place,,photo],i)=>
          <button key={year} className="pass" aria-label={role+' at '+place} aria-pressed={i===level}
            style={{transform:'translateX('+((i-level)*112-50)+'%) rotate('+((i-level)*6-4)+'deg)'}}
            onPointerEnter={e=>{
              const pass=e.currentTarget
              if(e.pointerType!=='mouse'||pass.getAnimations().length||matchMedia('(prefers-reduced-motion: reduce)').matches)return
              const box=pass.getBoundingClientRect()
              const side=e.clientX<box.left+box.width/2?-1:1
              pass.animate([0,10,-6,3,-1,0].map(a=>({rotate:a*side+'deg'})),{duration:1050,easing:'ease-out'})
            }}
            onClick={()=>jump(i)}>
            <img src={photo} alt="" draggable="false" />
            <span className="pass-copy"><strong>{role}</strong>{place}</span>
          </button>)}
      </div>
      <div className="years">{scenes.map(([year],i)=>
        <button key={year} aria-pressed={i===level} onClick={()=>jump(i)}>{year}</button>)}</div>
      <p aria-live="polite" key={level}>{scenes[level][3]}</p>
    </div>
  </div>
}
