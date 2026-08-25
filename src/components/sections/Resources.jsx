import React, { useState } from 'react';
import { FileText, Download, Mail, ArrowRight, Eye, AlertCircle } from 'lucide-react';

export default function Resources({ selectedNurtureEmail, setSelectedNurtureEmail, nurtureEmails }) {
  return (
    <>
      {/* RESOURCE HUB */}
      <section id="resources" className="w-full bg-blue-50 min-h-[100vh] py-12 md:py-16 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center">
        <div className="max-w-[85rem] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal-item">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1d56cf]/20 bg-[#1d56cf]/5 text-[10px] font-bold tracking-wider text-[#1d56cf] uppercase mb-4">
              Knowledge Repository
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Compliance Guides & Legislative Briefings
            </h2>
            <p className="mt-4 text-slate-500 text-sm leading-relaxed">
              Read current assessments of Indian educational regulations and guidelines.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <article className="bg-[#1d56cf]/5 border border-[#1d56cf]/10 hover:border-[#1d56cf]/30 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300 group reveal-item delay-100">
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#1d56cf] block mb-2 font-mono">Legislative Compliance</span>
                <h3 className="font-bold text-base text-slate-900 mb-3 leading-snug">
                  RPwD Act 2016: Campus Mandates & Penal Risks
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light mb-4">
                  A complete breakdown of legal obligations for public and private school administrations under Section 16 & 17.
                </p>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">5 min read</span>
                <a href="#resources" className="text-xs font-bold text-[#1d56cf] hover:text-[#1546b0] inline-flex items-center gap-1 group">
                  Read Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>

            <article className="bg-[#1d56cf]/5 border border-[#1d56cf]/10 hover:border-[#1d56cf]/30 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300 group reveal-item delay-200">
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#1d56cf] block mb-2 font-mono">Educational Policy</span>
                <h3 className="font-bold text-base text-slate-900 mb-3 leading-snug">
                  NEP 2020 Framework for Disability Sensitivity
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light mb-4">
                  How National Education Policy metrics evaluate special educator provisions and physical retrofits in accreditation.
                </p>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">7 min read</span>
                <a href="#resources" className="text-xs font-bold text-[#1d56cf] hover:text-[#1546b0] inline-flex items-center gap-1 group">
                  Read Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>

            <article className="bg-[#1d56cf]/5 border border-[#1d56cf]/10 hover:border-[#1d56cf]/30 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300 group reveal-item delay-300">
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#1d56cf] block mb-2 font-mono">Inclusive Engineering</span>
                <h3 className="font-bold text-base text-slate-900 mb-3 leading-snug">
                  Standard Ramp Design & Slope Gradients
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light mb-4">
                  An engineering breakdown of safe barrier-free access paths, handrail designs, and tactile tiles layout guidelines.
                </p>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">6 min read</span>
                <a href="#resources" className="text-xs font-bold text-[#1d56cf] hover:text-[#1546b0] inline-flex items-center gap-1 group">
                  Read Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </article>

            <article className="bg-[#1d56cf]/5 border border-[#1d56cf]/10 hover:border-[#1d56cf]/30 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300 group reveal-item delay-400">
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#1d56cf] block mb-2 font-mono">Download</span>
                <h3 className="font-bold text-base text-slate-900 mb-3 leading-snug">
                  Harmony Hub Brochure
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light mb-4">
                  Download our complete brochure containing program details, contact information, and actionable steps.
                </p>
              </div>
              <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Image file</span>
                <a href="/Harmony Hub Brochure — Editable Text - Outside (Contact & CTA) (1).png" download="Harmony_Hub_Brochure.png" className="text-xs font-bold text-[#1d56cf] hover:text-[#1546b0] inline-flex items-center gap-1 group">
                  Download <Download className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}