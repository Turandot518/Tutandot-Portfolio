import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ORACLE_PRESETS } from "../data/projects";
import { OracleResponse } from "../types";
import { Sparkles, Activity, Cpu, RotateCcw, AlertTriangle, Terminal, Code } from "lucide-react";

export default function ArtTechOracle() {
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [selectedTheme, setSelectedTheme] = useState<string>(ORACLE_PRESETS.themes[0]);
  const [customWord, setCustomWord] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [progressLog, setProgressLog] = useState<string[]>([]);
  const [oracleResult, setOracleResult] = useState<OracleResponse | null>(null);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  // Toggle dynamic keyword selection
  const handleKeywordToggle = (word: string) => {
    if (selectedKeywords.includes(word)) {
      setSelectedKeywords(selectedKeywords.filter((w) => w !== word));
    } else {
      if (selectedKeywords.length >= 4) {
        // limit selection to 4
        return;
      }
      setSelectedKeywords([...selectedKeywords, word]);
    }
  };

  // Add custom user typing word to selected keywords
  const handleAddCustomWord = (e: FormEvent) => {
    e.preventDefault();
    if (!customWord.trim()) return;
    if (selectedKeywords.length >= 4) return;
    if (!selectedKeywords.includes(customWord.trim())) {
      setSelectedKeywords([...selectedKeywords, customWord.trim()]);
    }
    setCustomWord("");
  };

  // Run the generator through client -> server -> gemini
  const generateArtConcept = async () => {
    if (selectedKeywords.length === 0) return;
    
    setLoading(true);
    setErrorStatus(null);
    setOracleResult(null);
    setProgressLog([]);

    // Sequential fake logs simulation inside synthesis machine to represent and feel real-time pipeline compile
    const logs = [
      "SYN THETIZER: INIT_COGNITIVE_TRANSCEIVER",
      "SIGNAL: Establised connection with node TURANDOT_ORACLE",
      "BIOMETRIC: Capturing somatic voltage and quantum variance",
      "ALGORITHM: Parsing hyper-structured keywords: " + selectedKeywords.join(" & "),
      "VECTOR: Mapping theoretical paradigm: " + selectedTheme,
      "MODEL: Engaging Gemini Artificial Intuition..."
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      setProgressLog((prev) => [...prev, logs[i]]);
    }

    try {
      const res = await fetch("/api/concept-oracle", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          keywords: selectedKeywords,
          theme: selectedTheme,
        }),
      });

      if (!res.ok) {
        throw new Error("Pipeline connection failure");
      }

      const data = await res.json();
      setProgressLog((prev) => [...prev, "SUCCESS: Art-Tech Concept Materialized."]);
      
      // Delay slightly for dramatic acid neon transition feel
      await new Promise((resolve) => setTimeout(resolve, 600));
      setOracleResult(data);
    } catch (err: any) {
      console.error(err);
      setErrorStatus("Failed to pipeline raw signal - Reverting to autonomous core.");
      
      // Autonomous fallback mock
      const mockResult: OracleResponse = {
        conceptName: "《失能晶格拟态》",
        conceptEnglishName: "Dysfunctional Lattice Mimicry",
        manifesto: `[AUTONOMOUS ENGINE MODE] Co-created space based on keywords (${selectedKeywords.join(" x ")}). This speculative canvas challenges computational absolute symmetry in favor of glorious entropic leaks. Code is not pure; it carries biological noise.`,
        technicalArchitecture: [
          `Telemetry Phase | Bespoke sensor array extracting structural waves of ${selectedKeywords[0] || "analog pulses"}.`,
          `Transformation Phase | Modulating GLSL WebGL shaders with chaotic voltages.`,
          `Installation Output | High-frequency neon projection accompanied by raw noise audio feedback loops.`
        ],
        acidVisualPrompt: "Fluid silver metal grids deforming dynamically inside black voids, neon hot purple lasers."
      };
      setOracleResult(mockResult);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedKeywords([]);
    setOracleResult(null);
    setProgressLog([]);
    setErrorStatus(null);
  };

  return (
    <section 
      id="oracle-section"
      className="relative w-full py-24 md:py-32 px-4 md:px-8 bg-black/80 border-b-2 border-acid-green overflow-hidden acid-grid crt-effect"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-acid-green/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-acid-green/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="border-b-2 border-acid-green pb-10 mb-16">
          <span className="font-mono text-xs text-acid-green tracking-widest block font-bold uppercase mb-2">
            [AI_ART_TECH_ORACLE] // 智能先锋艺术概念生成核心
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-white -skew-x-12">
            CONCEPT ORACLE
          </h2>
          <p className="font-mono text-xs text-slate-300 mt-2 max-w-2xl leading-relaxed uppercase font-semibold">
            与涂兰朵的人工智能「艺术- 科技神谕」协同共创。输入你感兴趣的软硬件技术参数，探讨跨物理与数字界限的多维艺术新媒介。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel: parameters inputs */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Step 1: Select or Add Keywords */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-mono text-xs uppercase tracking-wider text-slate-200 flex items-center gap-2 font-black">
                  <span className="px-2.5 py-0.5 bg-acid-green text-black font-black text-xs">1</span>
                  Select Core Vectors // 选择信号向量
                </label>
                <span className="font-mono text-[10px] text-acid-green uppercase font-black">
                  (SELECTED: {selectedKeywords.length}/4)
                </span>
              </div>

              {/* Keyword bubble pool */}
              <div className="flex flex-wrap gap-2">
                {ORACLE_PRESETS.keywords.map((word) => {
                  const isSelected = selectedKeywords.includes(word);
                  return (
                    <button
                      key={word}
                      type="button"
                      onClick={() => handleKeywordToggle(word)}
                      className={`px-3 py-1.5 font-mono text-xs border transition-all ${
                        isSelected 
                          ? "bg-acid-green text-black border-2 border-black font-extrabold glow-green" 
                          : "bg-[#121212] text-slate-300 border-2 border-slate-800 hover:border-acid-green"
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {/* Custom Input */}
              <form onSubmit={handleAddCustomWord} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Insert custom concepts / 输入自定义媒介..."
                  value={customWord}
                  onChange={(e) => setCustomWord(e.target.value)}
                  disabled={selectedKeywords.length >= 4}
                  className="flex-grow font-mono text-xs p-3 bg-black border-2 border-slate-800 focus:border-acid-green text-slate-200 focus:outline-none placeholder-slate-600 font-semibold"
                />
                <button
                  type="submit"
                  disabled={selectedKeywords.length >= 4}
                  className="px-6 py-2 bg-zinc-900 hover:bg-acid-green hover:text-black hover:border-black text-slate-300 font-mono text-xs border-2 border-slate-800 transition-colors uppercase font-black"
                >
                  Add // 挂载
                </button>
              </form>
            </div>

            {/* Step 2: Select Philosophical Paradigm */}
            <div className="space-y-4">
              <label className="font-mono text-xs uppercase tracking-wider text-slate-200 flex items-center gap-2 font-black">
                <span className="px-2.5 py-0.5 bg-acid-green text-black font-black text-xs">2</span>
                Theoretical Paradigm // 理论批判范式
              </label>
              
              <div className="space-y-2">
                {ORACLE_PRESETS.themes.map((theme) => (
                  <label 
                    key={theme}
                    className={`flex items-start gap-3 p-3 border-2 cursor-pointer transition-colors ${
                      selectedTheme === theme 
                        ? "bg-acid-green/10 border-acid-green text-white" 
                        : "bg-black border-slate-850 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="theme"
                      value={theme}
                      checked={selectedTheme === theme}
                      onChange={() => setSelectedTheme(theme)}
                      className="mt-1 accent-acid-green"
                    />
                    <div className="font-mono text-xs text-left">
                      <p className="font-black uppercase tracking-wider text-slate-200">{theme.split(" (")[0]}</p>
                      <p className="text-[10px] text-slate-400 mt-1">Speculative feedback iteration model</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Action triggering */}
            <div className="pt-4 flex gap-4">
              <button
                type="button"
                onClick={generateArtConcept}
                disabled={selectedKeywords.length === 0 || loading}
                className={`flex-grow flex items-center justify-center gap-2.5 py-4 font-black uppercase tracking-widest transition-all text-sm font-mono ${
                  selectedKeywords.length > 0 && !loading
                    ? "bg-acid-green text-black border-2 border-black glow-green active:scale-95 cursor-pointer"
                    : "bg-zinc-950 border-2 border-slate-800 text-slate-600 cursor-not-allowed"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                SENSING FEEDBACK [共创神谕]
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-5 bg-black border-2 border-slate-800 text-slate-400 hover:bg-slate-900 transition-colors"
                title="Reset Workspace"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right panel: real-time synthesis display */}
          <div className="lg:col-span-7 bg-[#0A0A0A] border-2 border-acid-green min-h-[500px] flex flex-col justify-between p-6 md:p-8 rounded-none relative overflow-hidden">
            
            {/* Background scanner line when loading */}
            {loading && (
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-acid-green to-transparent animate-[bounce_2s_infinite]" />
            )}

            {/* Initial Frame */}
            <AnimatePresence mode="wait">
              {!loading && !oracleResult && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-grow flex flex-col justify-center items-center text-center p-8 space-y-6"
                >
                  <Activity className="w-12 h-12 text-acid-green animate-pulse" />
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-widest text-acid-green font-bold">
                      ORACLE_CONCENT_CORE: IDLE
                    </p>
                    <p className="text-xs text-slate-400 max-w-sm font-medium">
                      Please select 1-4 experimental vectors from left panel and hit "SENSING FEEDBACK" to initiate synthesis.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Progress Terminal Frame */}
              {loading && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-grow flex flex-col justify-end py-10"
                >
                  <div className="space-y-2 font-mono text-xs text-acid-green max-w-lg">
                    <div className="flex items-center gap-2 text-[#CCFF00]">
                      <Terminal className="w-4 h-4 animate-[spin_3s_infinite]" />
                      <span className="font-black">[PARSING_QUANTUM_METRICS...]</span>
                    </div>
                    <div className="border-2 border-acid-green bg-black p-4 rounded-none h-48 overflow-y-auto space-y-1 mt-4 scrollbar">
                      {progressLog.map((log, index) => (
                        <div key={index} className="flex gap-2">
                          <span className="text-acid-green select-none">↳</span>
                          <span>{log}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Success Result Frame with Acid Styling */}
              {!loading && oracleResult && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                  className="flex-grow space-y-8 text-left"
                >
                  {/* Top Header */}
                  <div className="flex justify-between items-start border-b-2 border-acid-green pb-4">
                    <div>
                      <span className="font-mono text-[9px] text-black bg-acid-green px-2 py-0.5 uppercase tracking-widest font-black inline-block">
                        SPECULATIVE_COLLAPSE_SUCCESS
                      </span>
                      <h4 className="font-display text-2xl md:text-3xl font-black text-white uppercase mt-2">
                        {oracleResult.conceptName}
                      </h4>
                      <h5 className="font-mono text-[11px] font-bold text-slate-300">
                        {oracleResult.conceptEnglishName}
                      </h5>
                    </div>
                    <span className="font-mono text-xs text-acid-green font-black">MUTANT_NODE</span>
                  </div>

                  {/* Poetic artistic manifesto */}
                  <div className="bg-black p-4 border-l-4 border-acid-green space-y-2">
                    <span className="font-mono text-[10px] font-black text-acid-green uppercase tracking-widest block">
                      ↳ speculative rationale // 艺术假说
                    </span>
                    <p className="text-xs text-slate-100 leading-relaxed font-sans font-medium">
                      {oracleResult.manifesto}
                    </p>
                  </div>

                  {/* Technical architecture steps */}
                  <div className="space-y-3">
                    <span className="font-mono text-[10px] font-black text-white uppercase tracking-widest block">
                      ↳ full technical implementation stack // 学术实现拓扑
                    </span>
                    <div className="space-y-2 font-mono text-[10px]">
                      {oracleResult.technicalArchitecture.map((step, idx) => (
                        <div 
                          key={idx}
                          className="p-3 bg-zinc-950 border-2 border-slate-900 hover:border-acid-green transition-colors flex gap-3 text-slate-200"
                        >
                          <span className="font-black text-acid-green">NODE_0{idx + 1} //</span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Acid Design imagery reference */}
                  <div className="space-y-1.5 font-mono text-[10px]">
                    <span className="font-black text-acid-green uppercase tracking-widest flex items-center gap-1">
                      <Code className="w-3.5 h-3.5 text-acid-green" />
                      Visual prompt parameter // 生成式酸性视觉指令
                    </span>
                    <p className="bg-zinc-950 p-3 italic text-slate-300 border-2 border-slate-900 rounded-none">
                      "{oracleResult.acidVisualPrompt}"
                    </p>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>

            {/* Error alerts indicator */}
            {errorStatus && (
              <div className="mt-4 px-4 py-2.5 bg-red-950/20 border-2 border-red-500 text-[10px] font-mono text-red-500 uppercase flex items-center gap-2 rounded-none">
                <AlertTriangle className="w-4 h-4 animate-bounce" />
                <span>{errorStatus}</span>
              </div>
            )}

            {/* Simulated hardware state parameters */}
            <div className="border-t-2 border-acid-green pt-4 mt-8 flex justify-between items-center font-mono text-[9px] text-slate-400">
              <span className="font-bold">SENSORY_COMPUTE: SYN APSE_V2</span>
              <span className="font-bold">PARADIGM: Speculative Art</span>
              <span className="font-bold">GRID STATUS: HIGH CONTRAST</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
