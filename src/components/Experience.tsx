"use client";

import { motion } from "framer-motion";
import { experience, education } from "@/data";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Work Experience */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-12">
              <div className="p-3 bg-sky-500/10 rounded-2xl text-sky-400">
                <Briefcase size={28} />
              </div>
              <h2 className="text-4xl font-bold">Work <span className="text-sky-400">History</span></h2>
            </div>

            <div className="space-y-12 relative before:absolute before:left-8 before:top-0 before:bottom-0 before:w-px before:bg-white/10">
              {experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-20 group"
                >
                  <div className="absolute left-8 -translate-x-1/2 top-0 w-4 h-4 bg-[#0F172A] border-2 border-sky-500 rounded-full group-hover:scale-150 transition-transform z-10" />
                  <div className="text-sm font-bold text-sky-400 mb-2">{exp.duration}</div>
                  <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                  <div className="text-lg text-white/60 mb-4">{exp.company}</div>
                  <p className="text-gray-400 leading-relaxed max-w-2xl mb-6">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-400">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education & Achievements */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-400">
                <GraduationCap size={28} />
              </div>
              <h2 className="text-4xl font-bold">Education</h2>
            </div>

            <div className="space-y-8">
              {education.map((edu, idx) => (
                <div key={idx} className="p-8 bg-white/5 border border-white/10 rounded-3xl">
                  <div className="text-emerald-400 font-bold mb-2">{edu.duration}</div>
                  <h4 className="text-xl font-bold mb-1">{edu.degree}</h4>
                  <div className="text-gray-400">{edu.institution}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-gradient-to-br from-sky-500/10 to-transparent border border-sky-500/20 rounded-3xl">
               <h4 className="text-xl font-bold mb-4">Core Philosophy</h4>
               <p className="text-gray-400 italic">&quot;Design is not just what it looks like and feels like. Design is how it works and how it drives business objectives.&quot;</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
