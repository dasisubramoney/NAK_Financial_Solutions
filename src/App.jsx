import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Nav      from './components/Nav'
import Hero     from './components/Hero'
import About    from './components/About'
import Services from './components/Services'
import Contact  from './components/Contact'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const tickerFn = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tickerFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(tickerFn)
    }
  }, [])

  const scrollTo = (id) => lenisRef.current?.scrollTo(id)

  return (
    <div className="bg-[#080808] overflow-x-hidden">
      <Nav      scrollTo={scrollTo} />
      <Hero     scrollTo={scrollTo} />
      <About />
      <Services />
      <Contact />
    </div>
  )
}
