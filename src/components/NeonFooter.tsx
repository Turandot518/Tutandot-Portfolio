import { useState } from "react";
import { Mail, Github, Compass, Copyright, Check, Copy, Phone, Globe, Sparkles } from "lucide-react";
import { ContactData } from "../types";

interface NeonFooterProps {
  contact: ContactData;
  isAdmin: boolean;
  onTriggerEdit: (tab: string) => void;
  onUpdateContact?: (updatedContact: ContactData) => void;
}

export default function NeonFooter({ contact, isAdmin, onTriggerEdit, onUpdateContact }: NeonFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer 
      id="contact-section"
      className="relative w-full py-16 px-4 md:px-8 bg-black border-t-2 border-acid-green overflow-hidden acid-grid"
    >
      <div className="max-w-7xl mx-auto relative z-10 flex flex-col gap-12">
        
        {/* Gritty Typography Banner */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b-2 border-acid-green pb-12 gap-8 relative">
          <div>
            <span className="font-mono text-xs text-acid-green tracking-widest block font-bold uppercase mb-2">
              先锋跨界共创与媒介叙事
            </span>
            <h3 className="font-display text-4xl md:text-5xl font-black uppercase text-white tracking-tighter -skew-x-12">
              重构媒介技术范式
            </h3>
            <p className="font-mono text-xs text-slate-300 uppercase mt-1 font-bold">
              共同构建数字物理媒介与思辨设计生态。
            </p>

            {isAdmin && (
              <div className="mt-4">
                <button
                  onClick={() => onTriggerEdit("contact")}
                  className="px-3 py-1.5 bg-[#121212] hover:bg-acid-green text-acid-green hover:text-black border border-acid-green text-[10px] font-bold uppercase flex items-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  编辑联系方式参数
                </button>
              </div>
            )}
          </div>

          {/* Quick Copyable Email Terminal with solid border */}
          <div className="bg-[#121212] border-2 border-acid-green p-5 rounded-none flex flex-col md:flex-row items-start md:items-center gap-4 w-full lg:w-auto font-mono text-xs shadow-none">
            <div>
              <p className="text-acid-green text-[10px] uppercase font-black">电子邮箱收发枢纽</p>
              <p className="text-white font-black">{contact.email}</p>
            </div>
            
            <button
              onClick={handleCopyEmail}
              className={`w-full md:w-auto px-5 py-2.5 flex items-center justify-center gap-2 border-2 uppercase tracking-wider transition-colors ${
                copied 
                  ? "bg-acid-green text-black border-black font-extrabold" 
                  : "bg-black text-slate-300 border-slate-700 hover:border-acid-green hover:text-white"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  复制成功
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  复制邮箱地址
                </>
              )}
            </button>
          </div>
        </div>



        {/* Copyright and system parameters */}
        <div className="border-t-2 border-acid-green pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-400 font-semibold">
          <div className="flex items-center gap-1">
            <Copyright className="w-3.5 h-3.5" />
            <span>© 2026 涂兰朵 媒介实证与设计。版权所有。</span>
          </div>
          <div className="flex justify-center items-center gap-4">
            <span className="text-glow-green text-acid-green font-black">● 系统运行就绪</span>
            <span>安全加密通道</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
