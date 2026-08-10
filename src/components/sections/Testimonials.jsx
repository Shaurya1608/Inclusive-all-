"use client";
import React, { useState, useRef } from "react";
import { Quote, Play, Star } from "lucide-react";

function VideoCard({ num }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
        videoRef.current.setAttribute("controls", "controls");
      }
    }
  };

  const handlePausePlay = () => {
    if (videoRef.current && !videoRef.current.paused) {
       setIsPlaying(true);
    } else {
       setIsPlaying(false);
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,86,255,0.12)] transition-all duration-500 flex flex-col group transform hover:-translate-y-2">
      <div className="relative w-full aspect-[4/5] bg-slate-900 overflow-hidden cursor-pointer" onClick={!isPlaying ? handlePlay : undefined}>
        <video 
          ref={videoRef}
          className={`w-full h-full object-cover transition-all duration-700 ${isPlaying ? 'opacity-100 scale-100' : 'opacity-70 group-hover:opacity-90 group-hover:scale-105'}`}
          preload="metadata"
          onPause={handlePausePlay}
          onPlay={handlePausePlay}
          onClick={(e) => {
             if (isPlaying) e.stopPropagation(); 
          }}
        >
          <source src={`/feedback/feedback${num}.mp4`} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Custom Play Button Overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10 group-hover:bg-transparent transition-colors duration-500">
            <div className="w-16 h-16 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-[#0056FF] shadow-[0_10px_30px_rgba(0,86,255,0.3)] transform group-hover:scale-110 transition-transform duration-500">
              <Play className="w-7 h-7 ml-1" fill="currentColor" />
            </div>
          </div>
        )}
        
        <div className={`absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-900/95 via-slate-900/50 to-transparent pointer-events-none transition-opacity duration-500 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}></div>
        
        {/* Overlay Text */}
        {!isPlaying && (
          <div className="absolute bottom-6 left-6 right-6">
             <div className="flex gap-1 mb-2.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" stroke="none" />)}
             </div>
             <p className="text-white font-medium text-[15px] drop-shadow-md leading-snug">
               Hear about our transformative impact directly from parents.
             </p>
          </div>
        )}
      </div>
      
      <div className="p-6 bg-white relative z-10 border-t border-slate-50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0056FF] to-[#2277FF] flex items-center justify-center text-white font-extrabold text-[15px] shadow-md shadow-blue-500/20">
            P{num}
          </div>
          <div>
            <h3 className="text-slate-900 font-bold text-[16px]">Parent Story {num}</h3>
            <p className="text-slate-500 text-[13px] font-medium mt-0.5">InclusivAll Journey</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full bg-slate-50 py-24 md:py-32 relative overflow-hidden z-10 scroll-mt-16">
      <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      
      <div className="max-w-[85rem] mx-auto px-5 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-item">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full border border-blue-200/60 bg-blue-50/50 backdrop-blur-md text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-[0_4px_20px_rgba(0,86,255,0.08)] mb-6">
            <Quote className="w-3.5 h-3.5" /> Parents Feedback
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
            Hear from our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2277FF] to-[#0056FF]">Parents</span>
          </h2>
          <p className="text-slate-500 text-[16px] md:text-[18px] leading-relaxed font-medium">
            Real stories and experiences from parents who have seen the impact of our inclusive education approach firsthand.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[1, 2, 3].map((num) => (
            <VideoCard key={num} num={num} />
          ))}
        </div>
      </div>
    </section>
  );
}
