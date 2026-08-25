import React from 'react';
import { Download, FileText, ArrowRight } from 'lucide-react';

export default function ChecklistDownload() {
  return (
    <section id="checklist-download" className="w-full bg-white min-h-[100vh] flex flex-col justify-center py-24 scroll-mt-20 border-t border-slate-200">
      <div className="max-w-[85rem] mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Copy */}
          <div className="reveal-item">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-px bg-blue-600"></span>
              <span className="text-[12px] font-bold tracking-widest text-blue-600 uppercase">Resources</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6">
              Ready to take the <br />
              <span className="text-blue-600">next step?</span>
            </h2>
            
            <p className="text-slate-600 text-lg leading-relaxed max-w-lg mb-8">
              Download our comprehensive resources and implementation frameworks to start your journey towards an inclusive educational environment aligned with NEP 2020.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-700 font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                Actionable audit checklists
              </li>
              <li className="flex items-center gap-3 text-slate-700 font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                Detailed partnership proposals
              </li>
              <li className="flex items-center gap-3 text-slate-700 font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                Step-by-step implementation guides
              </li>
            </ul>
          </div>
          
          {/* Right Column - Actions */}
          <div className="reveal-item delay-200">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-sm">
              <div className="flex flex-col gap-6">
                
                {/* Primary Action */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-500 transition-colors group">
                  <div>
                    <h3 className="text-slate-900 font-bold text-lg mb-1">Free Audit Checklist</h3>
                    <p className="text-slate-500 text-sm">Self-assess your campus readiness.</p>
                  </div>
                  <a
                    href="/Developmental-Checklists.pdf"
                    download="Free_Audit_Checklist.pdf"
                    className="shrink-0 flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-sm"
                  >
                    Download
                    <Download className="w-4 h-4" />
                  </a>
                </div>

                {/* Secondary Action */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-colors group">
                  <div>
                    <h3 className="text-slate-900 font-bold text-lg mb-1">Partnership Proposal</h3>
                    <p className="text-slate-500 text-sm">Detailed collaboration framework.</p>
                  </div>
                  <a
                    href="/Partnership_Proposal.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-all shadow-sm"
                  >
                    View Proposal
                    <FileText className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}