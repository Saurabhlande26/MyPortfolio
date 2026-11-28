import React from "react";
import { SkillItem } from "./JSON";

interface SkillBarProps extends SkillItem {
  delay: number;
  inView: boolean;
}

export const SkillBar: React.FC<SkillBarProps> = ({
  name,
  level,
  experience,
  tags,
  description,
  delay,
  inView,
}) => {
  return (
    <div className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.05] hover:border-[#00ff88]/30 transition-all group">
      {/* Top Header */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="font-heading font-bold text-white text-sm group-hover:text-[#00ff88] transition-colors">
            {name}
          </span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-[#00e5ff] border border-white/5">
            {experience}
          </span>
        </div>
        <span className="font-mono text-xs text-[#00ff88] font-semibold">{level}%</span>
      </div>

      {/* Description */}
      <p className="text-xs text-slate-400 mb-3 leading-relaxed font-light">
        {description}
      </p>

      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-slate-800/80 rounded-full overflow-hidden mb-2.5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#00ff88] via-[#00e5ff] to-[#3b82f6] transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(0,255,136,0.5)]"
          style={{
            width: inView ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>

      {/* Sub-tags */}
      <div className="flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span
            key={t}
            className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#03050a] text-slate-400 border border-white/5 group-hover:border-white/10"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillBar;
