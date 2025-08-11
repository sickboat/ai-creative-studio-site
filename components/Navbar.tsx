"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Button } from "./ui/Button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-neutral-950/70 border-b border-white/10">
      <div className="container h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Logo" width={120} height={24} priority />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-300">
          <Link href="#services" className="hover:text-white">Services</Link>
          <Link href="#process" className="hover:text-white">Process</Link>
          <Link href="#work" className="hover:text-white">Work</Link>
          <Link href="#faq" className="hover:text-white">FAQ</Link>
          <Link href="#contact" className="hover:text-white">Contact</Link>
        </nav>
        <div className="hidden md:block">
          <Link href="#contact"><Button>Book a strategy call</Button></Link>
        </div>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10">
          <span className="i">≡</span>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10">
          <div className="container py-4 flex flex-col gap-4">
            <Link href="#services" onClick={() => setOpen(false)}>Services</Link>
            <Link href="#process" onClick={() => setOpen(false)}>Process</Link>
            <Link href="#work" onClick={() => setOpen(false)}>Work</Link>
            <Link href="#faq" onClick={() => setOpen(false)}>FAQ</Link>
            <Link href="#contact" onClick={() => setOpen(false)}>Contact</Link>
            <Link href="#contact" onClick={() => setOpen(false)} className="mt-2">
              <Button className="w-full">Book a strategy call</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
