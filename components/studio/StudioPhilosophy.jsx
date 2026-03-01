"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { useRef } from "react"

export default function StudioPhilosophy() {
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
  })

  const rotateWall = useTransform(smooth, [0, 1], [-10, 10])
  const yWall = useTransform(smooth, [0, 1], [-100, 100])

  return (
    <section
      ref={ref}
      className="relative bg-[#07090f] overflow-hidden py-32 lg:py-40"
    >
      {/* ================= ROTATED WORD WALL (ML THEMED) ================= */}
      <motion.div
        style={{ rotate: rotateWall, y: yWall }}
        className="absolute left-[-8vw] top-0 text-[16vw] font-black text-white/[0.02] tracking-tighter leading-none select-none pointer-events-none"
      >
        CODE
        <br />
        DATA
        <br />
        INTELLIGENCE
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-24">

        {/* Section Label */}
        <div className="flex items-center gap-4 mb-24">
          <div className="w-16 h-px bg-indigo-500" />
          <span className="text-[10px] font-mono tracking-[0.5em] text-indigo-400 uppercase">
            Approach
          </span>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">

          <FloatingCard
            index="01"
            title="Logic Driven"
            desc="I start with structure and reasoning before focusing on visuals. Clean logic makes scalable systems possible."
          />

          <FloatingCard
            index="02"
            title="Performance Mindset"
            desc="Whether it's frontend rendering or ML inference, efficiency is considered from the beginning."
          />

          <FloatingCard
            index="03"
            title="Practical ML"
            desc="I focus on applied machine learning — building models that solve real problems, not just experiments."
          />

          <FloatingCard
            index="04"
            title="Continuous Iteration"
            desc="Every project evolves. I refine architecture, optimize performance, and improve clarity over time."
          />

        </div>
      </div>

      {/* Subtle Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute left-1/4 top-1/3 w-[40%] h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
        <div className="absolute right-1/4 bottom-1/3 w-[30%] h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
      </div>
    </section>
  )
}

/* ================= FLOATING CARD ================= */

function FloatingCard({ index, title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -8 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-indigo-600/10 blur-[70px] rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none" />

      <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-10 lg:p-12 transition-all duration-500 group-hover:border-indigo-500/40">

        <div className="text-[10px] font-mono tracking-[0.4em] text-indigo-400 mb-6">
          {index}
        </div>

        <h3 className="text-3xl lg:text-4xl font-light tracking-tight mb-6 group-hover:italic transition-all">
          {title}
        </h3>

        <p className="text-white/40 leading-relaxed text-lg">
          {desc}
        </p>

      </div>
    </motion.div>
  )
}