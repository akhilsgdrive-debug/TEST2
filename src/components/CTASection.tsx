"use client";

import { motion } from "framer-motion";
import { ArrowRight, Send } from "lucide-react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-sky-500 to-indigo-700 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group"
        >
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-1000" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/20 blur-3xl rounded-full translate-x-1/2 translate-y-1/2 group-hover:scale-150 transition-transform duration-1000" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
              Have a project in mind?<br />Let&apos;s work together.
            </h2>
            <p className="text-white/80 text-xl mb-12 max-w-2xl mx-auto">
              Available for freelance opportunities and full-time creative roles. Let&apos;s elevate your brand&apos;s visual identity.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                href="/#contact"
                className="px-10 py-5 bg-white text-sky-600 rounded-full font-bold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-2"
              >
                Hire Me Now <ArrowRight size={20} />
              </Link>
              <Link
                href="/#contact"
                className="px-10 py-5 bg-black/20 border border-white/20 text-white rounded-full font-bold text-lg hover:bg-black/30 transition-all flex items-center gap-2"
              >
                Get a Quote <Send size={20} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
