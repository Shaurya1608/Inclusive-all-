"use client";

import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  Download,
  Accessibility,
  ArrowLeft,
  FileText,
  ShieldCheck,
  Building
} from "lucide-react";

export default function ChecklistDownload() {
  const [highContrast, setHighContrast] = useState(false);
  const [textScale, setTextScale] = useState("md");
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");

  useEffect(() => {
    let observer;
    const timer = setTimeout(() => {
      observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

      document.querySelectorAll('.reveal-item').forEach(el => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#1d56cf] selection:text-white antialiased ${highContrast ? "high-contrast" : ""} text-scale-${textScale}`}>

      {/* Header */}
      <header className="bg-white border-b border-slate-100 py-3 px-6 flex items-center justify-between reveal-item">
        <a href="/" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors text-xs font-bold uppercase tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to Homepage
        </a>
        <div className="flex items-center gap-2">
          <img 
            src="/logo/inclusive-logo.png" 
            alt="InclusivAll Logo" 
            className="h-8 w-auto object-contain"
          />
          <div className="flex flex-col items-end">
            <span className="font-black text-sm tracking-tight text-slate-950">InclusivAll</span>
            <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">Resources Portal</span>
          </div>
        </div>
      </header>

      <main className="max-w-[40rem] mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-lg reveal-item delay-100">
          <div className="w-16 h-16 bg-[#1d56cf]/10 text-[#1d56cf] rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText className="w-8 h-8" />
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
            Accessibility Self-Audit Checklist
          </h1>
          <p className="mt-4 text-slate-500 text-sm leading-relaxed font-light">
            Download the 15-point diagnostic resource used by schools, colleges, and corporations to check their RPwD compliance and identify educational barriers.
          </p>

          {submitted ? (
            <div className="mt-8 p-6 bg-slate-50 border border-[#1d56cf]/15 rounded-2xl">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
              <h2 className="font-bold text-lg text-slate-900">Thank you, {name}!</h2>
              <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                The checklist has been sent to <strong className="text-slate-800 font-semibold">{email}</strong>. You have also been registered in our automated nurturing campaign simulation flow.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="/checklist-placeholder.pdf"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Downloading Checklist PDF standard structure mock-up...");
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1d56cf] hover:bg-[#1546b0] text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
                >
                  <Download className="w-4 h-4" /> Download PDF Now
                </a>
                <a
                  href="/#funnel-demo"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-slate-800 text-white font-bold text-xs uppercase tracking-wider hover:bg-slate-950 transition-all"
                >
                  View Lead Funnel Demo
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4 text-left">
              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Principal Dev Kumar"
                  className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Institution/Company Name</label>
                <input
                  type="text"
                  required
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="e.g. Hillcrest Public School"
                  className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. admin@school.org"
                  className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#1d56cf] hover:bg-[#1546b0] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#1d56cf]/10 hover:scale-[1.01] active:scale-95 cursor-pointer mt-4"
              >
                Send Audit Checklist to my Inbox
              </button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#1d56cf]" /> RPwD Act Aligned
            </span>
            <span className="flex items-center gap-1">
              <Building className="w-4 h-4 text-[#1d56cf]" /> THDO Initiative
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
