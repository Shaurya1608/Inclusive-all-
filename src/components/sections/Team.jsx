import React from 'react';
import { motion } from 'framer-motion';
import { teamMembers } from '../../constants/data';

export default function Team() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 90, damping: 15 }
    }
  };

  return (
    <section id="team" className="relative w-full min-h-[100vh] flex flex-col justify-center bg-white py-16 md:py-24 scroll-mt-20 overflow-hidden">
      
      {/* Minimal subtle background gradient */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/30 via-transparent to-transparent pointer-events-none -z-10" />
      
      <div className="max-w-[85rem] mx-auto px-6 w-full relative z-10">
        
        {/* Clean, Professional Header */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#1d56cf] font-bold tracking-widest uppercase text-[10px] mb-2 block">
            The Experts
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
            Meet the THDO Team
          </h2>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto text-[14px] leading-relaxed">
            Dedicated professionals working together to create inclusive learning environments where every child is empowered to learn, grow, and live independently.
          </p>
        </motion.div>

        {/* Minimal 3-Column Team Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-5 lg:gap-6 max-w-4xl mx-auto mb-20"
        >
          {teamMembers.map((member, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              className="flex flex-col items-center text-center p-6 lg:p-7 rounded-[1.5rem] bg-white border border-slate-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-50 group-hover:text-[#1d56cf]">
                {member.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2 tracking-tight group-hover:text-[#1d56cf] transition-colors duration-300">
                {member.role}
              </h3>
              <p className="text-[13px] text-slate-500 leading-relaxed">
                {member.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Elegant Media Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, type: "spring", stiffness: 80, damping: 15 }}
          className="w-full max-w-[75rem] mx-auto rounded-[1.5rem] overflow-hidden h-[250px] md:h-[350px] relative group shadow-sm border border-slate-200/50"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-[1.03]"
            style={{ backgroundImage: "url('/landing/IMG_1883.jpg')" }}
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent pointer-events-none" />
          
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 max-w-sm">
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-[9px] font-bold uppercase tracking-wider mb-2 border border-white/20">
              Empowering CWSN
            </span>
            <p className="text-white text-lg md:text-xl font-bold leading-snug drop-shadow-md">
              120+ Campuses Audited & Retrofitted across India.
            </p>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
