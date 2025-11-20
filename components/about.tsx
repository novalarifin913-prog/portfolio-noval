"use client"

import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/section-heading"
import Image from "next/image"

export function About() {
  return (
    <section id="about-me" className="py-20 md:py-32">
      <SectionHeading number="01" title="Tentang Saya" />

      <div className="grid md:grid-cols-[2fr_1fr] gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6 text-neutral-400 text-lg leading-relaxed"
        >
          <p>
            Halo! Nama saya Noval dan saya senang membuat hal-hal yang hidup di internet. Ketertarikan saya pada
            pengembangan web dimulai pada tahun 2019 ketika saya memutuskan untuk mencoba mengedit tema Tumblr kustom —
            ternyata mengutak-atik HTML & CSS itu cukup menyenangkan!
          </p>
          <p>
            Singkat cerita hingga hari ini, saya bekerja sebagai{" "}
            <span className="text-lime-300">it support</span>, di sebuah{" "}
            <span className="text-lime-300">start-up</span>
            <span className="text-lime-300"></span>.
          </p>
          <p>Berikut adalah beberapa teknologi yang baru-baru ini saya gunakan:</p>

          <ul className="grid grid-cols-2 gap-2 font-mono text-sm mt-4">
            {["JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS"].map((tech) => (
              <li key={tech} className="flex items-center gap-2">
                <span className="text-lime-300">▹</span> {tech}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative group"
        >
          <div className="relative z-10 rounded overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
            <Image
              src="/pp.jpg"
              alt="Profile"
              width={400}
              height={400}
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-lime-300/20 group-hover:bg-transparent transition-colors duration-300" />
          </div>
          <div className="absolute top-4 left-4 w-full h-full border-2 border-lime-300 rounded -z-10 group-hover:top-2 group-hover:left-2 transition-all duration-300" />
        </motion.div>
      </div>
    </section>
  )
}
