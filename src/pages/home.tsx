import React, { useEffect, useState } from "react";
import { ArrowRight, FileText, Send, Sparkles, Shield, Server, Terminal as TermIcon, MapPin, CheckCircle2 } from "lucide-react";
import { STATS, BANKING_CLIENTS, PERSONAL_INFO } from "../component/JSON";
import { TerminalCard } from "../component/TerminalCard";

interface HomeProps {
  scrollTo: (id: string) => void;
  onOpenResume: () => void;
}

export const Home: React.FC<HomeProps> = ({ scrollTo, onOpenResume }) => {
  const roles = [
    "Full Stack Engineer",
    "FinTech & Banking Architect",
    "Node.js & React Specialist",
    "Enterprise Security & Dynamic Form Builder",
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let speed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedRole(current.slice(0, displayedRole.length + 1));
        if (displayedRole.length + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayedRole(current.slice(0, displayedRole.length - 1));
        if (displayedRole.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 overflow-hidden flex flex-col justify-center">
      {/* Background ambient radial glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#00ff88]/10 via-[#00e5ff]/10 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-emerald-500/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Intro & Headline */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff88] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00ff88]"></span>
              </span>
              <span className="font-mono text-xs text-[#00ff88] font-medium tracking-wide">
                AVAILABLE FOR OPPORTUNITIES
              </span>
              <span className="text-slate-500">•</span>
              <span className="font-mono text-xs text-slate-400 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#00e5ff]" /> Nagpur, India / Remote
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-heading text-white tracking-tight leading-[1.08]">
                Saurabh <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] via-[#00e5ff] to-[#3b82f6]">Lande</span>
              </h1>
              <div className="h-8 sm:h-10 flex items-center">
                <span className="font-mono text-base sm:text-xl lg:text-2xl text-[#00e5ff] font-light">
                  <span className="text-slate-600 font-normal mr-2">&gt;</span>
                  {displayedRole}
                  <span className="text-[#00ff88] animate-pulse font-bold ml-1">_</span>
                </span>
              </div>
            </div>

            {/* Pitch / Bio */}
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed max-w-2xl">
              Full Stack Developer with <strong className="text-white font-semibold">3+ years of production experience</strong> engineering mission-critical fintech software. Specialized in <span className="text-[#00ff88]">declarative dynamic form engines</span>, <span className="text-[#00e5ff]">AES-256 encryption</span>, enterprise SSO, and bulletproof deployments for <strong className="text-white font-semibold">State Bank of India, Punjab National Bank, Bank of Baroda</strong>, and government institutions.
            </p>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => scrollTo("projects")}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#00ff88] to-[#00e5ff] text-[#050811] font-heading font-bold text-sm flex items-center gap-2 shadow-[0_0_20px_rgba(0,255,136,0.3)] hover:shadow-[0_0_30px_rgba(0,255,136,0.5)] transition-all hover:-translate-y-0.5"
              >
                <span>Explore Featured Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenResume}
                className="px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-white font-mono text-xs flex items-center gap-2 border border-white/10 hover:border-white/20 transition-all hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-[#00e5ff]" />
                <span>Resume / CV</span>
              </button>

              <button
                onClick={() => scrollTo("contact")}
                className="px-5 py-3 rounded-xl bg-transparent hover:bg-white/[0.03] text-slate-300 hover:text-white font-mono text-xs flex items-center gap-2 border border-slate-800 hover:border-slate-700 transition-all"
              >
                <Send className="w-3.5 h-3.5 text-[#00ff88]" />
                <span>Get in Touch</span>
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00ff88]" />
                <span>Production Proven</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#00e5ff]" />
                <span>Fintech & Banking Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-[#3b82f6]" />
                <span>Linux & Nginx Admin</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Code & Terminal Card */}
          <div className="lg:col-span-5 w-full">
            <TerminalCard />
          </div>
        </div>

        {/* Verified Stats Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md hover:border-[#00ff88]/30 transition-all group"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-heading text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#00e5ff] mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-bold font-sans text-white mb-0.5">
                {stat.label}
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Banking Partner Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-[#070c18]/80 border border-white/5 backdrop-blur-md">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Shield className="w-4 h-4 text-[#00ff88]" />
              <span className="uppercase tracking-wider">Enterprise Banking Clients Serviced:</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {BANKING_CLIENTS.map((bank) => (
                <div
                  key={bank.code}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-300 hover:text-white hover:border-[#00ff88]/40 transition-colors flex items-center gap-1.5"
                  title={bank.badge}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
                  <span className="font-semibold text-white">{bank.code}</span>
                  <span className="hidden sm:inline text-slate-400 text-[10px]">({bank.name})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
