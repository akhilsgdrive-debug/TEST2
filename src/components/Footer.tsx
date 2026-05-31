import Link from "next/link";
import { personalInfo } from "@/data";
import { Link as LinkIcon, ExternalLink, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-bold mb-6 block">
               <span className="text-sky-400">AKHIL</span> ALLADI
            </Link>
            <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
              Senior Graphic Designer & Motion Artist specializing in creating premium visual identities and immersive digital experiences.
            </p>
            <div className="flex space-x-4">
              <SocialIcon href={personalInfo.linkedin} icon={<LinkIcon size={20} />} />
              <SocialIcon href={personalInfo.behance} icon={<ExternalLink size={20} />} />
              <SocialIcon href={`mailto:${personalInfo.email}`} icon={<Mail size={20} />} />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="/#portfolio" className="hover:text-sky-400 transition-colors">Portfolio</Link></li>
              <li><Link href="/#services" className="hover:text-sky-400 transition-colors">Services</Link></li>
              <li><Link href="/#experience" className="hover:text-sky-400 transition-colors">Experience</Link></li>
              <li><Link href="/#contact" className="hover:text-sky-400 transition-colors">Hire Me</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-sky-400" />
                <span>{personalInfo.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-sky-400" />
                <span>{personalInfo.phone}</span>
              </li>
              <li className="text-sm">Hyderabad, India</li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:row justify-between items-center text-gray-500 text-sm gap-4">
          <p>© {new Date().getFullYear()} Akhil Alladi. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-sky-500 hover:border-sky-500 hover:-translate-y-1 transition-all text-gray-300 hover:text-white"
    >
      {icon}
    </a>
  );
}
