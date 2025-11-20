"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section id="about" className="min-h-screen flex flex-col justify-center relative py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6 max-w-3xl"
      >
        <h2 className="text-lime-300 font-mono text-sm md:text-base tracking-widest">HALO, NAMA SAYA</h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white">Noval Arifin.</h1>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-400">
          Saya membangun hal-hal untuk web.
        </h2>
        <p className="max-w-xl text-neutral-400 text-lg md:text-xl leading-relaxed mt-6">
          Saya seorang mahasiswa perangkat lunak yang berspesialisasi dalam membangun (dan sesekali merancang) pengalaman
          digital yang luar biasa. Saat ini, saya fokus membangun produk yang mudah diakses dan berpusat pada manusia di{" "}
          <span className="text-lime-300">TechCorp</span>.
        </p>

        <div className="pt-10">
          <Link
            href="#work"
            className="inline-block border border-lime-300 text-lime-300 px-8 py-4 rounded hover:bg-lime-300/10 transition-colors duration-300 font-mono text-sm"
          >
            Lihat karya saya
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-0 md:left-auto animate-bounce text-neutral-500"
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  )
}
