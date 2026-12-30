import { Signature } from "./Signature"
import { useRef } from 'react'

export function Footer(){
 const origin=useRef(0)
 const lastDodge=useRef(-Infinity)
 return <footer>
   <div className="sensor" onPointerEnter={e=>{
     if(e.pointerType!=='mouse'||e.buttons||performance.now()-lastDodge.current<850)return
     const button=e.currentTarget.querySelector('button')!
     const rect=e.currentTarget.getBoundingClientRect()
     const direction=e.clientX<rect.left+rect.width/2?-1:1
     lastDodge.current=performance.now()
     button.classList.remove('swing','dodge')
     button.style.setProperty('--angle',direction*17+'deg')
     void button.offsetWidth
     button.classList.add('dodge')
   }}>
   <button aria-label="Swing Jennie Chang’s badge"
    onPointerDown={e=>{
      origin.current=e.clientX
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.classList.remove('swing','dodge')
    }}
    onPointerMove={e=>{
      if(!e.currentTarget.hasPointerCapture(e.pointerId))return
      e.currentTarget.style.setProperty('--angle',Math.max(-33,Math.min(33,(origin.current-e.clientX)*.35))+'deg')
    }}
    onLostPointerCapture={e=>{
      e.currentTarget.classList.remove('swing','dodge')
      void e.currentTarget.offsetWidth
      e.currentTarget.classList.add('swing')
    }}
    onClick={e=>{
      if(e.detail)return
      e.currentTarget.style.setProperty('--angle','22deg')
      e.currentTarget.classList.remove('swing','dodge')
      void e.currentTarget.offsetWidth
      e.currentTarget.classList.add('swing')
    }}>
    <span className="pass"><img src="/profile.png" alt="" draggable="false"/><span className="pass-copy"><strong>Jennie Chang</strong>Los Angeles, CA</span></span>
   </button>
 </div><Signature /></footer>
}
