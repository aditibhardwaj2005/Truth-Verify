'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShieldCheckIcon } from 'lucide-react'

export default function Navbar() {
  const pathname = usePathname()

  const isActive = (path) => pathname === path

  return (
    <nav className="apple-nav sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <ShieldCheckIcon className="w-5 h-5 text-primary transition-transform group-hover:scale-105" />
          <span className="text-sm font-semibold text-foreground tracking-tight">TruthVerify</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className={`text-sm transition-colors ${isActive('/') ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Home
          </Link>
          <Link
            href="/detect"
            className={`text-sm transition-colors ${isActive('/detect') ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Detect
          </Link>
          <Link
            href="/about"
            className={`text-sm transition-colors ${isActive('/about') ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`text-sm transition-colors ${isActive('/contact') ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Contact
          </Link>
        </div>

        <Link href="/detect" className="apple-btn text-sm">
          Try Now
        </Link>
      </div>
    </nav>
  )
}