"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[rgba(2,8,23,0.9)] backdrop-blur-md border-b border-blue-900/30" : ""
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="#home" className="text-blue-400 font-bold text-lg tracking-widest uppercase glow-text">
          FM<span className="text-white">.</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
          ))}
          <a href="#contact" className="px-4 py-2 rounded-full border border-blue-500/50 text-blue-400 text-sm uppercase tracking-widest hover:bg-blue-500/10 transition-all">
            Hire Me
          </a>
        </div>

        {/* Mobile */}
        <button className="md:hidden text-slate-300" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[rgba(2,8,23,0.95)] backdrop-blur-md border-b border-blue-900/30 px-6 pb-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block py-3 text-slate-300 hover:text-blue-400 uppercase text-sm tracking-widest border-b border-blue-900/20">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
