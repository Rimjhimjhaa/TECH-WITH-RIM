"use client"
import { motion } from "framer-motion"
import { useState } from "react"

const contacts = [
  {
    label: "Email",
    value: "rj05jharimjhim@gmail.com",
    display: "rj05jharimjhim@gmail.com",
    link: "mailto:rj05jharimjhim@gmail.com",
  },
  {
    label: "WhatsApp",
    value: "+919555667526",
    display: "+91 9555667526",
    link: "https://wa.me/919555667526",
  },
  {
    label: "Portfolio",
    value: "https://rim-portfolio.vercel.app",
    display: "rim-portfolio.vercel.app",
    link: "https://rim-portfolio.vercel.app",
  },
]

export default function DirectChannels() {
  const [copied, setCopied] = useState(null)

  const handleCopy = (val, i) => {
    navigator.clipboard.writeText(val)
    setCopied(i)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section className="py-32 bg-[#04060a] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">

        {/* HEADER */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight">
            Let’s <span className="italic font-serif text-indigo-400">Connect</span>
          </h2>
          <p className="mt-6 text-white/40 max-w-md">
            Have an idea, collaboration, or project in mind?
            Feel free to reach out.
          </p>
        </div>

        {/* CONTACT LIST */}
        <div className="flex flex-col gap-px bg-white/5 border border-white/5">
          {contacts.map((contact, i) => (
            <motion.div
              key={i}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }}
              className="group relative p-8 lg:p-12 flex flex-col md:flex-row md:items-center justify-between transition-all duration-500"
            >
              <div>
                <span className="text-[11px] font-mono text-indigo-400 uppercase tracking-widest">
                  {contact.label}
                </span>

                <div className="mt-4 text-xl md:text-2xl font-mono text-white/80 group-hover:text-white transition-colors">
                  {copied === i ? "Copied to clipboard" : contact.display}
                </div>
              </div>

              <div className="mt-6 md:mt-0 flex items-center gap-6">

                {/* Open Link */}
                <a
                  href={contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm uppercase tracking-widest text-white/40 hover:text-indigo-400 transition-colors"
                >
                  Open
                </a>

                {/* Copy Button */}
                <button
                  onClick={() => handleCopy(contact.value, i)}
                  className="text-sm uppercase tracking-widest text-white/40 hover:text-indigo-400 transition-colors"
                >
                  Copy
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FOOTER META */}
        <div className="mt-20 flex justify-between items-center text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">
          <span>Web + ML Developer</span>
          <span className="text-indigo-400">Available for Projects</span>
        </div>
      </div>
    </section>
  )
}