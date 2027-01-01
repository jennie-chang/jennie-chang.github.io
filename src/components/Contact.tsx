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

export function LinkedInButton({ label = 'LinkedIn' }) {
  return <a className="linkedin" href="https://www.linkedin.com/in/jennie-chang1/"><ActionSticker icon="linkedin"/>{label} <ExternalArrow/></a>
}

export function Contact() {
 return (
 <section id="contact">
 <div className="contact-cta">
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
