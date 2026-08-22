import React from 'react';
import { Download, ArrowRight } from 'lucide-react';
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
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 90, damping: 15 }
    }
  };

  return (
    <>
      {/* PREMIUM B2B HERO SECTION */}
      <section className="relative w-full h-[100vh] flex flex-col justify-center bg-white pt-12 pb-16 md:pb-24 px-6 z-10 scroll-mt-16 overflow-hidden">
        
        {/* Subtle Architectural Grid & Soft Ambient Blurs */}

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#E3E7FC]/60 rounded-full blur-[100px] pointer-events-none -z-10 -translate-x-1/4 -translate-y-1/4"></div>
        
        {/* Background Image (Right Aligned, Extra Smooth Mask) */}
        <div className="absolute top-0 right-0 w-full lg:w-[65%] h-full pointer-events-none -z-20">
          <div className="absolute inset-0 bg-[url('/landing/new-inc.png')] bg-cover bg-[center_right]"></div>
          {/* Edge blend gradient to transition from the white background on the left */}
          <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-white to-transparent"></div>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[85rem] mx-auto w-full text-left space-y-4 relative z-10 pr-4 lg:pr-[45%]"
        >
          
          {/* Premium Trust Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#E3E7FC] bg-[#E3E7FC]/50 backdrop-blur-md shadow-sm text-[11px] font-bold tracking-widest text-[#0056FF] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span> THDO Compliance Initiative
          </motion.div>

          {/* High-Contrast Heading */}
          <motion.h1 variants={itemVariants} className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-extrabold text-black tracking-tight leading-[1.05] max-w-3xl">
            Inclusive Education <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2277FF] to-[#0056FF]">Infrastructure.</span>
            <span className="block mt-3 text-lg sm:text-xl font-bold tracking-tight text-slate-600">
              हर व्यक्ति को आत्मनिर्भर और स्वतंत्र बनाना
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={itemVariants} className="text-[13px] md:text-sm text-slate-500 font-medium max-w-xl leading-relaxed mt-3">
            Helping institutions navigate RPwD Act 2016 and NEP 2020 mandates through barrier-free design, compliance audits, and educator training.
          </motion.p>

          {/* B2B Actions */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-start gap-3 pt-4 relative z-20">
            <button 
              onClick={() => openModal('audit')} 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0056FF] hover:bg-[#2277FF] text-white font-semibold text-[13px] transition-all shadow-[0_4px_14px_0_rgba(0,86,255,0.39)] hover:shadow-[0_6px_20px_rgba(34,119,255,0.23)] hover:-translate-y-0.5 cursor-pointer"
            >
              Start Compliance Audit
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href="/Developmental-Checklists.pdf"
              download="InclusivAll_Developmental_Checklists.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50 font-semibold text-[13px] transition-all shadow-sm hover:shadow hover:-translate-y-0.5 cursor-pointer"
            >
              Get Free Checklist
              <Download className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Premium Glassmorphic Stats Block */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-5 p-4 sm:px-6 sm:py-4 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mt-8 z-20">
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-black leading-none">120+</span>
              <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">Campuses Audited</span>
            </div>
            <div className="w-px h-10 bg-slate-200/80"></div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black text-black leading-none">100%</span>
              <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">NEP Aligned</span>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}