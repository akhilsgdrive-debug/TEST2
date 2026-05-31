"use client";

import React, { useEffect, useState } from "react";
import { Command } from "cmdk";
import { Search, Briefcase, Mail, Home, FileText, ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-8 left-8 p-4 bg-white/5 border border-white/10 rounded-full text-gray-400 hover:text-white transition-all z-40 hidden md:flex items-center gap-3 backdrop-blur-xl group"
      >
        <Search size={20} />
        <span className="text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">Press <kbd className="font-sans">⌘K</kbd></span>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Global Command Menu"
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#0F172A]/80 backdrop-blur-md"
      >
        <div className="w-full max-w-xl bg-[#1E293B] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          <div className="flex items-center px-6 py-4 border-b border-white/10">
            <Search className="mr-3 text-gray-500" size={20} />
            <Command.Input
              placeholder="Search sections, projects..."
              className="w-full bg-transparent outline-none text-white placeholder:text-gray-500"
            />
          </div>
          <Command.List className="p-4 max-h-[60vh] overflow-y-auto">
            <Command.Empty className="py-6 text-center text-gray-500">No results found.</Command.Empty>

            <Command.Group heading="Navigation" className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 px-2">
              <Item onSelect={() => runCommand(() => router.push("/"))} icon={<Home size={18} />} label="Home" />
              <Item onSelect={() => runCommand(() => router.push("/#portfolio"))} icon={<Briefcase size={18} />} label="Portfolio" />
              <Item onSelect={() => runCommand(() => router.push("/#experience"))} icon={<FileText size={18} />} label="Experience" />
              <Item onSelect={() => runCommand(() => router.push("/#contact"))} icon={<Mail size={18} />} label="Contact" />
            </Command.Group>

            <Command.Group heading="Projects" className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-6 mb-2 px-2">
              <Item onSelect={() => runCommand(() => router.push("/project/solar-branding-campaign"))} label="Indosol Solar Branding" />
              <Item onSelect={() => runCommand(() => router.push("/project/tv-graphics-package"))} label="BIG TV Graphics" />
            </Command.Group>

            <Command.Group heading="Socials" className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-6 mb-2 px-2">
               <Item onSelect={() => runCommand(() => window.open("https://www.behance.net/akhil_alladi"))} icon={<ExternalLink size={18} />} label="Behance" />
               <Item onSelect={() => runCommand(() => window.open("https://www.linkedin.com/in/akhil-alladi"))} icon={<ExternalLink size={18} />} label="LinkedIn" />
            </Command.Group>
          </Command.List>
        </div>
      </Command.Dialog>
    </>
  );
}

function Item({ onSelect, icon, label }: { onSelect: () => void, icon?: React.ReactNode, label: string }) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors aria-selected:bg-white/10"
    >
      {icon && <span className="text-gray-500">{icon}</span>}
      <span className="text-gray-200">{label}</span>
    </Command.Item>
  );
}
