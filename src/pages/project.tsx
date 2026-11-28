import React, { useState } from "react";
import { PROJECTS, ProjectItem } from "../component/JSON";
import { ProjectCard } from "../component/ProjectCard";
import { ArchitectureModal } from "../component/ArchitectureModal";
import { Sparkles, Layers, ArrowRight } from "lucide-react";

interface ProjectProps {
  scrollTo?: (id: string) => void;
}

export const Project: React.FC<ProjectProps> = ({ scrollTo }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  const categories = ["All", "FinTech", "Banking", "GovTech"];

  const filteredProjects = PROJECTS.filter((p) => {
    if (selectedCategory === "All") return true;
    return p.category === selectedCategory;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#050811] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#00ff88] uppercase tracking-widest">
                04. Case Studies
              </span>
              <div className="h-[1px] w-12 bg-[#00ff88]/30" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] via-[#00e5ff] to-[#3b82f6]">Enterprise Work</span>
            </h2>
            <p className="mt-2 text-slate-400 text-sm max-w-xl font-light">
              Deep dive into production platforms architected for Indian banks, government tax departments, and financial institutions.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.08] w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? "bg-[#00ff88] text-[#050811] font-bold shadow-[0_0_15px_rgba(0,255,136,0.3)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((p, i) => (
            <ProjectCard
              key={p.name}
              project={p}
              index={i}
              onInspect={(project) => setInspectedProject(project)}
            />
          ))}
        </div>

        {/* Architecture Modal */}
        <ArchitectureModal
          project={inspectedProject}
          onClose={() => setInspectedProject(null)}
        />

        {/* Call to action card */}
        {scrollTo && (
          <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-[#0a1020] to-[#070c18] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h3 className="text-lg sm:text-xl font-bold font-heading text-white">
                Interested in high-throughput architectures or custom fintech platforms?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-light mt-1">
                Let's discuss system design, performance bottlenecks, or dynamic workflow engineering.
              </p>
            </div>
            <button
              onClick={() => scrollTo("contact")}
              className="px-6 py-3 rounded-xl bg-white/[0.05] hover:bg-[#00ff88] hover:text-[#050811] text-white border border-white/10 font-mono text-xs font-bold transition-all flex items-center gap-2 shrink-0 group"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Project;
