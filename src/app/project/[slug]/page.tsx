import { projects } from "@/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Monitor, PenTool, Target, Trophy } from "lucide-react";
import PageLayout from "@/components/PageLayout";

// This is required for static export with dynamic routes
export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <PageLayout>
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <Link
          href="/#portfolio"
          className="inline-flex items-center text-sky-400 hover:text-sky-300 transition-colors mb-8 group"
        >
          <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="px-3 py-1 bg-sky-500/10 border border-sky-500/20 rounded-full text-sky-400 text-sm font-medium">
                {project.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              {project.title}
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.tools.map((tool) => (
                <span key={tool} className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-sm text-gray-300">
                  {tool}
                </span>
              ))}
            </div>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
             <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-40" />
          </div>
        </div>

        {/* Project Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <DetailCard
            icon={<Target className="text-sky-400" />}
            title="Objective"
            content={project.details.objective}
          />
          <DetailCard
            icon={<PenTool className="text-amber-400" />}
            title="Challenge"
            content={project.details.challenge}
          />
          <DetailCard
            icon={<Monitor className="text-emerald-400" />}
            title="Solution"
            content={project.details.solution}
          />
          <DetailCard
            icon={<Trophy className="text-rose-400" />}
            title="Outcome"
            content={project.details.outcome}
          />
        </div>

        {/* Gallery Placeholder */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-center">Project Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="aspect-[16/9] bg-white/5 border border-white/10 rounded-xl flex items-center justify-center group hover:border-sky-500/50 transition-colors">
                <span className="text-gray-500 group-hover:text-sky-400 transition-colors">Project View 1</span>
             </div>
             <div className="aspect-[16/9] bg-white/5 border border-white/10 rounded-xl flex items-center justify-center group hover:border-sky-500/50 transition-colors">
                <span className="text-gray-500 group-hover:text-sky-400 transition-colors">Project View 2</span>
             </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-sky-500/10 to-emerald-500/10 border border-white/10 p-12 rounded-3xl text-center">
           <h3 className="text-2xl md:text-3xl font-bold mb-4">Interested in a similar project?</h3>
           <p className="text-gray-400 mb-8 max-w-xl mx-auto">Let&apos;s collaborate to bring your vision to life with world-class design and motion graphics.</p>
           <Link
            href="/#contact"
            className="px-8 py-4 bg-sky-500 hover:bg-sky-600 rounded-full font-bold transition-all inline-block"
           >
            Get in Touch
           </Link>
        </div>
      </div>
    </PageLayout>
  );
}

function DetailCard({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) {
  return (
    <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-white/20 transition-all">
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-2 bg-white/5 rounded-lg border border-white/10">
          {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <p className="text-gray-400 leading-relaxed">{content}</p>
    </div>
  );
}
