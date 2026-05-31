"use client";

import { motion } from "framer-motion";
import { projects } from "@/data";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function FeaturedProjects() {
  return (
    <section className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Featured <span className="text-emerald-400">Works</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">A selection of premium projects delivered for industry leaders in energy, broadcasting, and media.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.slice(0, 4).map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <Link href={`/project/${project.slug}`}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 mb-6 bg-white/5">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div>
                       <span className="text-xs font-bold uppercase tracking-widest text-sky-400 mb-2 block">{project.category}</span>
                       <h3 className="text-2xl font-bold">{project.title}</h3>
                    </div>
                    <div className="p-4 bg-white text-black rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                       <ArrowUpRight size={24} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
