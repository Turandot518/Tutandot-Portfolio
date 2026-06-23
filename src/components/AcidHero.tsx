import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Activity, Radio, Cpu, ArrowDown } from "lucide-react";

export default function AcidHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [systemTime, setSystemTime] = useState("");
  const heroRef = useRef<HTMLElement>(null);

  // Background interactive canvas reference
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Live system time updating
    const updateTime = () => {
      const now = new Date();
      setSystemTime(now.toISOString().replace("T", " | ").substring(0, 24));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Liquid chrome / neon flow canvas effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle/Fluid wave configurations
    let tick = 0;
    const draw = () => {
      tick += 0.005;
      ctx.fillStyle = "rgba(3, 3, 5, 0.08)"; // trail effect
      ctx.fillRect(0, 0, width, height);

      // Render neon wave structures
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.lineWidth = 1.5 + i * 0.5;
        
        // Dynamic colors: neon green, electric purple, high-volt blue, neon magenta
        const colors = [
          "rgba(57, 255, 20, 0.25)",  // Acid Green
          "rgba(157, 0, 255, 0.25)", // Neon Purple
          "rgba(0, 240, 255, 0.25)",  // High-volt Blue
          "rgba(255, 0, 127, 0.25)",  // Neon Pink
        ];
        ctx.strokeStyle = colors[i];

        // Wave formula with mouse feedback
        for (let x = 0; x < width; x += 3) {
          const wave1 = Math.sin(x * 0.002 + tick + i * 1.5) * 120;
          const wave2 = Math.cos(x * 0.005 - tick * 1.8 + i) * 60;
          const interaction = Math.sin((x + mousePosition.x * 200) * 0.003) * 30;
          
          const y = height / 2 + wave1 + wave2 + interaction + (mousePosition.y * 100);
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Small digital grids / glitch blocks
      if (Math.random() > 0.985) {
        ctx.fillStyle = "rgba(57, 255, 20, 0.15)";
        ctx.fillRect(
          Math.random() * width,
          Math.random() * height,
          Math.random() * 200 + 50,
          Math.random() * 3 + 1
        );
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mousePosition]);

  // Framer motion scroll values
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 500], [0, 150]);
  const titleScale = useTransform(scrollY, [0, 500], [1, 0.92]);
  const bgOpacity = useTransform(scrollY, [0, 500], [1, 0.3]);

  return (
    <section 
      ref={heroRef}
      id="hero-section"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden acid-grid crt-effect"
    >
      {/* Background canvas of real-time fluid ripples */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 pointer-events-none z-0" 
        style={{ mixBlendMode: "screen" }}
      />

      {/* Grid overlay for acid-grit look */}
      <div className="absolute inset-0 grit-noise opacity-30 z-1 pointer-events-none" />

      {/* Bold Typography Theme: Absolute skewed background ambient typography */}
      <div className="absolute top-[25%] -left-12 opacity-8 select-none pointer-events-none z-0">
        <div className="text-[12rem] md:text-[22rem] font-black italic tracking-tighter leading-none skew-x-12 text-[#CCFF00]">
          DIGITAL
        </div>
      </div>
      <div className="absolute bottom-[10%] -right-16 opacity-[0.06] select-none pointer-events-none z-0">
        <div className="text-[12rem] md:text-[20rem] font-black italic tracking-tighter leading-none -skew-x-12 text-white">
          SPECULATIVE
        </div>
      </div>

      {/* Gradient Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-bg/95 z-1 pointer-events-none" />

      {/* Header telemetry info bar with bold border */}
      <div className="w-full px-4 md:px-8 py-6 flex flex-wrap justify-between items-center border-b-2 border-acid-green font-mono text-xs z-10 text-slate-400">
        <div className="flex items-center gap-3">
          <Activity className="w-4 h-4 text-acid-green animate-pulse" />
          <span className="tracking-widest font-black text-acid-green uppercase">
            TULANDUO_ARCHIVE.V2 // SYS_ONLINE
          </span>
        </div>
        <div className="hidden lg:flex items-center gap-6">
          <span>PORT: 3000 // STATUS: HIGH_CONTRAST</span>
          <span>LATITUDE: 31.2304 / LONGITUDE: 121.4737</span>
          <span>STABLE_REBUILD_V_2.6</span>
        </div>
        <div className="text-right font-bold text-acid-green">
          {systemTime || "RUNNING_METRICS..."}
        </div>
      </div>

      {/* Main Core Typography Element with Bold Slanted Aesthetic */}
      <motion.div 
        style={{ y: titleY, scale: titleScale, opacity: bgOpacity }}
        className="flex-grow flex flex-col justify-center items-center text-center px-4 md:px-8 z-10 select-none py-12"
      >
        <div className="flex items-center gap-2 px-3 py-1 bg-acid-green text-black border-2 border-acid-green font-bold text-xs font-mono uppercase tracking-widest mb-6 glow-green">
          <Cpu className="w-3.5 h-3.5" />
          AVAILABLE FOR COLLAB // 艺术与科技 (Art & Technology)
        </div>

        <div className="relative group glitch-hover">
          {/* Main Giant Acid Slanted Bold Title conforming with design html spec */}
          <h1 className="font-display text-[96px] sm:text-[140px] md:text-[160px] lg:text-[180px] font-black leading-[0.85] tracking-tighter uppercase italic -skew-x-12 drop-shadow-[0_0_20px_rgba(204,255,0,0.55)] text-transparent bg-clip-text bg-gradient-to-r from-acid-green via-white to-neon-blue transition-all select-none">
            TULANDUO
          </h1>
          <div className="flex items-baseline justify-center gap-4 mt-2">
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-light italic text-white tracking-tight -skew-x-6">
              Post-Human
            </h2>
            <span className="text-2xl sm:text-4xl md:text-5xl font-black tracking-widest text-acid-green uppercase">
              SYNERGY
            </span>
          </div>
          
          {/* Subtle glowing absolute positioning labels representing experimental vectors */}
          <div className="absolute -top-6 -right-5 md:-right-10 font-mono text-[9px] text-acid-green border-2 border-acid-green px-1.5 py-0.5 uppercase tracking-widest bg-dark-bg/85 font-black">
            [EXPERIMENT_NO.8821]
          </div>
          <div className="absolute -bottom-4 -left-6 font-mono text-[9px] text-neon-pink border border-neon-pink/50 px-1.5 py-0.5 uppercase tracking-widest bg-dark-bg/85">
            [B.FA PORTFOLIO]
          </div>
        </div>

        {/* Dynamic Neon Tagline with Acid style typography */}
        <p className="max-w-2xl text-slate-300 font-sans text-sm md:text-base tracking-wide leading-relaxed mt-12 font-medium px-4">
          探索{' '}
          <span className="text-acid-green border-b-2 border-acid-green pb-0.5 font-bold font-mono">
            数字媒体 (Digital Media)
          </span>{' '}
          与{' '}
          <span className="text-white border-b-2 border-white pb-0.5 font-bold font-mono">
            实验艺术 (Experimental Art)
          </span>{' '}
          的跨界深度，在硅基算法与碳基感知之间，捕捉阈限的共振折皱。
        </p>

        {/* Interactive floating buttons */}
        <div className="flex flex-wrap gap-4 mt-12 justify-center font-mono">
          <a
            href="#projects-section"
            className="flex items-center gap-2 px-8 py-3.5 bg-acid-green text-black font-extrabold transition-all duration-300 transform hover:-translate-y-1 hover:skew-x-12 border-2 border-black glow-green hover:bg-white text-xs md:text-sm tracking-widest uppercase"
          >
            Explore Projects [学研索引]
          </a>
          <a
            href="#contact-section"
            className="flex items-center gap-2 px-8 py-3.5 bg-black text-white border-2 border-white/60 transition-all duration-300 transform hover:-translate-y-1 hover:-skew-x-12 hover:bg-white hover:text-black hover:border-white text-xs md:text-sm tracking-widest uppercase font-black"
          >
            <Radio className="w-4 h-4 animate-pulse" />
            Connect / Co-create [建立连接]
          </a>
        </div>
      </motion.div>

      {/* Absolute Bottom parameters strip */}
      <div className="w-full px-4 md:px-8 py-5 border-t-2 border-acid-green bg-dark-bg/60 backdrop-blur-sm flex flex-col md:flex-row justify-between items-center gap-3 font-mono text-xs z-10 text-slate-400">
        <div>
          <span>STUDY_TRACK: </span>
          <span className="text-white font-bold">DIGITAL MEDIA ART & PHYSICAL INTERACTIVE DESIGN</span>
        </div>
        <div className="flex items-center gap-2 text-acid-yellow animate-bounce mt-1 md:mt-0">
          <ArrowDown className="w-4 h-4" />
          <span className="tracking-widest">SCROLL TO COLLAPSE SPACE // 滚动向下折叠空间</span>
        </div>
        <div>
          <span>COGNITIVE STATUS: </span>
          <span className="text-neon-blue font-bold">MUTATING // 持续演进中...</span>
        </div>
      </div>
    </section>
  );
}
