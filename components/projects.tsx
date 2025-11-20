"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { Github, ExternalLink, Folder } from "lucide-react"
import Link from "next/link"

const projects = [
  {
    title: "Dashboard E-Commerce",
    description:
      "Dashboard komprehensif untuk mengelola toko online. Fitur termasuk analitik real-time, manajemen inventaris, dan pemrosesan pesanan.",
    tech: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    github: "#",
    link: "#",
  },
  {
    title: "Aplikasi Manajemen Tugas",
    description:
      "Alat manajemen tugas kolaboratif dengan pembaruan real-time, antarmuka drag-and-drop, dan ruang kerja tim.",
    tech: ["React", "Redux", "Node.js", "Socket.io"],
    github: "#",
    link: "#",
  },
  {
    title: "Generator Konten AI",
    description:
      "Aplikasi yang menggunakan API OpenAI untuk menghasilkan posting blog, keterangan media sosial, dan salinan pemasaran.",
    tech: ["Vue.js", "Python", "FastAPI", "OpenAI"],
    github: "#",
    link: "#",
  },
  {
    title: "Portofolio v1",
    description:
      "Website portofolio pertama saya yang dibangun dengan HTML, CSS, dan JavaScript vanilla. Pengalaman belajar yang luar biasa.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "#",
    link: "#",
  },
]

export function Projects() {
  return (
    <section id="work" className="py-20 md:py-32">
      <SectionHeading number="04" title="Beberapa Hal yang Telah Saya Bangun" />

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group bg-[#111] p-8 rounded hover:-translate-y-2 transition-all duration-300 border border-neutral-800 hover:border-lime-300/30"
          >
            <div className="flex justify-between items-start mb-6">
              <Folder size={40} className="text-lime-300" />
              <div className="flex gap-4 text-neutral-400">
                <Link href={project.github} className="hover:text-lime-300 transition-colors">
                  <Github size={20} />
                </Link>
                <Link href={project.link} className="hover:text-lime-300 transition-colors">
                  <ExternalLink size={20} />
                </Link>
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-lime-300 transition-colors">
              {project.title}
            </h3>
            <p className="text-neutral-400 mb-6 leading-relaxed">{project.description}</p>

            <ul className="flex flex-wrap gap-3 text-xs font-mono text-neutral-500 mt-auto">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
