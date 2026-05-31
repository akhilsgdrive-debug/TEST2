"use client";

import { motion } from "framer-motion";
import { testimonials, behanceProjects, companies } from "@/data";
import Image from "next/image";
import { ExternalLink, Quote } from "lucide-react";

export default function AdditionalSections() {
  return (
    <div className="space-y-24 pb-24">
      {/* Trusted By */}
      <section className="py-12 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-gray-500 uppercase tracking-[0.3em] text-xs font-bold mb-10">Trusted By Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
            {companies.map((company) => (
              <div key={company.name} className="text-xl md:text-2xl font-bold text-white/50">{company.name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Client <span className="text-sky-400">Feedback</span></h2>
            <p className="text-gray-400">What industry professionals say about collaborating with me.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl relative"
              >
                <Quote className="text-sky-500/20 absolute top-8 right-8" size={48} />
                <p className="text-gray-300 italic mb-8 relative z-10 leading-relaxed">&quot;{t.text}&quot;</p>
                <div>
                  <h4 className="font-bold text-white">{t.name}</h4>
                  <p className="text-sm text-sky-400">{t.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Behance Integration */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-sky-500 to-indigo-600 rounded-[3rem] p-12 md:p-20 overflow-hidden relative group">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />

           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Latest on Behance</h2>
                <p className="text-white/80 text-lg mb-10 leading-relaxed">
                  Dive deeper into my creative process, experimental designs, and full project breakdowns on Behance.
                </p>
                <a
                  href="https://www.behance.net/akhil_alladi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-sky-600 rounded-full font-bold hover:shadow-2xl transition-all"
                >
                  Visit My Behance <ExternalLink size={20} />
                </a>
             </div>

             <div className="grid grid-cols-2 gap-4">
                {behanceProjects.map((project, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    className={`relative rounded-2xl overflow-hidden aspect-square border-2 border-white/20 ${idx === 2 ? 'col-span-2 aspect-[2/1]' : ''}`}
                  >
                    <Image src={project.thumbnail} alt={project.title} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                       <span className="text-white text-xs font-bold uppercase">{project.title}</span>
                    </div>
                  </motion.div>
                ))}
             </div>
           </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
             <div>
                <h2 className="text-4xl font-bold mb-4">Design <span className="text-amber-400">Insights</span></h2>
                <p className="text-gray-400">Articles on branding, motion graphics, and creative strategy.</p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <BlogCard
              title="The Evolution of Corporate Branding in Solar Energy"
              date="Oct 12, 2024"
              category="Branding"
              image="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=600"
            />
            <BlogCard
              title="Motion Graphics: Bringing Real-time Data to Life"
              date="Sep 28, 2024"
              category="Motion Design"
              image="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function BlogCard({ title, date, category, image }: { title: string, date: string, category: string, image: string }) {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 mb-6 bg-white/5">
        <Image src={image} alt={title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold text-white uppercase">
          {category}
        </div>
      </div>
      <div className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-2">{date}</div>
      <h3 className="text-2xl font-bold group-hover:text-sky-400 transition-colors leading-tight">{title}</h3>
    </div>
  );
}
