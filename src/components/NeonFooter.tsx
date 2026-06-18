import { useState, useEffect } from "react";
import { Mail, Github, Compass, Copyright, Check, Copy } from "lucide-react";

export default function NeonFooter() {
  const [copied, setCopied] = useState(false);
  const email = "turandot518@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer 
      id="contact-section"
      className="relative w-full py-16 px-4 md:px-8 bg-black border-t-2 border-acid-green overflow-hidden acid-grid"
    >
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-12">
        
        {/* Gritty Typography Banner */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b-2 border-acid-green pb-12 gap-8">
          <div>
            <span className="font-mono text-xs text-acid-green tracking-widest block font-bold uppercase mb-2">
              [COMMERCIAL_AND_ACADEMIC_COLLABORATION] // 先锋跨界共创
            </span>
            <h3 className="font-display text-4xl md:text-5xl font-black uppercase text-white tracking-tighter -skew-x-12">
              DISRUPT THE PARADIGM
            </h3>
            <p className="font-mono text-xs text-slate-300 uppercase mt-1 font-bold">
              Let's craft the anomalous ecosystem of digital materialities.
            </p>
          </div>

          {/* Quick Copyable Email Terminal with solid border */}
          <div className="bg-[#121212] border-2 border-acid-green p-5 rounded-none flex flex-col md:flex-row items-start md:items-center gap-4 w-full lg:w-auto font-mono text-xs shadow-none">
            <div>
              <p className="text-acid-green text-[10px] uppercase font-black">EMAIL_TRANSCEIVER</p>
              <p className="text-white font-black">{email}</p>
            </div>
            
            <button
              onClick={handleCopyEmail}
              className={`w-full md:w-auto px-5 py-2.5 flex items-center justify-center gap-2 border-2 uppercase tracking-wider transition-colors ${
                copied 
                  ? "bg-acid-green text-black border-black font-extrabold" 
                  : "bg-black text-slate-300 border-slate-700 hover:border-acid-green hover:text-white"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  COPIED // 复制成功
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  COPY_ADDR // 复制邮箱
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dynamic lower grid details */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 font-mono text-xs text-slate-300">
          
          <div className="space-y-4">
            <span className="text-acid-green font-extrabold uppercase tracking-wide block">
              [THEORY_STACKS]
            </span>
            <ul className="space-y-1.5 text-slate-300">
              <li>↳ Post-humanism (后人类主义)</li>
              <li>↳ Actor-Network Theory (行动者网络理论)</li>
              <li>↳ Speculative Realism (思辨实在论)</li>
              <li>↳ Machine Animism (机器万物有灵)</li>
            </ul>
          </div>

          <div className="space-y-4">
            <span className="text-acid-green font-extrabold uppercase tracking-wide block">
              [HARDWARE_ECO]
            </span>
            <ul className="space-y-1.5 text-slate-300">
              <li>↳ EEG Scanning Transceivers</li>
              <li>↳ Biosensing Electrode arrays</li>
              <li>↳ Arduino / Teensy compute</li>
              <li>↳ Laser & Spatial projection</li>
            </ul>
          </div>

          <div className="space-y-4">
            <span className="text-acid-green font-extrabold uppercase tracking-wide block">
              [ONLINE_TRACE]
            </span>
            <div className="flex flex-col gap-3">
              <a 
                href={`mailto:${email}`}
                className="flex items-center gap-2 hover:text-white transition-colors text-slate-200 font-semibold"
              >
                <Mail className="w-4 h-4 text-acid-green" />
                Gmail : {email}
              </a>
              <a 
                href="https://github.com/turandot518" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-2 hover:text-white transition-colors text-slate-200 font-semibold"
              >
                <Github className="w-4 h-4 text-acid-green" />
                GitHub : /turandot518
              </a>
            </div>
          </div>

          {/* Slogan */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-acid-green font-extrabold uppercase tracking-wide block mb-2">
                [COGNITIVE_GRID]
              </span>
              <p className="text-[10px] text-slate-400 leading-relaxed uppercase font-semibold">
                Every code mutation holds biological material decay. Reconstructing interfaces since the silicon age.
              </p>
            </div>
          </div>

        </div>

        {/* Copyright and system parameters */}
        <div className="border-t-2 border-acid-green pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-400 font-semibold">
          <div className="flex items-center gap-1">
            <Copyright className="w-3.5 h-3.5" />
            <span>2026 TURANDOT // 涂兰朵 PORTFOLIO. ALL CODES SPECS MUTABLE.</span>
          </div>
          <div className="flex justify-center items-center gap-4">
            <span className="text-glow-green text-acid-green font-black">● SYSTEM ONLINE</span>
            <span>SECURE GATEWAY</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
