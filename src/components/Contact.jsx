import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, Mail, MapPin, Send } from 'lucide-react'

const CONTACT_ITEMS = [
  { Icon: Phone,  label: 'Phone',    value: '082 332 3335',                  href: 'tel:0823323335'                          },
  { Icon: Mail,   label: 'Email',    value: 'nelliandrie@nakfinancial.co.za', href: 'mailto:nelliandrie@nakfinancial.co.za'   },
  { Icon: MapPin, label: 'Location', value: 'South Africa',                   href: null                                      },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [form,   setForm]   = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'sent'

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ct-heading', {
        opacity: 0, y: 50, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.ct-heading', start: 'top 82%', once: true },
      })
      gsap.from('.ct-info', {
        opacity: 0, x: -50, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.ct-info', start: 'top 82%', once: true },
      })
      gsap.from('.ct-form', {
        opacity: 0, x: 50, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.ct-form', start: 'top 82%', once: true },
      })
      gsap.from('.ct-item', {
        opacity: 0, y: 20, duration: 0.6, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.ct-item', start: 'top 85%', once: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    // Swap this timeout for EmailJS / Formspree / your backend
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 1200)
  }

  return (
    <section ref={sectionRef} id="contact" className="py-28 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Heading */}
        <div className="ct-heading text-center mb-16">
          <span className="text-[#8DC63F] text-xs font-semibold tracking-[0.25em] uppercase">Get In Touch</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#F5F5F5] mt-3">
            Let's Talk Finance
          </h2>
          <p className="text-[#F5F5F5]/50 mt-4 max-w-md mx-auto text-base leading-relaxed">
            Ready to take control of your financials? Reach out and we'll get back to you promptly.
          </p>
        </div>

        {/* Two-column */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-start">

          {/* Left — info */}
          <div className="ct-info space-y-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#F5F5F5] mb-1">
                NAK Financial Solutions
              </h3>
              <p className="text-[#8DC63F] text-sm font-medium">
                Registered SARS Tax Practitioner · PR-0003196
              </p>
            </div>

            <div className="space-y-5">
              {CONTACT_ITEMS.map(({ Icon, label, value, href }) => (
                <div key={label} className="ct-item flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#8DC63F]/10 border border-[#8DC63F]/20 rounded-xl
                                  flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#8DC63F]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[#F5F5F5]/40 text-xs uppercase tracking-wider mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-[#F5F5F5] font-medium text-sm hover:text-[#8DC63F] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-[#F5F5F5] font-medium text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <blockquote className="border-l-2 border-[#8DC63F]/40 pl-5 py-1 mt-8">
              <p className="text-[#F5F5F5]/45 text-sm italic leading-relaxed">
                "We believe every business deserves professional financial guidance — not just the big ones."
              </p>
              <footer className="text-[#8DC63F] text-xs font-medium mt-2">
                — Nelliandrie Subramoney, Founder
              </footer>
            </blockquote>
          </div>

          {/* Right — form */}
          <div className="ct-form bg-[#141414] border border-white/6 rounded-2xl p-8">
            {status === 'sent' ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-[#8DC63F]/15 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-[#8DC63F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="font-display text-xl font-semibold text-[#F5F5F5] mb-2">Message Sent!</h4>
                <p className="text-[#F5F5F5]/45 text-sm">We'll be in touch with you shortly.</p>
                <button
                  onClick={() => setStatus(null)}
                  className="mt-6 text-[#8DC63F] text-sm hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { name: 'name',    label: 'Your Name',     type: 'text',  placeholder: 'Jane Smith'                },
                  { name: 'email',   label: 'Email Address', type: 'email', placeholder: 'jane@company.co.za'        },
                ].map(({ name, label, type, placeholder }) => (
                  <div key={name}>
                    <label className="block text-xs font-semibold text-[#F5F5F5]/45 uppercase tracking-wider mb-2">
                      {label}
                    </label>
                    <input
                      type={type}
                      name={name}
                      value={form[name]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      required
                      className="w-full bg-[#080808]/70 border border-white/8 rounded-xl px-4 py-3.5 text-sm
                                 text-[#F5F5F5] placeholder-[#F5F5F5]/20
                                 focus:outline-none focus:border-[#8DC63F]/50 focus:ring-1 focus:ring-[#8DC63F]/25
                                 transition-all duration-200"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs font-semibold text-[#F5F5F5]/45 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your financial needs..."
                    required
                    rows={5}
                    className="w-full bg-[#080808]/70 border border-white/8 rounded-xl px-4 py-3.5 text-sm
                               text-[#F5F5F5] placeholder-[#F5F5F5]/20 resize-none
                               focus:outline-none focus:border-[#8DC63F]/50 focus:ring-1 focus:ring-[#8DC63F]/25
                               transition-all duration-200"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-[#8DC63F] text-[#080808] font-semibold text-sm py-4 rounded-xl
                             flex items-center justify-center gap-2.5
                             hover:shadow-[0_0_30px_rgba(141,198,63,0.45)] hover:scale-[1.02]
                             disabled:opacity-60 disabled:scale-100 transition-all duration-300"
                >
                  {status === 'sending' ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path  className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" strokeWidth={2} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 mt-24 pt-8 border-t border-white/5
                      flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[#F5F5F5]/30 text-sm">
          &copy; {new Date().getFullYear()} NAK Financial Solutions (Pty) Ltd. All rights reserved.
        </p>
        <p className="text-[#F5F5F5]/20 text-xs">
          SARS Tax Practitioner · PR-0003196 · SAIT · SAIBA
        </p>
      </div>
    </section>
  )
}
