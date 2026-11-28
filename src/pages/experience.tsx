import React from "react";
import { Briefcase, Calendar, MapPin, Building2, CheckCircle2, GraduationCap, Award, ExternalLink, ShieldCheck } from "lucide-react";
import { WORK_EXPERIENCE, EDUCATION_AND_CERTS, BANKING_CLIENTS } from "../component/JSON";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#060b17]/70 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-xs text-[#00ff88] uppercase tracking-widest">
              03. Career Timeline
            </span>
            <div className="h-[1px] w-12 bg-[#00ff88]/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight">
            Work History & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#00e5ff]">Impact</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-2xl font-light">
            Proven track record designing scalable architectures and managing zero-downtime production deployments for high-volume banking institutions.
          </p>
        </div>

        {/* 2-Column Layout: Left Sticky Profile/Education, Right Detailed Accomplishments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Current Role & Education Cards */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            {/* Azlogics Current Role Card */}
            <div className="p-6 rounded-2xl bg-[#0a1020] border border-[#00ff88]/30 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00ff88]/10 blur-2xl pointer-events-none rounded-full" />
              
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00ff88]/20 text-[#00ff88] border border-[#00ff88]/40">
                  CURRENT POSITION
                </span>
                <span className="text-xs font-mono text-slate-400">Sep 2022 – Present</span>
              </div>

              <h3 className="text-2xl font-extrabold font-heading text-white tracking-tight">
                Full Stack Developer
              </h3>

              <div className="mt-1 flex items-center gap-2 text-xs font-mono text-[#00e5ff]">
                <Building2 className="w-3.5 h-3.5" />
                <span>Azlogics Pvt. Ltd</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">Nagpur, India</span>
              </div>

              <p className="mt-4 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Directing architecture and full-stack development for enterprise multi-bank KYC portals, dynamic workflow engines, and tax reporting systems.
              </p>

              {/* Technologies chip cloud */}
              <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                {["React.js", "Node.js", "Express.js", "Oracle PL/SQL", "AWS S3", "Nginx", "PM2"].map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-slate-300 border border-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Education & Certification Cards */}
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/10 transition-colors">
                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-2">
                  <GraduationCap className="w-3.5 h-3.5 text-[#00e5ff]" />
                  <span>EDUCATION</span>
                </div>
                <h4 className="text-sm font-bold text-white">Bachelor of Commerce (B.Com)</h4>
                <p className="text-xs text-slate-400 mt-0.5">CMS College, Nagpur · RTMNU</p>
                <div className="mt-2 text-[11px] font-mono text-slate-500">2019 – 2022</div>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-white/10 transition-colors">
                <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 mb-2">
                  <Award className="w-3.5 h-3.5 text-[#00ff88]" />
                  <span>CERTIFICATION</span>
                </div>
                <h4 className="text-sm font-bold text-white">Full Stack Web Development</h4>
                <p className="text-xs text-slate-400 mt-0.5">Comprehensive React, Node.js & Database Engineering</p>
                <div className="mt-2 text-[11px] font-mono text-slate-500">Certified 2022</div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Architectural Accomplishments Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-mono text-xs text-[#00ff88] uppercase tracking-wider">
                // Key Technical Accomplishments
              </h3>
              <span className="text-[11px] font-mono text-slate-400">Azlogics · 2022–Present</span>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "Dynamic Form & Journey Engine",
                  badge: "Frontend & Architecture",
                  desc: "Architected a data-driven React form engine capable of dynamically configuring form inputs, regex validations, step orders, and file upload requirements directly from database schemas. Reduced the time required to onboard new banking entities from weeks to hours without code changes.",
                  tech: ["React.js", "Redux Toolkit", "Dynamic Schemas", "TypeScript"],
                },
                {
                  title: "Banking Security & Cryptography",
                  badge: "Security & APIs",
                  desc: "Engineered RESTful micro-endpoints in Node.js and Express with AES-256 symmetric encryption for customer PII documents. Implemented strict JWT token rotation, bcrypt hashing, and Role-Based Access Control (RBAC) across administrative and operator levels.",
                  tech: ["Node.js", "Express", "AES-256", "JWT", "RBAC"],
                },
                {
                  title: "Enterprise SSO (Active Directory & LDAP)",
                  badge: "Authentication",
                  desc: "Integrated corporate Active Directory and LDAP authentication schemes into banking platforms, allowing intranet banking officials to securely authenticate via corporate SSO with automated session expiration and audit logging.",
                  tech: ["LDAP", "Active Directory", "Hybrid Login", "SSO"],
                },
                {
                  title: "High-Volume Production Deployments & DevOps",
                  badge: "DevOps & Infrastructure",
                  desc: "Orchestrated and maintained production server environments on Linux (RHEL/Ubuntu) and Windows servers. Configured Nginx reverse proxy, SSL/TLS certificate automation, load balancing, and PM2 cluster management to ensure high uptime across multi-bank operations.",
                  tech: ["Linux RHEL", "Nginx", "PM2 Cluster", "AWS S3", "MinIO"],
                },
                {
                  title: "Core Banking Support for Tier-1 Financial Institutions",
                  badge: "Client Operations",
                  desc: "Provided production maintenance, patch deployments, and performance optimization for State Bank of India, Punjab National Bank, Bank of India, Bank of Baroda, and CSB Bank — safeguarding continuous operation during peak traffic hours.",
                  tech: ["SBI", "PNB", "Bank of Baroda", "BOI", "CSB"],
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#0a1020]/60 border border-white/5 hover:border-white/15 transition-all group"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-sm sm:text-base font-bold font-heading text-white group-hover:text-[#00ff88] transition-colors">
                      {item.title}
                    </h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#00e5ff] border border-white/5">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed mb-3">
                    {item.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-slate-400 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
