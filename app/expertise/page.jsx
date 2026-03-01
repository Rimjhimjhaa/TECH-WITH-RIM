"use client"

import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { useRef, useEffect } from "react"
import * as THREE from "three"

/* ============================= */
/* ========= 3D SCENE ========== */
/* ============================= */

function Scene3D({ scrollProgress }) {
  const containerRef = useRef(null)
  const frameRef = useRef(null)
  const visibleRef = useRef(true)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    /* ---------- SCENE SETUP ---------- */

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x020204, 0.35)

    const camera = new THREE.PerspectiveCamera(
      65,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    )
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    })

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6))
    renderer.setSize(container.clientWidth, container.clientHeight)
    container.appendChild(renderer.domElement)

    /* ---------- PARTICLE FIELD ---------- */

    const count = 1200
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const original = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const x = (Math.random() - 0.5) * 12
      const y = (Math.random() - 0.5) * 12
      const z = (Math.random() - 0.5) * 12

      positions[i3] = x
      positions[i3 + 1] = y
      positions[i3 + 2] = z

      original[i3] = x
      original[i3 + 1] = y
      original[i3 + 2] = z
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      size: 0.025,
      color: 0x6366f1,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    /* ---------- MOUSE ---------- */

    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    window.addEventListener("mousemove", handleMouseMove)

    /* ---------- VISIBILITY ---------- */

    const handleVisibility = () => {
      visibleRef.current = !document.hidden
      if (visibleRef.current) animate()
    }

    document.addEventListener("visibilitychange", handleVisibility)

    /* ---------- ANIMATION LOOP ---------- */

    const clock = new THREE.Clock()

    const animate = () => {
      if (!visibleRef.current) return

      const elapsed = clock.getElapsedTime()
      const pos = geometry.attributes.position.array

      for (let i = 0; i < count; i++) {
        const i3 = i * 3
        const ox = original[i3]
        const oy = original[i3 + 1]

        pos[i3 + 2] =
          original[i3 + 2] +
          Math.sin(elapsed + ox * 0.5 + oy * 0.5) * 0.4
      }

      geometry.attributes.position.needsUpdate = true

      points.rotation.y = elapsed * 0.08
      points.rotation.x = elapsed * 0.04

      camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.05
      camera.position.y += (-mouseY * 0.6 - camera.position.y) * 0.05
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
      frameRef.current = requestAnimationFrame(animate)
    }

    animate()

    /* ---------- RESIZE ---------- */

    const handleResize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener("resize", handleResize)

    /* ---------- CLEANUP ---------- */

    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", handleResize)
      document.removeEventListener("visibilitychange", handleVisibility)

      geometry.dispose()
      material.dispose()
      renderer.dispose()

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 pointer-events-none"
    />
  )
}

/* ============================= */
/* ========= MAIN PAGE ========= */
/* ============================= */

export default function ExpertisePage() {
  const container = useRef(null)

  const { scrollYProgress } = useScroll({ target: container })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 25,
  })

  const yParallax = useTransform(smooth, [0, 1], [0, -200])
  const fadeHero = useTransform(smooth, [0, 0.2], [1, 0])

  return (
    <main
      ref={container}
      className="relative bg-[#020204] text-white overflow-x-hidden"
    >
      <Scene3D scrollProgress={smooth} />

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,#020204_90%)] z-[5]" />

      {/* HERO */}
      <motion.section
        style={{ opacity: fadeHero }}
        className="relative h-screen flex items-center px-6 lg:px-24"
      >
        <div className="z-10">
          <h1 className="text-[clamp(3rem,12vw,8rem)] font-light leading-[0.85] tracking-tighter">
            Engineering <br />
            <span className="italic font-serif text-indigo-500">
              Digital Systems
            </span>
          </h1>

          <div className="mt-10 flex items-center gap-6">
            <div className="h-[1px] w-16 bg-white/20" />
            <p className="text-xs tracking-[0.3em] uppercase text-white/40">
              Siddhartha Srivastava · TechWebSid
            </p>
          </div>
        </div>
      </motion.section>

      {/* CONTENT */}
      <motion.div
        style={{ y: yParallax }}
        className="relative z-10 space-y-48 pb-32"
      >
        <section className="px-6 lg:px-24 max-w-6xl mx-auto">
          <h2 className="text-4xl italic font-serif mb-12">
            The Blueprint
          </h2>

          <div className="grid lg:grid-cols-2 gap-16">
            {[
              "Motion Architecture",
              "3D Visual Systems",
              "Frontend Engineering",
              "Performance Logic",
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 20 }}
                className="border-b border-white/10 pb-8 group cursor-crosshair"
              >
                <span className="text-indigo-500 text-xs font-mono">
                  0{i + 1}
                </span>
                <h3 className="text-3xl font-light mt-3 group-hover:text-indigo-400 transition">
                  {item}
                </h3>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="text-center px-6">
          <h2 className="text-5xl font-light mb-12">
            Ambitious idea?
          </h2>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            className="border border-white/20 px-12 py-5 rounded-full uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all duration-300"
          >
            Start Engineering
          </motion.button>
        </section>
      </motion.div>

      <footer className="relative z-10 py-12 text-center text-white/10 text-[10px] tracking-[0.6em] uppercase">
        Built with Precision by Siddhartha
      </footer>
    </main>
  )
}