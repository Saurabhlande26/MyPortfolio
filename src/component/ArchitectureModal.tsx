import React from "react";
import { X, Layers, CheckCircle2, ShieldCheck, Database, Server, Cpu, ExternalLink } from "lucide-react";
import { ProjectItem } from "./JSON";

interface ArchitectureModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#0a1020] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#e2e8f0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#070c18]">
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: `${project.color}20`, border: `1px solid ${project.color}40`, color: project.color }}
            >
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-heading text-white">{project.name} — Architecture Deep Dive</h2>
              <span className="text-xs font-mono" style={{ color: project.color }}>{project.tag}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6">
          {/* Key Metrics / Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Key Impact Metric</span>
              <p className="text-sm font-semibold text-white">{project.metric}</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
              <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1">Active Client / Ecosystem</span>
              <p className="text-sm font-semibold text-white">{project.client}</p>
            </div>
          </div>

          {/* Overview */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Architectural Intent</h3>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              {project.description}
            </p>
          </div>

          {/* Technical Implementation Breakdown */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#00ff88] mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span>Core Architectural Highlights</span>
            </h3>
            <div className="space-y-2.5">
              {project.architectureDetails.map((detail, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-black/25 border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-[#00ff88] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">{detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technology & Infrastructure Blueprint */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">Technology & Infrastructure Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-mono bg-white/5 border border-white/10 text-slate-200"
                  style={{ borderColor: `${project.color}30` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#070c18] flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">
            Status: <span className="text-[#00ff88] font-medium">{project.status}</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
