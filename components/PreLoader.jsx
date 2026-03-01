"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

const brand = "TECHWITHRIM"

export default function Preloader() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)
  const [complete, setComplete] = useState(false)

  useEffect(() => {
    const seen = sessionStorage.getItem("rim_loader_v1")
    if (seen) return

    setVisible(true)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setComplete(true)
            sessionStorage.setItem("rim_loader_v1", "true")
          }, 700)
          return 100
        }
        return prev + Math.random() * 8
      })
    }, 60)

    return () => clearInterval(interval)
  }, [])

  if (!visible) return null

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#04060a] overflow-hidden px-6"
        >
          {/* Subtle Grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "clamp(40px,6vw,60px) clamp(40px,6vw,60px)",
            }}
          />

          {/* Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#04060a_85%)]" />

          {/* CONTENT */}
          <div className="relative flex flex-col items-center text-center w-full max-w-md sm:max-w-lg">

            {/* BRAND */}
            <div className="overflow-hidden flex flex-wrap justify-center">
              {brand.split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "120%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: i * 0.05,
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-[clamp(2rem,8vw,5rem)] font-light tracking-tighter"
                  style={{
                    color: i > 3 ? "#818cf8" : "white",
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* SUBTITLE */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-[10px] tracking-[0.5em] uppercase font-mono text-indigo-400"
            >
              Web & Machine Learning
            </motion.p>

            {/* PROGRESS BAR */}
            <div className="mt-10 w-full max-w-[300px] h-[2px] bg-white/10 relative overflow-hidden">
              <motion.div
                style={{ width: `${progress}%` }}
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-indigo-500 to-purple-500"
              />

              <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </div>

            {/* COUNTER */}
            <motion.span
              className="mt-6 text-sm text-white/50 tabular-nums"
            >
              {Math.min(Math.floor(progress), 100)
                .toString()
                .padStart(3, "0")}
            </motion.span>

            {/* FOOTER META */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1 }}
              className="absolute bottom-10 text-[9px] font-mono tracking-[0.4em] uppercase text-white/40"
            >
              Portfolio v1.0
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}