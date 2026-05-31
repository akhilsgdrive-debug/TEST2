"use client";

import { motion } from "framer-motion";
import { services } from "@/data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">My Specialized <span className="text-sky-400">Services</span></h2>
            <p className="text-gray-400 max-w-xl">Elevating brands through strategic design, cinematic motion graphics, and high-impact visual storytelling.</p>
          </div>
          <Link href="#contact" className="text-sky-400 font-bold flex items-center gap-2 group">
            Book a Service <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-sky-500/5 hover:border-sky-500/50 transition-all group"
            >
              <div className="w-14 h-14 bg-sky-500/10 border border-sky-500/20 rounded-2xl flex items-center justify-center mb-6 text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
