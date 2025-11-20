"use client"

import { motion } from "framer-motion"

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 flex flex-col items-center text-center max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <p className="text-lime-300 font-mono">05. Apa Selanjutnya?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">Hubungi Saya</h2>
        <p className="text-neutral-400 text-lg leading-relaxed">
          Meskipun saya tidak sedang mencari peluang baru, kotak masuk saya selalu terbuka. Baik Anda memiliki
          pertanyaan atau hanya ingin menyapa, saya akan berusaha sebaik mungkin untuk membalas Anda!
        </p>

        <div className="pt-10">
          <a
            href="mailto:novalarifin913@gmail.com"
            className="inline-block border border-lime-300 text-lime-300 px-8 py-4 rounded hover:bg-lime-300/10 transition-colors duration-300 font-mono text-sm"
          >
            Sapa Saya
          </a>
        </div>
      </motion.div>
    </section>
  )
}
