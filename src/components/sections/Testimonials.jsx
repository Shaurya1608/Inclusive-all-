"use client";
import React from "react";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-white py-24 md:py-32 relative overflow-hidden z-10 scroll-mt-16">
      <div className="max-w-[85rem] mx-auto px-5 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-item">
          <div className="inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-md border border-slate-200 bg-slate-50 text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-sm mb-6">
            <Quote className="w-3.5 h-3.5" /> Parents Feedback
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
            Hear from our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2277FF] to-[#0056FF]">Parents</span>
          </h2>
          <p className="text-slate-600 text-[16px] md:text-[18px] leading-relaxed font-medium">
            Real stories and experiences from parents who have seen the impact of our inclusive education approach firsthand.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[1, 2, 3].map((num) => (
            <div key={num} className="bg-white border border-slate-200/80 rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(0,86,255,0.12)] hover:-translate-y-1 transition-all duration-300 reveal-item flex flex-col group">
              <div className="relative w-full aspect-[4/5] bg-slate-900 overflow-hidden">
                <video 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                  controls
                  preload="metadata"
                >
                  <source src={`/feedback/feedback${num}.mp4`} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                {/* Subtle gradient overlay to make controls pop */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
              </div>
              <div className="p-6 bg-white relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0056FF]/10 to-[#2277FF]/10 flex items-center justify-center text-[#0056FF] font-bold text-sm shadow-sm border border-[#0056FF]/10">
                    P{num}
                  </div>
                  <div>
                    <h3 className="text-slate-900 font-bold text-[15px]">Parent Story</h3>
                    <p className="text-slate-500 text-[13px] font-medium mt-0.5">InclusivAll Journey</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
