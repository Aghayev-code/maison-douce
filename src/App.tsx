import { useEffect, useState } from 'react'
import { BestSellers, type Filter } from './components/BestSellers'
import { Collection } from './components/Collection'
import { Contact } from './components/Contact'
import { CustomCake } from './components/CustomCake'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Philosophy } from './components/Philosophy'
import { ScrollTrigger } from './lib/gsap'

export default function App() {
  const [filter, setFilter] = useState<Filter>('all')

  // Headings reflow when the web fonts arrive, which moves every trigger.
  useEffect(() => {
    let live = true
    document.fonts.ready.then(() => live && ScrollTrigger.refresh())
    return () => {
      live = false
    }
  }, [])

  return (
    <>
      <a
        href="#collection"
        className="fixed top-3 left-3 z-[60] -translate-y-24 bg-ivory px-4 py-3 text-espresso focus:translate-y-0"
      >
        Skip to the collection
      </a>
      <Navbar />
      <main>
        {/* The hero is sticky, so the Home link targets this fixed point instead. */}
        <div id="home" className="absolute top-0" />
        <Hero />
        {/* Slides over the pinned hero */}
        <div className="relative z-10">
          <Collection onExplore={setFilter} />
          <Philosophy />
          <BestSellers filter={filter} onFilter={setFilter} />
          <CustomCake />
          <Gallery />
          <Contact />
        </div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  )
}
