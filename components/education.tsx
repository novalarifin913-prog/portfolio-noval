"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import { GraduationCap, Calendar } from "lucide-react"

const education = [
  {
    school: "Universitas Bina Sarana Informatika",
    degree: "Sarjana Ilmu Komputer",
    period: "2023 - sekarang",
    location: "Jakarta, Indonesia",
  },
  {
    school: "SMK Adi Luhur",
    degree: "Teknik Komputer dan Jaringan",
    period: "2020-2023",
    location: "Jakarta, Indonesia",
  },
]

export function Education() {
  return (
    <section id="education" className="py-20 md:py-32">
      <SectionHeading number="03" title="Pendidikan" />

      <div className="grid gap-8 mt-12">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#111] p-6 rounded border border-neutral-800 hover:border-lime-300/50 transition-colors duration-300 group"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-neutral-900 rounded text-lime-300 group-hover:bg-lime-300 group-hover:text-black transition-colors duration-300">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-lime-300 transition-colors">
                    {edu.school}
                  </h3>
                  <p className="text-neutral-400">{edu.degree}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm font-mono text-neutral-500 md:text-right">
                <Calendar size={14} />
                <span>{edu.period}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
