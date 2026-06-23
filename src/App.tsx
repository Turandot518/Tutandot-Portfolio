import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Radio, Headphones, Volume2, VolumeX, Menu, X, Terminal, Shield, Sparkles } from "lucide-react";

import AcidHero from "./components/AcidHero";
import BioSection from "./components/BioSection";
import ProjectsGrid from "./components/ProjectsGrid";
import NeonFooter from "./components/NeonFooter";
import AdminEditor from "./components/AdminEditor";
import PrintResume from "./components/PrintResume";

import { PortfolioData, Project, AboutData, ResumeData, ContactData } from "./types";
import { DEFAULT_PORTFOLIO } from "./data/defaultPortfolio";

export default function App() {
  const [soundscapeActive, setSoundscapeActive] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // States for unified data streams and admin panels
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem("tld_isAdmin") === "true";
  });
  const [isEditMode, setIsEditMode] = useState<boolean>(() => {
    return localStorage.getItem("tld_isEditMode") === "true";
  });
  const [showLoginPrompt, setShowLoginPrompt] = useState<boolean>(false);
  const [loginPasswordInput, setLoginPasswordInput] = useState<string>("");
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [adminTab, setAdminTab] = useState<string>("about");
  const [loading, setLoading] = useState<boolean>(true);

  // WebAudio API nodes for ambient soundscape
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch schema coordinates from backend
  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const res = await fetch("/api/portfolio-data");
        if (res.ok) {
          const json = await res.json();
          setPortfolioData(json);
        } else {
          setPortfolioData(DEFAULT_PORTFOLIO);
        }
      } catch (err) {
        console.warn("API offline, falling back to cached local storage parameters", err);
        setPortfolioData(DEFAULT_PORTFOLIO);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  // Save edits back to unified database schema file on express server
  const handleSavePortfolioData = async (newData: PortfolioData) => {
    // Synchronously update local React state instantly so typing and focus are 100% fast and smooth
    setPortfolioData(newData);

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    const performServerSave = async () => {
      try {
        const res = await fetch("/api/portfolio-data", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            password: "tldcooest",
            data: newData
          })
        });
        if (!res.ok) {
          const errJson = await res.json();
          console.error("Auto-save feedback error:", errJson.error);
        }
      } catch (err) {
        console.error("Auto-save network failed:", err);
      }
    };

    // If saving from the Admin Config Panel dialogue (adminOpen is true), we save immediately on the spot!
    // Otherwise, we debounce the save background task (1 second) to prevent network lag on every character typing.
    if (adminOpen) {
      try {
        const res = await fetch("/api/portfolio-data", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            password: "tldcooest",
            data: newData
          })
        });

        if (res.ok) {
          setAdminOpen(false);
        } else {
          const errJson = await res.json();
          throw new Error(errJson.error || "Save operation failed");
        }
      } catch (err: any) {
        console.error("Save error", err);
        alert("Verification critical. Core save rejected: " + err.message);
      }
    } else {
      saveTimeoutRef.current = setTimeout(performServerSave, 1000);
    }
  };

  const handleToggleEditMode = (mode: boolean) => {
    if (mode && !isAdmin) {
      setShowLoginPrompt(true);
    } else {
      setIsEditMode(mode);
      localStorage.setItem("tld_isEditMode", mode ? "true" : "false");
    }
  };

  const handleAdminLogin = (pass: string): boolean => {
    const cleanPass = (pass || "").trim().toLowerCase();
    if (cleanPass === "tldcooest" || cleanPass === "tldcoolest") {
      setIsAdmin(true);
      setIsEditMode(true);
      localStorage.setItem("tld_isAdmin", "true");
      localStorage.setItem("tld_isEditMode", "true");
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setIsEditMode(false);
    localStorage.removeItem("tld_isAdmin");
    localStorage.setItem("tld_isEditMode", "false");
    setAdminOpen(false);
  };

  const handleUpdateProjects = (updatedProjects: Project[]) => {
    if (portfolioData) {
      handleSavePortfolioData({
        ...portfolioData,
        projects: updatedProjects
      });
    }
  };

  const handleUpdateAbout = (updatedAbout: AboutData) => {
    if (portfolioData) {
      handleSavePortfolioData({
        ...portfolioData,
        about: updatedAbout
      });
    }
  };

  const handleUpdateResume = (updatedResume: ResumeData) => {
    if (portfolioData) {
      handleSavePortfolioData({
        ...portfolioData,
        resume: updatedResume
      });
    }
  };

  const handleUpdateContact = (updatedContact: ContactData) => {
    if (portfolioData) {
      handleSavePortfolioData({
        ...portfolioData,
        contact: updatedContact
      });
    }
  };

  const handleUpdateSkillLevel = (skillId: string, level: number) => {
    if (portfolioData) {
      const updatedSkills = portfolioData.resume.skills.map(s => 
        s.id === skillId ? { ...s, level } : s
      );
      handleSavePortfolioData({
        ...portfolioData,
        resume: {
          ...portfolioData.resume,
          skills: updatedSkills
        }
      });
    }
  };

  const handleUploadAvatar = async (file: File) => {
    try {
      const reader = new FileReader();
      const url = await new Promise<string>((resolve, reject) => {
        reader.onload = async () => {
          try {
            const base64Data = reader.result as string;
            const res = await fetch("/api/upload-image", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                password: "tldcooest",
                base64Data,
                fileName: file.name
              })
            });
            const json = await res.json();
            if (json.success) resolve(json.url);
            else reject(new Error(json.error || "Upload failed"));
          } catch (err) {
            reject(err);
          }
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      if (portfolioData) {
        handleSavePortfolioData({
          ...portfolioData,
          about: {
            ...portfolioData.about,
            avatar: url
          }
        });
      }
    } catch (err: any) {
      alert("Avatar upload failed: " + err.message);
    }
  };

  const triggerOpenAdminSection = (sectionTab: string) => {
    setAdminTab(sectionTab);
    setAdminOpen(true);
  };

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

  // Display initial buffer while database variables stream
  if (loading || !portfolioData) {
    return (
      <div className="min-h-screen w-full bg-[#030305] flex flex-col justify-center items-center font-mono text-xs text-acid-green z-50">
        <Terminal className="w-8 h-8 text-acid-green animate-pulse mb-4" />
        <span className="tracking-widest animate-pulse font-black">STREAMING_PORTFOLIO_DOCKETS // CONNECTING_</span>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-[#030305] text-slate-200 overflow-x-hidden pt-16">
      
      {/* Dynamic persistent floating header in Acid Neon border styles */}
      <nav className="fixed top-0 left-0 w-full bg-[#030305]/85 backdrop-blur-md z-40 border-b border-acid-green/15 py-4 px-4 md:px-8 flex justify-between items-center font-mono">
        
        {/* Logo Title */}
        <a href="#hero-section" className="flex items-center gap-2 group">
          <Terminal className="w-4 h-4 text-acid-green animate-pulse" />
          <span className="font-display font-black tracking-tighter text-sm uppercase text-white group-hover:text-acid-green transition-colors">
            {portfolioData.about.name} // 艺术与科技
          </span>
          <span className="hidden md:inline-block text-[10px] bg-neutral-900 border border-neutral-800 text-slate-500 px-1.5 py-0.5 uppercase tracking-widest leading-none">
            主修：艺术与科技
          </span>
        </a>

        {/* Central Core Nav Shortcuts (Desktop) */}
        <div className="hidden lg:flex items-center gap-8 text-xs text-slate-400">
          <a href="#bio-section" className="hover:text-acid-green hover:underline decoration-acid-green underline-offset-4 transition-all uppercase tracking-wider">
            [个人履历]
          </a>
          <a href="#projects-section" className="hover:text-neon-pink hover:underline decoration-neon-pink underline-offset-4 transition-all uppercase tracking-wider">
             [精选实践]
          </a>
          <a href="#contact-section" className="hover:text-acid-yellow hover:underline decoration-acid-yellow underline-offset-4 transition-all uppercase tracking-wider">
            [建立联系]
          </a>
        </div>

        {/* Right Nav Options: Soundscape hum & mobile handler */}
        <div className="flex items-center gap-3">
          
          {/* Explicit Enter Password Login Button */}
          {!isAdmin && (
            <button
              onClick={() => setShowLoginPrompt(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-black border border-acid-green text-[10px] text-acid-green hover:bg-acid-green hover:text-black hover:border-black font-bold uppercase transition-all duration-200 cursor-pointer glow-green shrink-0"
              title="输入授权密码来解锁数据进行编辑"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>输入密码编辑</span>
            </button>
          )}

          {/* Custom Experimental Audio Hum Trigger */}
          <button
            onClick={handleToggleSoundscape}
            className={`flex items-center gap-2 px-3 py-1.5 border text-[10px] uppercase font-bold transition-all cursor-pointer ${
              soundscapeActive 
                ? "bg-acid-green text-black border-black glow-green" 
                : "bg-black text-slate-400 border-slate-800 hover:border-slate-500"
            }`}
            title="开启/关闭空间环境声学 [声波开关]"
          >
            {soundscapeActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden md:inline-block font-black">变生声学声音</span>
          </button>

          {/* Dual Mode Switcher: Exhibit Mode vs Spec Edit Mode */}
          <div className="flex items-center bg-black border border-slate-800 p-0.5 font-mono text-[9px] font-bold">
            <button
              onClick={() => handleToggleEditMode(false)}
              className={`px-2.5 py-1.5 uppercase transition-all tracking-wider ${
                !isEditMode 
                  ? "bg-neutral-850 text-white font-extrabold border border-neutral-700" 
                  : "text-slate-500 hover:text-slate-350 cursor-pointer"
              }`}
              title="切换到正常展示视图（只读）"
            >
              展示模式
            </button>
            <button
              onClick={() => handleToggleEditMode(true)}
              className={`px-2.5 py-1.5 uppercase transition-all tracking-wider flex items-center gap-1.5 ${
                isEditMode 
                  ? "bg-acid-green text-black font-extrabold shadow-[0_0_8px_rgba(57,255,20,0.4)]" 
                  : "text-slate-500 hover:text-slate-350 cursor-pointer"
              }`}
              title="切换到交互编辑修改模式"
            >
              <Shield className="w-3 h-3" />
              编辑模式
            </button>
          </div>

          {/* Console trigger button if logged in */}
          {isAdmin && isEditMode && (
            <button
              onClick={() => setAdminOpen(true)}
              className="px-2.5 py-1.5 bg-neutral-900 border border-neutral-750 hover:border-acid-green text-[9px] font-mono text-acid-green uppercase transition-all cursor-pointer"
              title="系统配置与高级控制台"
            >
              控制后台
            </button>
          )}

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
              className="py-2.5 text-slate-300 hover:text-acid-green border-b border-slate-900 flex justify-between uppercase mt-2"
            >
              <span>概念履历</span>
              <span className="text-[10px] text-slate-500">[01]</span>
            </a>
            <a 
              href="#resume-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-slate-300 hover:text-acid-green border-b border-slate-900 flex justify-between uppercase"
            >
              <span>简历详情</span>
              <span className="text-[10px] text-slate-500">[02]</span>
            </a>
            <a 
              href="#projects-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-slate-300 hover:text-neon-pink border-b border-slate-900 flex justify-between uppercase"
            >
              <span>精选实践</span>
              <span className="text-[10px] text-slate-500">[03]</span>
            </a>
            <a 
              href="#contact-section" 
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-slate-300 hover:text-acid-yellow border-b border-slate-900 flex justify-between uppercase"
            >
              <span>建立连接</span>
              <span className="text-[10px] text-slate-500">[04]</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Landing Main Segment */}
      <main className="w-full flex flex-col">
        
        {/* Hero Entry Panel */}
        <AcidHero />

        {/* Academic major background & critical manifesto & Resume block with PDF generation */}
        <BioSection 
          about={portfolioData.about} 
          resume={portfolioData.resume} 
          isAdmin={isEditMode} 
          onTriggerEdit={triggerOpenAdminSection} 
          onUpdateSkillLevel={handleUpdateSkillLevel}
          onUploadAvatar={handleUploadAvatar}
          onUpdateAbout={handleUpdateAbout}
          onUpdateResume={handleUpdateResume}
        />

        {/* Academic interactive projects grids */}
        <ProjectsGrid 
          projects={portfolioData.projects} 
          isAdmin={isEditMode} 
          onTriggerEdit={triggerOpenAdminSection} 
          onUpdateProjects={handleUpdateProjects}
        />

        {/* Contact panel footer */}
        <NeonFooter 
          contact={portfolioData.contact} 
          isAdmin={isEditMode} 
          onTriggerEdit={triggerOpenAdminSection} 
          onUpdateContact={handleUpdateContact}
        />

      </main>

      {/* ADMIN CONSOLE COMPONENT */}
      <AdminEditor
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        data={portfolioData}
        onSave={handleSavePortfolioData}
        isAdmin={isAdmin}
        onLogin={handleAdminLogin}
        onLogout={handleAdminLogout}
        initialTab={adminTab}
      />

      {/* CUSTOM RETRO PASSWORD UNLOCK MODAL */}
      <AnimatePresence>
        {showLoginPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-[99999] flex justify-center items-center p-4 font-mono text-xs select-text"
          >
            <motion.div
              initial={{ scale: 0.92, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 15 }}
              className="w-full max-w-sm bg-[#08080A] border-2 border-acid-green p-6 relative shadow-[0_0_25px_rgba(57,255,20,0.35)]"
            >
              <div className="text-[10px] text-acid-green tracking-widest uppercase font-extrabold mb-4 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 animate-pulse" />
                <span>【安全鉴权验证中枢】</span>
              </div>
              <h3 className="text-sm font-black text-white uppercase mb-4 leading-relaxed">
                输入专属密钥授权先锋学术管理与交互编辑权限
              </h3>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const success = handleAdminLogin(loginPasswordInput);
                if (success) {
                  setShowLoginPrompt(false);
                  setLoginPasswordInput("");
                } else {
                  alert("验证错误：专属密钥不匹配，请重新输入");
                }
              }}>
                <input
                  type="password"
                  autoFocus
                  required
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck="false"
                  autoComplete="off"
                  value={loginPasswordInput}
                  onChange={(e) => setLoginPasswordInput(e.target.value)}
                  placeholder="请输入授权访问密码"
                  className="w-full bg-black border-2 border-slate-800 text-acid-green font-bold p-3 mb-4 focus:border-acid-green focus:outline-none text-center tracking-wider text-sm placeholder:text-slate-700"
                />
                
                <div className="flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowLoginPrompt(false);
                      setLoginPasswordInput("");
                    }}
                    className="flex-1 py-2 bg-neutral-900 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-500 uppercase transition-colors font-bold cursor-pointer"
                  >
                    取消返回
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-1.5 bg-acid-green text-black border-2 border-black font-extrabold uppercase transition-all hover:bg-white glow-green cursor-pointer text-xs"
                  >
                    密钥校验
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PRINT-ONLY RESUME DUMMY LAYOUT NODE FOR REAL VECTOR PDF EXTRACTION */}
      <PrintResume 
        resume={portfolioData.resume} 
        about={portfolioData.about} 
        contact={portfolioData.contact} 
      />

      {/* Floating Action Helper Bar for Edit Mode Exiting */}
      {isEditMode && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-[#08080c] border-2 border-acid-green px-5 py-3.5 z-50 flex flex-col sm:flex-row items-center gap-4 shadow-[0_0_30px_rgba(57,255,20,0.4)] font-mono text-xs text-white max-w-lg w-[90%]">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-acid-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-acid-green"></span>
            </span>
            <span className="font-extrabold tracking-wider">正在编辑 // 所有修改已即时存入数据库</span>
          </div>
          <button
            onClick={() => handleToggleEditMode(false)}
            className="w-full sm:w-auto bg-acid-green text-black px-4 py-1.5 font-black uppercase tracking-wider hover:bg-white hover:text-black transition-colors cursor-pointer border border-black text-[11px]"
          >
            完成修改并预览正常页面
          </button>
        </div>
      )}

    </div>
  );
}
