import { About } from './components/About'
import { Background } from './components/Background'
import { Contact } from './components/Contact'
import { ContactFab } from './components/ContactFab'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { SiteHeader } from './components/SiteHeader'
import { usePageEffects } from './hooks/usePageEffects'

export default function App() {
  usePageEffects()

  return (
    <>
      <Background />
      <SiteHeader />
      <main id="top">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <ContactFab />
      <Footer />
    </>
  )
}
