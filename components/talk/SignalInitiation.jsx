"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useState } from "react"

const channels = [
  {
    title: "Full Project",
    desc: "Complete web or ML-based projects from idea to deployment.",
    tag: "Project",
  },
  {
    title: "Collaboration",
    desc: "Working together on frontend systems, ML models, or experiments.",
    tag: "Collab",
  },
  {
    title: "General Inquiry",
    desc: "Questions, discussions, or opportunities related to web and AI.",
    tag: "Connect",
  },
]

export default function SignalInitiation() {
  return (
    <section className="py-40 lg:py-60 bg-[#04060a] relative">

      <div className="max-w-7xl mx-auto px-6 lg:px-24">

        {/* HEADER */}
        <div className="mb-24">
          <span className="text-[10px] font-mono tracking-[0.5em] text-indigo-500 uppercase">
            Work_Together
          </span>

          <h2 className="text-5xl lg:text-7xl font-light tracking-tighter mt-4">
            Let’s Build <br />
            <span className="italic font-serif text-indigo-400">
              Something Meaningful
            </span>
          </h2>

          <p className="mt-8 text-white/40 max-w-xl">
            Whether it's a full-scale project, collaboration,
            or just a technical discussion — I’m open to connecting.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {channels.map((item, i) => (
            <WorkCard key={i} item={item} index={i} />
          ))}
        </div>

      </div>
    </section>
  )
}

function WorkCard({ item, index }) {
  const [hovered, setHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    x.set(mouseX / width - 0.5)
    y.set(mouseY / height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setHovered(false)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative aspect-[3/4] group cursor-pointer"
    >
      <div className="absolute inset-0 bg-[#0b0e14] border border-white/5 rounded-2xl p-10 flex flex-col justify-between transition-all duration-500 group-hover:border-indigo-500/40">

        <div>
          <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase">
            {item.tag}
          </span>

          <h3 className="text-3xl lg:text-4xl font-light tracking-tight mt-6 mb-6">
            {item.title}
            <motion.span
              animate={{ opacity: hovered ? [0, 1, 0] : 0 }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="text-indigo-500"
            >
              _
            </motion.span>
          </h3>

          <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/70 transition-colors">
            {item.desc}
          </p>
        </div>

        <div className="flex items-center gap-4 group-hover:gap-6 transition-all duration-500">
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/[0.02] group-hover:bg-indigo-600 group-hover:border-indigo-600 transition-all duration-500">
            <span className="text-white group-hover:rotate-45 transition-transform duration-500">
              →
            </span>
          </div>

          <span className="text-[10px] font-mono tracking-widest text-white/30 group-hover:text-white transition-colors">
            Get in Touch
          </span>
        </div>
      </div>

      {/* subtle background number */}
      <div className="absolute bottom-[-5%] right-[-5%] text-[12vw] font-black text-white/[0.02] pointer-events-none select-none italic">
        {index + 1}
      </div>
    </motion.div>
  )
}