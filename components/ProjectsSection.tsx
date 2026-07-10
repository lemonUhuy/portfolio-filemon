"use client";
import { motion } from "framer-motion";
import { ExternalLink, GitBranch, Code2, Camera, Video, Gamepad2 } from "lucide-react";

const projects = [
  {
    icon: <Code2 size={20} />,
    color: "#3b82f6",
    category: "Web Dev",
    title: "Smart Water System",
    desc: "Sistem monitoring depot air minum berbasis IoT + 1D-CNN. FastAPI backend, real-time sensor data, dashboard React.",
    tags: ["FastAPI", "React", "CNN", "IoT", "PostgreSQL"],
    github: "https://github.com/lemonUhuy",
    demo: null,
  },
  {
    icon: <Code2 size={20} />,
    color: "#06b6d4",
    category: "Web Dev",
    title: "Portfolio Website",
    desc: "Website portfolio pribadi dengan tema astronomy. Next.js 14, Tailwind CSS, Framer Motion, animasi starfield.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    github: "https://github.com/lemonUhuy",
    demo: null,
  },
  {
    icon: <Camera size={20} />,
    color: "#7c3aed",
    category: "Fotografi",
    title: "Foto Dokumentasi Event",
    desc: "Portofolio foto dokumentasi berbagai acara kampus dan event lokal. Editing dengan Lightroom.",
    tags: ["Portrait", "Event", "Lightroom", "Photoshop"],
    github: null,
    demo: "#",
  },
  {
    icon: <Video size={20} />,
    color: "#10b981",
    category: "Videografi",
    title: "Video Profil Kampus",
    desc: "Produksi video profil dan dokumentasi untuk kegiatan akademik. Color grading, motion graphics.",
    tags: ["Premiere Pro", "After Effects", "Color Grading"],
    github: null,
    demo: "#",
  },
  {
    icon: <Gamepad2 size={20} />,
    color: "#ef4444",
    category: "Gaming",
    title: "Game Review Blog",
    desc: "Blog ulasan game berbasis web. Review strategy, FPS, dan RPG dengan sistem rating interaktif.",
    tags: ["Next.js", "MDX", "Tailwind"],
    github: "https://github.com/lemonUhuy",
    demo: null,
  },
  {
    icon: <Code2 size={20} />,
    color: "#f59e0b",
    category: "Web Dev",
    title: "Sistem Informasi Akademik",
    desc: "Aplikasi manajemen data mahasiswa dan jadwal kuliah. CRUD lengkap dengan auth role-based.",
    tags: ["PHP", "MySQL", "Bootstrap", "Laravel"],
    github: "https://github.com/lemonUhuy",
    demo: null,
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 px-6 nebula-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-widest text-sm mb-3">Portofolio</p>
          <h2 className="section-title text-white">Proyek <span className="text-blue-400">Saya</span></h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(({ icon, color, category, title, desc, tags, github, demo }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
              className="space-card p-6 flex flex-col group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: `${color}18`, color }}>
                  {icon}
                </div>
                <span className="text-xs text-slate-500 uppercase tracking-wider">{category}</span>
              </div>
              <h3 className="font-semibold text-white mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {tags.map((t) => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded bg-slate-800/60 text-slate-400 border border-slate-700/40">{t}</span>
                ))}
              </div>
              <div className="flex gap-3">
                {github && (
                  <a href={github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 transition-colors">
                    <GitBranch size={14} /> GitHub
                  </a>
                )}
                {demo && (
                  <a href={demo} className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 transition-colors">
                    <ExternalLink size={14} /> Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
