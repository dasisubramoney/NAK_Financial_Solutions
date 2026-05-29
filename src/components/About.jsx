import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const STATS = [
  {
    value: 16, suffix: '+',
    label: 'Years of Experience',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    value: 100, suffix: '%',
    label: 'SARS Compliant',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    value: 500, suffix: '+',
    label: 'Clients Served',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  },
]

const CREDENTIALS = [
  { abbr: 'SARS',  name: 'Tax Practitioner',             detail: 'Reg no. PR-0003196' },
  { abbr: 'SAIT',  name: 'SA Institute of Taxation',     detail: 'Full Member'         },
  { abbr: 'SAIBA', name: 'SA Inst. of Business Acc.',    detail: 'Full Member'         },
]

export default function About() {
  const sectionRef  = useRef(null)
  const counterRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ab-heading', {
        opacity: 0, y: 50, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.ab-heading', start: 'top 82%', once: true },
      })

      gsap.from('.ab-text', {
        opacity: 0, x: -50, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.ab-text', start: 'top 82%', once: true },
      })

      gsap.from('.ab-badge', {
        opacity: 0, y: 20, duration: 0.6, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.ab-badge', start: 'top 88%', once: true },
      })

      gsap.from('.ab-stat', {
        opacity: 0, x: 60, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.ab-stat', start: 'top 85%', once: true },
      })

      counterRefs.current.forEach((el, i) => {
        if (!el) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: STATS[i].value,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate() { el.textContent = Math.round(obj.val) + STATS[i].suffix },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Heading */}
        <div className="ab-heading text-center mb-20">
          <span className="text-[#8DC63F] text-xs font-semibold tracking-[0.25em] uppercase">About NAK</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F5F5F5] mt-3 leading-tight">
            Trusted Financial Expertise
            <br />
            <span className="text-gradient">Since 2013</span>
          </h2>
        </div>

        {/* Two-column */}
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left — text */}
          <div className="ab-text space-y-6">
            <p className="text-[#F5F5F5]/80 text-lg leading-relaxed">
              NAK Financial Solutions was founded by{' '}
              <span className="text-[#F5F5F5] font-semibold">Nelliandrie Subramoney</span>, a qualified
              accountant with a{' '}
              <span className="text-[#F5F5F5]">Bachelor of Accounting Science (UNISA)</span> and over
              16 years of hands-on industry experience.
            </p>
            <p className="text-[#F5F5F5]/65 leading-relaxed">
              As a registered SARS Tax Practitioner and proud member of both SAIT and SAIBA, we bring
              professional rigour and personal accountability to every client engagement.
            </p>
            <p className="text-[#F5F5F5]/65 leading-relaxed">
              Our mission: deliver precision financial services that empower South African businesses
              and individuals to grow with total confidence — knowing their financials are in expert hands.
            </p>

            {/* Credential badges */}
            <div className="flex flex-wrap gap-3 pt-4">
              {CREDENTIALS.map(({ abbr, name, detail }) => (
                <div
                  key={abbr}
                  className="ab-badge flex items-center gap-3 bg-[#141414] border border-white/8 rounded-xl px-4 py-3
                             hover:border-[#8DC63F]/35 transition-colors duration-300"
                >
                  <div className="w-11 h-11 bg-[#8DC63F]/12 border border-[#8DC63F]/25 rounded-lg
                                  flex items-center justify-center flex-shrink-0">
                    <span className="text-[#8DC63F] font-bold text-xs">{abbr}</span>
                  </div>
                  <div>
                    <p className="text-[#F5F5F5] text-sm font-semibold leading-tight">{name}</p>
                    <p className="text-[#F5F5F5]/40 text-xs mt-0.5">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — stat cards */}
          <div className="flex flex-col gap-5">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="ab-stat group bg-[#141414] border border-white/6 rounded-2xl p-7 flex items-center gap-6
                           hover:border-[#8DC63F]/25 hover:shadow-[0_0_30px_rgba(141,198,63,0.07)] transition-all duration-300"
              >
                <div className="w-14 h-14 bg-[#8DC63F]/10 rounded-xl flex items-center justify-center flex-shrink-0
                                group-hover:bg-[#8DC63F]/20 transition-colors duration-300">
                  <svg className="w-6 h-6 text-[#8DC63F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={stat.icon} />
                  </svg>
                </div>
                <div>
                  <p
                    ref={(el) => (counterRefs.current[i] = el)}
                    className="font-display text-4xl font-bold text-[#8DC63F]"
                  >
                    0{stat.suffix}
                  </p>
                  <p className="text-[#F5F5F5]/55 text-sm mt-1">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
