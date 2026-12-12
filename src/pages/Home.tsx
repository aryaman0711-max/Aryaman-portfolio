import { About } from '../components/About'
import { Capabilities } from '../components/Capabilities'
import { Certificates } from '../components/Certificates'
import { Contact } from '../components/Contact'
import { Experience } from '../components/Experience'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { ImpactStats } from '../components/ImpactStats'
import { Navbar } from '../components/Navbar'
import { Process } from '../components/Process'
import { QuickView } from '../components/QuickView'
import { Projects } from '../components/Projects'

export function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ImpactStats />
        <Projects />
        <About />
        <QuickView />
        <Capabilities />
        <Experience />
        <Process />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
