import React from 'react';
import { School, GraduationCap, Home, HeartPulse, TreePine } from 'lucide-react';

export default function Area() {
  const areas = [
    {
      title: "Schools",
      desc: "Our primary integration spaces. We equip schools with dedicated trainers, caretakers, and behavior specialists to support school-age children.",
      icon: <School className="w-5 h-5 text-[#0056FF] group-hover:scale-110 transition-transform duration-300" />,
      color: "bg-[#E3E7FC] border border-[#E3E7FC]"
    },
    {
      title: "Colleges",
      desc: "Supporting the transition to higher education. We provide programs specifically tailored for college-age individuals and run many of our main initiatives here.",
      icon: <GraduationCap className="w-5 h-5 text-[#0056FF] group-hover:scale-110 transition-transform duration-300" />,
      color: "bg-slate-50 border border-slate-100"
    },
    {
      title: "Parks & Community",
      desc: "We actively run inclusive play, socialization, and motor development programs in local parks and community centers.",
      icon: <TreePine className="w-5 h-5 text-[#0056FF] group-hover:scale-110 transition-transform duration-300" />,
      color: "bg-[#E3E7FC] border border-[#E3E7FC]"
    },
    {
      title: "Hospitals",
      desc: "Expanding our reach to clinical environments to provide early intervention and therapeutic support right where it begins.",
      icon: <HeartPulse className="w-5 h-5 text-[#0056FF] group-hover:scale-110 transition-transform duration-300" />,
      color: "bg-slate-50 border border-slate-100"
    },
    {
      title: "Home Support",
      desc: "Bringing our methodology directly to families through home-based training and caregiver empowerment programs.",
      icon: <Home className="w-5 h-5 text-[#0056FF] group-hover:scale-110 transition-transform duration-300" />,
      color: "bg-[#E3E7FC] border border-[#E3E7FC]"
    }
  ];

  return (
    <section id="area" className="w-full bg-white min-h-[100vh] flex flex-col justify-center py-16 md:py-24 border-b border-slate-100/60 scroll-mt-20 relative overflow-hidden z-0">
      
      {/* Subtle Premium Background Glow */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[#E3E7FC]/50 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-50/50 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div className="max-w-[85rem] mx-auto px-6 relative z-10 w-full">
        
        <div className="text-center space-y-3 mb-10 reveal-item">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#E3E7FC] bg-[#E3E7FC]/50 backdrop-blur-md text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span> Where We Operate
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-black tracking-tight leading-tight">
            Our Areas of Impact
          </h2>
          <p className="text-slate-500 text-[13px] md:text-[14px] max-w-xl mx-auto font-medium leading-relaxed">
            From early school years to college transition, we are expanding our inclusive communities across multiple environments.
          </p>
        </div>

        {/* 3-2 Grid Layout for 5 Items */}
        <div className="flex flex-col gap-5 md:gap-6 max-w-5xl mx-auto">
          {/* Top Row: 3 Items */}
          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {areas.slice(0, 3).map((area, idx) => (
              <div key={idx} className="bg-white rounded-[1.25rem] p-5 group hover:-translate-y-1 transition-all duration-300 reveal-item shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 hover:border-slate-200 cursor-default flex flex-col items-start relative overflow-hidden" style={{ transitionDelay: `${idx * 100}ms` }}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3E7FC]/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                <div className={`w-10 h-10 rounded-lg ${area.color} flex items-center justify-center mb-4 shadow-sm group-hover:bg-[#E3E7FC] transition-colors relative z-10`}>
                  {area.icon}
                </div>
                <h3 className="text-[15px] font-bold text-black mb-1.5 group-hover:text-[#0056FF] transition-colors duration-300 relative z-10">{area.title}</h3>
                <p className="text-slate-500 text-[12px] leading-relaxed relative z-10">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>
          
          {/* Bottom Row: 2 Items Centered */}
          <div className="grid md:grid-cols-2 gap-5 md:gap-6 md:w-2/3 mx-auto">
            {areas.slice(3, 5).map((area, idx) => (
              <div key={idx + 3} className="bg-white rounded-[1.25rem] p-5 group hover:-translate-y-1 transition-all duration-300 reveal-item shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 hover:border-slate-200 cursor-default flex flex-col items-start relative overflow-hidden" style={{ transitionDelay: `${(idx + 3) * 100}ms` }}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#E3E7FC]/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                <div className={`w-10 h-10 rounded-lg ${area.color} flex items-center justify-center mb-4 shadow-sm group-hover:bg-[#E3E7FC] transition-colors relative z-10`}>
                  {area.icon}
                </div>
                <h3 className="text-[15px] font-bold text-black mb-1.5 group-hover:text-[#0056FF] transition-colors duration-300 relative z-10">{area.title}</h3>
                <p className="text-slate-500 text-[12px] leading-relaxed relative z-10">
                  {area.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}