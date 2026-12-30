import { useEffect, useRef, useState } from 'react'
import './journey.css'

const scenes = [
  ['2022','TV Reporter','Eastern Broadcasting','I covered business and technology live for 210K+ viewers.','/images/tv-reporter.jpg'],
  ['2024','Podcast Host','Hua Nan Bank','I took the mic again, this time for a banking podcast averaging 45K views per episode.','/images/podcast-host.jpg'],
  ['2025','Marketing Analyst','USC Marshall','I used social data to shape our stories and grew Instagram reach by 254%.','/images/usc-team.jpg'],
  ['2026','Growth Intern','Sonia AI','I tested creator content that drew 94K+ Instagram views in 60 days.','/images/sonia-team.jpg'],
]

// Reserve the last part of the pinned scroll for reading the final card.
const slideFraction = 0.76

export function Journey(){
  const track=useRef<HTMLDivElement>(null)
  const [level,setLevel]=useState(0)
  useEffect(()=>{
    const el=track.current!
    const sync=()=>{
      const span=el.offsetHeight-el.firstElementChild!.clientHeight
      if(span>0)setLevel(Math.round(3*Math.min(1,Math.max(0,(Math.max(74,innerHeight*.1)-el.getBoundingClientRect().top)/(span*slideFraction)))))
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
    if(span>0)window.scrollTo({top:scrollY+el.getBoundingClientRect().top-Math.max(74,innerHeight*.1)+span*slideFraction*i/3,behavior:'instant'})
  }
  return <div className="journey" ref={track}>
    <div className="console" role="group" aria-label="Career stages">
      <div className="reel">
        {scenes.map(([year,role,place,,photo],i)=>
          <button key={year} className="pass" aria-label={role+' at '+place} aria-pressed={i===level}
            style={{transform:'translateX('+((i-level)*112-50)+'%) rotate('+(-3)+'deg)'}}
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
