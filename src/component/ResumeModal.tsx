import React from "react";
import { X, Download, Printer, Briefcase, GraduationCap, Award, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { PERSONAL_INFO, WORK_EXPERIENCE, EDUCATION_AND_CERTS, SKILL_CATEGORIES } from "./JSON";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0a1020] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-[#e2e8f0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#070c18]">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#00ff88] animate-pulse" />
            <h2 className="text-lg font-bold font-heading text-white">Saurabh Lande — Resume Preview</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5 text-[#00ff88]" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-sm font-sans">
          {/* Top Profile Summary */}
          <div className="border-b border-white/10 pb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-white tracking-tight">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-[#00ff88] font-mono text-sm mt-1">{PERSONAL_INFO.role} · 3+ Years Experience</p>
              </div>
              <div className="flex flex-col gap-1 text-xs text-slate-300 font-mono">
                <span className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#00e5ff]" /> {PERSONAL_INFO.email}
                </span>
                <span className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#00e5ff]" /> {PERSONAL_INFO.phone}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#00e5ff]" /> {PERSONAL_INFO.location}
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs md:text-sm text-slate-300 leading-relaxed font-light">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          {/* Work Experience */}
          <div className="border-b border-white/10 pb-6">
            <div className="flex items-center gap-2 mb-4 text-[#00ff88] font-mono text-xs tracking-wider uppercase">
              <Briefcase className="w-4 h-4" />
              <span>Professional Experience</span>
            </div>

            {WORK_EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <div>
                    <h3 className="font-bold text-white text-base">{exp.role}</h3>
                    <p className="text-[#00e5ff] text-xs font-mono">{exp.company} · {exp.location}</p>
                  </div>
                  <span className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded border border-white/5 mt-1 sm:mt-0 w-fit">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{exp.description}</p>
                <ul className="space-y-2 mt-2">
                  {exp.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-[#00ff88] mt-0.5">▹</span>
                      <div>
                        <strong className="text-slate-100">{ach.title}: </strong>
                        <span className="text-slate-300">{ach.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Core Technical Proficiencies */}
          <div className="border-b border-white/10 pb-6">
            <div className="flex items-center gap-2 mb-3 text-[#00ff88] font-mono text-xs tracking-wider uppercase">
              <Award className="w-4 h-4" />
              <span>Technical Skills</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#050811] p-3 rounded-lg border border-white/5">
                <span className="text-[#00e5ff] font-mono font-medium block mb-1">Frontend Engineering</span>
                <span className="text-slate-300">React.js, React Native, TypeScript, JavaScript (ES6+), Redux Toolkit, Tailwind CSS, HTML5/CSS3</span>
              </div>
              <div className="bg-[#050811] p-3 rounded-lg border border-white/5">
                <span className="text-[#00e5ff] font-mono font-medium block mb-1">Backend & Security</span>
                <span className="text-slate-300">Node.js, Express.js, REST APIs, JWT, AES-256 Encryption, RBAC, Active Directory / LDAP SSO</span>
              </div>
              <div className="bg-[#050811] p-3 rounded-lg border border-white/5">
                <span className="text-[#00e5ff] font-mono font-medium block mb-1">Database & Caching</span>
                <span className="text-slate-300">Oracle PL/SQL, MongoDB, Redis Caching, Stored Procedures, Views & Performance Tuning</span>
              </div>
              <div className="bg-[#050811] p-3 rounded-lg border border-white/5">
                <span className="text-[#00e5ff] font-mono font-medium block mb-1">DevOps & Cloud Infrastructure</span>
                <span className="text-slate-300">Linux (RHEL/Ubuntu), Nginx Reverse Proxy, PM2 Process Management, AWS S3, MinIO, Docker, Git</span>
              </div>
            </div>
          </div>

          {/* Education & Certifications */}
          <div>
            <div className="flex items-center gap-2 mb-3 text-[#00ff88] font-mono text-xs tracking-wider uppercase">
              <GraduationCap className="w-4 h-4" />
              <span>Education & Certifications</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {EDUCATION_AND_CERTS.map((item, idx) => (
                <div key={idx} className="bg-[#050811] p-3 rounded-lg border border-white/5">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    <span className="text-slate-400 font-mono text-[11px]">{item.year}</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5">{item.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#070c18] flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-400 font-mono">
            Direct Contact: <a href="mailto:saurabhlande26@gmail.com" className="text-[#00ff88] hover:underline">saurabhlande26@gmail.com</a>
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 text-xs font-mono font-semibold rounded-lg bg-[#00ff88] text-[#050811] hover:bg-[#00ff88]/90 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download / Save PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
