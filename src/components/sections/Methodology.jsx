import React from 'react';
import { HelpCircle, Settings, CheckCircle } from 'lucide-react';

export default function Methodology() {
  return (
    <section id="methodology" className="w-full bg-blue-50 py-24 md:py-32 relative overflow-hidden z-10 scroll-mt-16">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0056FF15_0%,transparent_50%)] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-slate-50 to-transparent pointer-events-none -z-10"></div>

      <div className="max-w-[85rem] mx-auto px-6 w-full relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal-item">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#E3E7FC] bg-white text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span> Our Approach
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-5">
            Holistic <span className="text-[#0056FF] relative inline-block">
              Transformation
            </span>
          </h2>
          <p className="text-slate-500 font-medium text-[13px] md:text-[14px] leading-relaxed max-w-xl mx-auto">
            This approach combines empathy, innovation, and regulatory excellence to transform schools into inclusive, accessible, and future-ready educational institutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6 relative max-w-6xl mx-auto">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[25%] left-0 w-full h-px bg-slate-200 -translate-y-1/2 z-0"></div>

          {/* Why */}
          <div className="bg-white rounded-[1.25rem] p-5 group hover:-translate-y-1 transition-all duration-300 reveal-item delay-100 z-10 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 hover:border-slate-200 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3E7FC]/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="w-10 h-10 bg-[#E3E7FC] text-[#0056FF] rounded-lg flex items-center justify-center mb-4 shadow-sm border border-[#E3E7FC] group-hover:bg-[#0056FF] group-hover:text-white transition-colors relative z-10">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h3 className="text-[15px] font-bold mb-2 tracking-tight text-slate-800 group-hover:text-[#0056FF] transition-colors duration-300 relative z-10">Why?</h3>
            <p className="text-slate-500 text-[12px] leading-relaxed font-medium relative z-10">
              Children with intellectual disabilities require learning experiences that go beyond conventional academics, focusing on practical life skills, independence, and inclusion.
            </p>
          </div>

          {/* How */}
          <div className="bg-white rounded-[1.25rem] p-5 group hover:-translate-y-1 transition-all duration-300 reveal-item delay-200 z-10 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 hover:border-slate-200 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3E7FC]/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="w-10 h-10 bg-[#E3E7FC] text-[#0056FF] rounded-lg flex items-center justify-center mb-4 shadow-sm border border-[#E3E7FC] group-hover:bg-[#0056FF] group-hover:text-white transition-colors relative z-10">
              <Settings className="w-5 h-5" />
            </div>
            <h3 className="text-[15px] font-bold mb-2 tracking-tight text-slate-800 group-hover:text-[#0056FF] transition-colors duration-300 relative z-10">How?</h3>
            <p className="text-slate-500 text-[12px] leading-relaxed font-medium relative z-10">
              Through THDO's three-tier, child-centered curriculum supported by educator training, accessibility audits, and school transformation initiatives.
            </p>
          </div>

          {/* Outcome */}
          <div className="bg-white rounded-[1.25rem] p-5 group hover:-translate-y-1 transition-all duration-300 reveal-item delay-300 z-10 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 hover:border-slate-200 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3E7FC]/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="w-10 h-10 bg-[#E3E7FC] text-[#0056FF] rounded-lg flex items-center justify-center mb-4 shadow-sm border border-[#E3E7FC] group-hover:bg-[#0056FF] group-hover:text-white transition-colors relative z-10">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="text-[15px] font-bold mb-2 tracking-tight text-slate-800 group-hover:text-[#0056FF] transition-colors duration-300 relative z-10">Outcome</h3>
            <p className="text-slate-500 text-[12px] leading-relaxed font-medium relative z-10">
              Children become confident, self-reliant, and active members of society, while schools evolve into inclusive institutions aligned with national and global education standards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
