"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"

const experiences = [
  {
    company: "TechCorp",
    role: "Insinyur Frontend Senior",
    period: "2023 - Sekarang",
    description: [
      "Memimpin migrasi frontend dari arsitektur lama ke Next.js, meningkatkan waktu muat sebesar 40%.",
      "Membimbing 3 pengembang junior dan melakukan review kode untuk memastikan kualitas kode yang tinggi.",
      "Berkolaborasi dengan desainer untuk mengimplementasikan sistem desain baru yang digunakan di 5 produk berbeda.",
    ],
  },
  {
    company: "StartUp Inc",
    role: "Pengembang Full Stack",
    period: "2021 - 2023",
    description: [
      "Mengembangkan dan memelihara fitur-fitur penting untuk platform e-commerce dengan lalu lintas tinggi.",
      "Mengimplementasikan notifikasi real-time menggunakan WebSockets dan Redis.",
      "Mengoptimalkan query database yang mengurangi latensi API sebesar 30%.",
    ],
  },
  {
    company: "WebStudio",
    role: "Pengembang Frontend",
    period: "2019 - 2021",
    description: [
      "Membangun website responsif untuk lebih dari 20 klien menggunakan React dan Gatsby.",
      "Bekerja sama dengan klien untuk mengumpulkan kebutuhan dan mengirimkan proyek tepat waktu.",
      "Mengimplementasikan praktik terbaik aksesibilitas memastikan kepatuhan WCAG 2.1.",
    ],
  },
]

export function Experience() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section id="experience" className="py-20 md:py-32">
      <SectionHeading number="02" title="Pengalaman Kerja" />

      <div className="flex flex-col md:flex-row gap-8 md:gap-12 mt-12">
        {/* Tab List */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-neutral-800 min-w-max md:min-w-[150px]">
          {experiences.map((exp, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-3 text-left font-mono text-sm transition-all duration-300 border-b-2 md:border-b-0 md:border-l-2 -mb-[2px] md:-mb-0 md:-ml-[2px] ${
                activeTab === index
                  ? "text-lime-300 border-lime-300 bg-lime-300/5"
                  : "text-neutral-500 border-transparent hover:text-neutral-300 hover:bg-neutral-900"
              }`}
            >
              {exp.company}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 min-h-[300px]">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold text-white">
              {experiences[activeTab].role} <span className="text-lime-300">@ {experiences[activeTab].company}</span>
            </h3>
            <p className="font-mono text-sm text-neutral-500 mt-2 mb-6">{experiences[activeTab].period}</p>
            <ul className="space-y-4">
              {experiences[activeTab].description.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-neutral-400">
                  <span className="text-lime-300 mt-1.5 text-xs">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
