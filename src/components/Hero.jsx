import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'

const PARTICLE_COUNT = 90
const BOUNDS         = { x: 450, y: 280, z: 120 }
const CONNECT_DIST   = 140

export default function Hero({ scrollTo }) {
  const canvasRef = useRef(null)

  // ── Three.js particle network ────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    const W = window.innerWidth
    const H = window.innerHeight

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(W, H)

    const scene  = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 2000)
    camera.position.z = 420

    // Particle positions & velocities
    const positions  = new Float32Array(PARTICLE_COUNT * 3)
    const velocities = new Float32Array(PARTICLE_COUNT * 3)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * BOUNDS.x * 2
      positions[i * 3 + 1] = (Math.random() - 0.5) * BOUNDS.y * 2
      positions[i * 3 + 2] = (Math.random() - 0.5) * BOUNDS.z * 2
      velocities[i * 3]     = (Math.random() - 0.5) * 0.28
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.22
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.07
    }

    const particleGeo = new THREE.BufferGeometry()
    const posAttr     = new THREE.BufferAttribute(positions, 3)
    posAttr.setUsage(THREE.DynamicDrawUsage)
    particleGeo.setAttribute('position', posAttr)

    const particleMat = new THREE.PointsMaterial({
      color:          0x8dc63f,   /* lime green */
      size:           2.2,
      transparent:    true,
      opacity:        0.75,
      sizeAttenuation: true,
    })
    scene.add(new THREE.Points(particleGeo, particleMat))

    // Connection lines — pre-allocated to avoid per-frame GC
    const maxSegs       = PARTICLE_COUNT * (PARTICLE_COUNT - 1)
    const linePositions = new Float32Array(maxSegs * 3)
    const linePosAttr   = new THREE.BufferAttribute(linePositions, 3)
    linePosAttr.setUsage(THREE.DynamicDrawUsage)

    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', linePosAttr)

    const lineMat = new THREE.LineBasicMaterial({
      color:       0x8dc63f,
      transparent: true,
      opacity:     0.10,
    })
    scene.add(new THREE.LineSegments(lineGeo, lineMat))

    let animId

    const animate = () => {
      animId = requestAnimationFrame(animate)

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        positions[i * 3]     += velocities[i * 3]
        positions[i * 3 + 1] += velocities[i * 3 + 1]
        positions[i * 3 + 2] += velocities[i * 3 + 2]

        if (Math.abs(positions[i * 3])     > BOUNDS.x) velocities[i * 3]     *= -1
        if (Math.abs(positions[i * 3 + 1]) > BOUNDS.y) velocities[i * 3 + 1] *= -1
        if (Math.abs(positions[i * 3 + 2]) > BOUNDS.z) velocities[i * 3 + 2] *= -1
      }
      posAttr.needsUpdate = true

      let segCount = 0
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        for (let j = i + 1; j < PARTICLE_COUNT; j++) {
          const dx = positions[i * 3]     - positions[j * 3]
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2]

          if (dx * dx + dy * dy + dz * dz < CONNECT_DIST * CONNECT_DIST) {
            const b = segCount * 6
            linePositions[b]     = positions[i * 3];     linePositions[b + 1] = positions[i * 3 + 1]; linePositions[b + 2] = positions[i * 3 + 2]
            linePositions[b + 3] = positions[j * 3];     linePositions[b + 4] = positions[j * 3 + 1]; linePositions[b + 5] = positions[j * 3 + 2]
            segCount++
          }
        }
      }
      lineGeo.setDrawRange(0, segCount * 2)
      linePosAttr.needsUpdate = true

      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      particleGeo.dispose()
      particleMat.dispose()
      lineGeo.dispose()
      lineMat.dispose()
      renderer.dispose()
    }
  }, [])

  // ── GSAP entrance ────────────────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-anim',
        { opacity: 0, y: 55 },
        { opacity: 1, y: 0, duration: 1.1, stagger: 0.18, delay: 0.4, ease: 'power3.out' }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" className="relative h-screen flex items-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Veil — keeps text legible over the canvas */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/70 via-[#080808]/40 to-[#080808]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/75 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16 pt-20">
        <div className="max-w-3xl">

          {/* Registration badge */}
          <div className="hero-anim inline-flex items-center gap-2.5 bg-[#8DC63F]/10 border border-[#8DC63F]/30 rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#8DC63F] animate-pulse" />
            <span className="text-[#8DC63F] text-sm font-medium tracking-wide">
              SARS Registered Tax Practitioner · PR-0003196
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-anim font-display text-5xl md:text-[4.5rem] lg:text-[5.5rem] font-bold text-[#F5F5F5] leading-[1.08] mb-6 tracking-tight">
            Finance Smart.
            <br />
            <span className="text-gradient">Business Strong.</span>
          </h1>

          {/* Sub */}
          <p className="hero-anim text-[#F5F5F5]/65 text-lg md:text-xl max-w-lg leading-relaxed mb-10">
            Outsourcing your financial requirements to NAK saves you money,
            time and effort — so you can focus on what you do best.
          </p>

          {/* CTAs */}
          <div className="hero-anim flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo('#services')}
              className="bg-[#8DC63F] text-[#080808] font-semibold text-sm px-9 py-4 rounded-full
                         hover:shadow-[0_0_40px_rgba(141,198,63,0.55)] hover:scale-105 transition-all duration-300"
            >
              Our Services
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="border border-[#8DC63F]/60 text-[#8DC63F] font-semibold text-sm px-9 py-4 rounded-full
                         hover:bg-[#8DC63F] hover:text-[#080808] hover:border-[#8DC63F] transition-all duration-300"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none select-none">
        <span className="text-[#F5F5F5]/30 text-[0.65rem] tracking-[0.25em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#8DC63F]/50 to-transparent" />
      </div>
    </section>
  )
}
