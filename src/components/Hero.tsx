"use client";

import { motion } from "framer-motion";
import { Download, Play, Send } from "lucide-react";
import Link from "next/link";
import { personalInfo } from "@/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/20 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-medium text-emerald-400 tracking-wider uppercase">Available for new projects</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-bold leading-tight mb-8">
            Visualizing the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400">
              Future
            </span> of Brands.
          </h1>

          <p className="text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
            I am <span className="text-white font-semibold">{personalInfo.name}</span>, a Senior Graphic Designer & Motion Artist specializing in creating premium visual identities and immersive digital experiences.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#portfolio"
              className="px-8 py-4 bg-sky-500 hover:bg-sky-600 rounded-full font-bold transition-all shadow-lg shadow-sky-500/25 flex items-center gap-2 group"
            >
              View Portfolio
              <Play size={18} className="fill-current group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={personalInfo.resumeUrl}
              download
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-bold transition-all flex items-center gap-2"
            >
              <Download size={18} />
              Download Resume
            </a>
            <Link
              href="#contact"
              className="px-8 py-4 text-sky-400 hover:text-sky-300 font-bold transition-all flex items-center gap-2"
            >
              <Send size={18} />
              Contact Me
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 aspect-square rounded-[2rem] overflow-hidden border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-3xl p-1">
             <div className="w-full h-full bg-[#0F172A] rounded-[1.8rem] flex items-center justify-center relative overflow-hidden">
                {/* Floating tool icons or abstract art could go here */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-transparent" />
                <div className="text-9xl font-black text-white/5 select-none">AA</div>

                {/* Floating Badges */}
                <FloatingBadge icon="Ps" top="20%" left="15%" color="text-sky-400" />
                <FloatingBadge icon="Ai" top="15%" right="20%" color="text-amber-500" />
                <FloatingBadge icon="Ae" bottom="25%" right="15%" color="text-indigo-400" />
                <FloatingBadge icon="Pr" bottom="20%" left="25%" color="text-purple-400" />
             </div>
          </div>

          {/* Decorative Rings */}
          <div className="absolute -inset-10 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute -inset-20 border border-white/5 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
           <div className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
        </div>
      </div>
    </section>
  );
}

function FloatingBadge({ icon, top, left, right, bottom, color }: { icon: string, top?: string, left?: string, right?: string, bottom?: string, color: string }) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      style={{ position: 'absolute', top, left, right, bottom }}
      className={`w-16 h-16 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center text-xl font-bold ${color} shadow-2xl`}
    >
      {icon}
    </motion.div>
  );
}
