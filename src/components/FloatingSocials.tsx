"use client";

import { personalInfo } from "@/data";
import { Link as LinkIcon, Mail, MessageCircle, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingSocials() {
  const socials = [
    { icon: <LinkIcon size={20} />, href: personalInfo.linkedin, color: "hover:bg-blue-600" },
    { icon: <ExternalLink size={20} />, href: personalInfo.behance, color: "hover:bg-sky-500" },
    { icon: <Mail size={20} />, href: `mailto:${personalInfo.email}`, color: "hover:bg-rose-500" },
    { icon: <MessageCircle size={20} />, href: `https://wa.me/${personalInfo.phone.replace(/[^0-9]/g, '')}`, color: "hover:bg-emerald-500" },
  ];

  return (
    <div className="fixed left-6 bottom-0 z-40 hidden lg:flex flex-col items-center space-y-4 after:w-[1px] after:h-24 after:bg-white/20">
      {socials.map((social, idx) => (
        <motion.a
          key={idx}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 5 }}
          className={`p-3 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:text-white transition-all ${social.color}`}
        >
          {social.icon}
        </motion.a>
      ))}
    </div>
  );
}
