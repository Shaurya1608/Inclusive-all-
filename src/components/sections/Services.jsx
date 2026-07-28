import React from 'react';
import { Sparkles, BookOpen, LayoutGrid, Briefcase, CheckCircle2 } from 'lucide-react';

export default function Services({ openModal }) {
  return (
    <section id="curriculum" className="w-full bg-blue-50 py-24 md:py-32 relative overflow-hidden z-10 scroll-mt-16">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-slate-50 rounded-full blur-[120px] pointer-events-none opacity-60"></div>
      
      <div className="max-w-[85rem] mx-auto px-5 lg:px-8 relative z-10">
        {/* Header label */}
        <div className="flex items-center justify-center gap-2 mb-8 reveal-item">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md border border-slate-200 bg-white text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-sm">
            Our Curriculum
          </div>
        </div>

        {/* Huge Heading */}
        <div className="text-center max-w-4xl mx-auto mb-10 reveal-item delay-100">
          <h2 className="text-2xl md:text-3xl font-extrabold text-black tracking-tighter leading-[1.15] mb-4">
            Specialized Curriculum for <span className="text-[#0056FF]">Children with ID</span>
          </h2>
          <p className="text-slate-500 text-[13px] md:text-[14px] font-medium leading-relaxed max-w-xl mx-auto mb-8">
            Our curriculum follows a <strong className="font-bold text-black">three-level developmental model</strong>, designed according to each child's <strong className="font-bold text-black">Current Functioning Level (CFL)</strong> rather than age alone.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center text-left max-w-3xl mx-auto bg-white p-6 md:p-8 rounded-[1.5rem] shadow-sm border border-slate-200">
            <div className="flex-1">
              <span className="block text-[11px] font-bold tracking-widest text-black uppercase mb-2">Skill Domains</span>
              <p className="text-slate-600 text-[13px] leading-snug">Personal, Social, Functional Academic, Occupational, and Recreational skills.</p>
            </div>
            <div className="hidden sm:block w-px bg-slate-200"></div>
            <div className="flex-1">
              <span className="block text-[11px] font-bold tracking-widest text-[#0056FF] uppercase mb-2">Core Skills</span>
              <p className="text-slate-600 text-[13px] leading-snug">Social, Communication, Interaction, and Emotional Regulation.</p>
            </div>
          </div>
        </div>

        {/* 3-Level Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          
          {/* Level 1 */}
          <div className="flex flex-col p-5 lg:p-6 rounded-[1.25rem] bg-white border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 group reveal-item delay-200">
            <div className="w-10 h-10 rounded-lg bg-slate-50 text-slate-700 flex items-center justify-center mb-4 group-hover:bg-[#E3E7FC] group-hover:text-[#0056FF] transition-colors duration-300">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="mb-4">
              <div className="inline-block px-2 py-1 bg-slate-100 rounded text-[9px] font-bold text-slate-700 tracking-wider uppercase mb-2">Level 1</div>
              <h3 className="text-[15px] font-bold text-black tracking-tight mb-1 group-hover:text-[#0056FF] transition-colors">Early Learning</h3>
              <p className="text-slate-500 text-[12px] font-medium">Age: 3 to 6 Years</p>
            </div>
            
            <ul className="space-y-4 mb-4 flex-grow">
              {[
                "Early intervention",
                "Foundational developmental skills",
                "Communication and self-care",
                "Sensory and cognitive development"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#E3E7FC] transition-colors">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0056FF]" />
                  </div>
                  <span className="text-slate-600 text-[13px] font-medium leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Level 2 (Highlighted) */}
          <div className="flex flex-col p-5 lg:p-6 rounded-[1.25rem] bg-white border border-[#0056FF]/20 shadow-[0_8px_30px_rgba(0,86,255,0.08)] hover:-translate-y-1.5 transition-all duration-300 group reveal-item delay-300 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-[#0056FF]"></div>
            <div className="w-10 h-10 rounded-lg bg-[#0056FF] text-white flex items-center justify-center mb-4 shadow-md">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div className="mb-4">
              <div className="inline-block px-2 py-1 bg-[#E3E7FC] text-[#0056FF] rounded text-[9px] font-bold tracking-wider uppercase mb-2">Level 2</div>
              <h3 className="text-[15px] font-bold text-black tracking-tight mb-1">Primary Level</h3>
              <p className="text-slate-600 text-[12px] font-medium">Age: 7 to 14 Years</p>
            </div>
            
            <ul className="space-y-4 mb-4 flex-grow">
              {[
              "Functional academics",
              "Social and communication skills",
              "Emotional development",
              "Independent daily living"
            ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#E3E7FC] flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#0056FF]" />
                  </div>
                  <span className="text-slate-700 text-[13px] font-medium leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Level 3 */}
          <div className="flex flex-col p-5 lg:p-6 rounded-[1.25rem] bg-white border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 group reveal-item delay-400">
            <div className="w-10 h-10 rounded-lg bg-slate-50 text-slate-700 flex items-center justify-center mb-4 group-hover:bg-[#E3E7FC] group-hover:text-[#0056FF] transition-colors duration-300">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="mb-4">
              <div className="inline-block px-2 py-1 bg-slate-100 rounded text-[9px] font-bold text-slate-700 tracking-wider uppercase mb-2">Level 3</div>
              <h3 className="text-[15px] font-bold text-black tracking-tight mb-1 group-hover:text-[#0056FF] transition-colors">Secondary Level</h3>
              <p className="text-slate-500 text-[12px] font-medium">Age: 14+ Years</p>
            </div>
            
            <ul className="space-y-4 mb-4 flex-grow">
              {[
                "Pre-vocational training",
                "Independent living skills",
                "Community participation",
                "Employment readiness",
                "Self-reliance"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-slate-50 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#E3E7FC] transition-colors">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0056FF]" />
                  </div>
                  <span className="text-slate-600 text-[13px] font-medium leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
        
        {/* Call to action */}
        <div className="mt-10 text-center reveal-item delay-500">
          <button 
            onClick={() => openModal('consult')} 
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-[#0056FF] hover:bg-[#2277FF] text-white font-bold text-[14px] shadow-[0_4px_14px_0_rgba(0,86,255,0.39)] hover:shadow-[0_6px_20px_rgba(34,119,255,0.23)] transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            Implement Our Curriculum
          </button>
        </div>
      </div>
    </section>
  );
}