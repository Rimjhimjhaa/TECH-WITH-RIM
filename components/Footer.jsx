"use client"

import { motion } from "framer-motion"
import { useRef } from "react"

const socialLinks = [
  { title: "Instagram", href: "#" },
  { title: "LinkedIn", href: "#" },
  { title: "GitHub", href: "#" },
]

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Work", href: "/works" },
  { title: "Skills", href: "/expertise" },
  { title: "Contact", href: "/talk" },
]

const contactInfo = [
  {
    label: "Email",
    display: "rj05jharimjhim@gmail.com",
    link: "mailto:rj05jharimjhim@gmail.com",
  },
  {
    label: "WhatsApp",
    display: "+91 9555667526",
    link: "https://wa.me/919555667526",
  },
  {
    label: "Portfolio",
    display: "rim-portfolio.vercel.app",
    link: "https://rim-portfolio.vercel.app",
  },
]

export default function Footer() {
  const container = useRef(null)

  return (
    <footer
      ref={container}
      className="relative w-full bg-[#05070c] pt-24 pb-10 overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20">

        {/* ===== BIG CTA ===== */}
        <div className="relative border-b border-white/5 pb-24 mb-16">
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-mono tracking-[0.5em] text-indigo-500 uppercase block mb-8">
              Let’s build something meaningful
            </span>

            <a
              href="mailto:rj05jharimjhim@gmail.com"
              className="group relative inline-block text-[clamp(3rem,12vw,9rem)] font-light tracking-tighter leading-none text-white transition-all duration-700 hover:italic"
            >
              Start a <span className="italic font-serif text-indigo-400">Conversation</span>

              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-indigo-500 group-hover:w-full transition-all duration-700 ease-in-out" />
            </a>
          </motion.div>
        </div>

        {/* ===== FOOTER GRID ===== */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">

          {/* BRAND INFO */}
          <div className="md:col-span-5">
            <a
              href="/"
              className="text-2xl font-black tracking-tighter flex items-baseline text-white mb-8"
            >
              <span>TechWith</span>
              <span className="italic font-serif text-indigo-400 -ml-1">
                Rim
              </span>
            </a>

            <p className="text-white/30 text-sm leading-relaxed max-w-xs">
              Web Developer & Machine Learning enthusiast focused on building
              clean, high-performance digital experiences.
            </p>
          </div>

          {/* NAVIGATION */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/20">
              Navigation
            </h4>

            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-indigo-400 transition-colors uppercase tracking-widest"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/20">
              Contact
            </h4>

            <ul className="flex flex-col gap-3">
              {contactInfo.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/50 hover:text-indigo-400 transition-colors"
                  >
                    {item.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SOCIALS */}
          <div className="md:col-span-2 space-y-6 md:text-right">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/20">
              Social
            </h4>

            <ul className="flex flex-col gap-3">
              {socialLinks.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/50 hover:text-indigo-400 transition-colors uppercase tracking-widest"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== BOTTOM BAR ===== */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">

          <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
            © 2026 <span className="text-white/40">TechWithRim</span>
          </p>

          <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
            Built with Next.js & Motion
          </p>
        </div>
      </div>

      {/* Subtle Glow */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  )
}