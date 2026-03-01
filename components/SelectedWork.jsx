"use client"

import { useState, useEffect } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

/* ================= PROJECT DATA ================= */

const projects = [
  {
    title: "Restaurant Reservation Bot",
    subtitle: "Automated booking system with structured flow logic",
    tech: "HTML · CSS · JavaScript",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&q=80",
    links: [
      { label: "Live Demo", url: "https://rimjhimjhaa.github.io/restrobot/" }
    ]
  },
  {
    title: "PDF Q&A Chatbot",
    subtitle: "RAG-based document chatbot with vector search",
    tech: "LangChain · FAISS · LLM · Streamlit",
    image: "https://images.unsplash.com/photo-1651936716527-c92d541cf630?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cGRmfGVufDB8fDB8fHww",
    links: [
      { label: "Live Demo", url: "https://pdf-chatbot-jap2c2teykcq3lphwljgud.streamlit.app/" }
    ]
  },
  {
    title: "ASL Sign Detection",
    subtitle: "Real-time sign language recognition system",
    tech: "Python · OpenCV · ML",
    image: "https://images.unsplash.com/photo-1757856164208-196adbc9b2bc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YXNsJTIwc2lnbiUyMGRldGVjdG9yfGVufDB8fDB8fHww",
    links: [
      { label: "Live Demo", url: "https://signdetection.netlify.app/" }
    ]
  },
  {
    title: "Image Tampering Detection",
    subtitle: "Deep learning based forgery detection",
    tech: "CNN · Computer Vision · Deep Learning",
    image: "https://images.unsplash.com/photo-1744939823677-eaafa17ed879?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGltYWdlJTIwZGV0ZWN0b3J8ZW58MHx8MHx8fDA%3D",
    links: [
      { label: "GitHub Repo", url: "https://github.com/Rimjhimjhaa/image-tampering-detection" },
      { label: "Watch Demo", url: "https://drive.google.com/file/d/1UiDCS6JOyQZj71gy3IvSD-3lsgHTf18F/view?usp=sharing" }
    ]
  },
  {
    title: "Text Highlighter Tool",
    subtitle: "Interactive browser-based highlighting utility",
    tech: "JavaScript · DOM Manipulation",
    image: "https://images.unsplash.com/photo-1771868035704-4f0235c9083a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGV4dCUyMGhpZ2hsaWdodGVyfGVufDB8fDB8fHww",
    links: [
      { label: "GitHub Repo", url: "https://github.com/Rimjhimjhaa/HIGHLIGHTER" }
    ]
  },
  {
    title: "Loan EMI Calculator",
    subtitle: "Financial calculation tool with clean UI",
    tech: "JavaScript · Financial Logic",
    image: "https://media.istockphoto.com/id/186223953/photo/human-hand-holding-home-loan-business-card.webp?a=1&b=1&s=612x612&w=0&k=20&c=m4vh1oE-N2Cbcy-1o4oJB2oxsVj5Zjo7sfhO4zdQiM0=",
    links: [
      { label: "GitHub Repo", url: "https://github.com/Rimjhimjhaa/LOAN-EMI-CALCULATOR-" }
    ]
  },
  {
    title: "Personal Portfolio",
    subtitle: "Web & ML developer portfolio website",
    tech: "HTML · CSS · Responsive Design",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cG9ydGZvbGlvfGVufDB8fDB8fHww",
    links: [
      { label: "Live Demo", url: "https://rimjhimjhaa.github.io/portfolio/" }
    ]
  },
]

/* ================= PROJECT ROW ================= */

const ProjectRow = ({ project, index, setModal }) => {
  return (
    <motion.div
      onMouseEnter={() => setModal({ active: true, index })}
      onMouseLeave={() => setModal({ active: false, index })}
      className="group relative border-b border-white/10 py-14 flex flex-col md:flex-row md:items-center justify-between transition-all duration-500 hover:px-6"
    >
      <div className="flex flex-col gap-3 relative z-10">
        <span className="text-[10px] font-mono text-indigo-500/60 uppercase tracking-[0.3em]">
          [{index + 1 < 10 ? `0${index + 1}` : index + 1}]
        </span>

        <h3 className="text-[clamp(2.5rem,8vw,5rem)] font-light tracking-tighter text-white group-hover:italic group-hover:translate-x-3 transition-all duration-500">
          {project.title}
        </h3>
      </div>

      <div className="flex flex-col md:items-end gap-5 mt-8 md:mt-0 relative z-10">
        <p className="text-sm text-white/60 uppercase tracking-widest">
          {project.tech}
        </p>

        <p className="text-xs text-white/40 italic font-serif">
          {project.subtitle}
        </p>

        {/* BUTTONS */}
        <div
          className="flex flex-wrap gap-3"
          onMouseEnter={() => setModal({ active: false, index })}
        >
          {project.links.map((link, i) => (
            <button
              key={i}
              onClick={() => window.open(link.url, "_blank")}
              className="px-5 py-2 text-[10px] uppercase tracking-widest border border-white/20 rounded-full text-white/70 hover:text-white hover:border-indigo-500 transition-all duration-300"
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-white/[0.02] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500" />
    </motion.div>
  )
}

/* ================= FLOATING IMAGE ================= */

const FloatingImage = ({ modal, projects }) => {
  const { active, index } = modal

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, { stiffness: 250, damping: 25 })
  const smoothY = useSpring(mouseY, { stiffness: 250, damping: 25 })

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  return (
    <motion.div
      style={{ left: smoothX, top: smoothY }}
      initial={{ scale: 0, x: "-50%", y: "-50%" }}
      animate={{ scale: active ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="pointer-events-none fixed z-[60] h-[360px] w-[280px] overflow-hidden rounded-xl border border-white/20 shadow-2xl"
    >
      <div
        className="h-full w-full transition-transform duration-500"
        style={{ transform: `translateY(-${index * 100}%)` }}
      >
        {projects.map((project, i) => (
          <div key={i} className="h-full w-full bg-[#111]">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </motion.div>
  )
}

/* ================= MAIN SECTION ================= */

export default function SelectedWork() {
  const [modal, setModal] = useState({ active: false, index: 0 })

  return (
    <section className="relative w-full pt-20 pb-40 overflow-hidden">
      
      {/* Floating Image Desktop Only */}
      <div className="hidden lg:block">
        <FloatingImage modal={modal} projects={projects} />
      </div>

      <div className="max-w-[1500px] mx-auto px-6 lg:px-20">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-28 border-b border-white/10 pb-10">
          <h2 className="text-[clamp(3rem,8vw,6rem)] font-light tracking-tighter text-white">
            Featured <span className="italic text-indigo-400">Projects</span>
          </h2>

          <p className="max-w-[350px] text-sm text-white/40 uppercase tracking-[0.2em] mt-8 md:mt-0">
            Building scalable web platforms and intelligent machine learning systems.
          </p>
        </div>

        {/* PROJECT LIST */}
        <div className="flex flex-col">
          {projects.map((project, index) => (
            <ProjectRow
              key={index}
              index={index}
              project={project}
              setModal={setModal}
            />
          ))}
        </div>
      </div>
    </section>
  )
}