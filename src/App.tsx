import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Radio, Headphones, Volume2, VolumeX, Menu, X, Terminal } from "lucide-react";

import AcidHero from "./components/AcidHero";
import BioSection from "./components/BioSection";
import ProjectsGrid from "./components/ProjectsGrid";
import ArtTechOracle from "./components/ArtTechOracle";
import NeonFooter from "./components/NeonFooter";

export default function App() {
  const [soundscapeActive, setSoundscapeActive] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // WebAudio API nodes for ambient soundscape
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Initialize and trigger ambient synths without crashing
  const handleToggleSoundscape = () => {
    if (soundscapeActive) {
      // stop synth sound
      try {
        if (oscRef.current) oscRef.current.stop();
        if (lfoRef.current) lfoRef.current.stop();
        if (audioCtxRef.current) audioCtxRef.current.close();
      } catch (e) {
        console.warn("Stopping soundscape error", e);
      }
      setSoundscapeActive(false);
    } else {
      // start low ambient bio-vibrancy drone mapping Art-Tech major
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Custom low carrier oscillator representing neural waves
        const carrier = ctx.createOscillator();
        carrier.type = "sine";
        carrier.frequency.setValueAtTime(55, ctx.currentTime); // LFO sub frequency A

        // LFO modifying filter resonance to represent environmental noise
        const lfo = ctx.createOscillator();
        lfo.type = "triangle";
        lfo.frequency.setValueAtTime(0.2, ctx.currentTime); // very slow rumble

        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(15, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(180, ctx.currentTime);
        filter.Q.setValueAtTime(10, ctx.currentTime);

        const finalGain = ctx.createGain();
        finalGain.gain.setValueAtTime(0.08, ctx.currentTime); // Keep soft and ambient, eye-safe, ear-safe

        // Route: LFO -> LFO Gain -> Filter frequency modification
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        // Core Carrier -> Filter -> Main Master Out
        carrier.connect(filter);
        filter.connect(finalGain);
        finalGain.connect(ctx.destination);

        // Initiate oscillators
        carrier.start();
        lfo.start();

        // Save reference points
        oscRef.current = carrier;
        lfoRef.current = lfo;
        filterRef.current = filter;
        gainNodeRef.current = finalGain;

        setSoundscapeActive(true);
      } catch (e) {
        console.error("Initiating experimental soundscape error", e);
      }
    }
  };

  // Safe release of audio on unmounting
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch (_) {}
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#030305] text-slate-200 select-none overflow-x-hidden pt-16">
      
      {/* Dynamic persistent floating header in Acid Neon border styles */}
      <nav className="fixed top-0 left-0 w-full bg-[#030305]/85 backdrop-blur-md z-40 border-b border-acid-green/15 py-4 px-4 md:px-8 flex justify-between items-center font-mono">
        
        {/* Logo Title */}
        <a href="#hero-section" className="flex items-center gap-2 group">
          <Terminal className="w-4 h-4 text-acid-green animate-pulse" />
          <span className="font-display font-black tracking-tighter text-sm uppercase text-white group-hover:text-acid-green transition-colors">
            TURANDOT // 涂兰朵
          </span>
          <span className="hidden md:inline-block text-[10px] bg-neutral-900 border border-neutral-800 text-slate-500 px-1.5 py-0.5 uppercase tracking-widest leading-none">
            Major : Art & Tech
          </span>
        </a>

        {/* Central Core Nav Shortcuts (Desktop) */}
        <div className="hidden lg:flex items-center gap-8 text-xs text-slate-400">
          <a href="#bio-section" className="hover:text-acid-green hover:underline decoration-acid-green underline-offset-4 transition-all uppercase tracking-wider">
            [Concept / 理念]
          </a>
          <a href="#projects-section" className="hover:text-neon-pink hover:underline decoration-neon-pink underline-offset-4 transition-all uppercase tracking-wider">
            [Archive / 实践]
          </a>
          <a href="#oracle-section" className="hover:text-neon-blue hover:underline decoration-neon-blue underline-offset-4 transition-all uppercase tracking-wider">
            [Oracle / 协同发生]
          </a>
          <a href="#contact-section" className="hover:text-acid-yellow hover:underline decoration-acid-yellow underline-offset-4 transition-all uppercase tracking-wider">
            [Disrupt / 联系]
          </a>
        </div>

        {/* Right Nav Options: Soundscape hum & mobile handler */}
        <div className="flex items-center gap-4">
          
          {/* Custom Experimental Audio Hum Trigger */}
          <button
            onClick={handleToggleSoundscape}
            className={`flex items-center gap-2 px-3 py-1.5 border text-[10px] uppercase font-bold transition-all ${
              soundscapeActive 
                ? "bg-acid-green text-black border-black glow-green" 
                : "bg-black text-slate-400 border-slate-800 hover:border-slate-500"
            }`}
            title="Toggle spatial bio-waves ambient Hum [耳麦安全]"
          >
            {soundscapeActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden md:inline-block">Mutate Soundscape / 变生声学</span>
          </button>

          {/* Mobile Hamburguer Hamburger Menus */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-slate-400 hover:text-white border border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </nav>

      {/* Mobile Drawer Menu Layer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 w-full bg-[#030305] border-b border-acid-green/20 z-30 flex flex-col p-6 gap-4 font-mono text-sm border-t border-slate-900 shadow-2xl overflow-hidden"
          >
            <a 
              href="#bio-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-slate-300 hover:text-acid-green border-b border-slate-900 flex justify-between uppercase"
            >
              <span>Concept // 理念宣言</span>
              <span className="text-[10px] text-slate-500">[01]</span>
            </a>
            <a 
              href="#projects-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-slate-300 hover:text-neon-pink border-b border-slate-900 flex justify-between uppercase"
            >
              <span>Selected Archive // 精选作品</span>
              <span className="text-[10px] text-slate-500">[02]</span>
            </a>
            <a 
              href="#oracle-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-slate-300 hover:text-neon-blue border-b border-slate-900 flex justify-between uppercase"
            >
              <span>Concept Oracle // 协同发生</span>
              <span className="text-[10px] text-slate-500">[03]</span>
            </a>
            <a 
              href="#contact-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-slate-300 hover:text-acid-yellow border-b border-slate-900 flex justify-between uppercase"
            >
              <span>Co-create // 建立连接</span>
              <span className="text-[10px] text-slate-500">[04]</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Landing Main Segment */}
      <main className="w-full flex flex-col">
        
        {/* Hero Entry Panel */}
        <AcidHero />

        {/* Academic major background & critical manifesto */}
        <BioSection />

        {/* Academic interactive projects grids */}
        <ProjectsGrid />

        {/* Experimental conceptual Oracle co-creator powered by Gemini */}
        <ArtTechOracle />

        {/* Contact panel footer */}
        <NeonFooter />

      </main>

    </div>
  );
}
