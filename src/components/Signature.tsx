import { navigate } from '../scroll'
import { useEffect, useRef } from 'react'
import './signature.css'

const year = new Date().getFullYear()
const bayer = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]

export function Signature() {
  const layer = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = layer.current!
    const link = canvas.parentElement!
    const ctx = canvas.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let x = 0, y = 0, radius = 0, cell = 0
    let active = false
    const trail: {x:number; y:number; time:number}[] = []

    function paint(now:number) {
      frame = 0
      while (trail.length && now-trail[0].time > 390) trail.shift()
      ctx.clearRect(0,0,canvas.width,canvas.height)
      ctx.fillStyle = getComputedStyle(link).getPropertyValue('--red')
      const stamp = (cx:number,cy:number,power:number) => {
        for(let i=Math.floor((cx-radius)/cell);i*cell<cx+radius;i++){
          for(let j=Math.floor((cy-radius)/cell);j*cell<cy+radius;j++){
            const d = Math.hypot(i*cell-cx,j*cell-cy)/radius
            if((1-d*d)*power > (bayer[(i&3)+4*(j&3)]+.5)/16)
              ctx.fillRect(i*cell,j*cell,cell,cell)
          }
        }
      }
      for(const p of trail) stamp(p.x,p.y,.65*(1-(now-p.time)/390))
      if(active) stamp(x,y,.85)
      if(trail.length) frame=requestAnimationFrame(paint)
    }
    function update(){
      if(!frame) frame=requestAnimationFrame(paint)
    }
    function resize(){
      canvas.width=link.clientWidth
      canvas.height=link.clientHeight
      radius=canvas.width*.17
      cell=Math.max(3,Math.round(canvas.width/115))
    }
    function move(e:PointerEvent){
      const rect=link.getBoundingClientRect()
      x=e.clientX-rect.left
      y=e.clientY-rect.top
      active=true
      if(!reduced.matches){
        trail.push({x,y,time:performance.now()})
        if(trail.length>14)trail.shift()
      }
      update()
    }
    function leave(){active=false;update()}
    const observer=new ResizeObserver(resize)
    resize()
    observer.observe(link)
    link.addEventListener('pointerenter',move)
    link.addEventListener('pointermove',move)
    link.addEventListener('pointerleave',leave)
    link.addEventListener('pointercancel',leave)
    return ()=>{
      cancelAnimationFrame(frame)
      observer.disconnect()
      link.removeEventListener('pointerenter',move)
      link.removeEventListener('pointermove',move)
      link.removeEventListener('pointerleave',leave)
      link.removeEventListener('pointercancel',leave)
    }
  },[])

  return <div className="signature">
    <div className="credits">
      <div><b>© {year} Jennie C.</b> All Rights Reserved</div>
      <a href="/" onClick={event=>navigate(event, "about")}>Site by Jennie</a>
    </div>
    <a href={location.pathname} onClick={event=>navigate(event, document.getElementById("top") ? "top" : "about")} aria-label="Jennie C. — Back to top">
      Jennie C.<canvas ref={layer} aria-hidden="true"/>
    </a>
  </div>
}
