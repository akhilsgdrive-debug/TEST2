"use client";

import { motion } from "framer-motion";
import { Palette, Box, Film, MessageSquare, Image as ImageIcon, PenTool, Video, PlayCircle } from "lucide-react";

const tools = [
  { name: "Photoshop", icon: ImageIcon, color: "text-sky-400", level: 95 },
  { name: "Illustrator", icon: PenTool, color: "text-amber-500", level: 90 },
  { name: "After Effects", icon: Video, color: "text-indigo-400", level: 85 },
  { name: "Premiere Pro", icon: PlayCircle, color: "text-purple-400", level: 85 },
];

const skills = [
  { name: "Branding", icon: Palette },
  { name: "Motion Graphics", icon: Film },
  { name: "Corporate Identity", icon: Box },
  { name: "Visual Storytelling", icon: MessageSquare },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Technical <span className="text-sky-400">Mastery</span> & Expertise</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-12">
              Combining 4+ years of professional experience with the industry&apos;s most powerful creative tools to deliver world-class design solutions.
            </p>

            <div className="space-y-8">
              {tools.map((tool, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                      <tool.icon className={`text-2xl ${tool.color}`} />
                      <span className="font-bold">{tool.name}</span>
                    </div>
                    <span className="text-gray-500 font-mono">{tool.level}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tool.level}%` }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className={`h-full bg-gradient-to-r from-sky-500 to-emerald-500`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {skills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] flex flex-col items-center text-center group hover:bg-white/10 transition-all"
              >
                <div className="w-16 h-16 bg-sky-500/10 rounded-2xl flex items-center justify-center text-sky-400 mb-6 group-hover:scale-110 transition-transform">
                   <skill.icon size={32} />
                </div>
                <h4 className="text-lg font-bold">{skill.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
