import React from 'react';
import { Sparkles, Brain, HeartPulse, Activity } from 'lucide-react';

export default function Problems() {
  const highlights = [
    {
      title: "Autism Development",
      desc: "Creating structured, sensory-friendly environments that cater to the unique developmental needs of children on the autism spectrum.",
      icon: <Brain className="w-4 h-4" />
    },
    {
      title: "Special Needs Support",
      desc: "Comprehensive integration strategies ensuring special children are never left behind in standard educational settings.",
      icon: <HeartPulse className="w-4 h-4" />
    },
    {
      title: "Behavioral Management",
      desc: "Equipping educators and caretakers with empathetic strategies to manage and support behavioral challenges constructively.",
      icon: <Activity className="w-4 h-4" />
    },
    {
      title: "ASD & ADHD Focus",
      desc: "Early identification and structured support for Autism Spectrum Disorder (ASD) and Attention-Deficit/Hyperactivity Disorder (ADHD).",
      icon: <Sparkles className="w-4 h-4" />
    }
  ];

  return (
    <section id="highlights" className="relative w-full bg-white min-h-[100vh] flex flex-col justify-center py-16 md:py-24 border-b border-slate-100 scroll-mt-20 overflow-hidden z-0">
      
      {/* Subtle Premium Background */}


      <div className="max-w-[85rem] mx-auto px-6 w-full relative z-10">
        
        {/* Header Content */}
        <div className="text-center space-y-4 mb-12 reveal-item max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#E3E7FC] bg-[#E3E7FC]/50 backdrop-blur-md text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span> Our Core Focus
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-black tracking-tight leading-[1.15]">
            Key Areas of Intervention
          </h2>
          
          <p className="text-slate-500 text-[13px] md:text-[14px] font-medium max-w-xl mx-auto leading-relaxed">
            We focus on early, structured, and empathetic interventions to ensure every child thrives in a mainstream environment.
          </p>
        </div>

        {/* 4-Column Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {highlights.map((item, idx) => (
            <div key={idx} className="flex flex-col p-6 bg-white rounded-[1.5rem] border border-slate-200/60 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_10px_40px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden reveal-item" style={{ transitionDelay: `${idx * 100}ms` }}>
              
              {/* Hover Glow Effect */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3E7FC]/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center mb-5 group-hover:bg-[#0056FF] group-hover:text-white text-[#0056FF] transition-colors duration-300 relative z-10 border border-slate-100 group-hover:border-transparent">
                {item.icon}
              </div>
              
              <h3 className="text-[15px] font-bold text-black mb-2 group-hover:text-[#0056FF] transition-colors relative z-10">
                {item.title}
              </h3>
              
              <p className="text-[13px] text-slate-500 leading-relaxed relative z-10 font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}