import React from 'react';
import { UserCircle, Users, Heart, Activity, Lightbulb } from 'lucide-react';

export default function Domains() {
  const domains = [
    {
      title: "Personal Development",
      desc: "Fostering independence, daily living skills, and self-confidence in every child.",
      icon: <UserCircle className="w-5 h-5 text-[#0056FF]" />,
      color: "bg-[#E3E7FC]"
    },
    {
      title: "Social & Cultural",
      desc: "Building meaningful relationships, empathy, and an understanding of diverse community dynamics.",
      icon: <Users className="w-5 h-5 text-[#0056FF]" />,
      color: "bg-slate-50"
    },
    {
      title: "Emotional Development",
      desc: "Nurturing emotional intelligence, self-regulation, and the ability to express feelings healthily.",
      icon: <Heart className="w-5 h-5 text-[#0056FF]" />,
      color: "bg-[#E3E7FC]"
    },
    {
      title: "Motor Development",
      desc: "Enhancing fine and gross motor skills through guided physical activities and sensory play.",
      icon: <Activity className="w-5 h-5 text-[#0056FF]" />,
      color: "bg-slate-50"
    },
    {
      title: "Cognitive Development",
      desc: "Stimulating problem-solving, memory, and critical thinking through adaptive learning techniques.",
      icon: <Lightbulb className="w-5 h-5 text-[#0056FF]" />,
      color: "bg-[#E3E7FC]"
    }
  ];

  return (
    <section id="domains" className="w-full bg-blue-50 min-h-[100vh] flex flex-col justify-center py-16 md:py-24 border-b border-blue-100 scroll-mt-24 relative overflow-hidden">
      
      {/* Decorative professional background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E3E7FC]/50 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-50/50 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div className="max-w-[85rem] mx-auto px-6 relative z-10">
        <div className="text-center space-y-3 mb-10 reveal-item">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-slate-200 bg-white text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span> Holistic Growth
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-black tracking-tight leading-tight">
            The 5 Domains of <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2277FF] to-[#0056FF]">Development</span>
          </h2>
          <p className="text-slate-500 text-[13px] md:text-[14px] max-w-xl mx-auto font-medium leading-relaxed">
            True inclusion means nurturing the whole child. We structure our programs around these five critical pillars to ensure comprehensive growth.
          </p>
        </div>

        {/* Professional 3-2 Grid Layout */}
        <div className="flex flex-col gap-5 md:gap-6 max-w-5xl mx-auto">
          {/* Top Row: 3 Items */}
          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {domains.slice(0, 3).map((domain, idx) => (
              <div key={idx} className="flex flex-col p-5 lg:p-6 bg-white rounded-[1.25rem] border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 reveal-item group" style={{ transitionDelay: `${idx * 100}ms` }}>
                <div className={`w-10 h-10 rounded-lg ${domain.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-[#E3E7FC]`}>
                  {domain.icon}
                </div>
                <h3 className="text-[15px] font-bold text-black mb-1.5 group-hover:text-[#0056FF] transition-colors">{domain.title}</h3>
                <p className="text-[12px] text-slate-500 leading-relaxed">
                  {domain.desc}
                </p>
              </div>
            ))}
          </div>
          
          {/* Bottom Row: 2 Items Centered */}
          <div className="grid md:grid-cols-2 gap-5 md:gap-6 md:w-2/3 mx-auto">
            {domains.slice(3, 5).map((domain, idx) => (
              <div key={idx + 3} className="flex flex-col p-5 lg:p-6 bg-white rounded-[1.25rem] border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 reveal-item group" style={{ transitionDelay: `${(idx + 3) * 100}ms` }}>
                <div className={`w-10 h-10 rounded-lg ${domain.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-[#E3E7FC]`}>
                  {domain.icon}
                </div>
                <h3 className="text-[15px] font-bold text-black mb-1.5 group-hover:text-[#0056FF] transition-colors">{domain.title}</h3>
                <p className="text-[12px] text-slate-500 leading-relaxed">
                  {domain.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}