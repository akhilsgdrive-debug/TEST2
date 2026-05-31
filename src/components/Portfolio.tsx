"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const categories = ["All", "Branding", "Motion Graphics", "Print Design", "Outdoor Advertising"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter(p =>
    activeCategory === "All" || p.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-8">
           <h2 className="text-4xl font-bold">Creative <span className="text-sky-400">Gallery</span></h2>

           <div className="flex flex-wrap gap-2">
             {categories.map((cat) => (
               <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${
                  activeCategory === cat
                  ? 'bg-sky-500 border-sky-500 text-white shadow-lg shadow-sky-500/25'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'
                }`}
               >
                 {cat}
               </button>
             ))}
           </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                   <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-[#0F172A]/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                      <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                      <p className="text-sm text-gray-300 mb-6 line-clamp-2">{project.description}</p>
                      <Link
                        href={`/project/${project.slug}`}
                        className="flex items-center gap-2 px-6 py-2 bg-sky-500 rounded-full font-bold text-sm hover:bg-sky-600 transition-colors"
                      >
                        View Case Study <ArrowRight size={16} />
                      </Link>
                   </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-20 text-center">
           <div className="p-12 bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-[3rem] max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Want to see more of my process?</h3>
              <p className="text-gray-400 mb-8">Visit my Behance for detailed design breakdowns, showreels, and experimental works.</p>
              <a
                href="https://www.behance.net/akhil_alladi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 border border-sky-500 text-sky-400 hover:bg-sky-500 hover:text-white rounded-full font-bold transition-all"
              >
                View on Behance <ExternalLink size={20} />
              </a>
           </div>
        </div>
      </div>
    </section>
  );
}
