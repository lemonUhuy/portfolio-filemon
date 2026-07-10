import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Starfield from "@/components/Starfield";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Filemon V. Makaenas — Portfolio",
  description: "Freelancer · Web Developer · Fotografer · Videografer · Gamer · Mahasiswa D4 Teknik Informatika",
  keywords: ["portfolio", "web developer", "freelancer", "fotografi", "videografi"],
  authors: [{ name: "Filemon V. Makaenas" }],
  openGraph: {
    title: "Filemon V. Makaenas — Portfolio",
    description: "Freelancer · Web Dev · Foto · Video · Gaming",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} font-sans bg-[#020817] text-slate-200 overflow-x-hidden`}>
        <Starfield />
        <Navbar />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
