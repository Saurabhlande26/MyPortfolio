import React from "react";
import { FileText, Send, Menu, X, Sparkles } from "lucide-react";
import { NAV_LINKS } from "./JSON";

interface HeaderProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  scrollTo: (id: string) => void;
  onOpenResume: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  menuOpen,
  setMenuOpen,
  scrollTo,
  onOpenResume,
}) => {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#050811]/85 backdrop-blur-xl border-b border-white/[0.08] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2 group text-left focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00ff88]/20 to-[#00e5ff]/20 border border-[#00ff88]/40 flex items-center justify-center font-mono font-bold text-sm text-[#00ff88] group-hover:border-[#00ff88] group-hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,255,136,0.2)]">
              SL
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-white text-base tracking-tight group-hover:text-[#00ff88] transition-colors">
                Saurabh Lande
              </span>
              <span className="font-mono text-[10px] text-slate-400 tracking-wider">
                Full Stack & Fintech
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeSection.toLowerCase() === link.toLowerCase();
              return (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className={`relative px-3 py-1.5 rounded-lg font-mono text-xs tracking-wider transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? "text-[#00ff88] bg-white/[0.04] font-medium"
                      : "text-slate-400 hover:text-white hover:bg-white/[0.02]"
                  }`}
                >
                  <span className="text-[10px] text-slate-600">0{idx}.</span>
                  <span>{link}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#00ff88] rounded-full shadow-[0_0_8px_#00ff88]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-[#00e5ff]" />
              <span>Resume</span>
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#00ff88] text-[#050811] hover:bg-[#00ff88]/90 transition-all shadow-[0_0_15px_rgba(0,255,136,0.3)] hover:shadow-[0_0_25px_rgba(0,255,136,0.5)] hover:-translate-y-0.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Let's Talk</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 border border-white/5 transition-colors"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5 text-[#00ff88]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 top-16 z-30 bg-[#050811]/95 backdrop-blur-2xl border-b border-white/10 md:hidden flex flex-col p-6 animate-fade-in">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link, idx) => (
              <button
                key={link}
                onClick={() => {
                  scrollTo(link);
                  setMenuOpen(false);
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 text-left transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#00ff88]">0{idx}.</span>
                  <span className="font-heading font-semibold text-base text-white">{link}</span>
                </div>
                <span className="text-slate-500 font-mono text-xs">→</span>
              </button>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-3 rounded-xl flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white font-mono text-xs"
            >
              <FileText className="w-4 h-4 text-[#00e5ff]" />
              <span>View Full Resume</span>
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
                scrollTo("contact");
              }}
              className="w-full py-3 rounded-xl flex items-center justify-center gap-2 bg-[#00ff88] text-[#050811] font-mono text-xs font-bold shadow-[0_0_20px_rgba(0,255,136,0.3)]"
            >
              <Send className="w-4 h-4" />
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
