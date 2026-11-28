import React from "react";
import { ShieldCheck, Zap, Database, Server, CheckCircle2, Award, Terminal, Code2, Lock } from "lucide-react";
import { PERSONAL_INFO } from "../component/JSON";
import heroImg from "../assets/hero.png";

export const About: React.FC = () => {
  const pillars = [
    {
      icon: Zap,
      title: "Declarative Dynamic Form Engines",
      color: "#00ff88",
      description: "Engineered database-driven UI rendering engines where forms, validations, and verification stages dynamically adapt without requiring frontend redeployments.",
    },
    {
      icon: Lock,
      title: "Zero-Trust & Cryptographic Security",
      color: "#00e5ff",
      description: "Implemented AES-256 encryption at rest, secure payload transit, JWT token rotation, and Active Directory / LDAP hybrid single sign-on for banking networks.",
    },
    {
      icon: Database,
      title: "High-Throughput Financial Data",
      color: "#f59e0b",
      description: "Tuned complex Oracle PL/SQL stored procedures, views, and MongoDB document stores capable of processing payroll and tax reports at state scale.",
    },
    {
      icon: Server,
      title: "Resilient Linux Infrastructure",
      color: "#8b5cf6",
      description: "Architected production deployments on Linux (RHEL/Ubuntu) using Nginx reverse proxy, PM2 cluster management, and S3/MinIO encrypted file storage.",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#060b17]/60 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs text-[#00ff88] uppercase tracking-widest">
              01. Engineering Focus
            </span>
            <div className="h-[1px] w-12 bg-[#00ff88]/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight">
            Architecting for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#00e5ff]">Scale & Zero-Downtime</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl font-light">
            I build software where data fidelity, real-time compliance, and high concurrency are mandatory.
          </p>
        </div>

        {/* Content Layout: Bio + Avatar + Engineering Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Avatar Card & Persona */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group">
              {/* Outer cyber glow aura */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#00ff88] to-[#00e5ff] opacity-30 group-hover:opacity-75 blur-xl transition-all duration-500" />
              
              {/* Card Container */}
              <div className="relative p-3 rounded-2xl bg-[#0a1020] border border-white/10 shadow-2xl">
                <div className="relative w-64 h-72 sm:w-72 sm:h-80 rounded-xl overflow-hidden bg-[#050811] flex items-center justify-center">
                  <img
                    src={heroImg}
                    alt="Saurabh Lande"
                    className="w-full h-full object-cover object-top filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1020] via-transparent to-transparent opacity-80" />
                  
                  {/* Floating status badge on avatar */}
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-lg bg-[#070c18]/90 backdrop-blur-md border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold font-heading text-white">Saurabh Lande</p>
                      <p className="text-[10px] font-mono text-[#00ff88]">Full Stack Developer</p>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/30">
                      3+ Yrs Exp
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick credentials below avatar */}
            <div className="mt-6 flex flex-wrap justify-center gap-2 max-w-xs text-center">
              <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.03] border border-white/10 text-slate-300">
                ⚡ Fintech Systems
              </span>
              <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.03] border border-white/10 text-slate-300">
                🛡️ AES-256 Security
              </span>
              <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/[0.03] border border-white/10 text-slate-300">
                🏛️ Multi-Bank KYC
              </span>
            </div>
          </div>

          {/* Right: Pillars & Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed font-light">
              <p>
                My engineering background centers on designing and deploying robust web architectures for some of India's largest financial entities, including <strong className="text-white font-medium">State Bank of India (SBI)</strong>, <strong className="text-white font-medium">Punjab National Bank (PNB)</strong>, and <strong className="text-white font-medium">Bank of Baroda (BOB)</strong>.
              </p>
              <p>
                In high-stakes banking and government software, technical decisions directly impact millions of verification attempts and financial filings. I prioritize <span className="text-[#00ff88] font-medium">declarative design patterns</span>, clean type safety, and defensive security measures to guarantee that systems are both effortlessly extensible and impervious to data corruption.
              </p>
            </div>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/20 transition-all group"
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                      style={{
                        background: `${pillar.color}15`,
                        border: `1px solid ${pillar.color}35`,
                        color: pillar.color,
                      }}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold font-heading text-white mb-1.5 group-hover:text-[#00ff88] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
