import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CUSTOM_PROJECTS } from "../data/projects";
import { Project } from "../types";
import { Cpu, Eye, ExternalLink, Calendar, Code } from "lucide-react";

export default function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  return (
    <section 
      id="projects-section"
      className="relative w-full py-24 md:py-32 px-4 md:px-8 border-b-2 border-acid-green overflow-hidden"
    >
      {/* Dynamic Background Noise Line */}
      <div className="absolute top-0 left-1/2 w-[2px] h-full bg-gradient-to-b from-transparent via-acid-green/20 to-transparent pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="mb-20 text-center">
          <div className="inline-block px-4 py-1.5 bg-acid-green text-black border-2 border-black font-mono text-xs uppercase font-extrabold tracking-widest mb-4">
            [ARCHIVE_INDEX] // 实证作品存根 & 先锋实践
          </div>
          <h2 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter text-white -skew-x-12">
            SELECTED PROJECTS
          </h2>
          <p className="font-mono text-xs text-acid-green max-w-xl mx-auto mt-4 uppercase tracking-widest font-black">
            Experimental environments, bio-sensing receivers, and silicon signal anomalies.
          </p>
        </div>

        {/* Avant-garde Grid Cards Layout with high contrast Acid Design */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CUSTOM_PROJECTS.map((project) => (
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
                    alt={project.englishTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] to-transparent opacity-60" />
                  
                  {/* Floating Absolute Project Type Pill */}
                  <span className="absolute top-4 left-4 bg-black border-2 border-acid-green text-[10px] font-mono text-white px-2 py-1 uppercase tracking-wider font-extrabold">
                    {project.type.split(" / ")[0]}
                  </span>

                  {/* High Tech ID Indicator */}
                  <span className="absolute top-4 right-4 text-[10px] font-mono text-black bg-acid-green px-2 py-1 font-black uppercase tracking-widest leading-none">
                    STABLE_ARCHIVE
                  </span>
                </div>

                {/* Typography and brief info */}
                <div className="p-6">
                  <div className="flex justify-between items-center font-mono text-[10px] text-slate-400 mb-3">
                    <span className="flex items-center gap-1 font-bold">
                      <Calendar className="w-3.5 h-3.5 text-acid-green" />
                      {project.year}
                    </span>
                    <span className="font-bold">PROJECT_ID_{project.id.toUpperCase().substring(0, 5)}</span>
                  </div>

                  <h3 className="font-display text-2xl font-black text-white uppercase group-hover:text-acid-green transition-colors decoration-2 line-clamp-1 underline underline-offset-4装饰">
                    {project.title}
                  </h3>
                  <h4 className="font-mono text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">
                    {project.englishTitle}
                  </h4>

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
                    <span className="text-[9px] text-acid-green font-bold">+{project.techStack.length - 3} MORE</span>
                  )}
                </div>

                <div 
                  className="w-full text-center py-2.5 bg-black hover:bg-acid-green hover:text-black hover:border-black border-2 border-acid-green transition-all duration-300 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 text-white"
                >
                  <Eye className="w-4 h-4" />
                  Deconstruct Spec [解析概念]
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Detailed Modular Sliding Spec Panel for the selected project */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex justify-end items-center p-4 md:p-0 font-sans"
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
                    [SYSTEM_VIEWER // PROJECT_DECONSTRUCTION]
                  </span>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="font-mono text-xs text-black hover:bg-white hover:text-black hover:border-white bg-acid-green font-black border-2 border-black px-4 py-1.5 transition-colors"
                  >
                    CLOSE [esc] // 退出
                  </button>
                </div>

                {/* Big Display Title */}
                <div>
                  <div className="font-mono text-xs text-acid-green tracking-widest mb-2 uppercase font-black">
                    {selectedProject.type}
                  </div>
                  <h3 className="font-display text-4xl md:text-5xl font-black text-white uppercase italic -skew-x-6">
                    {selectedProject.title}
                  </h3>
                  <h4 className="font-mono text-lg font-bold text-slate-300 mt-1 uppercase tracking-wider">
                    {selectedProject.englishTitle}
                  </h4>
                  <div className="font-mono text-xs text-slate-400 mt-2">
                    Practiced in Year // {selectedProject.year}
                  </div>
                </div>

                {/* Projected visual inside specification panel */}
                <div className="my-8 rounded-none overflow-hidden border-2 border-acid-green relative group max-h-80">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.englishTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center grayscale brightness-75 group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 font-mono text-xs text-acid-green bg-black px-2 py-1 border border-acid-green/60 uppercase tracking-widest font-black">
                    SIGNAL_PROJECTION_STABLE
                  </div>
                </div>

                {/* Main description section */}
                <div className="space-y-8">
                  
                  {/* Paragraph Deconstruction in Chinese + English */}
                  <div className="space-y-4">
                    <h5 className="font-mono text-xs font-black text-white bg-zinc-900 px-3 py-1 border-l-4 border-acid-green uppercase inline-block">
                      ↳ System Description // 装置叙事
                    </h5>
                    <p className="text-sm md:text-base text-slate-200 leading-relaxed font-sans font-medium">
                      {selectedProject.description}
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed font-mono font-light italic">
                      {selectedProject.englishDescription}
                    </p>
                  </div>

                  {/* Conceptual philosophy */}
                  <div className="bg-black border-2 border-acid-green p-6 md:p-8 space-y-3 relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-8xl text-outline text-zinc-900/15 font-bold select-none pointer-events-none">
                      CONCEPT
                    </div>
                    <h5 className="font-mono text-xs font-black text-acid-green uppercase flex items-center gap-2 relative z-10">
                      <Cpu className="w-4 h-4 animate-spin-slow" />
                      ↳ Artistic Intent // 媒介批判与概念
                    </h5>
                    <p className="text-sm font-bold text-white leading-relaxed relative z-10 font-sans">
                      {selectedProject.concept}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed relative z-10 font-mono">
                      ↳ {selectedProject.englishConcept}
                    </p>
                  </div>

                  {/* Core Technical pipeline tags */}
                  <div>
                    <h5 className="font-mono text-xs font-black text-white bg-zinc-900 px-3 py-1 border-l-4 border-acid-green uppercase inline-block mb-4">
                      ↳ Full Tech Integration Pipeline // 软硬件系统实现
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-8">
                      {selectedProject.techStack.map((tech, idx) => (
                        <div 
                          key={idx}
                          className="px-4 py-3 bg-zinc-950 border-2 border-slate-800 hover:border-acid-green text-xs font-mono text-slate-300 flex items-center gap-2 transition-colors duration-200"
                        >
                          <span className="text-[10px] text-acid-green font-bold">NODE_0{idx + 1} //</span>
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

      </div>
    </section>
  );
}
