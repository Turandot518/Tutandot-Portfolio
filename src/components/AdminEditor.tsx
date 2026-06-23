import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { X, Save, Plus, Trash, ArrowUp, ArrowDown, Upload, Terminal, Eye, Lock, ShieldCheck } from "lucide-react";
import { PortfolioData, Project, ProjectElement, EducationItem, WorkItem, SkillItem, AwardItem } from "../types";

interface AdminEditorProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
  onSave: (newData: PortfolioData) => Promise<void>;
  isAdmin: boolean;
  onLogin: (pass: string) => boolean;
  onLogout: () => void;
  initialTab?: string;
}

export default function AdminEditor({
  isOpen,
  onClose,
  data,
  onSave,
  isAdmin,
  onLogin,
  onLogout,
  initialTab = "about"
}: AdminEditorProps) {
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [passcode, setPasscode] = useState("");
  const [passError, setPassError] = useState<string | null>(null);

  // Local copy of portfolio data for editing
  const [editedData, setEditedData] = useState<PortfolioData | null>(null);
  const [uploadLoading, setUploadLoading] = useState<string | null>(null); // tracks active element ID loading

  useEffect(() => {
    if (data) {
      setEditedData(JSON.parse(JSON.stringify(data)));
    }
  }, [data, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  // Handle Passcode verification
  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(passcode);
    if (success) {
      setPassError(null);
      setPasscode("");
    } else {
      setPassError("INVALID_NODE_PASSCODE // 访问拒绝");
    }
  };

  const handleSaveAll = async () => {
    if (!editedData) return;
    try {
      await onSave(editedData);
      onClose();
    } catch (err: any) {
      alert("Error saving: " + err.message);
    }
  };

  // Generic Base64 image upload coordinator
  const uploadImageToServer = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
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
          if (json.success) {
            resolve(json.url);
          } else {
            reject(new Error(json.error || "Upload failed"));
          }
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  };

  // Helper handling file uploads directly
  const triggerImageUpload = async (file: File, callback: (url: string) => void, elementId?: string) => {
    if (!file) return;
    const progressId = elementId || "cover";
    setUploadLoading(progressId);
    try {
      const url = await uploadImageToServer(file);
      callback(url);
    } catch (err: any) {
      alert("Asset upload failed: " + err.message);
    } finally {
      setUploadLoading(null);
    }
  };

  // --- ABOUT EDITORS ---
  const updateAboutField = (key: string, value: any) => {
    if (!editedData) return;
    setEditedData({
      ...editedData,
      about: {
        ...editedData.about,
        [key]: value
      }
    });
  };

  const updateManifesto = (index: number, key: "chinese" | "english", value: string) => {
    if (!editedData) return;
    const newManifestos = [...editedData.about.manifestos];
    newManifestos[index] = { ...newManifestos[index], [key]: value };
    setEditedData({
      ...editedData,
      about: {
        ...editedData.about,
        manifestos: newManifestos
      }
    });
  };

  // --- RESUME EDITORS ---
  // Education
  const handleAddEdu = () => {
    if (!editedData) return;
    const newItem: EducationItem = {
      id: "edu-" + Date.now(),
      school: "新学院",
      schoolEn: "New Institute",
      major: "新专业",
      majorEn: "New Major",
      degree: "学位",
      degreeEn: "Degree",
      years: "2024 - 2026",
      details: "专业细节内容"
    };
    setEditedData({
      ...editedData,
      resume: {
        ...editedData.resume,
        education: [...editedData.resume.education, newItem]
      }
    });
  };

  const handleUpdateEdu = (id: string, key: keyof EducationItem, value: string) => {
    if (!editedData) return;
    const list = editedData.resume.education.map(item => {
      if (item.id === id) {
        return { ...item, [key]: value };
      }
      return item;
    });
    setEditedData({
      ...editedData,
      resume: { ...editedData.resume, education: list }
    });
  };

  const handleRemoveEdu = (id: string) => {
    if (!editedData) return;
    setEditedData({
      ...editedData,
      resume: {
        ...editedData.resume,
        education: editedData.resume.education.filter(item => item.id !== id)
      }
    });
  };

  // Work
  const handleAddWork = () => {
    if (!editedData) return;
    const newItem: WorkItem = {
      id: "work-" + Date.now(),
      company: "新科技研究群",
      companyEn: "New Studio Corp",
      role: "新媒体研究员",
      roleEn: "Media Architect",
      years: "2026",
      points: ["主导技术转译开发。"],
      pointsEn: ["Led critical technology translation pipelines."]
    };
    setEditedData({
      ...editedData,
      resume: {
        ...editedData.resume,
        work: [...editedData.resume.work, newItem]
      }
    });
  };

  const handleUpdateWork = (id: string, key: keyof WorkItem, value: any) => {
    if (!editedData) return;
    const list = editedData.resume.work.map(item => {
      if (item.id === id) {
        return { ...item, [key]: value };
      }
      return item;
    });
    setEditedData({
      ...editedData,
      resume: { ...editedData.resume, work: list }
    });
  };

  const handleRemoveWork = (id: string) => {
    if (!editedData) return;
    setEditedData({
      ...editedData,
      resume: {
        ...editedData.resume,
        work: editedData.resume.work.filter(item => item.id !== id)
      }
    });
  };

  // Skills
  const handleAddSkill = () => {
    if (!editedData) return;
    const newItem: SkillItem = {
      id: "skill-" + Date.now(),
      name: "新技能 Vector",
      category: "Hardware",
      level: 80
    };
    setEditedData({
      ...editedData,
      resume: {
        ...editedData.resume,
        skills: [...editedData.resume.skills, newItem]
      }
    });
  };

  const handleUpdateSkill = (id: string, key: keyof SkillItem, value: any) => {
    if (!editedData) return;
    const list = editedData.resume.skills.map(item => {
      if (item.id === id) {
        return { ...item, [key]: value };
      }
      return item;
    });
    setEditedData({
      ...editedData,
      resume: { ...editedData.resume, skills: list }
    });
  };

  const handleRemoveSkill = (id: string) => {
    if (!editedData) return;
    setEditedData({
      ...editedData,
      resume: {
        ...editedData.resume,
        skills: editedData.resume.skills.filter(item => item.id !== id)
      }
    });
  };

  const handleAddAward = () => {
    if (!editedData) return;
    const newItem: AwardItem = {
      id: "award-" + Date.now(),
      title: "新奖项",
      titleEn: "New Award/Honor",
      year: "2025",
      details: "关于奖项的细节描述"
    };
    setEditedData({
      ...editedData,
      resume: {
        ...editedData.resume,
        awards: [...(editedData.resume.awards || []), newItem]
      }
    });
  };

  const handleUpdateAward = (id: string, key: keyof AwardItem, value: string) => {
    if (!editedData) return;
    const list = (editedData.resume.awards || []).map(item => {
      if (item.id === id) {
        return { ...item, [key]: value };
      }
      return item;
    });
    setEditedData({
      ...editedData,
      resume: { ...editedData.resume, awards: list }
    });
  };

  const handleRemoveAward = (id: string) => {
    if (!editedData) return;
    setEditedData({
      ...editedData,
      resume: {
        ...editedData.resume,
        awards: (editedData.resume.awards || []).filter(item => item.id !== id)
      }
    });
  };

  // --- PORTFOLIO EDITORS ---
  const handleAddProject = () => {
    if (!editedData) return;
    const newProject: Project = {
      id: "project-" + Date.now(),
      title: "《新建先锋项目》",
      englishTitle: "New Speculative Art Title",
      type: "交互装置 / 硬件交互 / 算法艺术",
      category: "交互设计",
      year: "2026",
      description: "这是一个关于硅基算法和身体感应的先锋研究作品。",
      englishDescription: "An avant-garde media installation investigating silicon algorithms and sensory computing.",
      techStack: ["Arduino Micro-controllers", "Synthetic Soundscape", "Besepoke Interfaces"],
      concept: "媒介哲学批判：代码并不虚无，在它与物理传感器的结合之间产生真正的精神共振。",
      englishConcept: "Speculative techne: code is not transparent; structural feedback materializes raw visceral intelligence.",
      image: "/assets/images/holographic_eye_tech_1781510654958.jpg",
      bgColor: "from-[#080210] to-[#040008]",
      neonColor: "text-acid-green border-acid-green/40 shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_25px_rgba(57,255,20,0.6)]",
      elements: []
    };
    setEditedData({
      ...editedData,
      projects: [newProject, ...editedData.projects]
    });
  };

  const handleUpdateProjectMeta = (id: string, key: keyof Project, value: any) => {
    if (!editedData) return;
    const list = editedData.projects.map(p => {
      if (p.id === id) {
        return { ...p, [key]: value };
      }
      return p;
    });
    setEditedData({ ...editedData, projects: list });
  };

  const handleRemoveProject = (id: string) => {
    if (!editedData) return;
    if (confirm("Confirm deleting this physical project database record?")) {
      setEditedData({
        ...editedData,
        projects: editedData.projects.filter(p => p.id !== id)
      });
    }
  };

  // Reordering array values helper
  const moveProject = (index: number, direction: "up" | "down") => {
    if (!editedData) return;
    const swapWith = direction === "up" ? index - 1 : index + 1;
    if (swapWith < 0 || swapWith >= editedData.projects.length) return;
    const list = [...editedData.projects];
    const temp = list[index];
    list[index] = list[swapWith];
    list[swapWith] = temp;
    setEditedData({ ...editedData, projects: list });
  };

  // Detailed Projects Blocks Management ("自由决定文字和图片放在哪里，放多少")
  const handleAddProjectElement = (projectId: string, type: "text" | "image") => {
    if (!editedData) return;
    const newElement: ProjectElement = {
      id: "el-" + Date.now() + Math.random().toString(36).substring(4, 8),
      type,
      contentCn: type === "text" ? "【在此输入中文描述段落】" : "【图片描述】",
      contentEn: type === "text" ? "[Input English narrative block here]" : "[Graphic metadata]",
      imageSrc: type === "image" ? "assets/images/holographic_eye_tech_1781510654958.jpg" : undefined,
      layout: type === "text" ? "full" : "centered"
    };

    const list = editedData.projects.map(p => {
      if (p.id === projectId) {
        const elements = p.elements ? [...p.elements, newElement] : [newElement];
        return { ...p, elements };
      }
      return p;
    });
    setEditedData({ ...editedData, projects: list });
  };

  const handleUpdateProjectElement = (projectId: string, elementId: string, key: keyof ProjectElement, value: any) => {
    if (!editedData) return;
    const list = editedData.projects.map(p => {
      if (p.id === projectId && p.elements) {
        const elements = p.elements.map(el => {
          if (el.id === elementId) {
            return { ...el, [key]: value };
          }
          return el;
        });
        return { ...p, elements };
      }
      return p;
    });
    setEditedData({ ...editedData, projects: list });
  };

  const handleRemoveProjectElement = (projectId: string, elementId: string) => {
    if (!editedData) return;
    const list = editedData.projects.map(p => {
      if (p.id === projectId && p.elements) {
        const elements = p.elements.filter(el => el.id !== elementId);
        return { ...p, elements };
      }
      return p;
    });
    setEditedData({ ...editedData, projects: list });
  };

  const moveProjectElement = (projectId: string, elementIndex: number, direction: "up" | "down") => {
    if (!editedData || !editedData.projects) return;
    const swapWith = direction === "up" ? elementIndex - 1 : elementIndex + 1;
    
    const list = editedData.projects.map(p => {
      if (p.id === projectId && p.elements) {
        if (swapWith < 0 || swapWith >= p.elements.length) return p;
        const elements = [...p.elements];
        const temp = elements[elementIndex];
        elements[elementIndex] = elements[swapWith];
        elements[swapWith] = temp;
        return { ...p, elements };
      }
      return p;
    });
    setEditedData({ ...editedData, projects: list });
  };

  // --- CONTACT EDITORS ---
  const updateContactField = (key: string, value: string) => {
    if (!editedData) return;
    setEditedData({
      ...editedData,
      contact: {
        ...editedData.contact,
        [key]: value
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8 font-mono select-text">
      
      {!isAdmin ? (
        /* Password Verification Overlay */
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-zinc-950 border-4 border-acid-green max-w-md w-full p-8 text-center text-slate-200"
        >
          <div className="flex justify-center mb-4 text-acid-green">
            <Lock className="w-12 h-12" />
          </div>
          <h2 className="font-display text-2xl font-black uppercase tracking-widest text-white mb-2">
            ADMIN_SHELL_LOCK
          </h2>
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-6 leading-relaxed">
            Please authenticate with the core cryptographic password keys to unlock page customization mode components.
          </p>

          <form onSubmit={handleVerify} className="space-y-4">
            <input
              type="password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck="false"
              autoComplete="off"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="ENTER PASSCODE (e.g. tldcooest)"
              className="w-full bg-black border-2 border-slate-800 focus:border-acid-green text-center text-sm p-3.5 focus:outline-none placeholder-slate-600 font-bold"
              required
            />
            {passError && (
              <p className="text-xs text-red-500 font-bold tracking-widest uppercase animate-pulse">{passError}</p>
            )}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-1/2 bg-zinc-900 border-2 border-slate-700 hover:bg-slate-800 text-slate-300 py-3 text-xs font-black uppercase"
              >
                Exit // 退出
              </button>
              <button
                type="submit"
                className="w-1/2 bg-acid-green text-black border-2 border-black font-black py-3 text-xs tracking-widest uppercase glow-green"
              >
                RUN // 解锁
              </button>
            </div>
          </form>
        </motion.div>
      ) : (
        /* Main Complex Admin Control center */
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-[#0A0A0A] border-4 border-acid-green w-full max-w-6xl h-[90vh] flex flex-col justify-between overflow-hidden relative"
        >
          {/* Top Panel Header */}
          <div className="bg-zinc-950 border-b-2 border-acid-green p-4 md:px-6 flex justify-between items-center flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-acid-green animate-pulse" />
              <div className="text-left">
                <span className="text-acid-green text-xs font-black uppercase tracking-widest block leading-none">
                  ADMIN_PORTAL // 开发者管理模式
                </span>
                <span className="text-[10px] text-slate-500 uppercase leading-none mt-1 inline-block">
                  AUTHORIZED SYSADMIN (tldcooest)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onLogout}
                className="px-3 py-1.5 bg-red-950/20 hover:bg-red-950 text-red-400 text-[10px] border border-red-800 transition-all font-bold uppercase"
              >
                LOGOUT // 撤销对齐
              </button>
              <button
                onClick={onClose}
                className="p-1.5 bg-acid-green hover:bg-white text-black font-bold border border-black hover:border-white transition-colors"
                title="Discard pending changes and Exit"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body Content with Sidebar and Editor Workspace */}
          <div className="flex-grow flex flex-col lg:flex-row overflow-hidden relative">
            
            {/* Left Nav menu */}
            <div className="w-full lg:w-56 bg-zinc-950 border-b-2 lg:border-b-0 lg:border-r-2 border-slate-900 p-2 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible shrink-0">
              <button
                onClick={() => setActiveTab("about")}
                className={`px-4 py-3 text-left text-xs uppercase font-extrabold border transition-all truncate whitespace-nowrap ${
                  activeTab === "about"
                    ? "bg-acid-green text-black border-black font-black glow-green"
                    : "bg-black text-slate-400 border-slate-900 hover:border-slate-700 hover:text-white"
                }`}
              >
                About Profile // 履历
              </button>
              <button
                onClick={() => setActiveTab("resume")}
                className={`px-4 py-3 text-left text-xs uppercase font-extrabold border transition-all truncate whitespace-nowrap ${
                  activeTab === "resume"
                    ? "bg-acid-green text-black border-black font-black glow-green"
                    : "bg-black text-slate-400 border-slate-900 hover:border-slate-700 hover:text-white"
                }`}
              >
                Resume Node // CV
              </button>
              <button
                onClick={() => setActiveTab("portfolio")}
                className={`px-4 py-3 text-left text-xs uppercase font-extrabold border transition-all truncate whitespace-nowrap ${
                  activeTab === "portfolio"
                    ? "bg-acid-green text-black border-black font-black glow-green"
                    : "bg-black text-slate-400 border-slate-900 hover:border-slate-700 hover:text-white"
                }`}
              >
                Archive // 作品管理
              </button>
              <button
                onClick={() => setActiveTab("contact")}
                className={`px-4 py-3 text-left text-xs uppercase font-extrabold border transition-all truncate whitespace-nowrap ${
                  activeTab === "contact"
                    ? "bg-acid-green text-black border-black font-black glow-green"
                    : "bg-black text-slate-400 border-slate-900 hover:border-slate-700 hover:text-white"
                }`}
              >
                Contact Data // 链接
              </button>
            </div>

            {/* Right Editor Area */}
            <div className="flex-grow p-6 md:p-8 overflow-y-auto bg-[#0C0C0C] space-y-6 text-left relative text-sm scrollbar">
              {editedData && (
                <>
                  {/* TAB 1: ABOUT DETAILS */}
                  {activeTab === "about" && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-800 pb-2">
                        <h3 className="text-base text-white font-extrabold uppercase">[PROFILE_PARAMETERS] // 个人核心信息</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs text-slate-400 font-bold uppercase">Name (CH) // 姓名</label>
                          <input
                            type="text"
                            value={editedData.about.name}
                            onChange={(e) => updateAboutField("name", e.target.value)}
                            className="w-full bg-black border border-slate-800 text-slate-100 p-2.5 text-xs font-bold focus:border-acid-green focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs text-slate-400 font-bold uppercase">Name (EN) // 拼音名</label>
                          <input
                            type="text"
                            value={editedData.about.englishName}
                            onChange={(e) => updateAboutField("englishName", e.target.value)}
                            className="w-full bg-black border border-slate-800 text-slate-100 p-2.5 text-xs font-bold focus:border-acid-green focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs text-slate-400 font-bold uppercase">Title // 主标题</label>
                          <input
                            type="text"
                            value={editedData.about.title}
                            onChange={(e) => updateAboutField("title", e.target.value)}
                            className="w-full bg-black border border-slate-800 text-slate-100 p-2.5 text-xs font-bold focus:border-acid-green focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs text-slate-400 font-bold uppercase">Subtitle // 副标题</label>
                          <input
                            type="text"
                            value={editedData.about.subtitle}
                            onChange={(e) => updateAboutField("subtitle", e.target.value)}
                            className="w-full bg-black border border-slate-800 text-slate-100 p-2.5 text-xs font-bold focus:border-acid-green focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Headshot Avatar Image Handler */}
                      <div className="bg-zinc-950 p-4 border border-slate-900 rounded space-y-3">
                        <label className="text-xs text-acid-green font-bold uppercase block">Headshot Avatar // 头像图片</label>
                        <div className="flex items-center gap-4">
                          <img 
                            src={editedData.about.avatar} 
                            alt="Avatar" 
                            className="w-16 h-16 border border-acid-green object-cover"
                          />
                          <div className="space-y-1.5 flex-grow">
                            <input
                              type="text"
                              value={editedData.about.avatar}
                              onChange={(e) => updateAboutField("avatar", e.target.value)}
                              className="w-full bg-black border border-slate-800 text-slate-300 p-2 text-xs font-mono focus:outline-none"
                              placeholder="Avatar image path or URL"
                            />
                            <div className="flex items-center gap-2">
                              <label className="px-3 py-1.5 bg-[#121212] border border-slate-850 hover:border-acid-green hover:text-white text-[10px] uppercase font-bold cursor-pointer flex items-center gap-1.5 transition-all text-slate-400">
                                <Upload className="w-3.5 h-3.5" />
                                Upload Avatar // 本地上传
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    if (e.target.files?.[0]) {
                                      triggerImageUpload(e.target.files[0], (url) => {
                                        updateAboutField("avatar", url);
                                      }, "avatar");
                                    }
                                  }}
                                />
                              </label>
                              {uploadLoading === "avatar" && <span className="text-[10px] text-acid-green font-bold animate-pulse uppercase">UPLOADING...</span>}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Global Bio Narrative */}
                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-400 font-bold uppercase block">Personal Bio // 个人学术简介</label>
                        <textarea
                          rows={4}
                          value={editedData.about.bio}
                          onChange={(e) => updateAboutField("bio", e.target.value)}
                          className="w-full bg-black border border-slate-800 text-slate-100 p-3 text-xs leading-relaxed focus:border-acid-green focus:outline-none scrollbar"
                        />
                      </div>

                      {/* Manifestos list */}
                      <div className="space-y-4 pt-2">
                        <label className="text-xs text-acid-green font-black uppercase tracking-wider block">Manifestos Paragraphs // 批判思想条目</label>
                        {editedData.about.manifestos.map((m, idx) => (
                          <div key={idx} className="bg-zinc-950 p-4 border border-slate-900 space-y-3">
                            <span className="text-[10px] text-slate-500 font-bold">PARAGRAPH 0{idx + 1} //</span>
                            <div className="space-y-2">
                              <textarea
                                placeholder="Chinese paragraph text"
                                value={m.chinese}
                                onChange={(e) => updateManifesto(idx, "chinese", e.target.value)}
                                className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none focus:border-acid-green"
                                rows={2}
                              />
                              <textarea
                                placeholder="English paragraph text"
                                value={m.english}
                                onChange={(e) => updateManifesto(idx, "english", e.target.value)}
                                className="w-full bg-black border border-slate-800 text-slate-400 p-2 text-xs font-mono focus:outline-none focus:border-acid-green"
                                rows={2}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 2: RESUME (CV) */}
                  {activeTab === "resume" && (
                    <div className="space-y-8">
                      {/* Education list */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                          <h3 className="text-base text-white font-extrabold uppercase">[EDUCATION_STEM] // 教育经历</h3>
                          <button
                            onClick={handleAddEdu}
                            className="px-3 py-1 bg-[#121212] border border-acid-green text-acid-green hover:bg-acid-green hover:text-black hover:border-black font-bold text-[10px] uppercase flex items-center gap-1 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Edu // 新增
                          </button>
                        </div>

                        <div className="space-y-4">
                          {editedData.resume.education.map((item) => (
                            <div key={item.id} className="bg-zinc-950 border border-slate-850 p-4 relative space-y-3">
                              <button
                                onClick={() => handleRemoveEdu(item.id)}
                                className="absolute top-4 right-4 text-red-400 hover:text-red-500 p-1"
                                title="Delete education item"
                              >
                                <Trash className="w-4 h-4" />
                              </button>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Years // 年份</label>
                                  <input
                                    type="text"
                                    value={item.years}
                                    onChange={(e) => handleUpdateEdu(item.id, "years", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">School // 学府</label>
                                  <input
                                    type="text"
                                    value={item.school}
                                    onChange={(e) => handleUpdateEdu(item.id, "school", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">School (EN)</label>
                                  <input
                                    type="text"
                                    value={item.schoolEn}
                                    onChange={(e) => handleUpdateEdu(item.id, "schoolEn", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-400 p-2 text-xs font-mono focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Major // 院系专业</label>
                                  <input
                                    type="text"
                                    value={item.major}
                                    onChange={(e) => handleUpdateEdu(item.id, "major", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Major (EN)</label>
                                  <input
                                    type="text"
                                    value={item.majorEn}
                                    onChange={(e) => handleUpdateEdu(item.id, "majorEn", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-400 p-2 text-xs font-mono focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Degree // 学位</label>
                                  <input
                                    type="text"
                                    value={item.degree}
                                    onChange={(e) => handleUpdateEdu(item.id, "degree", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold block">Details // 业绩细节 (CN)</label>
                                <textarea
                                  value={item.details}
                                  onChange={(e) => handleUpdateEdu(item.id, "details", e.target.value)}
                                  className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  rows={2}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Work experience list */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                          <h3 className="text-base text-white font-extrabold uppercase">[WORK_COLLAB_TRACE] // 工作与合作经历</h3>
                          <button
                            onClick={handleAddWork}
                            className="px-3 py-1 bg-[#121212] border border-acid-green text-acid-green hover:bg-acid-green hover:text-black hover:border-black font-bold text-[10px] uppercase flex items-center gap-1 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Work // 新增
                          </button>
                        </div>

                        <div className="space-y-6">
                          {editedData.resume.work.map((item) => (
                            <div key={item.id} className="bg-zinc-950 border border-slate-850 p-4 relative space-y-4">
                              <button
                                onClick={() => handleRemoveWork(item.id)}
                                className="absolute top-4 right-4 text-red-400 hover:text-red-500 p-1"
                                title="Delete work item"
                              >
                                <Trash className="w-4 h-4" />
                              </button>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Company / Studio // 机构组织</label>
                                  <input
                                    type="text"
                                    value={item.company}
                                    onChange={(e) => handleUpdateWork(item.id, "company", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block font-mono">Company / Studio (EN)</label>
                                  <input
                                    type="text"
                                    value={item.companyEn}
                                    onChange={(e) => handleUpdateWork(item.id, "companyEn", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-400 p-2 text-xs font-mono focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Role // 角色岗位</label>
                                  <input
                                    type="text"
                                    value={item.role}
                                    onChange={(e) => handleUpdateWork(item.id, "role", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block font-mono">Role (EN)</label>
                                  <input
                                    type="text"
                                    value={item.roleEn}
                                    onChange={(e) => handleUpdateWork(item.id, "roleEn", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-400 p-2 text-xs font-mono focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Years // 年度范围</label>
                                  <input
                                    type="text"
                                    value={item.years}
                                    onChange={(e) => handleUpdateWork(item.id, "years", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                              </div>

                              {/* Multi-points strings editing */}
                              <div className="space-y-2">
                                <label className="text-[10px] text-slate-500 font-bold block">Achievement Bullets // 经历要点详情 (one item per line)</label>
                                <textarea
                                  value={item.points.join("\n")}
                                  onChange={(e) => handleUpdateWork(item.id, "points", e.target.value.split("\n"))}
                                  placeholder="Type each point on a new line..."
                                  className="w-full bg-black border border-slate-800 text-slate-200 p-2.5 text-xs focus:outline-none"
                                  rows={3}
                                />
                                <textarea
                                  value={item.pointsEn?.join("\n") || ""}
                                  onChange={(e) => handleUpdateWork(item.id, "pointsEn", e.target.value.split("\n"))}
                                  placeholder="Type each english point on a new line..."
                                  className="w-full bg-black border border-slate-800 text-slate-400 p-2.5 text-xs font-mono focus:outline-none"
                                  rows={3}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Skills list */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                          <h3 className="text-base text-white font-extrabold uppercase">[SKILLS_MATRIX] // 技能图谱与熟练度</h3>
                          <button
                            onClick={handleAddSkill}
                            className="px-3 py-1 bg-[#121212] border border-acid-green text-acid-green hover:bg-acid-green hover:text-black hover:border-black font-bold text-[10px] uppercase flex items-center gap-1 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Skill // 新增
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {editedData.resume.skills.map((skill) => (
                            <div key={skill.id} className="bg-zinc-950 border border-slate-850 p-4 relative flex items-center gap-4">
                              <button
                                onClick={() => handleRemoveSkill(skill.id)}
                                className="absolute top-2 right-2 text-red-500 hover:text-red-400 p-1"
                              >
                                <Trash className="w-3.5 h-3.5" />
                              </button>

                              <div className="flex-grow space-y-2">
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="text-[9px] text-slate-500 font-bold block uppercase">Skill Name // 技能名称</label>
                                    <input
                                      type="text"
                                      value={skill.name}
                                      onChange={(e) => handleUpdateSkill(skill.id, "name", e.target.value)}
                                      className="w-full bg-black border border-slate-800 text-slate-100 p-1.5 text-xs focus:outline-none"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[9px] text-slate-500 font-bold block uppercase">Category // 分组</label>
                                    <input
                                      type="text"
                                      value={skill.category}
                                      onChange={(e) => handleUpdateSkill(skill.id, "category", e.target.value)}
                                      className="w-full bg-black border border-slate-800 text-slate-300 p-1.5 text-xs focus:outline-none"
                                    />
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                                    <span>PROFICIENCY LEVEL // 熟练程度</span>
                                    <span className="text-acid-green font-bold">{skill.level}%</span>
                                  </div>
                                  <input
                                    type="range"
                                    min="1"
                                    max="100"
                                    value={skill.level}
                                    onChange={(e) => handleUpdateSkill(skill.id, "level", parseInt(e.target.value))}
                                    className="w-full accent-acid-green cursor-ew-resize bg-zinc-900"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Awards and Honours */}
                      <div className="space-y-4 pt-4 border-t border-slate-900">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                          <h3 className="text-base text-white font-extrabold uppercase">[HONORS_MATRIX] // 曾获奖项</h3>
                          <button
                            onClick={handleAddAward}
                            className="px-3 py-1 bg-[#121212] border border-acid-green text-acid-green hover:bg-acid-green hover:text-black hover:border-black font-bold text-[10px] uppercase flex items-center gap-1 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Award // 新增奖项
                          </button>
                        </div>

                        <div className="space-y-4">
                          {(editedData.resume.awards || []).map((item) => (
                            <div key={item.id} className="bg-zinc-950 border border-slate-850 p-4 relative space-y-3">
                              <button
                                onClick={() => handleRemoveAward(item.id)}
                                className="absolute top-4 right-4 text-red-105 hover:text-red-400 p-1"
                                title="Delete award item"
                              >
                                <Trash className="w-4 h-4" />
                              </button>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Year // 年份</label>
                                  <input
                                    type="text"
                                    value={item.year}
                                    onChange={(e) => handleUpdateAward(item.id, "year", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Award Title // 奖项名称</label>
                                  <input
                                    type="text"
                                    value={item.title}
                                    onChange={(e) => handleUpdateAward(item.id, "title", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[10px] text-slate-500 font-bold block">Award Title (EN)</label>
                                  <input
                                    type="text"
                                    value={item.titleEn || ""}
                                    onChange={(e) => handleUpdateAward(item.id, "titleEn", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold block">Details // 详情描述</label>
                                <textarea
                                  value={item.details || ""}
                                  onChange={(e) => handleUpdateAward(item.id, "details", e.target.value)}
                                  rows={2}
                                  className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none font-sans"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  )}

                  {/* TAB 3: PORTFOLIO */}
                  {activeTab === "portfolio" && (
                    <div className="space-y-8">
                      <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                        <h3 className="text-base text-white font-extrabold uppercase">[ARCHIVE_VAULT] // 作品库管理器</h3>
                        <button
                          onClick={handleAddProject}
                          className="px-4 py-2 bg-acid-green text-black border-2 border-black font-black text-xs uppercase flex items-center gap-1.5 glow-green"
                        >
                          <Plus className="w-4 h-4" />
                          Create New Project // 新设项目
                        </button>
                      </div>

                      <div className="space-y-12">
                        {editedData.projects.map((project, idx) => (
                          <div key={project.id} className="border-2 border-slate-800 bg-[#0E0E10] p-6 relative space-y-6">
                            
                            {/* Actions Header for Project Module */}
                            <div className="flex justify-between items-center border-b border-slate-900 pb-4">
                              <div className="flex items-center gap-2">
                                <span className="bg-acid-green text-black px-2 py-0.5 text-[10px] font-black uppercase">
                                  INDEX_{idx + 1}
                                </span>
                                <span className="text-[10px] font-mono text-slate-500">ID: {project.id}</span>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  disabled={idx === 0}
                                  onClick={() => moveProject(idx, "up")}
                                  className="p-1 border border-slate-800 bg-black text-slate-400 hover:text-white disabled:opacity-20 flex items-center"
                                  title="Move Project Up"
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  disabled={idx === editedData.projects.length - 1}
                                  onClick={() => moveProject(idx, "down")}
                                  className="p-1 border border-slate-800 bg-black text-slate-400 hover:text-white disabled:opacity-20 flex items-center"
                                  title="Move Project Down"
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleRemoveProject(project.id)}
                                  className="px-2.5 py-1.5 bg-red-950 text-red-400 text-[10px] border border-red-900 font-bold uppercase hover:bg-red-900 hover:text-white transition-all flex items-center gap-1 ml-4"
                                >
                                  <Trash className="w-3.5 h-3.5" />
                                  Delete
                                </button>
                              </div>
                            </div>

                            {/* Project Core Fields */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-500 font-bold block uppercase">Project Title (CN) // 中文标题</label>
                                <input
                                  type="text"
                                  value={project.title}
                                  onChange={(e) => handleUpdateProjectMeta(project.id, "title", e.target.value)}
                                  className="w-full bg-black border border-slate-800 text-slate-100 p-2 text-xs font-bold focus:border-acid-green focus:outline-none"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-500 font-bold block uppercase">English Title // 英文标题</label>
                                <input
                                  type="text"
                                  value={project.englishTitle}
                                  onChange={(e) => handleUpdateProjectMeta(project.id, "englishTitle", e.target.value)}
                                  className="w-full bg-black border border-slate-800 text-slate-100 p-2 text-xs font-bold focus:border-acid-green focus:outline-none"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-[10px] text-acid-green font-bold block uppercase">Project Category // 作品分类</label>
                                <select
                                  value={project.category || "交互设计"}
                                  onChange={(e) => handleUpdateProjectMeta(project.id, "category", e.target.value)}
                                  className="w-full bg-black border border-slate-800 text-slate-300 p-2 text-xs focus:border-acid-green focus:outline-none"
                                >
                                  <option value="交互设计">交互设计 / Interactive Design</option>
                                  <option value="空间设计">空间设计 / Spatial Design</option>
                                  <option value="平面设计">平面设计 / Graphic Design</option>
                                  <option value="视频剪辑">视频剪辑 / Video Editing</option>
                                  <option value="新媒体运营">新媒体运营 / New Media Operations</option>
                                </select>
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-500 font-bold block uppercase">Project Type // 媒介门类</label>
                                <input
                                  type="text"
                                  value={project.type}
                                  onChange={(e) => handleUpdateProjectMeta(project.id, "type", e.target.value)}
                                  className="w-full bg-black border border-slate-800 text-slate-300 p-2 text-xs focus:border-acid-green focus:outline-none"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-500 font-bold block uppercase">Creation Year // 创作年度</label>
                                <input
                                  type="text"
                                  value={project.year}
                                  onChange={(e) => handleUpdateProjectMeta(project.id, "year", e.target.value)}
                                  className="w-full bg-black border border-slate-800 text-slate-300 p-2 text-xs focus:border-acid-green focus:outline-none"
                                />
                              </div>
                            </div>

                            {/* Core Description fields */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold block uppercase">Primary description (CN) // 装置叙事中文</label>
                                <textarea
                                  value={project.description}
                                  onChange={(e) => handleUpdateProjectMeta(project.id, "description", e.target.value)}
                                  className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs leading-relaxed focus:outline-none"
                                  rows={3}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-slate-500 font-bold block uppercase font-mono">English narrative description (EN)</label>
                                <textarea
                                  value={project.englishDescription}
                                  onChange={(e) => handleUpdateProjectMeta(project.id, "englishDescription", e.target.value)}
                                  className="w-full bg-black border border-slate-800 text-slate-400 p-2 text-xs font-mono leading-relaxed focus:outline-none"
                                  rows={3}
                                />
                              </div>
                            </div>

                            {/* Concept statement editors */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-zinc-950 p-4 border border-slate-900">
                              <div className="space-y-1">
                                <label className="text-[10px] text-acid-green font-bold block uppercase">Conceptual philosophy (CN) // 哲学概念阐述</label>
                                <textarea
                                  value={project.concept}
                                  onChange={(e) => handleUpdateProjectMeta(project.id, "concept", e.target.value)}
                                  className="w-full bg-black border border-slate-805 text-slate-200 p-2 text-xs focus:outline-none"
                                  rows={2}
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[10px] text-acid-green font-bold block uppercase font-mono">Conceptual theory statement (EN)</label>
                                <textarea
                                  value={project.englishConcept}
                                  onChange={(e) => handleUpdateProjectMeta(project.id, "englishConcept", e.target.value)}
                                  className="w-full bg-black border border-slate-805 text-slate-400 p-2 text-xs font-mono focus:outline-none"
                                  rows={2}
                                />
                              </div>
                            </div>

                            {/* Project cover handler */}
                            <div className="space-y-2 border border-slate-850 p-4">
                              <label className="text-[10px] text-slate-400 font-bold block uppercase">Project Cover Image Path // 作品集项目封面</label>
                              <div className="flex items-center gap-4">
                                <img src={project.image} alt="Project" className="w-20 h-12 object-cover border border-slate-800 grayscale"/>
                                <div className="flex-grow space-y-1.5">
                                  <input
                                    type="text"
                                    value={project.image}
                                    onChange={(e) => handleUpdateProjectMeta(project.id, "image", e.target.value)}
                                    className="w-full bg-black border border-slate-800 text-slate-300 p-1.5 text-xs font-mono focus:outline-none"
                                  />
                                  <div className="flex items-center gap-2">
                                    <label className="px-3 py-1 bg-[#121212] border border-slate-800 hover:border-acid-green text-[9px] uppercase font-bold cursor-pointer transition-colors flex items-center gap-1.5">
                                      <Upload className="w-3 h-3" />
                                      Upload Cover // 本地上传
                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(e) => {
                                          if (e.target.files?.[0]) {
                                            triggerImageUpload(e.target.files[0], (url) => {
                                              handleUpdateProjectMeta(project.id, "image", url);
                                            }, `${project.id}-cover`);
                                          }
                                        }}
                                      />
                                    </label>
                                    {uploadLoading === `${project.id}-cover` && <span className="text-[9px] text-acid-green font-bold animate-pulse">UPLOADING...</span>}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Tech stack comma separated */}
                            <div className="space-y-1.5">
                              <label className="text-[10px] text-slate-400 font-bold block uppercase">Technology Pipeline Stack // 系统及软硬件构成 (comma-separated)</label>
                              <input
                                type="text"
                                value={project.techStack.join(", ")}
                                onChange={(e) => handleUpdateProjectMeta(project.id, "techStack", e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                                className="w-full bg-black border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none"
                              />
                            </div>

                            {/* UNIQUE: Dynamic layout elements ("自由决定文字和图片放在哪里，放多少") */}
                            <div className="space-y-4 border-t-2 border-dashed border-slate-900 pt-6">
                              <div className="flex justify-between items-center bg-[#111] p-3 border border-slate-850">
                                <div>
                                  <span className="text-xs text-white uppercase font-extrabold block">↳ SPEC_LAYOUT_ELEMENTS // 自定义内页流线布局</span>
                                  <span className="text-[9px] text-slate-500 uppercase font-semibold">Decide text/images amount and positions dynamically for project deconstruction</span>
                                </div>
                                <div className="flex items-center gap-2 font-mono">
                                  <button
                                    type="button"
                                    onClick={() => handleAddProjectElement(project.id, "text")}
                                    className="px-2.5 py-1 text-[9px] bg-black text-slate-300 border border-slate-700 hover:border-acid-green hover:text-white transition-colors flex items-center gap-1 uppercase font-bold"
                                  >
                                    + Add Text Block
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleAddProjectElement(project.id, "image")}
                                    className="px-2.5 py-1 text-[9px] bg-black text-slate-300 border border-slate-700 hover:border-acid-green hover:text-white transition-colors flex items-center gap-1 uppercase font-bold"
                                  >
                                    + Add Image Block
                                  </button>
                                </div>
                              </div>

                              {/* Rendering individual dynamic layout elements */}
                              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
                                {project.elements && project.elements.length > 0 ? (
                                  project.elements.map((el, elIdx) => (
                                    <div key={el.id} className="bg-zinc-950 p-4 border border-slate-900 relative space-y-3">
                                      
                                      {/* Element Actions Bar */}
                                      <div className="flex justify-between items-center border-b border-dark-bg/80 pb-2 mb-2 text-[10px]">
                                        <span className="font-bold text-acid-green uppercase">
                                          Element_0{elIdx + 1} // [{el.type.toUpperCase()}]
                                        </span>
                                        <div className="flex items-center gap-1.5">
                                          <button
                                            disabled={elIdx === 0}
                                            onClick={() => moveProjectElement(project.id, elIdx, "up")}
                                            className="p-1 bg-black text-slate-400 hover:text-white disabled:opacity-25"
                                            title="Move Up"
                                          >
                                            <ArrowUp className="w-3 h-3" />
                                          </button>
                                          <button
                                            disabled={elIdx === project.elements!.length - 1}
                                            onClick={() => moveProjectElement(project.id, elIdx, "down")}
                                            className="p-1 bg-black text-slate-400 hover:text-white disabled:opacity-25"
                                            title="Move Down"
                                          >
                                            <ArrowDown className="w-3 h-3" />
                                          </button>
                                          <button
                                            onClick={() => handleRemoveProjectElement(project.id, el.id)}
                                            className="p-1 text-red-400 hover:text-red-500 hover:bg-red-950/20 ml-2"
                                            title="Delete block"
                                          >
                                            <Trash className="w-3 h-3" />
                                          </button>
                                        </div>
                                      </div>

                                      {/* Fields rendering by type */}
                                      {el.type === "text" ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                          <div className="space-y-1">
                                            <label className="text-[9px] text-slate-500 font-bold block uppercase">Content text (CN)</label>
                                            <textarea
                                              value={el.contentCn}
                                              onChange={(e) => handleUpdateProjectElement(project.id, el.id, "contentCn", e.target.value)}
                                              className="w-full bg-black border border-slate-855 text-slate-200 p-2 text-xs focus:outline-none"
                                              rows={2}
                                            />
                                          </div>
                                          <div className="space-y-1">
                                            <label className="text-[9px] text-slate-500 font-bold block uppercase font-mono">Content text (EN)</label>
                                            <textarea
                                              value={el.contentEn}
                                              onChange={(e) => handleUpdateProjectElement(project.id, el.id, "contentEn", e.target.value)}
                                              className="w-full bg-black border border-slate-855 text-slate-400 p-2 text-xs font-mono focus:outline-none"
                                              rows={2}
                                            />
                                          </div>
                                        </div>
                                      ) : (
                                        /* Image type element layout */
                                        <div className="space-y-3">
                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            <div className="space-y-1">
                                              <label className="text-[9px] text-slate-500 font-bold block uppercase">Caption (CN)</label>
                                              <input
                                                type="text"
                                                value={el.contentCn}
                                                onChange={(e) => handleUpdateProjectElement(project.id, el.id, "contentCn", e.target.value)}
                                                className="w-full bg-black border border-slate-855 text-slate-200 p-2 text-xs focus:outline-none"
                                              />
                                            </div>
                                            <div className="space-y-1">
                                              <label className="text-[9px] text-slate-500 font-bold block uppercase font-mono">Caption (EN)</label>
                                              <input
                                                type="text"
                                                value={el.contentEn}
                                                onChange={(e) => handleUpdateProjectElement(project.id, el.id, "contentEn", e.target.value)}
                                                className="w-full bg-black border border-slate-855 text-slate-400 p-2 text-xs font-mono focus:outline-none"
                                              />
                                            </div>
                                          </div>

                                          <div className="flex gap-4 items-center bg-black/60 p-2.5 border border-slate-900">
                                            <img src={el.imageSrc} className="w-14 h-10 object-cover border border-slate-800 grayscale" alt="Layout block preview"/>
                                            <div className="flex-grow space-y-1.5">
                                              <input
                                                type="text"
                                                value={el.imageSrc || ""}
                                                onChange={(e) => handleUpdateProjectElement(project.id, el.id, "imageSrc", e.target.value)}
                                                className="w-full bg-black border border-slate-800 text-slate-400 p-1.5 text-[10px] font-mono focus:outline-none"
                                                placeholder="Custom image path or URL"
                                              />
                                              <div className="flex items-center gap-2">
                                                <label className="px-2.5 py-1 bg-zinc-900 hover:bg-[#121212] border border-slate-800 hover:border-acid-green text-[9px] uppercase font-bold cursor-pointer transition-colors flex items-center gap-1.5 text-slate-300">
                                                  <Upload className="w-3.5 h-3.5 text-acid-green" />
                                                  Upload Layout Image
                                                  <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={(e) => {
                                                      if (e.target.files?.[0]) {
                                                        triggerImageUpload(e.target.files[0], (url) => {
                                                          handleUpdateProjectElement(project.id, el.id, "imageSrc", url);
                                                        }, el.id);
                                                      }
                                                    }}
                                                  />
                                                </label>
                                                {uploadLoading === el.id && <span className="text-[9px] text-acid-green font-bold animate-pulse">UPLOADING IMAGE...</span>}
                                              </div>
                                            </div>

                                            <div className="space-y-1.5 shrink-0">
                                              <label className="text-[9px] text-slate-500 font-bold block uppercase">Formatting Layout</label>
                                              <select
                                                value={el.layout || "centered"}
                                                onChange={(e) => handleUpdateProjectElement(project.id, el.id, "layout", e.target.value)}
                                                className="bg-black border border-slate-800 text-xs text-slate-300 p-1.5 focus:outline-none"
                                              >
                                                <option value="centered">Centered / 居中</option>
                                                <option value="full">Full width / 撑满</option>
                                                <option value="half">Half / 半宽</option>
                                              </select>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  ))
                                ) : (
                                  <div className="text-center py-6 text-xs text-slate-600 border border-dashed border-slate-900 uppercase">
                                    No dynamic layout components mounted. Default structural descriptions will be parsed cleanly.
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* TAB 4: CONTACTS */}
                  {activeTab === "contact" && (
                    <div className="space-y-6">
                      <div className="border-b border-slate-800 pb-2">
                        <h3 className="text-base text-white font-extrabold uppercase">[CONTACT-INTEGRATION-CHANNELS] // 连接与社交细节</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs text-slate-400 font-bold uppercase">Email Address // 邮箱电子器件</label>
                          <input
                            type="email"
                            value={editedData.contact.email}
                            onChange={(e) => updateContactField("email", e.target.value)}
                            className="w-full bg-black border border-slate-800 text-slate-100 p-2.5 text-xs font-mono focus:border-acid-green focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs text-slate-400 font-bold uppercase">Phone Number // 电话硬件</label>
                          <input
                            type="text"
                            value={editedData.contact.phone}
                            onChange={(e) => updateContactField("phone", e.target.value)}
                            className="w-full bg-black border border-slate-800 text-slate-100 p-2.5 text-xs font-mono focus:border-acid-green focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs text-slate-400 font-bold uppercase">WeChat Handle // 微信接收</label>
                          <input
                            type="text"
                            value={editedData.contact.wechat}
                            onChange={(e) => updateContactField("wechat", e.target.value)}
                            className="w-full bg-black border border-slate-800 text-slate-100 p-2.5 text-xs font-mono focus:border-acid-green focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs text-slate-400 font-bold uppercase">GitHub Profile // 代码存根</label>
                          <input
                            type="text"
                            value={editedData.contact.github}
                            onChange={(e) => updateContactField("github", e.target.value)}
                            className="w-full bg-black border border-slate-800 text-slate-100 p-2.5 text-xs font-mono focus:border-acid-green focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs text-slate-400 font-bold uppercase">Instagram (Optional)</label>
                          <input
                            type="text"
                            value={editedData.contact.instagram || ""}
                            onChange={(e) => updateContactField("instagram", e.target.value)}
                            className="w-full bg-black border border-slate-800 text-slate-100 p-2.5 text-xs font-mono focus:border-acid-green focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Bottom control panel footer */}
          <div className="bg-zinc-950 border-t-2 border-acid-green p-4 px-6 flex justify-between items-center flex-wrap gap-4">
            <div className="text-[10px] text-slate-500 font-bold uppercase">
              ↳ DISCARD ALL CHANGES BY PRESSING DISMISS [X] AT CORNER
            </div>
            
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-zinc-900 border border-slate-700 hover:bg-slate-800 hover:text-white text-slate-400 font-extrabold uppercase text-xs"
              >
                Quit // 退出
              </button>
              <button
                type="button"
                onClick={handleSaveAll}
                className="px-6 py-2.5 bg-acid-green text-black border border-black font-extrabold tracking-widest uppercase text-xs hover:bg-white flex items-center gap-2 glow-green"
              >
                <Save className="w-4 h-4" />
                Commit to Server // 写入服务器
              </button>
            </div>
          </div>
        </motion.div>
      )}

    </div>
  );
}
