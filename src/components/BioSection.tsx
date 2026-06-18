import { motion } from "motion/react";
import { MANIFESTO_PARAGRAPHS } from "../data/projects";
import { Terminal, Lightbulb, Workflow, Network } from "lucide-react";

export default function BioSection() {
  return (
    <section 
      id="bio-section"
      className="relative w-full py-24 md:py-32 px-4 md:px-8 border-b border-acid-green/15 overflow-hidden acid-grid"
    >
      {/* Absolute Decorative Blurred Elements for dynamic Acid atmosphere */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-acid-green/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Academic Profile & Header in Acid Gritty Aesthetic */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end border-b-2 border-acid-green pb-12 mb-16 gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-acid-green tracking-widest block font-bold uppercase">
              [PATHFINDER_MANIFESTO] // 个人宣言与物理媒介
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-white -skew-x-6">
              ART & TECHNOLOGY
            </h2>
            <p className="font-display text-2xl md:text-3xl font-bold text-glow-green text-acid-green uppercase tracking-tight">
              艺术与科技 · 数字媒介突变
            </p>
          </div>
          
          <div className="font-mono text-left max-w-lg bg-black border-2 border-acid-green p-6 glow-green">
            <div className="flex items-center gap-2 mb-3">
              <Terminal className="w-4 h-4 text-acid-green animate-pulse" />
              <span className="text-acid-green text-xs font-black tracking-widest uppercase">ACADEMIC_BIO // 学术研究流线</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              涂兰朵（Turandot）深植于<strong>艺术与科技 (Art & Technology)</strong>交叉领域，致力于打破人、媒介、生态系统与硬核硬件之间的主客体界限。擅长利用生物传感、软硬件协议、以及高度异质的生成式算法，创造具备肉体温度与数字质感的实验空间。
            </p>
          </div>
        </div>

        {/* 3-Part Bento-style Cross-disciplinary vectors with Bold borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 font-mono">
          
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-dark-card border-2 border-acid-green p-6 flex flex-col justify-between hover:bg-acid-green hover:text-black transition-all duration-300 relative group"
          >
            <div className="absolute top-2 right-2 text-[9px] font-bold">[MODULE_01]</div>
            <div>
              <Network className="w-8 h-8 mb-6 text-acid-green group-hover:text-black" />
              <h3 className="text-xl font-black uppercase mb-3">Mycelium & Bio-Sensing</h3>
              <p className="text-xs font-sans leading-relaxed text-slate-300 group-hover:text-black font-semibold">
                利用真菌、脑电波、皮肤电阻等有机非人信号调制代码运行。反思人类世背景下的技术生态，用生物电压为数字视觉注入随机、力度的生命节律。
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-800 group-hover:border-black flex justify-between items-center text-[10px] uppercase font-bold">
              <span>BIO_SIGNAL_MODULE</span>
              <span>ACTIVE // 01</span>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-dark-card border-2 border-acid-green p-6 flex flex-col justify-between hover:bg-acid-green hover:text-black transition-all duration-300 relative group"
          >
            <div className="absolute top-2 right-2 text-[9px] font-bold">[MODULE_02]</div>
            <div>
              <Workflow className="w-8 h-8 mb-6 text-acid-green group-hover:text-black" />
              <h3 className="text-xl font-black uppercase mb-3">Analog & WebGL Mesh</h3>
              <p className="text-xs font-sans leading-relaxed text-slate-300 group-hover:text-black font-semibold">
                研究模拟信号与底层计算机图形着色器（Fragment Shaders）的物质性摩擦。让互联网噪点、光纤丢包转化为震撼、流动的液态金属与粗粝极端的字体表现。
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-800 group-hover:border-black flex justify-between items-center text-[10px] uppercase font-bold">
              <span>SHADERS_GRAPHICS</span>
              <span>SYNCHRONIZED // 02</span>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-dark-card border-2 border-acid-green p-6 flex flex-col justify-between hover:bg-acid-green hover:text-black transition-all duration-300 relative group"
          >
            <div className="absolute top-2 right-2 text-[9px] font-bold">[MODULE_03]</div>
            <div>
              <Lightbulb className="w-8 h-8 mb-6 text-acid-green group-hover:text-black" />
              <h3 className="text-xl font-black uppercase mb-3">Critical Art-Tech</h3>
              <p className="text-xs font-sans leading-relaxed text-slate-300 group-hover:text-black font-semibold">
                不仅仅是技术展示，更是批判性的实验艺术媒介。审视人工智能、网络监控与意识商品化对当代个体心智的规训。
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-800 group-hover:border-black flex justify-between items-center text-[10px] uppercase font-bold">
              <span>CRITICAL_MEDIUM</span>
              <span>LIVE_DEBATE // 03</span>
            </div>
          </motion.div>

        </div>

        {/* Moving Dynamic Ticker / Marquee Section representing radical manifesto */}
        <div className="w-full bg-acid-green border-y-2 border-black py-5 overflow-hidden relative rotate-1">
          <div className="marquee-container flex">
            <div className="marquee-content font-display text-xl md:text-2xl font-black uppercase text-black tracking-widest flex gap-12">
              <span>✦ CROSSING BOUNDARIES ✦ BIO_COGNITIVE RECONSTRUCTION ✦ 跨界实验媒体 ✦ HARDWARE EXTREMISM ✦ DIGITAL SACRIFICE ✦ 艺术与科技 ✦ LIQUID CHROMATIC NETS ✦ SILICON PULSES ✦</span>
              <span>✦ CROSSING BOUNDARIES ✦ BIO_COGNITIVE RECONSTRUCTION ✦ 跨界实验媒体 ✦ HARDWARE EXTREMISM ✦ DIGITAL SACRIFICE ✦ 艺术与科技 ✦ LIQUID CHROMATIC NETS ✦ SILICON PULSES ✦</span>
            </div>
          </div>
        </div>

        {/* Detailed Philosophical Manifestos with interactive layout */}
        <div className="mt-28 max-w-4xl mx-auto">
          <div className="flex justify-center items-center mb-10">
            <span className="font-mono text-xs text-black bg-acid-green border-2 border-black px-4 py-1.5 rounded-none uppercase tracking-widest font-black">
              [CRITICAL THEORY CORE // 先锋思考核心]
            </span>
          </div>

          <div className="space-y-10">
            {MANIFESTO_PARAGRAPHS.map((m, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                viewport={{ once: true }}
                className="group border-2 border-slate-800 hover:border-acid-green bg-[#121212]/30 p-6 md:p-8 transition-all flex flex-col md:flex-row gap-6 relative"
              >
                <div className="text-glow-green font-mono text-3xl font-black text-acid-green md:w-1/10 select-none">
                  0{idx + 1}
                </div>
                <div className="md:w-9/10 flex flex-col gap-3">
                  <p className="text-base md:text-xl font-bold text-slate-100 tracking-wide font-sans leading-relaxed">
                    {m.chinese}
                  </p>
                  <p className="text-xs text-slate-400 font-mono tracking-wide leading-relaxed">
                    ↳ {m.english}
                  </p>
                </div>
                {/* Visual Accent */}
                <span className="absolute bottom-2 right-2 text-[8px] text-slate-700 font-mono">
                  PARADIGM_REWRITE
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
