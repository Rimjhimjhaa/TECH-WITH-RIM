"use client"

import { motion, useScroll, useSpring } from "framer-motion"
import { useRef } from "react"

/* ================= DATA ================= */

const steps = [
  {
    number: "01",
    title: "Discover",
    italic: "Strategy",
    description:
      "Deep dive into brand, audience, and objectives to define a clear digital direction.",
  },
  {
    number: "02",
    title: "Architect",
    italic: "System",
    description:
      "Structure scalable systems, interaction logic, and performance strategy before the first line of code.",
  },
  {
    number: "03",
    title: "Build",
    italic: "Engineering",
    description:
      "Craft high-performance interfaces with cinematic motion and engineering precision.",
  },
  {
    number: "04",
    title: "Optimize",
    italic: "Polish",
    description:
      "Refine performance, polish micro-interactions, and ensure brutal real-world speed.",
  },
]

/* ================= MAIN ================= */

export default function Process() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 60%", "end 40%"],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  })

  return (
    <section
      ref={containerRef}
      className="relative w-full py-24 sm:py-40 lg:py-56 overflow-hidden"
    >
      {/* Background Ghost Text */}
      <div className="absolute top-24 left-0 w-full overflow-hidden pointer-events-none opacity-[0.02] whitespace-nowrap">
        <h2 className="text-[18vw] font-black uppercase tracking-tighter text-white">
          Workflow Workflow Workflow
        </h2>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-20">

        {/* Header */}
        <div className="mb-28 sm:mb-40">
          <motion.h2
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(3rem,9vw,7rem)] font-light tracking-tighter text-white"
          >
            Our <span className="italic font-serif text-indigo-400">Process</span>
          </motion.h2>
          <div className="h-[1px] w-24 bg-indigo-500 mt-6" />
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line Base */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 sm:-translate-x-1/2">
            
            {/* Animated Line */}
            <motion.div
              style={{ scaleY, originY: 0 }}
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-indigo-500 via-purple-500 to-indigo-500 origin-top"
            />
          </div>

          <div className="flex flex-col gap-24 sm:gap-36">
            {steps.map((step, index) => (
              <StepCard key={index} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ================= STEP CARD ================= */

function StepCard({ step, index }) {
  const isEven = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 120 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
        isEven ? "sm:justify-start" : "sm:justify-end"
      }`}
    >
      {/* Timeline Dot */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute left-[9px] sm:left-1/2 w-4 h-4 rounded-full bg-white z-20 sm:-translate-x-1/2 border-4 border-indigo-600"
      />

      {/* Card */}
      <div
        className={`
          group relative w-full sm:w-[45%] p-8 sm:p-12 rounded-[2rem]
          bg-[#0A0A0C] border border-white/5
          hover:border-indigo-500/30 transition-all duration-700
          ${isEven ? "sm:mr-auto" : "sm:ml-auto"}
        `}
      >
        {/* Glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.12),transparent_70%)] pointer-events-none rounded-[2rem]" />

        <div className="relative z-10">
          <span className="text-xs font-mono tracking-[0.4em] text-indigo-500/60 uppercase block mb-6">
            Step {step.number}
          </span>

          <h3 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter text-white mb-6 leading-none">
            {step.title}
            <br />
            <span className="italic font-serif text-white/20 group-hover:text-indigo-400/40 transition-colors duration-700">
              {step.italic}
            </span>
          </h3>

          <p className="text-base sm:text-lg text-white/40 leading-relaxed max-w-sm group-hover:text-white/60 transition-colors duration-700">
            {step.description}
          </p>
        </div>

        {/* Background Number */}
        <span className="absolute -bottom-10 -right-10 text-9xl font-black text-white/[0.02] select-none">
          {step.number}
        </span>
      </div>
    </motion.div>
  )
}