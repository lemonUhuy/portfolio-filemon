"use client";
import { motion } from "framer-motion";
import { User, GraduationCap, Briefcase, Gamepad2 } from "lucide-react";

const facts = [
  { icon: <GraduationCap size={18} />, label: "Pendidikan", value: "D4 Teknik Informatika — Politeknik Negeri Manado" },
  { icon: <Briefcase size={18} />, label: "Status", value: "Freelancer aktif — Web, Foto & Video" },
  { icon: <User size={18} />, label: "Lokasi", value: "Manado, Sulawesi Utara, Indonesia" },
  { icon: <Gamepad2 size={18} />, label: "Hobi", value: "Gaming, Fotografi, Eksplorasi Teknologi" },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-widest text-sm mb-3">Tentang Saya</p>
          <h2 className="section-title text-white">
            Siapa <span className="text-blue-400">Filemon?</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar placeholder + orbit */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="flex justify-center">
            <div className="relative w-64 h-64">
              {/* Orbit ring */}
              <div className="absolute inset-0 rounded-full border border-blue-500/20" />
              <div className="absolute inset-4 rounded-full border border-blue-500/10" />
              {/* Avatar */}
              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-blue-900 to-[#020817] border border-blue-500/30 pulse-glow flex items-center justify-center">
                <span className="text-5xl font-bold text-blue-400">FM</span>
              </div>
              {/* Orbiting dot */}
              <div className="absolute top-1/2 left-1/2 w-3 h-3 -mt-1.5 -ml-1.5"
                style={{ animation: "orbit 6s linear infinite", transformOrigin: "center" }}>
                <div className="w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Halo! Saya <strong className="text-blue-400">Filemon</strong> — mahasiswa D4 Teknik Informatika
              yang juga aktif sebagai freelancer. Saya suka membangun website yang fungsional dan estetik,
              mengabadikan momen lewat kamera, dan menceritakan kisah melalui video.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              Di luar kerjaan, saya seorang gamer yang percaya bahwa dunia digital — baik kode, piksel,
              maupun frame per detik — semuanya adalah seni.
            </p>

            <div className="space-y-3">
              {facts.map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-3 space-card p-3">
                  <span className="text-blue-400 mt-0.5">{icon}</span>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
                    <p className="text-slate-200 text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
