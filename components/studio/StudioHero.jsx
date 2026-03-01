"use client"

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion"
import { useRef, useState } from "react"

export default function StudioHero() {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
  })

  const yText = useTransform(smooth, [0, 1], [0, 140])
  const yGhost = useTransform(smooth, [0, 1], [0, 60])
  const opacityFade = useTransform(smooth, [0, 0.4], [1, 0])

  const lines = ["Web Developer", "& Machine", "Learning Engineer"]

  const [rotate, setRotate] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -5
    const rotateY = ((x - centerX) / centerX) * 5

    setRotate({ x: rotateX, y: rotateY })
  }

  const resetTilt = () => setRotate({ x: 0, y: 0 })

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] flex items-center px-6 sm:px-10 lg:px-24 overflow-hidden bg-[#07090f]"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <motion.div
          style={{ y: yGhost }}
          className="absolute -top-10 -left-10 w-[70vw] h-[70vw] bg-indigo-600/10 blur-[120px] rounded-full"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#07090f_90%)]" />
      </div>

      {/* Ghost Text */}
      <motion.div
        style={{ y: yGhost, opacity: opacityFade }}
        className="absolute left-1/2 -translate-x-1/2 
                   top-1/2 -translate-y-1/2 
                   text-[26vw] font-black tracking-tighter 
                   text-white/[0.02] pointer-events-none 
                   select-none uppercase whitespace-nowrap"
      >
        TECH
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{
          y: shouldReduceMotion ? 0 : yText,
          opacity: opacityFade,
        }}
        className="relative z-10 w-full max-w-6xl mx-auto text-center lg:text-left"
      >
        {lines.map((line, i) => (
          <div key={i} className="overflow-hidden mb-3">
            <motion.h1
              initial={{ y: "120%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 1,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`text-[clamp(2.2rem,8vw,7rem)] 
                font-light tracking-tight leading-[0.95]
                ${
                  line.includes("Learning")
                    ? "italic font-serif text-indigo-400"
                    : "text-white"
                }`}
            >
              {line}
            </motion.h1>
          </div>
        ))}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 max-w-xl mx-auto lg:mx-0 text-white/40 text-lg leading-relaxed"
        >
          Building intelligent web applications and machine learning systems 
          focused on performance, usability, and real-world impact.
        </motion.p>
      </motion.div>

      {/* Skill Card */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:block">
        <div
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          style={{
            transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`
          }}
          className="relative w-[320px] h-[380px] transition-transform duration-200 ease-out"
        >
          <div className="absolute inset-0 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-8 flex flex-col justify-between">

            <div className="text-xs font-mono tracking-[0.4em] text-white/30 uppercase">
              Core Stack
            </div>

            <div className="space-y-3 text-white/60">
              <div>React / Next.js</div>
              <div>Three.js / WebGL</div>
              <div>Python / ML</div>
              <div>Computer Vision</div>
            </div>

            <div className="text-xs font-mono text-indigo-400 uppercase">
              Available for Projects
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}