import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const NAV_LINKS = [
  { label: 'Home',     id: '#hero'     },
  { label: 'About',   id: '#about'    },
  { label: 'Services', id: '#services' },
  { label: 'Contact', id: '#contact'  },
]

export default function Nav({ scrollTo }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('#hero')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const triggers = []

    triggers.push(
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'bottom top+=80',
        onEnter:     () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
      })
    )

    NAV_LINKS.forEach(({ id }) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: id,
          start: 'top center',
          end:   'bottom center',
          onEnter:     () => setActiveId(id),
          onEnterBack: () => setActiveId(id),
        })
      )
    })

    return () => triggers.forEach((t) => t.kill())
  }, [])

  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  const handleLink = (id) => {
    scrollTo(id)
    setMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/5 shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">

        {/* Logo */}
        <button onClick={() => handleLink('#hero')} className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-[#8DC63F] rounded-lg flex items-center justify-center">
            <span className="text-[#080808] font-display font-black text-sm">N</span>
          </div>
          <div className="leading-none">
            <span className="font-display font-bold text-lg text-[#F5F5F5] tracking-tight">NAK</span>
            <span className="font-display font-bold text-lg text-[#8DC63F] tracking-tight"> Financial</span>
          </div>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, id }) => (
            <li key={id}>
              <button
                onClick={() => handleLink(id)}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                  activeId === id
                    ? 'text-[#8DC63F]'
                    : 'text-[#F5F5F5]/60 hover:text-[#F5F5F5]'
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <button
          onClick={() => handleLink('#contact')}
          className="hidden md:block bg-[#8DC63F] text-[#080808] text-sm font-semibold px-6 py-2.5 rounded-full
                     hover:shadow-[0_0_25px_rgba(141,198,63,0.45)] hover:scale-105 transition-all duration-300"
        >
          Get In Touch
        </button>

        {/* Hamburger */}
        <button
          className="md:hidden text-[#F5F5F5] p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-white/5 px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => handleLink(id)}
              className={`text-left px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                activeId === id
                  ? 'text-[#8DC63F] bg-[#8DC63F]/10'
                  : 'text-[#F5F5F5]/60 hover:text-[#F5F5F5] hover:bg-white/5'
              }`}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => handleLink('#contact')}
            className="mt-2 bg-[#8DC63F] text-[#080808] text-sm font-semibold px-6 py-3 rounded-full"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </nav>
  )
}
