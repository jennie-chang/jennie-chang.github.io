import { linkedIn } from '../data'
import { Signature } from "./Signature"
import { useRef } from 'react'

export function Footer(){
 const origin=useRef({x:0,y:0})
 const dragged=useRef(false)
 const lastDodge=useRef(-Infinity)
 return <footer>
   <div className="sensor" onPointerEnter={e=>{
     if(e.pointerType!=='mouse'||e.buttons||performance.now()-lastDodge.current<850)return
     const button=e.currentTarget.querySelector('a')!
     const rect=e.currentTarget.getBoundingClientRect()
     const direction=e.clientX<rect.left+rect.width/2?-1:1
     lastDodge.current=performance.now()
     button.classList.remove('swing','dodge')
     button.style.setProperty('--angle',direction*17+'deg')
     void button.offsetWidth
     button.classList.add('dodge')
   }}>
   <a className="badge-link" href={linkedIn}
    target="_blank" rel="noopener noreferrer" draggable={false}
    aria-label="Jennie Chang on LinkedIn (opens in a new tab)"
    onPointerDown={e=>{
      if(e.button!==0)return
      dragged.current=false
      origin.current={x:e.clientX,y:e.clientY}
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.classList.remove('swing','dodge')
    }}
    onPointerMove={e=>{
      if(!e.currentTarget.hasPointerCapture(e.pointerId))return
      if(Math.hypot(e.clientX-origin.current.x,e.clientY-origin.current.y)>6)dragged.current=true
      e.currentTarget.style.setProperty('--angle',Math.max(-33,Math.min(33,(origin.current.x-e.clientX)*.35))+'deg')
    }}
    onLostPointerCapture={e=>{
      e.currentTarget.classList.remove('swing','dodge')
      void e.currentTarget.offsetWidth
      e.currentTarget.classList.add('swing')
    }}
    onClick={e=>{
      if(e.detail && dragged.current)e.preventDefault()
      dragged.current=false
    }}>
    <span className="pass"><img src="/profile.webp" alt="" draggable="false"/><span className="pass-copy"><strong>Jennie Chang</strong>Los Angeles, CA</span></span>
   </a>
 </div><Signature /></footer>
}
