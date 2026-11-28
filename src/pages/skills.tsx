import React, { useState } from "react";
import { SKILL_CATEGORIES, TOOLS_BADGES } from "../component/JSON";
import { SkillBar } from "../component/SkillBar";
import { Layers, Terminal, Sparkles, Code2, Server, Database, Cloud } from "lucide-react";

interface SkillsProps {
  skillsRef: React.RefObject<HTMLDivElement | null>;
  skillsInView: boolean;
}

export const Skills: React.FC<SkillsProps> = ({ skillsRef, skillsInView }) => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Frontend", "Backend", "Database", "DevOps"];

  const filteredCategories = Object.entries(SKILL_CATEGORIES).filter(([cat]) => {
    if (activeCategory === "All") return true;
    return cat === activeCategory;
  });

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#050811] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#00ff88] uppercase tracking-widest">
                02. Technical Stack
              </span>
              <div className="h-[1px] w-12 bg-[#00ff88]/30" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight">
              Tools & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] via-[#00e5ff] to-[#3b82f6]">Core Competencies</span>
            </h2>
            <p className="mt-2 text-slate-400 text-sm max-w-xl font-light">
              Technologies hardened across enterprise banking rollouts, government scale services, and mission-critical production environments.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.08] w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? "bg-[#00ff88] text-[#050811] font-bold shadow-[0_0_15px_rgba(0,255,136,0.3)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Tool Badges Ribbon */}
        <div className="mb-14 p-5 rounded-2xl bg-[#0a1020]/60 border border-white/5 backdrop-blur-md">
          <div className="flex items-center gap-2 mb-3 text-xs font-mono text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-[#00e5ff]" />
            <span className="uppercase tracking-wider">Fast-Lookup Technology Matrix:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {TOOLS_BADGES.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.02] hover:bg-[#00ff88]/10 text-slate-300 hover:text-[#00ff88] border border-white/[0.06] hover:border-[#00ff88]/40 transition-all cursor-default"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Detailed Skills Display */}
        <div ref={skillsRef} className="space-y-12">
          {filteredCategories.map(([category, skills]) => (
            <div key={category} className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00ff88]">
                  // {category} Engineering
                </span>
                <div className="flex-1 h-[1px] bg-white/10" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                {skills.map((skill, idx) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    delay={idx * 80}
                    inView={skillsInView}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
