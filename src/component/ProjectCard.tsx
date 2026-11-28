import React, { useState } from "react";
import { Layers, ArrowUpRight, CheckCircle2, ShieldCheck, Database, Server, Cpu } from "lucide-react";
import { ProjectItem } from "./JSON";
import { useInView } from "./hooks/useInView";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onInspect }) => {
  const [ref, inView] = useInView(0.1);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#0a1020]/70 backdrop-blur-xl border transition-all duration-300 group"
      style={{
        borderColor: isHovered ? project.color : "rgba(255, 255, 255, 0.08)",
        boxShadow: isHovered ? `0 12px 35px -10px ${project.color}30` : "none",
        transform: inView ? "translateY(0)" : "translateY(30px)",
        opacity: inView ? 1 : 0,
        transition: `all 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index * 100}ms`,
      }}
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span
              className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border"
              style={{
                color: project.color,
                borderColor: `${project.color}40`,
                background: `${project.color}15`,
              }}
            >
              {project.category}
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              {project.status}
            </span>
          </div>

          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
            style={{
              background: `${project.color}15`,
              border: `1px solid ${project.color}30`,
              color: project.color,
            }}
          >
            <Layers className="w-4 h-4" />
          </div>
        </div>

        {/* Project Name & Tag */}
        <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-white group-hover:text-white transition-colors tracking-tight">
          {project.name}
        </h3>
        <p className="text-xs font-mono mb-3" style={{ color: project.color }}>
          {project.tag}
        </p>

        {/* Impact Metric Ribbon */}
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 mb-4">
          <span className="text-[11px] font-mono text-slate-400 block">Validated Impact</span>
          <span className="text-xs font-semibold text-slate-200">{project.metric}</span>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light mb-5">
          {project.description}
        </p>

        {/* Highlights List */}
        <div className="space-y-2 mb-6">
          {project.highlights.map((h, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
              <span className="text-sm leading-none mt-0.5" style={{ color: project.color }}>
                ▹
              </span>
              <span className="leading-relaxed">{h}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Card Footer: Tech Stack & Architecture CTA */}
      <div className="pt-4 border-t border-white/[0.06] space-y-4">
        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#03050a] text-slate-300 border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={() => onInspect(project)}
          className="w-full py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs font-mono font-medium transition-all duration-200"
          style={{
            background: `${project.color}15`,
            color: project.color,
            border: `1px solid ${project.color}35`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = project.color;
            e.currentTarget.style.color = "#050811";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = `${project.color}15`;
            e.currentTarget.style.color = project.color;
          }}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>Explore System Architecture</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
