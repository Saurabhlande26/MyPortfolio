import React, { useEffect, useState } from "react";
import { useInView } from "../component/hooks/useInView";
import { NAV_LINKS } from "../component/JSON";
import Header from "../component/header";
import Home from "./home";
import About from "./about";
import Skills from "./skills";
import Experience from "./experience";
import Project from "./project";
import Contact from "./contact";
import { ResumeModal } from "../component/ResumeModal";
import { ScrollToTop } from "../component/ScrollToTop";
import PortfolioChatbot from "../component/PortfolioChatbot";

export default function Portfolio() {
  const [skillsRef, skillsInView] = useInView(0.1);
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Mouse spotlight coordinates
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // ScrollSpy to sync active nav link
  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map((s) => document.getElementById(s.toLowerCase()));
      const scrollY = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollY) {
          setActiveSection(sec.id.charAt(0).toUpperCase() + sec.id.slice(1));
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-[#050811] text-[#f0f4f8] selection:bg-[#00ff88]/20 selection:text-[#00ff88] overflow-x-hidden">
      {/* Interactive Cursor Spotlight Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden lg:block"
        style={{
          background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(0, 255, 136, 0.05), transparent 80%)`,
        }}
      />

      {/* Background Subtle Grid Mesh */}
      <div className="fixed inset-0 grid-mesh pointer-events-none opacity-40 z-0" />

      {/* Global Navbar */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        scrollTo={scrollTo}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* HERO SECTION */}
        <Home
          scrollTo={scrollTo}
          onOpenResume={() => setResumeOpen(true)}
        />

        {/* ABOUT & ARCHITECTURAL FOCUS SECTION */}
        <About />

        {/* TECHNICAL STACK & COMPETENCIES */}
        <Skills
          skillsRef={skillsRef}
          skillsInView={skillsInView}
        />

        {/* WORK HISTORY & BANKING IMPACT */}
        <Experience />

        {/* FEATURED CASE STUDIES & PROJECTS */}
        <Project scrollTo={scrollTo} />

        {/* CONTACT & CONNECT */}
        <Contact />
      </main>

      {/* Interactive Resume Preview Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      {/* Floating Back-To-Top Button with Scroll Progress */}
      <ScrollToTop />

      {/* Portfolio AI assistant */}
      <PortfolioChatbot />
    </div>
  );
}
