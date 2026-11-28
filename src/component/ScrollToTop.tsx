import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${(totalScroll / windowHeight) * 100}`;

      setScrollProgress(Number(scroll));
      if (totalScroll > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#0a1020]/90 backdrop-blur-md border border-[#00ff88]/30 text-[#00ff88] hover:bg-[#00ff88] hover:text-[#050811] transition-all shadow-[0_0_20px_rgba(0,255,136,0.25)] hover:scale-110 group focus:outline-none"
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
      {/* Tiny circular progress ring */}
      <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 44 44">
        <circle
          cx="22"
          cy="22"
          r="19"
          className="stroke-transparent fill-none"
          strokeWidth="2"
        />
        <circle
          cx="22"
          cy="22"
          r="19"
          className="stroke-[#00ff88]/40 fill-none transition-all duration-150"
          strokeWidth="2"
          strokeDasharray="120"
          strokeDashoffset={120 - (120 * scrollProgress) / 100}
        />
      </svg>
    </button>
  );
};
