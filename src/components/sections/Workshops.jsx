import React from 'react';
import { motion } from 'framer-motion';
import { Music, School, Tent } from 'lucide-react';

const workshopsData = [
  {
    id: 1,
    title: "Mental Awareness Musical",
    description: "An immersive relaxation session for children featuring live singers and musical therapy designed to calm the mind and promote emotional well-being.",
    icon: <Music className="w-8 h-8" />,
    color: "from-purple-500 to-purple-600",
    bgLight: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    id: 2,
    title: "Kendriya Vidyalaya Program",
    description: "A specialized awareness initiative conducted at Kendriya Vidyalaya focusing on mental health education and practical stress reduction techniques for students.",
    icon: <School className="w-8 h-8" />,
    color: "from-blue-500 to-blue-600",
    bgLight: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    id: 3,
    title: "Dipo Utsav Interactive Games",
    description: "Vibrant stalls featuring targeted interactive games designed to release stress and foster creativity among children in a festive, inclusive environment.",
    icon: <Tent className="w-8 h-8" />,
    color: "from-orange-500 to-orange-600",
    bgLight: "bg-orange-50",
    iconColor: "text-orange-600",
  }
];

export default function Workshops() {
  return (
    <section id="workshops" className="w-full min-h-screen py-20 lg:py-24 bg-blue-50 flex flex-col justify-center relative overflow-hidden z-10 scroll-mt-16">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-slate-50 rounded-full blur-[100px] pointer-events-none -z-10 transform translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-[85rem] mx-auto px-6 w-full">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-full border border-blue-100 bg-blue-50/50 text-[11px] font-bold tracking-widest text-[#0056FF] uppercase mb-4"
          >
            Community Impact
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Real-World <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2277FF] to-[#0056FF]">Workshops & Events</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-[14px] md:text-[15px] leading-relaxed max-w-2xl mx-auto"
          >
            We take our mission beyond infrastructure by organizing on-ground events and programs that directly engage students, promote mental wellness, and foster creativity.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-center relative z-10 max-w-7xl mx-auto">
          {/* Achievement Image Left */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] relative group h-[350px] lg:h-[450px]"
          >
            <img 
              src="/others/kendravidyalay.jpg" 
              alt="Kendriya Vidyalaya Achievement" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="absolute top-5 left-5 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3.5 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-orange-500/20">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              Achievement
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-white text-xl lg:text-2xl font-bold mb-2 drop-shadow-md">Kendriya Vidyalaya Award</h3>
              <p className="text-white/90 text-sm drop-shadow-md leading-relaxed">Recognized for conducting outstanding mental health awareness initiatives for students.</p>
            </div>
          </motion.div>

          {/* Workshop Cards Right */}
          <div className="w-full lg:w-2/3 grid md:grid-cols-3 gap-6">
            {workshopsData.map((workshop, index) => (
              <motion.div
                key={workshop.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="group relative bg-white rounded-[1.25rem] p-6 border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col"
              >
                {/* Top Gradient Line */}
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${workshop.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                <div className={`w-12 h-12 rounded-xl ${workshop.bgLight} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                  <div className={`${workshop.iconColor} transform scale-75`}>
                    {workshop.icon}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-[#0056FF] transition-colors">
                  {workshop.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed text-[13px] md:text-[14px] flex-grow">
                  {workshop.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
