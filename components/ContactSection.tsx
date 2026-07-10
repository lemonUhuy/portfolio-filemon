"use client";
import { motion } from "framer-motion";
import { Mail, GitBranch, AtSign, Send } from "lucide-react";
import { useState } from "react";

const socials = [
  { icon: <GitBranch size={20} />, label: "GitHub", value: "github.com/lemonUhuy", href: "https://github.com/lemonUhuy" },
  { icon: <AtSign size={20} />, label: "Instagram", value: "@filemon.vm", href: "#" },
  { icon: <Mail size={20} />, label: "Email", value: "filemon@email.com", href: "mailto:filemon@email.com" },
];

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    // ponytail: no real email service — add EmailJS/Resend when needed
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-widest text-sm mb-3">Kontak</p>
          <h2 className="section-title text-white">Let&apos;s <span className="text-blue-400">Connect</span></h2>
          <p className="text-slate-400 mt-4 max-w-md mx-auto">Ada proyek menarik atau sekadar ingin ngobrol? Kirim pesan!</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="space-y-4">
            <h3 className="text-white font-semibold mb-6">Temukan Saya Di</h3>
            {socials.map(({ icon, label, value, href }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="space-card p-4 flex items-center gap-4 hover:border-blue-500/40 transition-all block">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  {icon}
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
                  <p className="text-slate-200 text-sm">{value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            {sent ? (
              <div className="space-card p-8 text-center h-full flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Send size={28} />
                </div>
                <p className="text-white font-semibold text-lg">Pesan Terkirim!</p>
                <p className="text-slate-400 text-sm">Saya akan segera membalas. Terima kasih!</p>
              </div>
            ) : (
              <form onSubmit={handle} className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Nama</label>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-slate-900/60 border border-blue-900/40 rounded-lg px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-blue-500/60 transition-colors"
                    placeholder="Nama kamu" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Email</label>
                  <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-slate-900/60 border border-blue-900/40 rounded-lg px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-blue-500/60 transition-colors"
                    placeholder="email@kamu.com" />
                </div>
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Pesan</label>
                  <textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-slate-900/60 border border-blue-900/40 rounded-lg px-4 py-3 text-slate-200 text-sm focus:outline-none focus:border-blue-500/60 transition-colors resize-none"
                    placeholder="Ceritakan proyekmu..." />
                </div>
                <button type="submit"
                  className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-all flex items-center justify-center gap-2 glow-blue">
                  <Send size={16} /> Kirim Pesan
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-20 pt-8 border-t border-blue-900/20 text-center">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} <span className="text-blue-400">Filemon V. Makaenas</span> — Built with Next.js + ☕
        </p>
      </div>
    </section>
  );
}
