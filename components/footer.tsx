import { Github, Linkedin, Twitter, Instagram } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-8 text-center text-neutral-500 text-sm">
      <div className="flex justify-center gap-6 mb-4 md:hidden">
        <Link href="#" className="hover:text-lime-300 transition-colors">
          <Github size={20} />
        </Link>
        <Link href="#" className="hover:text-lime-300 transition-colors">
          <Linkedin size={20} />
        </Link>
        <Link href="#" className="hover:text-lime-300 transition-colors">
          <Twitter size={20} />
        </Link>
        <Link href="#" className="hover:text-lime-300 transition-colors">
          <Instagram size={20} />
        </Link>
      </div>
      <p className="font-mono hover:text-lime-300 transition-colors cursor-default">
        Didesain & Dibangun oleh Noval Arifin
      </p>
    </footer>
  )
}
