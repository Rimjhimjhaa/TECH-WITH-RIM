"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { useRef } from "react"

export default function TalkHero() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const smoothY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 200]),
    { stiffness: 100, damping: 30 }
  )

  return (
    <section
      ref={containerRef}
      className="relative h-[110vh] flex items-center justify-center bg-[#04060a] overflow-hidden"
    >

      {/* ===== Background Grid ===== */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Soft Glow */}
      <motion.div
        style={{ y: smoothY }}
        className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none"
      />
      <motion.div
        style={{ y: useTransform(smoothY, (v) => -v) }}
        className="absolute -bottom-[10%] -right-[10%] w-[50vw] h-[50vw] bg-purple-600/10 blur-[140px] rounded-full pointer-events-none"
      />

      {/* ===== Center Content ===== */}
      <motion.div
        style={{
          y: useTransform(scrollYProgress, [0, 0.5], [0, -60]),
          opacity: useTransform(scrollYProgress, [0, 0.6], [1, 0]),
        }}
        className="relative z-10 text-center px-6"
      >
        <span className="text-[10px] font-mono tracking-[0.6em] text-indigo-400 uppercase">
          Contact
        </span>

        <h1 className="mt-8 text-[clamp(3rem,12vw,8rem)] font-light tracking-tighter leading-[0.85]">
          Let’s <br />
          <span className="italic font-serif text-indigo-400">
            Build Together
          </span>
        </h1>

        <p className="mt-10 max-w-xl mx-auto text-white/40 text-lg leading-relaxed">
          If you have a project, collaboration idea,
          or want to discuss web development or machine learning —
          I’d love to connect.
        </p>

        {/* Scroll Indicator */}
        <div className="mt-16">
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center"
          >
            <div className="w-px h-20 bg-gradient-to-b from-indigo-500 to-transparent" />
            <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest mt-4">
              Scroll
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* ===== Subtle Footer Meta ===== */}
      <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end text-[10px] font-mono text-white/20 uppercase tracking-[0.4em]">
        <span>Web + ML Developer</span>
        <span className="text-indigo-400">Available for Projects</span>
      </div>
    </section>
  )
}