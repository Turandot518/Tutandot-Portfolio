import { ResumeData, AboutData, ContactData } from "../types";
import { Mail, Phone, Globe, Github } from "lucide-react";

interface PrintResumeProps {
  resume: ResumeData;
  about: AboutData;
  contact: ContactData;
}

export default function PrintResume({ resume, about, contact }: PrintResumeProps) {
  return (
    <div 
      id="resume-print-node" 
      className="hidden print:block bg-white text-black p-12 max-w-[210mm] min-h-[297mm] mx-auto font-sans leading-relaxed text-sm select-text"
      style={{ color: "#000000", backgroundColor: "#ffffff" }}
    >
      {/* Printable page layout header */}
      <header className="border-b-4 border-black pb-6 mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tighter uppercase mb-1">
            {about.name} <span className="text-xl font-normal text-zinc-500 italic">/ {about.englishName}</span>
          </h1>
          <p className="text-xs font-mono uppercase bg-black text-white px-2 py-0.5 inline-block tracking-wider font-semibold">
            {about.title} // ARTIST & SCIENTIFIC RESEARCHER
          </p>
          <p className="text-xs font-medium text-zinc-600 mt-2 max-w-xl">
            {about.bio}
          </p>
        </div>

        {/* Contact info grid right-aligned */}
        <div className="text-right text-xs font-mono space-y-1 shrink-0 border-l border-zinc-200 pl-6">
          <div className="flex items-center justify-end gap-1 text-zinc-700">
            <Mail className="w-3.5 h-3.5" />
            <span>{contact.email}</span>
          </div>
          <div className="flex items-center justify-end gap-1 text-zinc-700">
            <Phone className="w-3.5 h-3.5" />
            <span>{contact.phone}</span>
          </div>
          <div className="flex items-center justify-end gap-1 text-zinc-700">
            <Globe className="w-3.5 h-3.5" />
            <span>WeChat: {contact.wechat}</span>
          </div>
          <div className="flex items-center justify-end gap-1 text-zinc-700">
            <Github className="w-3.5 h-3.5" />
            <span>github.com/{contact.github}</span>
          </div>
        </div>
      </header>

      {/* Main double column print layout */}
      <div className="grid grid-cols-3 gap-8">
        
        {/* Left narrower column: Education history and general skills */}
        <div className="col-span-1 space-y-8">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest bg-zinc-100 text-black px-2 py-1 font-black mb-4 border-l-4 border-black">
              EDUCATION // 教育经历
            </h2>
            <div className="space-y-4">
              {resume.education.map((edu) => (
                <div key={edu.id} className="border-b border-zinc-100 pb-3 last:border-0">
                  <span className="text-[10px] font-mono font-bold text-zinc-400 block">{edu.years}</span>
                  <h4 className="font-extrabold text-sm text-zinc-900">{edu.school}</h4>
                  <p className="text-[11px] text-zinc-500 font-mono italic leading-none mb-1">{edu.schoolEn}</p>
                  <p className="text-xs font-bold text-zinc-700">{edu.major}</p>
                  <p className="text-[11px] text-zinc-500 leading-none">{edu.degree}</p>
                  {edu.details && (
                    <p className="text-[11px] text-zinc-600 mt-2 leading-tight">
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest bg-zinc-100 text-black px-2 py-1 font-black mb-4 border-l-4 border-black">
              SKILLS MATRIX // 技能素养
            </h2>
            <div className="space-y-3 font-mono">
              {resume.skills.map((skill) => (
                <div key={skill.id} className="text-xs">
                  <div className="flex justify-between text-[11px] text-zinc-700 mb-1">
                    <span className="font-bold">{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-zinc-100 h-1.5 rounded-none overflow-hidden">
                    <div className="bg-black h-full" style={{ width: `${skill.level}%` }} />
                  </div>
                  <span className="text-[9px] text-zinc-400 font-bold block mt-0.5 uppercase tracking-tighter leading-none">
                    {skill.category.split("//")[0].trim()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest bg-zinc-100 text-black px-2 py-1 font-black mb-4 border-l-4 border-black">
              HONORS & AWARDS // 曾获奖项
            </h2>
            <div className="space-y-3">
              {(resume.awards || []).map((award) => (
                <div key={award.id} className="text-xs border-b border-zinc-100 pb-2 last:border-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <span className="font-extrabold text-zinc-900 leading-tight">{award.title}</span>
                    <span className="text-[9px] font-mono font-bold text-zinc-400 shrink-0">{award.year}</span>
                  </div>
                  {award.titleEn && (
                    <p className="text-[10px] text-zinc-400 italic font-mono mb-1 leading-none">{award.titleEn}</p>
                  )}
                  {award.details && (
                    <p className="text-[10px] text-zinc-600 leading-relaxed font-sans">{award.details}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right wider column: Working experiences / Professional traces */}
        <div className="col-span-2 space-y-8">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest bg-zinc-100 text-black px-2 py-1 font-black mb-4 border-l-4 border-black">
              PROFESSIONAL EXP // 工作与艺术履历
            </h2>
            <div className="space-y-6">
              {resume.work.map((work) => (
                <div key={work.id} className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-sm font-extrabold text-zinc-900">{work.company}</h3>
                    <span className="text-[10px] font-mono font-bold text-zinc-400 shrink-0">{work.years}</span>
                  </div>
                  <p className="text-xs font-mono italic text-zinc-500 leading-none">{work.companyEn}</p>
                  <p className="text-xs font-bold text-zinc-700 uppercase tracking-wide">
                    {work.role} <span className="text-zinc-400 font-normal font-mono">/ {work.roleEn}</span>
                  </p>
                  
                  <ul className="list-disc list-inside space-y-1.5 pl-2 mt-2">
                    {work.points.map((pt, index) => (
                      <li key={index} className="text-xs text-zinc-600 leading-relaxed text-justify pl-1">
                        <span className="relative -left-1">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Research manifesto preview at print bottom */}
          <div className="bg-zinc-50 p-6 border-t-2 border-black space-y-2">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-extrabold">
              SPECULATIVE RESEARCH CONCEPT // 概念宣言
            </h4>
            <p className="text-xs text-zinc-700 font-light italic leading-relaxed text-justify">
              " {about.manifestos[0]?.chinese || about.bio} "
            </p>
            <p className="text-[11px] text-zinc-500 font-mono italic leading-relaxed text-justify pt-1">
              " {about.manifestos[0]?.english} "
            </p>
          </div>
        </div>

      </div>

      {/* Print footer notice */}
      <footer className="border-t border-zinc-200 pt-4 mt-12 text-center text-[10px] font-mono text-zinc-400">
        Generated automatically from Turandot Portfolio Terminal Console Systems // {new Date().toLocaleDateString()}
      </footer>
    </div>
  );
}
