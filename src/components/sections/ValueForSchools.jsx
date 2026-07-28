import React from 'react';
import { ShieldCheck, Target, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function ValueForSchools() {
  return (
    <section id="value" className="w-full bg-white min-h-[100vh] flex flex-col justify-center py-16 md:py-24 border-b border-slate-100/60 scroll-mt-20 relative overflow-hidden z-0">
      {/* Subtle Premium Background Glow */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#E3E7FC]/50 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-slate-50/50 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="max-w-[85rem] mx-auto px-6 w-full">
        <div className="text-center max-w-3xl mx-auto mb-10 reveal-item">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#E3E7FC] bg-[#E3E7FC]/50 backdrop-blur-md text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span> Value For Schools
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-black tracking-tighter mb-4">
            Creating Inclusive, <span className="text-[#0056FF]">Audit-Ready</span> Institutions
          </h2>
          <p className="text-slate-500 font-medium text-[13px] md:text-[14px] max-w-xl mx-auto leading-relaxed">
            Partnering with THDO enables schools to build inclusive ecosystems where every child can thrive.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          
          {/* Pillar 1 */}
          <div className="bg-white rounded-[1.25rem] border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 p-5 lg:p-6 reveal-item delay-100 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3E7FC]/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="w-10 h-10 bg-[#E3E7FC] text-[#0056FF] rounded-lg flex items-center justify-center mb-4 shadow-sm border border-[#E3E7FC] group-hover:bg-[#0056FF] group-hover:text-white transition-colors relative z-10">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-[15px] font-bold text-black mb-4 group-hover:text-[#0056FF] transition-colors relative z-10">Compliance & Readiness</h3>
            <ul className="space-y-3 relative z-10">
              {['Align with NEP 2020', 'Support RPwD Act compliance', 'Strengthen inclusive education practices'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E3E7FC] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0056FF]" />
                  </div>
                  <span className="text-slate-600 font-medium text-[12px] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white rounded-[1.25rem] border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 p-5 lg:p-6 reveal-item delay-200 group md:mt-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3E7FC]/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="w-10 h-10 bg-[#E3E7FC] text-[#0056FF] rounded-lg flex items-center justify-center mb-4 shadow-sm border border-[#E3E7FC] group-hover:bg-[#0056FF] group-hover:text-white transition-colors relative z-10">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-[15px] font-bold text-black mb-4 group-hover:text-[#0056FF] transition-colors relative z-10">Child-Centered Excellence</h3>
            <ul className="space-y-3 relative z-10">
              {['Personalized learning based on Current Functioning Level', 'Inclusive classroom strategies', 'Teacher capacity building'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E3E7FC] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0056FF]" />
                  </div>
                  <span className="text-slate-600 font-medium text-[12px] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white rounded-[1.25rem] border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 p-5 lg:p-6 reveal-item delay-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3E7FC]/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            <div className="w-10 h-10 bg-[#E3E7FC] text-[#0056FF] rounded-lg flex items-center justify-center mb-4 shadow-sm border border-[#E3E7FC] group-hover:bg-[#0056FF] group-hover:text-white transition-colors relative z-10">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-[15px] font-bold text-black mb-4 group-hover:text-[#0056FF] transition-colors relative z-10">Sustainable Transformation</h3>
            <ul className="space-y-3 relative z-10">
              {['Accessibility audits', 'School retrofitting guidance', 'Inclusive policy implementation', 'Long-term educational impact'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E3E7FC] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0056FF]" />
                  </div>
                  <span className="text-slate-600 font-medium text-[12px] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
