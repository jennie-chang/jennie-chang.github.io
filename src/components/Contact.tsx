import { useLayoutEffect, useRef } from 'react'
import { ExternalArrow, ActionSticker } from './Icons'
import { email } from '../data'

export function CrayonDefs() {
 return (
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
 )
}

function ContactLoop() {
  const line = useRef<SVGPathElement>(null)
  useLayoutEffect(() => {
    const path = line.current!
    const box = path.closest('.contact-cta')!
    const footer = document.querySelector('footer')!
    function draw() {
      const { width, height, left, top } = box.getBoundingClientRect()
      const badge = footer.getBoundingClientRect()
      const x = badge.left + badge.width / 2 - left
      const y = badge.top - top
      const right = width + 22
      const bottom = height + 21
      const mid = height / 2
      path.setAttribute('d', `M 54 ${bottom}
        Q -20 ${bottom} -20 ${mid}
        C -20 -26 22 -30 ${width/2} -29
        C ${width} -28 ${right} -24 ${right} ${mid}
        Q ${right} ${bottom+3} ${width-50} ${bottom}
        Q ${width/2} ${bottom+4} 54 ${bottom}
        C 0 ${bottom} ${x} ${y-78} ${x} ${y+2}`)
    }
    const resize = new ResizeObserver(draw)
    resize.observe(box)
    resize.observe(footer)
    const reveal = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        path.classList.add('drawn')
        reveal.disconnect()
      }
    })
    reveal.observe(box)
    return () => { resize.disconnect(); reveal.disconnect() }
  }, [])
  return <svg className="contact-loop" aria-hidden="true">
    <CrayonDefs />
    <path ref={line} pathLength="1"/>
  </svg>
}

export function LinkedInButton({ label = 'LinkedIn' }) {
  return <a className="linkedin" href="https://www.linkedin.com/in/jennie-chang1/"><ActionSticker icon="linkedin"/>{label} <ExternalArrow/></a>
}

export function Contact({ loop = false }) {
 return (
 <section id="contact">
 <div className="contact-cta">
   {loop && <ContactLoop />}
   <h2>Let’s talk<span>.</span></h2><div className="actions contact-actions">
   <a href={'mailto:'+email}><ActionSticker icon="email"/>Email me <ExternalArrow/></a>
   <LinkedInButton />
 </div>
 </div>
 <div className="people-sticker">
   I’m a people person.<br/>I don’t bite!
 </div>
 </section>
 )
}
