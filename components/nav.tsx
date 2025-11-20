"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import Link from "next/link"

const navItems = [
  { name: "Tentang", href: "#about" },
  { name: "Pengalaman", href: "#experience" },
  { name: "Pendidikan", href: "#education" },
  { name: "Karya", href: "#work" },
  { name: "Kontak", href: "#contact" },
]

export function Nav() {
  const [activeSection, setActiveSection] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.5 },
    )

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Desktop Sidebar Navigation (Left aligned like inspiration) */}
      <header className="hidden md:flex fixed top-0 left-0 h-screen w-24 lg:w-32 flex-col justify-between py-12 items-center z-50 border-r border-white/5 bg-[#0a0a0a]/95 backdrop-blur-sm">
        <div className="font-bold text-2xl tracking-tighter text-lime-300">NA.</div>

        <nav className="flex flex-col gap-8 items-center">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className="relative group flex items-center justify-center">
              <div className="absolute left-full ml-4 px-2 py-1 bg-lime-300 text-black text-xs font-bold rounded opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
                {item.name}
              </div>
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeSection === item.href.substring(1)
                    ? "bg-lime-300 scale-125"
                    : "bg-neutral-700 hover:bg-neutral-500"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-4 text-neutral-500">
          <div className="w-[1px] h-12 bg-neutral-800 mx-auto" />
          <span className="text-[10px] font-mono vertical-text opacity-50">©2025</span>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 flex items-center justify-between px-6 bg-[#0a0a0a]/90 backdrop-blur-md z-50 border-b border-white/5">
        <div className="font-bold text-xl text-lime-300">JP.</div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 bg-[#0a0a0a] z-40 pt-24 px-6 md:hidden"
        >
          <nav className="flex flex-col gap-8 text-2xl font-light">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`border-b border-white/10 pb-4 ${
                  activeSection === item.href.substring(1) ? "text-lime-300" : "text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </motion.div>
      )}
    </>
  )
}
