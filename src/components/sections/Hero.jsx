import React from 'react';
import { Download, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ openModal }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 85, damping: 20 }
    }
  };

  return (
    <>
      {/* PREMIUM B2B HERO SECTION */}
      <section className="relative w-full min-h-[90svh] flex flex-col justify-center bg-[#fafcff] pt-20 pb-12 md:pb-16 px-6 z-10 scroll-mt-16 overflow-hidden">
        
        {/* Abstract Ambient Gradients with Floating Animations */}
        <motion.div 
          animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }} 
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-5%] left-[-5%] w-[400px] h-[400px] bg-blue-300/20 rounded-full blur-[100px] pointer-events-none -z-10 mix-blend-multiply"
        ></motion.div>
        
        <motion.div 
          animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }} 
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[5%] right-[5%] w-[400px] h-[400px] bg-indigo-300/15 rounded-full blur-[100px] pointer-events-none -z-10 mix-blend-multiply"
        ></motion.div>
        
        {/* Background Image (Right Aligned, Extra Smooth Mask) */}
        <div className="absolute top-0 right-0 w-full lg:w-[55%] h-full pointer-events-none -z-20 opacity-90">
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 bg-[url('/landing/new-inc.png')] bg-cover bg-[center_right]"
          ></motion.div>
          {/* Edge blend gradient to transition from the white background on the left */}
          <div className="absolute inset-y-0 left-0 w-48 lg:w-72 bg-gradient-to-r from-[#fafcff] via-[#fafcff]/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#fafcff] via-transparent to-transparent lg:hidden"></div>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[85rem] mx-auto w-full text-left space-y-4 relative z-10 pr-4 lg:pr-[45%] mt-4 lg:mt-0"
        >
          
          {/* Premium Trust Badge */}
          <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} className="cursor-default inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/60 backdrop-blur-md text-[9px] sm:text-[10px] font-bold tracking-widest text-blue-700 uppercase transition-colors">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-600"></span>
            </span>
            THDO Compliance Initiative
          </motion.div>

          {/* High-Contrast Heading */}
          <motion.h1 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] max-w-2xl">
            Inclusive Education <br className="hidden md:block"/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 drop-shadow-sm">
              Infrastructure.
            </span>
            <span className="block mt-2 text-base sm:text-lg font-medium tracking-tight text-slate-500 opacity-90">
              हर व्यक्ति को आत्मनिर्भर और स्वतंत्र बनाना
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={itemVariants} className="text-[13px] md:text-sm text-slate-600 font-medium max-w-lg leading-relaxed mt-2">
            Helping institutions navigate RPwD Act 2016 and NEP 2020 mandates through barrier-free design, compliance audits, and educator training.
          </motion.p>

          {/* B2B Actions */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-start gap-3 pt-3 relative z-20">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => openModal('audit')} 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[13px] transition-all shadow-[0_4px_12px_-3px_rgba(37,99,235,0.4)] hover:shadow-[0_8px_16px_-3px_rgba(37,99,235,0.5)] cursor-pointer"
            >
              Start Compliance Audit
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/Developmental-Checklists.pdf"
              download="InclusivAll_Developmental_Checklists.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/80 text-slate-700 hover:text-blue-700 hover:border-blue-200 hover:bg-blue-50/50 font-semibold text-[13px] transition-all shadow-sm hover:shadow-md cursor-pointer group"
            >
              Get Free Checklist
              <Download className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>
          </motion.div>

          {/* Premium Glassmorphic Stats Block */}
          <motion.div 
            variants={itemVariants} 
            whileHover={{ y: -3, boxShadow: "0 15px 20px -5px rgba(30, 58, 138, 0.05), 0 8px 8px -5px rgba(30, 58, 138, 0.02)" }}
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-4 p-3 sm:px-5 sm:py-3 rounded-2xl bg-white/40 backdrop-blur-2xl border border-white/60 shadow-lg shadow-blue-900/5 mt-6 z-20 transition-all duration-300"
          >
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2.5 cursor-default">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100/80 text-blue-600">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-black text-slate-900 leading-none">120+</span>
                <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">Campuses Audited</span>
              </div>
            </motion.div>
            <div className="hidden sm:block w-px h-8 bg-slate-200/80"></div>
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2.5 cursor-default">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100/80 text-emerald-600">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-black text-slate-900 leading-none">100%</span>
                <span className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">NEP Aligned</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}