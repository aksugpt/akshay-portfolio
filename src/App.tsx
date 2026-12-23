import { useEffect, useState } from 'react'
import { Hero, Header } from './components/Hero'
import { About, Skills, Process } from './components/Profile'
import { MotionToggle } from './components/MotionToggle'
import { Research } from './components/Research'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Contact, Footer } from './components/Contact'

// Keep links shared from the previous portfolio working on the same domain.
const legacySections = new Map([
  ['hero', 'home'], ['featured-work', 'projects'], ['education', 'experience'],
  ['achievements', 'research'],
])

export default function App() {
  const [paused, setPaused] = useState(false)
  const motionControl = <MotionToggle paused={paused} toggle={() => setPaused(value => !value)} />

  useEffect(() => {
    function followSection(event?: HashChangeEvent) {
      const id = window.location.hash.slice(1)
      const target = legacySections.get(id)
      if (event && !target) return // Native anchor navigation handles current links.
      document.getElementById(target ?? id)?.scrollIntoView({ behavior: 'instant' })
    }
    followSection()
    window.addEventListener('hashchange', followSection)
    return () => window.removeEventListener('hashchange', followSection)
  }, [])

  return (
    <>
      <a className="skip" href="#projects">Skip to work</a>
      <Header />
      <main data-paused={paused}>
        <Hero motionControl={motionControl} />
        <About />
        <Skills />
        <Projects motionControl={motionControl} />
        <Process />
        <Research motionControl={motionControl} />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
