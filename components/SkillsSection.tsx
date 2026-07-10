"use client";
import { motion } from "framer-motion";
import { Code2, Camera, Video, Gamepad2, Globe, Database } from "lucide-react";

const skillGroups = [
  {
    icon: <Code2 size={24} />,
    title: "Web Development",
    color: "#3b82f6",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PHP", "MySQL"],
  },
  {
    icon: <Camera size={24} />,
    title: "Fotografi",
    color: "#06b6d4",
    skills: ["Portrait", "Landscape", "Event", "Lightroom", "Photoshop", "Komposisi"],
  },
  {
    icon: <Video size={24} />,
    title: "Videografi",
    color: "#7c3aed",
    skills: ["Premiere Pro", "After Effects", "Videografi Event", "Color Grading", "Motion Graphics"],
  },
  {
    icon: <Database size={24} />,
    title: "Backend & DB",
    color: "#10b981",
    skills: ["FastAPI", "REST API", "PostgreSQL", "MongoDB", "Docker", "Git"],
  },
  {
    icon: <Globe size={24} />,
    title: "Tools & Lainnya",
    color: "#f59e0b",
    skills: ["Figma", "VS Code", "Linux", "Vercel", "GitHub", "Canva"],
  },
  {
    icon: <Gamepad2 size={24} />,
    title: "Gaming",
    color: "#ef4444",
    skills: ["Strategy", "FPS", "RPG", "Competitive", "Game Design (interest)"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 px-6 nebula-bg">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-widest text-sm mb-3">Kemampuan</p>
          <h2 className="section-title text-white">Tech &amp; <span className="text-blue-400">Skills</span></h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map(({ icon, title, color, skills }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="space-card p-6 group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: `${color}18`, color }}>
                  {icon}
                </div>
                <h3 className="font-semibold text-white">{title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="text-xs px-2 py-1 rounded bg-slate-800/60 text-slate-300 border border-slate-700/50">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
