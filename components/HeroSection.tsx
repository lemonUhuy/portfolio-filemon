"use client";
import { motion } from "framer-motion";
import { ChevronDown, GitBranch, AtSign, Mail } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-6 nebula-bg">
      {/* Planet decoration */}
      <div className="absolute right-[8%] top-[20%] w-32 h-32 md:w-48 md:h-48 rounded-full float-anim"
        style={{
          background: "radial-gradient(circle at 35% 35%, #1e40af, #0f172a 60%, #020817)",
          boxShadow: "0 0 40px rgba(59,130,246,0.3), inset -10px -10px 30px rgba(0,0,0,0.5)",
        }} />
      <div className="absolute left-[5%] bottom-[25%] w-16 h-16 rounded-full opacity-40"
        style={{
          background: "radial-gradient(circle at 35% 35%, #7c3aed, #0f172a)",
          boxShadow: "0 0 20px rgba(124,58,237,0.4)",
        }} />

      <div className="relative z-10 text-center max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="text-blue-400 uppercase tracking-[0.3em] text-sm mb-4">
          Hello, Universe — I&apos;m
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-4 glow-text"
          style={{ color: "#e2e8f0", letterSpacing: "-0.02em" }}>
          Filemon V.<br />
          <span className="text-blue-400">Makaenas</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-8">
          {["Web Developer", "Fotografer", "Videografer", "Gamer", "D4 Mahasiswa"].map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }}
          className="text-slate-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Freelancer yang mengeksplorasi dunia digital — dari baris kode hingga bingkai foto dan frame video.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap gap-4 justify-center mb-12">
          <a href="#projects"
            className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all glow-blue">
            Lihat Proyek
          </a>
          <a href="#contact"
            className="px-8 py-3 rounded-full border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 transition-all">
            Hubungi Saya
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }}
          className="flex gap-6 justify-center">
          {[
            { icon: <GitBranch size={20} />, href: "https://github.com/lemonUhuy", label: "GitHub" },
            { icon: <AtSign size={20} />, href: "#", label: "Instagram" },
            { icon: <Mail size={20} />, href: "#contact", label: "Email" },
          ].map(({ icon, href, label }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-blue-900/50 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/50 transition-all">
              {icon}
            </a>
          ))}
        </motion.div>
      </div>

      <motion.a href="#about"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="absolute bottom-8 text-slate-500 hover:text-blue-400 transition-colors animate-bounce">
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
