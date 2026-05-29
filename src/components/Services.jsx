import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const SERVICES = [
  {
    n: '01',
    title: 'Payroll',
    description:
      'End-to-end payroll processing, PAYE submissions, UIF declarations, and IRP5 certificates — accurate and on time.',
  },
  {
    n: '02',
    title: 'Statutory Applications',
    description:
      'CIPC registrations, tax clearance certificates, VAT registration, and all government statutory filings.',
  },
  {
    n: '03',
    title: 'Company Compliance',
    description:
      'Annual CIPC returns, SARS obligations, and full corporate governance compliance managed for you.',
  },
  {
    n: '04',
    title: 'Taxation',
    description:
      'Personal and corporate income tax returns, VAT returns, provisional tax, and SARS dispute resolution.',
  },
  {
    n: '05',
    title: 'Bookkeeping',
    description:
      'Accurate day-to-day financial record-keeping, bank reconciliations, and AP/AR management.',
  },
  {
    n: '06',
    title: 'Accounting',
    description:
      'Full management accounts, AFS preparation, cash flow statements, and business reporting.',
  },
  {
    n: '07',
    title: 'Financial and Independent Review Statement',
    description:
      'Credible independent review statements for close corporations and private companies per the Companies Act.',
  },
]

export default function Services() {
  const sectionRef = useRef(null)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section label + heading fade in
      gsap.from('.sv-label', {
        opacity: 0, y: 30, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.sv-label', start: 'top 85%', once: true },
      })
      gsap.from('.sv-heading', {
        opacity: 0, y: 40, duration: 1, ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger: '.sv-heading', start: 'top 85%', once: true },
      })

      // Vertical lime line draws downward
      gsap.fromTo('.sv-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.sv-list', start: 'top 80%', once: true },
        }
      )

      // Each row triggers independently as it scrolls into view
      gsap.utils.toArray('.sv-row').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -60 },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-28 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Section heading */}
        <div className="mb-16 lg:mb-20">
          <span className="sv-label block text-[#8DC63F] text-xs font-semibold tracking-[0.25em] uppercase mb-3">
            What We Offer
          </span>
          <h2 className="sv-heading font-display text-4xl md:text-5xl font-bold text-[#F5F5F5]">
            Our Services
          </h2>
        </div>

        {/* Service list */}
        <div className="sv-list relative">

          {/* Vertical accent line (desktop) */}
          <div className="sv-line hidden lg:block absolute left-0 top-0 h-full w-px bg-[#8DC63F]/25" />

          {/* Top border */}
          <div className="h-px bg-white/8" />

          {SERVICES.map(({ n, title, description }, i) => (
            <div
              key={n}
              className="sv-row"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div
                className={`relative flex items-center gap-6 md:gap-10 py-7 lg:pl-10 transition-colors duration-300 ${
                  hovered === i ? 'bg-[#8DC63F]/[0.04]' : ''
                }`}
              >
                {/* Left lime flash on hover */}
                <div
                  className={`absolute left-0 top-0 bottom-0 w-px transition-all duration-300 ${
                    hovered === i ? 'bg-[#8DC63F]' : 'bg-transparent'
                  }`}
                />

                {/* Number */}
                <span
                  className={`font-display text-base font-bold tabular-nums flex-shrink-0 w-7 transition-colors duration-300 ${
                    hovered === i ? 'text-[#8DC63F]' : 'text-[#F5F5F5]/18'
                  }`}
                >
                  {n}
                </span>

                {/* Title */}
                <h3
                  className={`font-display font-bold flex-1 leading-tight transition-colors duration-300
                    text-2xl md:text-3xl lg:text-4xl ${
                      hovered === i ? 'text-[#8DC63F]' : 'text-[#F5F5F5]'
                    }`}
                >
                  {title}
                </h3>

                {/* Description — visible on hover, desktop only */}
                <p
                  className={`hidden lg:block text-sm text-[#F5F5F5]/50 max-w-[240px] leading-relaxed flex-shrink-0
                              transition-all duration-400 ${
                                hovered === i
                                  ? 'opacity-100 translate-x-0'
                                  : 'opacity-0 translate-x-5'
                              }`}
                >
                  {description}
                </p>

                {/* Arrow icon */}
                <div
                  className={`w-10 h-10 rounded-full border flex items-center justify-center flex-shrink-0
                              transition-all duration-300 ${
                                hovered === i
                                  ? 'border-[#8DC63F] bg-[#8DC63F] text-[#080808] scale-110'
                                  : 'border-white/12 text-[#F5F5F5]/25'
                              }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17l9.2-9.2M17 17V7H7" />
                  </svg>
                </div>
              </div>

              {/* Row divider */}
              <div
                className={`h-px transition-colors duration-300 ${
                  hovered === i ? 'bg-[#8DC63F]/20' : 'bg-white/8'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
