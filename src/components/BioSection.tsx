import { motion } from "motion/react";
import { Terminal, Lightbulb, Workflow, Network, FileText, Sparkles, Plus, Briefcase, GraduationCap, Trash2, Award } from "lucide-react";
import { AboutData, ResumeData, EducationItem, WorkItem, SkillItem, AwardItem } from "../types";

interface BioSectionProps {
  about: AboutData;
  resume: ResumeData;
  isAdmin: boolean;
  onTriggerEdit: (tab: string) => void;
  onUpdateSkillLevel?: (skillId: string, level: number) => void;
  onUploadAvatar?: (file: File) => Promise<void>;
  onUpdateAbout?: (updatedAbout: AboutData) => void;
  onUpdateResume?: (updatedResume: ResumeData) => void;
}

export default function BioSection({ 
  about, 
  resume, 
  isAdmin, 
  onTriggerEdit,
  onUpdateSkillLevel,
  onUploadAvatar,
  onUpdateAbout,
  onUpdateResume
}: BioSectionProps) {
  return (
    <section 
      id="bio-section"
      className="relative w-full py-24 md:py-32 px-4 md:px-8 border-b border-acid-green/15 overflow-hidden acid-grid"
    >
      {/* Absolute Decorative Blurred Elements for dynamic Acid atmosphere */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-acid-green/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Dynamic Admin Control Indicator */}
        {isAdmin && (
          <div className="flex justify-start mb-6">
            <button
              onClick={() => onTriggerEdit("about")}
              className="px-4 py-2 bg-black hover:bg-acid-green text-acid-green hover:text-black border-2 border-acid-green hover:border-black transition-all duration-200 text-xs font-mono font-black uppercase flex items-center gap-2 glow-green cursor-pointer"
            >
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              Edit Profile Block [编辑学者基础数据]
            </button>
          </div>
        )}

         {/* Academic Profile & Header in Acid Gritty Aesthetic */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end border-b-2 border-acid-green pb-12 mb-16 gap-6 relative">
          <div className="space-y-3">
            <span className="font-mono text-xs text-acid-green tracking-widest block font-bold uppercase">
              【个人履历与物理媒介】
            </span>
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {about.avatar && (
                <div className="relative group shrink-0">
                  <img 
                    src={about.avatar} 
                    alt="Avatar" 
                    referrerPolicy="no-referrer"
                    className="w-36 h-36 md:w-52 md:h-52 border-2 border-acid-green object-cover shrink-0 shadow-[0_0_15px_rgba(57,255,20,0.2)]"
                  />
                  {isAdmin && (
                    <label className="absolute inset-0 bg-black/85 cursor-pointer flex flex-col justify-center items-center text-[10px] text-acid-green font-mono uppercase font-black opacity-0 group-hover:opacity-100 transition-opacity border-2 border-acid-green text-center p-2">
                      <Sparkles className="w-4 h-4 mb-2 animate-pulse" />
                      <span>上传新头像</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={async (e) => {
                          if (e.target.files && e.target.files[0] && onUploadAvatar) {
                            await onUploadAvatar(e.target.files[0]);
                          }
                        }}
                        className="hidden" 
                      />
                    </label>
                  )}
                </div>
              )}
              <div className="space-y-2">
                {isAdmin ? (
                  <input 
                    type="text"
                    value={about.name}
                    onChange={(e) => onUpdateAbout?.({ ...about, name: e.target.value })}
                    className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white -skew-x-6 bg-transparent border-b border-dashed border-acid-green focus:outline-none w-full"
                    title="Edit Name // 更改名字"
                  />
                ) : (
                  <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-white -skew-x-6">
                    {about.name}
                  </h2>
                )}
                <p className="font-mono text-xs text-acid-green/80 uppercase tracking-widest font-black">
                  跨媒介艺术与科技主修 // 个人电子履历
                </p>
                <div className="font-mono text-[10px] text-slate-400 space-y-0.5">
                  <p>常驻城市 // 上海 / 杭州 / 南京</p>
                  <p>交互物理媒介创作者 &amp; 先锋技术研发人员</p>
                </div>
              </div>
            </div>
            
            {isAdmin ? (
              <input 
                type="text"
                value={about.subtitle}
                onChange={(e) => onUpdateAbout?.({ ...about, subtitle: e.target.value })}
                className="font-display text-2xl md:text-3xl font-bold text-acid-green uppercase tracking-tight bg-transparent border-b border-dashed border-acid-green focus:outline-none w-full pt-2"
                title="Edit Subtitle // 更改定位标语"
              />
            ) : (
              <p className="font-display text-2xl md:text-3xl font-bold text-glow-green text-acid-green uppercase tracking-tight pt-2">
                {about.subtitle}
              </p>
            )}
          </div>
          
          <div className="font-mono text-left max-w-lg bg-black border-2 border-acid-green p-6 glow-green relative">
            <div className="flex items-center justify-between mb-3 border-b border-acid-green/30 pb-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-acid-green animate-pulse" />
                <span className="text-acid-green text-xs font-black tracking-widest uppercase">学术自白与思想体系</span>
              </div>
            </div>
            {isAdmin ? (
              <textarea
                value={about.bio}
                onChange={(e) => onUpdateAbout?.({ ...about, bio: e.target.value })}
                rows={4}
                className="w-full bg-zinc-950 border border-slate-800 text-slate-200 text-xs leading-relaxed font-sans p-2 focus:border-acid-green focus:outline-none focus:ring-0"
                title="Edit biography statement directly on the page"
              />
            ) : (
              <p className="text-xs text-slate-200 leading-relaxed font-sans mt-1">
                {about.bio}
              </p>
            )}
          </div>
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

        {/* ---------------- NEWLY REQUESTED: RESUME SECTION ---------------- */}
        <div id="resume-section" className="mt-28 border-t-2 border-dashed border-acid-green/20 pt-24 font-mono">
          
          {/* Header & Controls bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 pb-6 border-b-2 border-acid-green">
            <div>
              <div className="inline-block px-3 py-1 bg-zinc-950 border border-acid-green text-acid-green text-[10px] font-black uppercase tracking-widest mb-3">
                【学术与技术履历档案】
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tighter text-white -skew-x-6">
                个人教育与实践简历
              </h2>
              <p className="text-xs text-slate-400 uppercase tracking-widest mt-2 max-w-xl">
                正规教育背景、交叉实践成果、以及跨媒介专业软件与硬体开发核心能力结构。
              </p>
            </div>

            {/* Print and Edit Triggers */}
            <div className="flex flex-wrap gap-3 w-full md:w-auto">
              {isAdmin && (
                <button
                  onClick={() => onTriggerEdit("resume")}
                  className="px-4 py-2.5 bg-[#1a1a1a] hover:bg-acid-green border border-acid-green hover:border-black text-acid-green hover:text-black text-xs font-bold uppercase flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  在线编辑简历
                </button>
              )}
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-acid-green hover:bg-white border text-black hover:border-white border-black text-xs font-black uppercase flex items-center gap-2 transition-colors glow-green cursor-pointer"
                title="直接导出并下载精美矢量格式 PDF 简历"
              >
                <FileText className="w-4 h-4" />
                导出 PDF 纸质版简历
              </button>
            </div>
          </div>

          {/* Education list and Skills matrix double column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
            
            {/* Column A: Education */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex justify-between items-center border-b-2 border-slate-900 pb-3">
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-acid-green" />
                  <h3 className="text-lg font-black uppercase text-white tracking-wider">
                    教育经历 // EDUCATION MILESTONES
                  </h3>
                </div>
                {isAdmin && (
                  <button
                    onClick={() => {
                      const newEdu: EducationItem = {
                        id: `edu-${Date.now()}`,
                        school: "新研究学府 / SCHOOL_NAME",
                        schoolEn: "Faculty of Media & Speculative Art",
                        major: "科技艺术研究",
                        majorEn: "Art & Technology Studies",
                        degree: "学位认证 / candidate",
                        degreeEn: "Bachelor or Master of Philosophy",
                        years: "2026 - Present",
                        details: "在此处编辑详细的学研与学术成果..."
                      };
                      onUpdateResume?.({
                        ...resume,
                        education: [newEdu, ...resume.education]
                      });
                    }}
                    className="px-2.5 py-1 bg-black border border-acid-green text-acid-green text-[10px] font-black uppercase hover:bg-acid-green hover:text-black transition-colors cursor-pointer"
                  >
                    + Add Education // 新增学业
                  </button>
                )}
              </div>

              <div className="space-y-8">
                {resume.education.map((edu) => (
                  <div key={edu.id} className="relative bg-[#111113]/40 border-2 border-slate-900 p-6 md:p-8 hover:border-acid-green/60 transition-colors">
                    {isAdmin ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-zinc-900">
                          <span className="text-[10px] text-acid-green font-bold uppercase">[EDU_SPEC_NODE]</span>
                          <button
                            onClick={() => {
                              const updated = resume.education.filter(e => e.id !== edu.id);
                              onUpdateResume?.({ ...resume, education: updated });
                            }}
                            className="text-red-500 hover:text-red-405 text-[10px] uppercase font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete // 删除此项</span>
                          </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-[9px] text-slate-500 uppercase font-bold block">School CN // 学府中文名</label>
                            <input 
                              type="text"
                              value={edu.school}
                              onChange={(e) => {
                                const updated = resume.education.map(item => item.id === edu.id ? { ...item, school: e.target.value } : item);
                                onUpdateResume?.({ ...resume, education: updated });
                              }}
                              className="w-full bg-zinc-950 border border-slate-800 text-white font-bold p-2 text-xs focus:outline-none focus:border-acid-green"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] text-slate-500 uppercase font-bold block">School EN // 学府英文名</label>
                            <input 
                              type="text"
                              value={edu.schoolEn}
                              onChange={(e) => {
                                const updated = resume.education.map(item => item.id === edu.id ? { ...item, schoolEn: e.target.value } : item);
                                onUpdateResume?.({ ...resume, education: updated });
                              }}
                              className="w-full bg-zinc-950 border border-slate-800 text-slate-300 p-2 text-xs focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] text-slate-500 uppercase font-bold block">Major // 专修</label>
                            <input 
                              type="text"
                              value={edu.major}
                              onChange={(e) => {
                                const updated = resume.education.map(item => item.id === edu.id ? { ...item, major: e.target.value } : item);
                                onUpdateResume?.({ ...resume, education: updated });
                              }}
                              className="w-full bg-zinc-950 border border-slate-800 text-acid-green font-extrabold p-2 text-xs focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] text-slate-500 uppercase font-bold block">Degree / Degree EN // 学位学位认证</label>
                            <input 
                              type="text"
                              value={edu.degree}
                              onChange={(e) => {
                                const updated = resume.education.map(item => item.id === edu.id ? { ...item, degree: e.target.value } : item);
                                onUpdateResume?.({ ...resume, education: updated });
                              }}
                              className="w-full bg-zinc-950 border border-slate-800 text-slate-300 p-2 text-xs focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1 md:col-span-2">
                            <label className="text-[9px] text-slate-500 uppercase font-bold block">Years // 学研年份起止</label>
                            <input 
                              type="text"
                              value={edu.years}
                              onChange={(e) => {
                                const updated = resume.education.map(item => item.id === edu.id ? { ...item, years: e.target.value } : item);
                                onUpdateResume?.({ ...resume, education: updated });
                              }}
                              className="w-full bg-zinc-950 border border-slate-800 text-slate-300 p-2 text-xs focus:outline-none focus:border-acid-green"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-500 uppercase font-bold block">Dossier Details // 学研经历与成果详情 (CN)</label>
                          <textarea 
                            value={edu.details}
                            onChange={(e) => {
                              const updated = resume.education.map(item => item.id === edu.id ? { ...item, details: e.target.value } : item);
                              onUpdateResume?.({ ...resume, education: updated });
                            }}
                            rows={3}
                            className="w-full bg-zinc-950 border border-slate-800 text-slate-200 p-2 text-xs focus:outline-none focus:border-acid-green font-sans leading-relaxed"
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        <span className="absolute top-4 right-6 bg-zinc-900 border border-slate-800 text-slate-400 text-[10px] font-bold px-2 py-0.5">
                          {edu.years}
                        </span>
                        
                        <h4 className="text-lg font-black text-white uppercase">{edu.school}</h4>
                        <p className="text-xs text-slate-450 italic mt-0.5 font-mono">{edu.schoolEn}</p>
                        
                        <div className="mt-4 flex flex-wrap gap-2 text-xs font-normal">
                          <span className="bg-acid-green text-black font-bold px-2 py-0.5 uppercase tracking-wide">
                            {edu.major}
                          </span>
                          <span className="bg-zinc-900 border border-slate-800 text-slate-200 px-2 py-0.5">
                            {edu.degree}
                          </span>
                        </div>

                        {edu.details && (
                          <p className="mt-4 text-xs font-sans text-slate-300 leading-relaxed text-justify pl-3 border-l-2 border-slate-800">
                            {edu.details}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Column B: Skills values */}
            <div className="space-y-8">
              <div className="flex justify-between items-center border-b-2 border-slate-900 pb-3">
                <div className="flex items-center gap-3">
                  <Terminal className="w-5 h-5 text-acid-green animate-pulse" />
                  <h3 className="text-lg font-black uppercase text-white tracking-wider">
                    专业技能与软件工具开发
                  </h3>
                </div>
                {isAdmin && (
                  <button
                    onClick={() => {
                      const newSkill: SkillItem = {
                        id: `skill-${Date.now()}`,
                        name: "新媒体系统集成 硬件节点",
                        category: "交互开发 / 软硬件联调",
                        level: 75
                      };
                      onUpdateResume?.({
                        ...resume,
                        skills: [...resume.skills, newSkill]
                      });
                    }}
                    className="px-2.5 py-1 bg-black border border-acid-green text-acid-green text-[10px] font-black uppercase hover:bg-acid-green hover:text-black transition-colors cursor-pointer"
                  >
                    + 新增技能条目
                  </button>
                )}
              </div>

              <div className="bg-zinc-950 border-2 border-slate-900 p-6 space-y-6">
                {resume.skills.map((skill) => (
                  <div key={skill.id} className="space-y-2 border-b border-slate-900 pb-3 last:border-none last:pb-0">
                    <div className="flex justify-between text-xs text-slate-200">
                      {isAdmin ? (
                        <div className="flex gap-2 w-full mb-1">
                          <input 
                            type="text" 
                            value={skill.name}
                            onChange={(e) => {
                              const updated = resume.skills.map(s => s.id === skill.id ? { ...s, name: e.target.value } : s);
                              onUpdateResume?.({ ...resume, skills: updated });
                            }}
                            placeholder="技能名称"
                            className="bg-black border border-slate-800 text-white font-mono font-bold p-1 text-[11px] flex-1 focus:outline-none focus:border-acid-green"
                          />
                          <button
                            onClick={() => {
                              const updated = resume.skills.filter(s => s.id !== skill.id);
                              onUpdateResume?.({ ...resume, skills: updated });
                            }}
                            className="text-red-500 hover:text-red-400 font-bold text-xs px-1 cursor-pointer"
                            title="删除技能"
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <span className="font-bold uppercase tracking-tight">{skill.name}</span>
                      )}
                      
                      <span className="font-extrabold text-acid-green">{skill.level}%</span>
                    </div>

                    {/* Retro Slider Bar */}
                    <div className={`w-full bg-[#151515] border border-slate-800 ${isAdmin ? 'h-6 px-2 flex items-center relative overflow-hidden group' : 'h-2 p-[1px]'}`}>
                      {isAdmin ? (
                        <>
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={skill.level} 
                            onChange={(e) => onUpdateSkillLevel?.(skill.id, parseInt(e.target.value))}
                            className="w-full h-full opacity-0 absolute inset-0 cursor-ew-resize z-20"
                          />
                          <div 
                            className="bg-acid-green/20 border-r border-acid-green h-full absolute top-0 left-0 transition-opacity pointer-events-none" 
                            style={{ width: `${skill.level}%` }}
                          />
                          <span className="text-[9px] text-acid-green/80 font-mono font-bold uppercase relative z-10 select-none">
                            ◀ 左右拖拽修改：{skill.level}% ▶
                          </span>
                        </>
                      ) : (
                        <div 
                          className="bg-acid-green h-full shadow-[0_0_8px_rgba(57,255,20,0.5)] transition-all duration-300" 
                          style={{ width: `${skill.level}%` }}
                        />
                      )}
                    </div>

                    {isAdmin ? (
                      <input 
                        type="text" 
                        value={skill.category}
                        onChange={(e) => {
                          const updated = resume.skills.map(s => s.id === skill.id ? { ...s, category: e.target.value } : s);
                          onUpdateResume?.({ ...resume, skills: updated });
                        }}
                        placeholder="分类类别"
                        className="w-full bg-black border border-slate-800 text-slate-400 font-mono p-1 text-[10px] focus:outline-none"
                      />
                    ) : (
                      <span className="text-[9px] text-slate-500 font-bold tracking-tight block uppercase leading-none mt-1">
                        {skill.category}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Awards and Honours Section */}
          <div className="space-y-8 border-t border-slate-900 pt-16">
            <div className="flex justify-between items-center border-b-2 border-slate-900 pb-3">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-acid-green" />
                <h3 className="text-lg font-black uppercase text-white tracking-wider">
                  本硕学术成就与曾获奖项
                </h3>
              </div>
              {isAdmin && (
                <button
                  onClick={() => {
                    const newAward: AwardItem = {
                      id: `award-${Date.now()}`,
                      title: "精品设计大奖 / 获奖名称",
                      titleEn: "Speculative Design Honor Node",
                      year: "2025",
                      details: "在此编辑获奖作品及学术成就相关细节..."
                    };
                    onUpdateResume?.({
                      ...resume,
                      awards: [newAward, ...(resume.awards || [])]
                    });
                  }}
                  className="px-2.5 py-1 bg-black border border-acid-green text-acid-green text-[10px] font-black uppercase hover:bg-acid-green hover:text-black transition-colors cursor-pointer"
                >
                  + 新增奖项条目
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(resume.awards || []).map((award) => (
                <div key={award.id} className="bg-[#121214]/20 border-2 border-slate-900 hover:border-acid-green/40 transition-colors p-6 md:p-8 flex flex-col justify-between relative">
                  {isAdmin ? (
                    <div className="space-y-4 w-full">
                      <div className="flex justify-between items-center pb-2 border-b border-zinc-900 border-dashed">
                        <span className="text-[10px] text-acid-green font-bold uppercase">【获奖数据节点】</span>
                        <button
                          onClick={() => {
                            const updated = (resume.awards || []).filter(a => a.id !== award.id);
                            onUpdateResume?.({ ...resume, awards: updated });
                          }}
                          className="text-red-500 hover:text-red-400 text-[10px] uppercase font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>删除栏目</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 text-xs">
                        <div>
                          <label className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">奖项中文名</label>
                          <input 
                            type="text"
                            value={award.title}
                            onChange={(e) => {
                              const updated = (resume.awards || []).map(item => item.id === award.id ? { ...item, title: e.target.value } : item);
                              onUpdateResume?.({ ...resume, awards: updated });
                            }}
                            className="w-full bg-zinc-950 border border-slate-800 text-white font-bold p-1.5 focus:outline-none focus:border-acid-green"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">英文标题（可选）</label>
                          <input 
                            type="text"
                            value={award.titleEn || ""}
                            onChange={(e) => {
                              const updated = (resume.awards || []).map(item => item.id === award.id ? { ...item, titleEn: e.target.value } : item);
                              onUpdateResume?.({ ...resume, awards: updated });
                            }}
                            className="w-full bg-zinc-950 border border-slate-800 text-slate-300 p-1.5 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">获奖时间</label>
                          <input 
                            type="text"
                            value={award.year}
                            onChange={(e) => {
                              const updated = (resume.awards || []).map(item => item.id === award.id ? { ...item, year: e.target.value } : item);
                              onUpdateResume?.({ ...resume, awards: updated });
                            }}
                            className="w-full bg-zinc-950 border border-slate-800 text-slate-350 p-1.5 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">作品细节或成就详情</label>
                          <textarea 
                            value={award.details || ""}
                            onChange={(e) => {
                              const updated = (resume.awards || []).map(item => item.id === award.id ? { ...item, details: e.target.value } : item);
                              onUpdateResume?.({ ...resume, awards: updated });
                            }}
                            rows={3}
                            className="w-full bg-zinc-950 border border-slate-800 text-slate-200 p-1.5 text-xs focus:outline-none font-sans"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <div className="flex justify-between items-start border-b border-zinc-900 pb-3 mb-4 gap-4">
                          <h4 className="font-extrabold text-sm text-white uppercase leading-snug">{award.title}</h4>
                          <span className="text-[9px] font-bold bg-zinc-900 border border-slate-800 px-2 py-0.5 text-acid-green shrink-0 font-mono">
                            {award.year}
                          </span>
                        </div>
                        {award.details && (
                          <p className="text-xs font-sans text-slate-300 leading-relaxed text-justify">
                            {award.details}
                          </p>
                        )}
                      </div>
                      <div className="mt-6 border-t border-zinc-950 pt-3 text-[8px] text-slate-600 flex justify-between uppercase font-mono">
                        <span>奖项真实可查</span>
                        <span>官方机构认证</span>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Work Collaborations Grid */}
          <div className="space-y-8 border-t border-slate-900 pt-16">
            <div className="flex justify-between items-center border-b-2 border-slate-900 pb-3">
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-acid-green" />
                <h3 className="text-lg font-black uppercase text-white tracking-wider">
                  在校工作与科研开发履历
                </h3>
              </div>
              {isAdmin && (
                <button
                  onClick={() => {
                    const newWork: WorkItem = {
                      id: `work-${Date.now()}`,
                      company: "新创合研工作室 / 科研实践部",
                      companyEn: "Speculative Research Lab Or Co-op",
                      role: "跨媒介交互设计师 / 系统开发",
                      roleEn: "Independent Creator",
                      years: "2025 - Present",
                      points: ["致力于智能硬件、传感器硬件（Arduino、ESP32）与空间声音投影系统的研发建造...", "运用媒介理论，自主实现面向学科交叉的软硬件互动展示装配方案。"]
                    };
                    onUpdateResume?.({
                      ...resume,
                      work: [newWork, ...resume.work]
                    });
                  }}
                  className="px-2.5 py-1 bg-black border border-acid-green text-acid-green text-[10px] font-black uppercase hover:bg-acid-green hover:text-black transition-colors cursor-pointer"
                >
                  + 新增工作或科研履历
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {resume.work.map((work) => (
                <div key={work.id} className="bg-[#121214]/20 border-2 border-slate-900 hover:border-acid-green/40 transition-colors p-6 md:p-8 flex flex-col justify-between">
                  {isAdmin ? (
                    <div className="space-y-4 w-full">
                      <div className="flex justify-between items-center pb-2 border-b border-zinc-900">
                        <span className="text-[10px] text-acid-green font-bold uppercase">【工作履历节点】</span>
                        <button
                          onClick={() => {
                            const updated = resume.work.filter(w => w.id !== work.id);
                            onUpdateResume?.({ ...resume, work: updated });
                          }}
                          className="text-red-500 hover:text-red-400 text-[10px] uppercase font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>删除此履历</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 text-xs">
                        <div>
                          <label className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">机构/实验室/工作室</label>
                          <input 
                            type="text"
                            value={work.company}
                            onChange={(e) => {
                              const updated = resume.work.map(item => item.id === work.id ? { ...item, company: e.target.value } : item);
                              onUpdateResume?.({ ...resume, work: updated });
                            }}
                            className="w-full bg-zinc-950 border border-slate-800 text-white font-bold p-1.5 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">工作机构英文名（可选）</label>
                          <input 
                            type="text"
                            value={work.companyEn}
                            onChange={(e) => {
                              const updated = resume.work.map(item => item.id === work.id ? { ...item, companyEn: e.target.value } : item);
                              onUpdateResume?.({ ...resume, work: updated });
                            }}
                            className="w-full bg-zinc-950 border border-slate-800 text-slate-300 p-1.5 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">研创职责与角色</label>
                          <input 
                            type="text"
                            value={work.role}
                            onChange={(e) => {
                              const updated = resume.work.map(item => item.id === work.id ? { ...item, role: e.target.value } : item);
                              onUpdateResume?.({ ...resume, work: updated });
                            }}
                            className="w-full bg-zinc-950 border border-slate-800 text-acid-green font-bold p-1.5 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">职责英文（可选）</label>
                          <input 
                            type="text"
                            value={work.roleEn}
                            onChange={(e) => {
                              const updated = resume.work.map(item => item.id === work.id ? { ...item, roleEn: e.target.value } : item);
                              onUpdateResume?.({ ...resume, work: updated });
                            }}
                            className="w-full bg-zinc-950 border border-slate-800 text-slate-300 p-1.5 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 uppercase font-bold block mb-0.5">实践年份起止</label>
                          <input 
                            type="text"
                            value={work.years}
                            onChange={(e) => {
                              const updated = resume.work.map(item => item.id === work.id ? { ...item, years: e.target.value } : item);
                              onUpdateResume?.({ ...resume, work: updated });
                            }}
                            className="w-full bg-zinc-950 border border-slate-800 text-slate-350 p-1.5 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[9px] text-slate-500 uppercase font-bold block">实践历程与研究成就细节清单</label>
                        {work.points.map((pt, idx) => (
                           <div key={idx} className="flex gap-2">
                            <input 
                              type="text"
                              value={pt}
                              onChange={(e) => {
                                const newPts = [...work.points];
                                newPts[idx] = e.target.value;
                                const updated = resume.work.map(item => item.id === work.id ? { ...item, points: newPts } : item);
                                onUpdateResume?.({ ...resume, work: updated });
                              }}
                              className="flex-1 bg-zinc-950 border border-slate-800 text-slate-200 p-1 text-xs focus:outline-none font-sans"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const newPts = work.points.filter((_, i) => i !== idx);
                                const updated = resume.work.map(item => item.id === work.id ? { ...item, points: newPts } : item);
                                onUpdateResume?.({ ...resume, work: updated });
                              }}
                              className="text-red-500 hover:text-red-400 font-bold px-1"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            const newPts = [...work.points, "新增实践成果或科研要点..."];
                            const updated = resume.work.map(item => item.id === work.id ? { ...item, points: newPts } : item);
                            onUpdateResume?.({ ...resume, work: updated });
                          }}
                          className="text-[9px] text-[#39FF14]/80 hover:text-white font-mono uppercase font-black"
                        >
                          + 增加细节描述行
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <div className="flex justify-between items-start border-b border-zinc-900 pb-3 mb-4 gap-4">
                          <div>
                            <h4 className="font-extrabold text-base text-white uppercase">{work.company}</h4>
                          </div>
                          <span className="text-[10px] font-bold bg-zinc-900 border border-slate-800 px-2 py-1 text-slate-400 shrink-0">
                            {work.years}
                          </span>
                        </div>

                        <p className="text-xs font-bold text-acid-green uppercase tracking-wider mb-4">
                          {work.role}
                        </p>

                        <ul className="space-y-3.5 pl-2 font-sans text-xs text-slate-300">
                          {work.points.map((pt, index) => (
                            <li key={index} className="leading-relaxed text-justify flex items-start gap-2.5">
                              <span className="text-acid-green font-mono font-black mt-0.5 select-none shrink-0">↳</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 border-t border-zinc-950 pt-4 text-[9px] text-slate-500 flex justify-between uppercase font-bold">
                        <span>主要领域：跨媒介交互实践与科技研制</span>
                        <span>官方真实记录</span>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
