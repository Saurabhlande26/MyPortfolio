import React, { useState } from "react";
import { Terminal, Code2, Copy, Check, Play, Sparkles } from "lucide-react";
import { CODE_SNIPPET, TERMINAL_COMMANDS } from "./JSON";

export const TerminalCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"code" | "terminal">("code");
  const [copied, setCopied] = useState(false);
  const [terminalHistory, setTerminalHistory] = useState<Array<{ cmd: string; response: string }>>([
    { cmd: "whoami", response: "Saurabh Lande — Senior Full Stack Developer & Fintech Architect" },
    { cmd: "cat /etc/status", response: "● ALL SYSTEMS OPERATIONAL (SBI, PNB, BOI, BOB, CSB) - 99.9% UPTIME" },
  ]);
  const [inputCmd, setInputCmd] = useState("");

  const handleCopyCode = () => {
    navigator.clipboard.writeText(CODE_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunCommand = (cmdText: string) => {
    const cleanCmd = cmdText.trim().toLowerCase();
    const match = TERMINAL_COMMANDS.find((c) => c.cmd.toLowerCase() === cleanCmd);
    let resp = "";
    if (cleanCmd === "clear") {
      setTerminalHistory([]);
      setInputCmd("");
      return;
    } else if (match) {
      resp = match.response;
    } else if (cleanCmd === "help") {
      resp = "Available commands: " + TERMINAL_COMMANDS.map((c) => c.cmd).join(", ") + ", clear";
    } else {
      resp = `command not found: "${cmdText}". Try: help or click buttons below.`;
    }

    setTerminalHistory((prev) => [...prev, { cmd: cmdText, response: resp }]);
    setInputCmd("");
  };

  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-white/10 bg-[#070c18]/90 backdrop-blur-xl shadow-2xl font-mono text-xs">
      {/* Top Header / Mac Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0a1020] border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56]/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e]/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f]/80 inline-block" />
          </div>
          <span className="ml-3 text-[11px] text-slate-400 font-mono tracking-wider">
            {activeTab === "code" ? "saurabh.config.ts" : "saurabh@server:~ (zsh)"}
          </span>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-2">
          <div className="flex p-0.5 rounded-lg bg-white/5 border border-white/5">
            <button
              onClick={() => setActiveTab("code")}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] transition-all ${
                activeTab === "code"
                  ? "bg-[#00ff88]/15 text-[#00ff88] font-semibold border border-[#00ff88]/30 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Code2 className="w-3 h-3" />
              <span>Config</span>
            </button>
            <button
              onClick={() => setActiveTab("terminal")}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] transition-all ${
                activeTab === "terminal"
                  ? "bg-[#00e5ff]/15 text-[#00e5ff] font-semibold border border-[#00e5ff]/30 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Terminal className="w-3 h-3" />
              <span>Live Terminal</span>
            </button>
          </div>

          {activeTab === "code" && (
            <button
              onClick={handleCopyCode}
              className="p-1.5 text-slate-400 hover:text-[#00ff88] rounded hover:bg-white/5 transition-colors"
              title="Copy snippet"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#00ff88]" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Body Content */}
      <div className="p-4 md:p-5 h-[340px] overflow-y-auto">
        {activeTab === "code" ? (
          <div className="space-y-1.5 leading-relaxed text-slate-300 font-mono text-[11px] md:text-xs">
            <p><span className="text-purple-400">export const</span> <span className="text-amber-300">engineer</span> = &#123;</p>
            <p className="pl-4"><span className="text-blue-400">name</span>: <span className="text-emerald-400">"Saurabh Lande"</span>,</p>
            <p className="pl-4"><span className="text-blue-400">title</span>: <span className="text-emerald-400">"Senior Full Stack Engineer"</span>,</p>
            <p className="pl-4"><span className="text-blue-400">specialization</span>: <span className="text-emerald-400">"FinTech & Banking Infrastructure"</span>,</p>
            <p className="pl-4">
              <span className="text-blue-400">trustedBy</span>: [
              <span className="text-emerald-400">"SBI"</span>,{" "}
              <span className="text-emerald-400">"PNB"</span>,{" "}
              <span className="text-emerald-400">"BOI"</span>,{" "}
              <span className="text-emerald-400">"Bank of Baroda"</span>,{" "}
              <span className="text-emerald-400">"CSB"</span>],
            </p>
            <p className="pl-4"><span className="text-blue-400">coreStack</span>: &#123;</p>
            <p className="pl-8"><span className="text-cyan-400">frontend</span>: [<span className="text-emerald-400">"React.js"</span>, <span className="text-emerald-400">"TypeScript"</span>, <span className="text-emerald-400">"Redux Toolkit"</span>],</p>
            <p className="pl-8"><span className="text-cyan-400">backend</span>: [<span className="text-emerald-400">"Node.js"</span>, <span className="text-emerald-400">"Express"</span>, <span className="text-emerald-400">"AES-256"</span>, <span className="text-emerald-400">"JWT"</span>],</p>
            <p className="pl-8"><span className="text-cyan-400">database</span>: [<span className="text-emerald-400">"Oracle PL/SQL"</span>, <span className="text-emerald-400">"MongoDB"</span>, <span className="text-emerald-400">"Redis"</span>],</p>
            <p className="pl-8"><span className="text-cyan-400">devops</span>: [<span className="text-emerald-400">"Linux RHEL"</span>, <span className="text-emerald-400">"Nginx"</span>, <span className="text-emerald-400">"PM2"</span>, <span className="text-emerald-400">"AWS S3"</span>],</p>
            <p className="pl-4">&#125;,</p>
            <p className="pl-4"><span className="text-blue-400">experience</span>: <span className="text-amber-400">"3+ Years Production"</span>,</p>
            <p className="pl-4"><span className="text-blue-400">status</span>: <span className="text-emerald-400 font-semibold">"Available for High-Impact Roles"</span>,</p>
            <p className="pl-4"><span className="text-blue-400">location</span>: <span className="text-slate-400">"Nagpur, India / Remote"</span></p>
            <p>&#125;;</p>
          </div>
        ) : (
          <div className="flex flex-col h-full justify-between">
            <div className="space-y-3">
              <p className="text-slate-400 text-[11px]">
                Type a command or click quick action chips below to inspect server status:
              </p>

              {terminalHistory.map((item, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="text-[#00ff88]">➜</span>
                    <span className="text-[#00e5ff]">saurabh@server</span>
                    <span className="text-slate-400">$</span>
                    <span className="text-white font-medium">{item.cmd}</span>
                  </div>
                  <div className="text-slate-300 pl-4 py-1 border-l border-[#00ff88]/30 bg-black/20 rounded-r text-[11px] leading-relaxed">
                    {item.response}
                  </div>
                </div>
              ))}
            </div>

            {/* Input & Quick Chips */}
            <div className="mt-4 pt-3 border-t border-white/10 space-y-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (inputCmd.trim()) handleRunCommand(inputCmd);
                }}
                className="flex items-center gap-2"
              >
                <span className="text-[#00ff88]">➜</span>
                <input
                  type="text"
                  value={inputCmd}
                  onChange={(e) => setInputCmd(e.target.value)}
                  placeholder="type command: whoami, cat /etc/status, npm run skills, clear..."
                  className="w-full bg-transparent border-none outline-none text-white text-xs placeholder:text-slate-600 font-mono"
                />
              </form>

              {/* Quick command pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#00ff88]" /> Click to run:
                </span>
                {TERMINAL_COMMANDS.map((c) => (
                  <button
                    key={c.cmd}
                    type="button"
                    onClick={() => handleRunCommand(c.cmd)}
                    className="px-2 py-0.5 rounded text-[10px] bg-white/5 hover:bg-[#00ff88]/20 hover:text-[#00ff88] text-slate-300 border border-white/10 transition-colors"
                  >
                    {c.cmd}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleRunCommand("clear")}
                  className="px-2 py-0.5 rounded text-[10px] bg-white/5 hover:bg-red-500/20 hover:text-red-300 text-slate-400 border border-white/10 transition-colors"
                >
                  clear
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
