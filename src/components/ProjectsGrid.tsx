import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Project, ProjectElement } from "../types";
import { Cpu, Eye, Calendar, Plus, Sparkles, Trash, Edit3, Image as ImageIcon, ArrowLeft, Upload, Loader2, Check } from "lucide-react";

interface ProjectsGridProps {
  projects: Project[];
  isAdmin: boolean;
  onTriggerEdit: (tab: string, arg?: any) => void;
  onUpdateProjects?: (updatedProjects: Project[]) => void;
}

export default function ProjectsGrid({ projects, isAdmin, onTriggerEdit, onUpdateProjects }: ProjectsGridProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("全部");
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [uploadingDetail, setUploadingDetail] = useState<boolean>(false);
  const [contextMenu, setContextMenu] = useState<{ visible: boolean; x: number; y: number; imgUrl: string } | null>(null);

  const categories = ["全部", "交互设计", "空间设计", "平面设计", "视频剪辑", "新媒体运营"];

  // Dynamic project lookup to ensure we render any pending saves immediately
  const activeSelectedProject = selectedProject 
    ? (projects.find(p => p.id === selectedProject.id) || selectedProject)
    : null;

  // Global click listener to close custom right click context menu
  useEffect(() => {
    const handleGlobalClick = () => {
      if (contextMenu) setContextMenu(null);
    };
    window.addEventListener("click", handleGlobalClick);
    return () => window.removeEventListener("click", handleGlobalClick);
  }, [contextMenu]);

  // Handle setting a specific image URL as the project cover
  const handleSetAsCover = (imgUrl: string) => {
    if (!activeSelectedProject) return;
    const updatedProject = {
      ...activeSelectedProject,
      image: imgUrl
    };
    const updatedProjects = projects.map((p) => (p.id === activeSelectedProject.id ? updatedProject : p));
    onUpdateProjects?.(updatedProjects);
  };

  // Intercept right click on images to trigger custom cover editor menu
  const handleImageContextMenu = (e: React.MouseEvent, imgUrl: string) => {
    if (!isAdmin) return; // Only show context options in Edit Mode
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      imgUrl
    });
  };

  // Upload an image onto the project gallery dynamically
  const handleUploadDetailImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0] || !activeSelectedProject) return;
    const file = e.target.files[0];
    setUploadingDetail(true);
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
            else reject(new Error(json.error || "Upload response error"));
          } catch (err) {
            reject(err);
          }
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      // Construct dynamic spec block
      const newElement: ProjectElement = {
        id: `el-${Date.now()}`,
        type: "image",
        contentCn: "作品展示细节图",
        contentEn: "Specimen deconstructed imagery context",
        imageSrc: url,
        layout: "centered"
      };

      const updatedProject = {
        ...activeSelectedProject,
        elements: [...(activeSelectedProject.elements || []), newElement]
      };

      const updatedProjects = projects.map((p) => (p.id === activeSelectedProject.id ? updatedProject : p));
      onUpdateProjects?.(updatedProjects);
    } catch (err: any) {
      alert("Detail image upload failed: " + err.message);
    } finally {
      setUploadingDetail(false);
    }
  };

  // Filter projects by both exact category, fallback type matching
  const filteredProjects = selectedCategory === "全部"
    ? projects
    : projects.filter((p) => p.category === selectedCategory || p.type?.includes(selectedCategory));

  return (
    <section 
      id="projects-section"
      className="relative w-full py-24 md:py-32 px-4 md:px-8 border-b-2 border-acid-green overflow-hidden"
    >
      {/* Dynamic Background Noise Line */}
      <div className="absolute top-0 left-1/2 w-[2px] h-full bg-gradient-to-b from-transparent via-acid-green/20 to-transparent pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="mb-14 text-center relative">
          <div className="inline-block px-4 py-1.5 bg-acid-green text-black border-2 border-black font-mono text-xs uppercase font-extrabold tracking-widest mb-4">
            实证作品存根 & 先锋实践
          </div>
          
          <h2 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter text-white -skew-x-12">
            精选设计作品与媒介实证
          </h2>
          <p className="font-mono text-xs text-acid-green max-w-xl mx-auto mt-4 uppercase tracking-widest font-black">
            先锋试验场景交互设计、微观电子生物传感与前沿软硬件媒介实证
          </p>

          {/* Quick Admin triggers */}
          {isAdmin && (
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={() => onTriggerEdit("portfolio")}
                className="px-4 py-2 bg-black hover:bg-acid-green text-acid-green hover:text-black border-2 border-acid-green hover:border-black transition-all duration-200 text-xs font-mono font-black uppercase flex items-center gap-2 glow-green cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                + 新建设计作品条目
              </button>
            </div>
          )}
        </div>

        {/* Acid Typography Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 max-w-4xl mx-auto font-mono text-xs">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 border uppercase font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-acid-green text-black border-black font-extrabold shadow-[2px_2px_0px_rgba(255,255,255,1)] glow-green"
                    : "bg-black text-slate-400 border-slate-800 hover:border-slate-500 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Avant-garde Grid Cards Layout with high contrast Acid Design */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-zinc-950 border-2 border-dashed border-slate-800 font-mono text-slate-500 text-xs uppercase">
            该类别下暂未添加任何设计项目作品
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer bg-[#121212] border-2 border-acid-green hover:border-white transition-colors duration-300 overflow-hidden flex flex-col justify-between group h-full relative"
              >
                <div>
                  
                  {/* Embedded Image matching exactly */}
                  <div className="relative h-64 md:h-72 w-full overflow-hidden bg-black border-b-2 border-acid-green">
                    <img
                      src={project.image}
                      alt={project.englishTitle || "作品配图"}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] to-transparent opacity-60" />
                    
                    {/* Floating Absolute Project Type Pill */}
                    <span className="absolute top-4 left-4 bg-black border-2 border-acid-green text-[10px] font-mono text-white px-2 py-1 uppercase tracking-wider font-extrabold">
                      {project.category || project.type.split(" / ")[0]}
                    </span>

                    {/* High Tech ID Indicator */}
                    <span className="absolute top-4 right-4 text-[10px] font-mono text-black bg-acid-green px-2 py-1 font-black uppercase tracking-widest leading-none">
                      {project.category ? "官方选送" : "常规入档"}
                    </span>
                  </div>

                  {/* Typography and brief info */}
                  <div className="p-6">
                    <div className="flex justify-between items-center font-mono text-[10px] text-slate-400 mb-3">
                      <span className="flex items-center gap-1 font-bold">
                        <Calendar className="w-3.5 h-3.5 text-acid-green" />
                        {project.year} 年
                      </span>
                      <span className="font-bold">设计存根编码_{project.id.toUpperCase().substring(0, 5)}</span>
                    </div>

                    <h3 className="font-display text-2xl font-black text-white uppercase group-hover:text-acid-green transition-colors decoration-2 line-clamp-1 underline underline-offset-4">
                      {project.title}
                    </h3>
                    {isAdmin && project.englishTitle && (
                      <h4 className="font-mono text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">
                        {project.englishTitle}
                      </h4>
                    )}

                    <p className="font-sans text-xs text-slate-300 leading-relaxed mt-4 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                </div>

                {/* Bottom tag pipeline representation and CTA */}
                <div className="p-6 pt-0 font-mono">
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.slice(0, 3).map((tech, idx) => (
                      <span 
                        key={idx} 
                        className="text-[9px] bg-black border border-acid-green/50 px-2 py-0.5 text-slate-200 uppercase tracking-tight font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="text-[9px] text-acid-green font-bold">及其他 {project.techStack.length - 3} 项</span>
                    )}
                  </div>

                  <div 
                    className="w-full text-center py-2.5 bg-black hover:bg-acid-green hover:text-black hover:border-black border-2 border-acid-green transition-all duration-300 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 text-white"
                  >
                    <Eye className="w-4 h-4" />
                    设计概念解析与软硬件架构
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        )}

        {/* Detailed Modular Sliding Spec Panel for the selected project */}
        <AnimatePresence>
          {activeSelectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex justify-end items-center p-4 md:p-0 font-sans select-text"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 150 }}
                className="w-full md:max-w-3xl h-full bg-[#0A0A0A] border-l-4 border-acid-green p-6 md:p-12 overflow-y-auto relative crt-effect"
                onClick={(e) => e.stopPropagation()}
              >
                
                {/* Close Button top header */}
                <div className="flex justify-between items-center border-b-2 border-acid-green pb-6 mb-8">
                  <span className="font-mono text-xs text-acid-green uppercase font-black tracking-widest">
                    【作品设计过程与系统架构解析】
                  </span>
                  
                  <div className="flex gap-2">
                    {isAdmin && (
                      <button
                        onClick={() => {
                          onTriggerEdit("portfolio");
                        }}
                        className="font-mono text-xs text-black bg-white hover:bg-acid-green hover:text-black hover:border-[#CCFF00] font-black border-2 border-neutral-700 px-4 py-1.5 transition-colors cursor-pointer"
                      >
                        编辑设计参数/细节
                      </button>
                    )}
                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="font-mono text-xs text-black hover:bg-white hover:text-black hover:border-white bg-acid-green font-black border-2 border-black px-4 py-1.5 transition-colors cursor-pointer"
                    >
                      点击返回 [Esc]
                    </button>
                  </div>
                </div>

                {/* Big Display Title */}
                <div>
                  <div className="font-mono text-xs text-acid-green tracking-widest mb-2 uppercase font-black">
                    {activeSelectedProject.category ? `${activeSelectedProject.category} // ` : ""}{activeSelectedProject.type}
                  </div>
                  <h3 className="font-display text-4xl md:text-5xl font-black text-white uppercase italic -skew-x-6">
                    {activeSelectedProject.title}
                  </h3>
                  {isAdmin && activeSelectedProject.englishTitle && (
                    <h4 className="font-mono text-lg font-bold text-slate-300 mt-1 uppercase tracking-wider">
                      {activeSelectedProject.englishTitle}
                    </h4>
                  )}
                  <div className="font-mono text-xs text-slate-400 mt-2">
                    设计创作年份：{activeSelectedProject.year} 年
                  </div>
                </div>

                {/* Interactive Project Cover representation inside panel */}
                <div 
                  className="my-8 rounded-none overflow-hidden border-2 border-acid-green relative group max-h-80 cursor-pointer"
                  onClick={() => setZoomedImage(activeSelectedProject.image)}
                  onContextMenu={(e) => handleImageContextMenu(e, activeSelectedProject.image)}
                  title={isAdmin ? "点击放大照片 // 鼠标右键可设为该项目封面" : "点击放大视图"}
                >
                  <img 
                    src={activeSelectedProject.image} 
                    alt={activeSelectedProject.title || "设计主封面"}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-95 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 font-mono text-xs text-acid-green bg-black px-2 py-1 border border-acid-green/60 uppercase tracking-widest font-black flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>看大图 // 双击或单击</span>
                  </div>

                  {isAdmin && (
                    <div className="absolute top-4 right-4 bg-black/80 border border-acid-green text-acid-green text-[9px] px-2 py-1 font-mono uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                      鼠标右键可将此图设为封面
                    </div>
                  )}
                </div>

                {/* Main description section */}
                <div className="space-y-8">
                  
                  {/* Paragraph Deconstruction in Chinese + English */}
                  <div className="space-y-4">
                    <h5 className="font-mono text-xs font-black text-white bg-zinc-900 px-3 py-1 border-l-4 border-acid-green uppercase inline-block">
                      ↳ 作品叙事与背景
                    </h5>
                    <p className="text-sm md:text-base text-slate-200 leading-relaxed font-sans font-medium">
                      {activeSelectedProject.description}
                    </p>
                    {isAdmin && activeSelectedProject.englishDescription && (
                      <p className="text-xs text-slate-400 leading-relaxed font-mono font-light italic">
                        {activeSelectedProject.englishDescription}
                      </p>
                    )}
                  </div>

                  {/* Conceptual philosophy */}
                  <div className="bg-black border-2 border-acid-green p-6 md:p-8 space-y-3 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-8xl text-outline text-zinc-900/15 font-bold select-none pointer-events-none">
                      学术研究
                    </div>
                    <h5 className="font-mono text-xs font-black text-acid-green uppercase flex items-center gap-2 relative z-10">
                      <Cpu className="w-4 h-4" />
                      ↳ 媒介批判与设计哲学
                    </h5>
                    <p className="text-sm font-bold text-white leading-relaxed relative z-10 font-sans">
                      {activeSelectedProject.concept}
                    </p>
                    {isAdmin && activeSelectedProject.englishConcept && (
                      <p className="text-xs text-slate-300 leading-relaxed relative z-10 font-mono">
                        ↳ {activeSelectedProject.englishConcept}
                      </p>
                    )}
                  </div>

                  {/* ---------------- UNIQUE: RENDER DYNAMIC CUSTOM LAYOUT BLOCKS ---------------- */}
                  <div className="space-y-8 pt-4 border-t border-slate-900">
                    <div className="flex justify-between items-center bg-zinc-950 px-3 py-1.5 border border-acid-green/40">
                      <h5 className="font-mono text-xs font-black text-acid-green uppercase inline-block">
                        ↳ 项目设计细节与微观实证
                      </h5>
                      
                      {/* Active On-Page Image Upload Widget for Admin in Spec view */}
                      {isAdmin && (
                        <label className="flex items-center gap-1.5 font-mono text-[10px] bg-acid-green text-black uppercase font-black px-2 py-1 cursor-pointer transition-transform hover:scale-105 select-none leading-none">
                          {uploadingDetail ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" />
                              <span>正在极速上传中...</span>
                            </>
                          ) : (
                            <>
                              <Upload className="w-3 h-3" />
                              <span>上传作品细节图</span>
                            </>
                          )}
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleUploadDetailImage} 
                            disabled={uploadingDetail} 
                            className="hidden" 
                          />
                        </label>
                      )}
                    </div>

                    {activeSelectedProject.elements && activeSelectedProject.elements.length > 0 ? (
                      <div className="space-y-10">
                        {activeSelectedProject.elements.map((el) => {
                          const isFull = el.layout === "full";
                          const isHalf = el.layout === "half";
                          const isCentered = el.layout === "centered" || !el.layout;

                          return (
                            <div 
                              key={el.id} 
                              className={`border-l-2 border-slate-800 pl-4 py-2 space-y-4 transition-all ${
                                isHalf ? "md:w-1/2 md:inline-block md:align-top md:pr-4 md:border-r-0" : "w-full"
                              }`}
                            >
                              {el.type === "text" ? (
                                <div className="space-y-2">
                                  <p className="text-sm font-sans text-slate-200 leading-relaxed text-justify">
                                    {el.contentCn}
                                  </p>
                                  {isAdmin && el.contentEn && (
                                    <p className="text-xs font-mono text-slate-400 italic leading-relaxed text-justify">
                                      ↳ {el.contentEn}
                                    </p>
                                  )}
                                </div>
                              ) : (
                                <div className="space-y-3">
                                  {el.imageSrc && (
                                    <div 
                                      className={`overflow-hidden border border-slate-800 relative group cursor-pointer ${
                                        isCentered ? "max-w-md mx-auto" : "w-full"
                                      }`}
                                      onClick={() => setZoomedImage(el.imageSrc || null)}
                                      onContextMenu={(e) => handleImageContextMenu(e, el.imageSrc || "")}
                                      title={isAdmin ? "点击放大照片 // 鼠标右键可设为该项目封面" : "点击放大视图"}
                                    >
                                      <img 
                                        src={el.imageSrc} 
                                        alt={el.contentCn || "设计细节辅图"} 
                                        referrerPolicy="no-referrer"
                                        className="w-full h-auto object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-300"
                                      />
                                      {isAdmin && (
                                        <div className="absolute top-2 right-2 bg-black/80 text-acid-green border border-acid-green/40 text-[8px] font-mono px-1.5 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                          鼠标右键可将此图设为封面
                                        </div>
                                      )}
                                    </div>
                                  )}
                                  {(el.contentCn || (isAdmin && el.contentEn)) && (
                                    <div className="text-center space-y-0.5">
                                      {el.contentCn && <span className="text-[11px] font-sans text-slate-350 block">{el.contentCn}</span>}
                                      {isAdmin && el.contentEn && <span className="text-[10px] font-mono text-slate-500 block">↳ {el.contentEn}</span>}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-6 border border-dashed border-slate-850 font-mono text-[10px] text-slate-500 uppercase">
                        尚未添加任何设计细节模块。请通过编辑面板添加文字或图片。
                      </div>
                    )}
                  </div>

                  {/* Core Technical pipeline tags */}
                  <div className="border-t border-slate-900 pt-8">
                    <h5 className="font-mono text-xs font-black text-white bg-zinc-900 px-3 py-1 border-l-4 border-acid-green uppercase inline-block mb-4">
                      ↳ 设计系统所用软硬件工具与技术实存
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-8">
                      {activeSelectedProject.techStack.map((tech, idx) => (
                        <div 
                          key={idx}
                          className="px-4 py-3 bg-zinc-950 border-2 border-slate-800 hover:border-acid-green text-xs font-mono text-slate-300 flex items-center gap-2 transition-colors duration-200"
                        >
                          <span className="text-[10px] text-acid-green font-bold">技术模块 0{idx + 1} //</span>
                          <span>{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- FULLSCREEN DETAILED LIGHTBOX IMAGE MAGNIFIER --- */}
        <AnimatePresence>
          {zoomedImage && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomedImage(null)}
              className="fixed inset-0 bg-black/98 z-[9999] flex flex-col justify-center items-center p-4 cursor-pointer"
            >
              <button className="absolute top-6 right-6 text-white font-mono text-xs uppercase hover:text-acid-green bg-neutral-900 border border-neutral-800 px-4 py-2 pointer-events-none">
                点击任意位置返回 [Esc]
              </button>
              
              <img 
                src={zoomedImage} 
                alt="放大照片" 
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[85vh] object-contain border-2 border-acid-green shadow-[0_0_30px_rgba(57,255,20,0.3)]"
              />

              {isAdmin && activeSelectedProject && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSetAsCover(zoomedImage);
                    alert("作品封面已成功重置！");
                  }}
                  className="mt-6 px-6 py-2.5 bg-acid-green text-black font-mono text-xs font-black border-2 border-black uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer shadow-[0_0_15px_rgba(57,255,20,0.4)]"
                >
                  设为当前作品封面
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- CUSTOM NEON CONTEXT MENU FOR RIGHT-CLICK COVER MAPPING --- */}
        {contextMenu && contextMenu.visible && (
          <div 
            className="fixed bg-[#060606] border-2 border-acid-green text-[10px] py-1 z-[9999] text-left uppercase font-mono shadow-[0_0_15px_rgba(57,255,20,0.3)] w-44"
            style={{ top: contextMenu.y, left: contextMenu.x }}
          >
            <button
              onClick={() => {
                setZoomedImage(contextMenu.imgUrl);
                setContextMenu(null);
              }}
              className="w-full text-left px-3 py-2 text-slate-350 hover:bg-acid-green hover:text-black transition-colors"
            >
              🔍 放大展示此图
            </button>
            <button
              onClick={() => {
                handleSetAsCover(contextMenu.imgUrl);
                setContextMenu(null);
                alert("作品封面已成功重置！");
              }}
              className="w-full text-left px-3 py-2 text-acid-green hover:bg-acid-green hover:text-black transition-colors font-extrabold"
            >
              🖼️ 设为该作品封面
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
