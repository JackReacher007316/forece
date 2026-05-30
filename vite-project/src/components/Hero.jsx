import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import './Hero.css'
import Navbar from './Navbar'

const Hero = () => {
  const heroRef   = useRef(null)
  const canvasRef = useRef(null)
  const mouseRef  = useRef({ x: -9999, y: -9999 })
  const smoothRef = useRef({ x: -9999, y: -9999 })
  const trailRef  = useRef([])

  useEffect(() => {
    const hero   = heroRef.current
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')

    const TRAIL_LENGTH = 60
    const HEAD_RADIUS  = 180

    const bottom = new Image()
    const top    = new Image()
    bottom.src = '/images/twoo.jpg'
    top.src    = '/images/one.jpg'

    const resize = () => {
      canvas.width  = hero.offsetWidth
      canvas.height = hero.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e) => {
      const rect = hero.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }
    hero.addEventListener('mousemove', onMove)

    let rafId

    const draw = () => {
      const { width, height } = canvas

      const s = smoothRef.current
      const m = mouseRef.current
      s.x += (m.x - s.x) * 0.12
      s.y += (m.y - s.y) * 0.12

      trailRef.current.unshift({ x: s.x, y: s.y })
      if (trailRef.current.length > TRAIL_LENGTH) {
        trailRef.current.length = TRAIL_LENGTH
      }

      const trail = trailRef.current
      ctx.clearRect(0, 0, width, height)

      ctx.drawImage(bottom, 0, 0, width, height)

      const offscreen = document.createElement('canvas')
      offscreen.width  = width
      offscreen.height = height
      const off = offscreen.getContext('2d')

      for (let i = 0; i < trail.length; i++) {
        const t     = 1 - i / trail.length
        const r     = HEAD_RADIUS * (0.25 + 0.75 * t)
        const alpha = Math.pow(t, 1.5)
        off.beginPath()
        off.arc(trail[i].x, trail[i].y, r, 0, Math.PI * 2)
        off.fillStyle = `rgba(0,0,0,${alpha})`
        off.fill()
      }

      off.globalCompositeOperation = 'source-in'
      off.drawImage(top, 0, 0, width, height)

      ctx.drawImage(offscreen, 0, 0)

      // Cursor head glow — electric cyan / purple
      if (trail.length > 0) {
        const head = trail[0]
        const glow = ctx.createRadialGradient(
          head.x, head.y, 0,
          head.x, head.y, HEAD_RADIUS * 1.4
        )
        glow.addColorStop(0,   'rgba(0, 200, 255, 0.16)')
        glow.addColorStop(0.3, 'rgba(123, 97, 255, 0.08)')
        glow.addColorStop(0.6, 'rgba(0, 200, 255, 0.04)')
        glow.addColorStop(1,   'rgba(0,0,0,0)')
        ctx.beginPath()
        ctx.arc(head.x, head.y, HEAD_RADIUS * 1.4, 0, Math.PI * 2)
        ctx.fillStyle = glow
        ctx.fill()
      }
      rafId = requestAnimationFrame(draw)
    }

    let loaded = 0
    const onLoad = () => { if (++loaded === 2) draw() }
    bottom.onload = onLoad
    top.onload    = onLoad

    return () => {
      hero.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafId)
    }
  }, [])

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  }

  const item = {
    hidden:  { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 70, damping: 14 } },
  }

  const navbarVariant = {
    hidden:  { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 70, damping: 14 } },
  }

  return (
    <div className="hero" ref={heroRef}>

      <canvas ref={canvasRef} className="hero-canvas" />

      {/* Atmospheric overlays */}
      <div className="vignette" />
      <div className="fog" />
      <div className="scanline" />

      {/* Circuit board watermark */}
      <div className="circuit-watermark">ECE</div>

      {/* Signal wave bar at bottom */}
      <div className="signal-wave" />

      {/* Data readout decoration */}
      <div className="data-readout">
        FREQ: 2.4 GHz<br />
        V<sub>CC</sub>: 3.3V<br />
        CLK: 100 MHz<br />
        SNR: 42 dB<br />
        BER: 10⁻⁹
      </div>

      <motion.div variants={navbarVariant} initial="hidden" animate="visible">
        <Navbar />
      </motion.div>

      <motion.div
        className="hero-content"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* LEFT — Signals & Systems */}
        <motion.div className="left" variants={item}>
          <motion.span className="st-eyebrow" variants={item}
            style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.2em' }}>
            Electronics & Communication
          </motion.span>
          <h1 className="st-title"
            style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
            WHERE<br />SIGNALS MEET<br />SILICON
          </h1>
          <motion.p className="st-desc" variants={item}
            style={{ fontFamily: "'Inter', sans-serif" }}>
            From the first transistor to 5G networks and beyond — we design the
            circuits that power the world. Every signal processed, every bit
            transmitted, every chip fabricated brings us closer to a future
            without limits.
          </motion.p>
          <motion.button className="st-btn" variants={item}
            style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.15em' }}>
            ./explore --circuits
          </motion.button>
        </motion.div>

        {/* RIGHT — VLSI & Communication */}
        <motion.div className="right" variants={item}>
          <motion.span className="st-eyebrow right-eyebrow" variants={item}
            style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.2em' }}>
            VLSI • Embedded • RF
          </motion.span>
          <h1 className="st-title"
            style={{ fontFamily: "'Space Grotesk', sans-serif", letterSpacing: '-0.02em' }}>
            Engineer<br />The Future
          </h1>
          <motion.p className="st-text" variants={item}
            style={{ fontFamily: "'Inter', sans-serif" }}>
            Billions of transistors on a single chip. Signals traveling at the
            speed of light. From analog to digital, from microcontrollers to
            FPGAs — we don't just study electronics, we shape the invisible
            infrastructure of modern civilization.
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Scroll down indicator */}
      <motion.a
        href="#roadmap"
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' })
        }}
      >
        <span className="scroll-text">Explore Roadmap</span>
        <span className="scroll-arrow">↓</span>
      </motion.a>

    </div>
  )
}

export default Hero