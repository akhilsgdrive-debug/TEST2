"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Link as LinkIcon, ExternalLink, Send, MapPin } from "lucide-react";
import { personalInfo } from "@/data";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-gradient-to-t from-[#0F172A] to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Let&apos;s Create Something <span className="text-sky-400">Exceptional</span> Together.</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-12 max-w-lg">
              Whether you have a specific project in mind or just want to explore creative possibilities, I&apos;m always open to new collaborations.
            </p>

            <div className="space-y-8">
              <ContactMethod
                icon={<Mail className="text-sky-400" />}
                label="Email Me"
                value={personalInfo.email}
                href={`mailto:${personalInfo.email}`}
              />
              <ContactMethod
                icon={<Phone className="text-emerald-400" />}
                label="Call Me"
                value={personalInfo.phone}
                href={`tel:${personalInfo.phone}`}
              />
              <ContactMethod
                icon={<MapPin className="text-amber-400" />}
                label="Location"
                value={personalInfo.location}
                href="#"
              />
            </div>

            <div className="mt-12 flex space-x-4">
               <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-sky-500 hover:border-sky-500 transition-all group">
                 <LinkIcon className="text-gray-400 group-hover:text-white" />
               </a>
               <a href={personalInfo.behance} target="_blank" rel="noopener noreferrer" className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-sky-500 hover:border-sky-500 transition-all group">
                 <ExternalLink className="text-gray-400 group-hover:text-white" />
               </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-xl"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-sky-500 transition-all outline-none" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-sky-500 transition-all outline-none" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Subject</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-sky-500 transition-all outline-none" placeholder="Project Inquiry" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Message</label>
                <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-sky-500 transition-all outline-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <button className="w-full py-5 bg-sky-500 hover:bg-sky-600 text-white rounded-2xl font-bold transition-all shadow-xl shadow-sky-500/20 flex items-center justify-center gap-2 group">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactMethod({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href: string }) {
  return (
    <a href={href} className="flex items-center gap-6 group">
      <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group-hover:bg-white/10 group-hover:border-sky-500/50 transition-all">
        {icon}
      </div>
      <div>
        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{label}</div>
        <div className="text-lg font-bold group-hover:text-sky-400 transition-colors">{value}</div>
      </div>
    </a>
  );
}
