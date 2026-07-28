import React from 'react';
import { Target, Lightbulb, Users, ArrowRight } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="relative w-full min-h-[100vh] flex flex-col justify-center bg-blue-50 pt-12 pb-16 md:pt-16 md:pb-20 border-b border-blue-100 scroll-mt-16 overflow-hidden z-0">
      
      {/* Premium Background Decor */}

      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#2277FF]/15 rounded-full blur-[120px] pointer-events-none -z-10 translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#0056FF]/10 rounded-full blur-[120px] pointer-events-none -z-10 -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-[85rem] mx-auto px-6 w-full relative z-10">
        
        {/* Centered Header Content */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 reveal-item">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-slate-200/60 bg-white/60 backdrop-blur-md text-[10px] md:text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span> About Us
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-black tracking-tight leading-[1.15]">
            Empowering Children <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2277FF] to-[#0056FF] relative inline-block mt-2">
              Beyond Education
            </span>
          </h2>
          
          <div className="space-y-3 text-slate-500 leading-relaxed font-medium text-[13px] md:text-sm">
            <p>
              At <strong className="font-bold text-black">THDO</strong>, our goal extends far beyond improving infrastructure or meeting compliance standards.
            </p>
            <p>
              We empower children with intellectual disabilities to develop <strong className="font-bold text-[#0056FF] bg-[#E3E7FC]/80 px-1.5 py-0.5 rounded">self-advocacy, confidence, life skills, and independence</strong>, enabling them to participate actively in society and lead lives of dignity, purpose, and self-reliance.
            </p>
          </div>
          
          <div className="pt-4 flex justify-center">
            <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })} className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0056FF] hover:bg-[#2277FF] text-white font-semibold text-[13px] transition-all shadow-[0_4px_14px_0_rgba(0,86,255,0.39)] hover:shadow-[0_6px_20px_rgba(34,119,255,0.23)] hover:-translate-y-0.5">
              Partner With Us
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
        
        {/* Features/Stats Grid Below */}
        <div className="grid md:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto reveal-item delay-200 mt-8">
          
          {/* Card 1 */}
          <div className="flex flex-col p-6 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(0,86,255,0.06)] hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden cursor-default">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#2277FF] to-[#0056FF] opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#0056FF]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-100/50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#0056FF] group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-500/20 text-[#0056FF] transition-all duration-300 relative z-10">
              <Target className="w-4 h-4" />
            </div>
            <h3 className="text-[15px] font-bold text-slate-900 mb-2 relative z-10 group-hover:text-[#0056FF] transition-colors">Self-Advocacy</h3>
            <p className="text-[12px] text-slate-500 leading-relaxed relative z-10">
              Empowering children to express their needs and make choices independently.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col p-6 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(0,86,255,0.06)] hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden cursor-default">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#2277FF] to-[#0056FF] opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#0056FF]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-100/50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#0056FF] group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-500/20 text-[#0056FF] transition-all duration-300 relative z-10">
              <Lightbulb className="w-4 h-4" />
            </div>
            <h3 className="text-[15px] font-bold text-slate-900 mb-2 relative z-10 group-hover:text-[#0056FF] transition-colors">Child-Centered</h3>
            <p className="text-[12px] text-slate-500 leading-relaxed relative z-10">
              Focusing on practical learning models based on current functioning levels.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col p-6 bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(0,86,255,0.06)] hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden cursor-default">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#2277FF] to-[#0056FF] opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#0056FF]/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-100/50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#0056FF] group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-500/20 text-[#0056FF] transition-all duration-300 relative z-10">
              <Users className="w-4 h-4" />
            </div>
            <h3 className="text-[15px] font-bold text-slate-900 mb-2 relative z-10 group-hover:text-[#0056FF] transition-colors">Global Standards Aligned</h3>
            <p className="text-[12px] text-slate-500 leading-relaxed relative z-10">
              Our frameworks directly support NEP 2020 mandates and UN SDGs 4, 10 & 17 for equitable and inclusive education.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
