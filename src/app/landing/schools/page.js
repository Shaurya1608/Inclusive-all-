"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  AlertCircle,
  Building,
  GraduationCap,
  Accessibility,
  ArrowLeft,
  Calendar,
  Sparkles
} from "lucide-react";

export default function SchoolsLanding() {
  const [highContrast, setHighContrast] = useState(false);
  const [textScale, setTextScale] = useState("md");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    schoolName: "",
    email: "",
    phone: "",
    board: "CBSE",
    message: ""
  });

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      alert("Schools diagnostic request logged. Triggering nurturing sequence simulator.");
      window.location.href = "/#funnel-demo";
    }, 2000);
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#1d56cf] selection:text-white antialiased ${highContrast ? "high-contrast" : ""} text-scale-${textScale}`}>

      {/* Header */}
      <header className="bg-white border-b border-slate-100 py-3 px-6 flex items-center justify-between reveal-item">
        <a href="/" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors text-xs font-bold uppercase tracking-wider">
          <ArrowLeft className="w-4 h-4" /> Back to Main Site
        </a>
        <div className="flex items-center gap-2">
          <img 
            src="/logo/inclusive-logo.png" 
            alt="InclusivAll Logo" 
            className="h-8 w-auto object-contain"
          />
          <div className="flex flex-col items-end">
            <span className="font-black text-sm tracking-tight text-slate-950">InclusivAll</span>
            <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">Institutions Portal</span>
          </div>
        </div>
      </header>

      <main className="max-w-[70rem] mx-auto px-4 py-12">
        <div className="grid md:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Info Column */}
          <div className="md:col-span-7 flex flex-col justify-between reveal-item delay-100">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#1d56cf]/20 bg-[#1d56cf]/5 text-[10px] font-bold tracking-wider text-[#1d56cf] uppercase mb-6">
                <GraduationCap className="w-4 h-4 text-[#1d56cf]" /> School Boards & Principals Compliance Guide
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Align Your Campus with NEP 2020 & RPwD Act 2016
              </h1>
              <p className="mt-4 text-slate-600 text-sm leading-relaxed font-light">
                Educational institutions in India are legally mandated to make their campuses fully barrier-free. InclusivAll provides turnkey solutions covering audits, architectural modifications, classroom assistive equipment, and special educator capacity building.
              </p>

              {/* Case Study Block */}
              <div className="bg-white border border-slate-100 rounded-2xl p-6 mt-8 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4.5 h-4.5 text-[#1d56cf] animate-pulse" />
                  <h2 className="font-bold text-xs text-slate-400 uppercase tracking-wider">Featured Institution Success</h2>
                </div>
                <h3 className="font-bold text-base text-slate-900 mb-2">Hillside International Academy</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  Hillside retrofitted three academic blocks with standard 1:12 ramp corridors, tactile pathway guidelines, and disabled-friendly washroom fixtures, achieving 100% compliance rating and boosting overall CWSN admissions by 24% year-on-year.
                </p>
              </div>

              {/* Legal Warning */}
              <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 leading-relaxed">
                  <strong>Warning on Non-Compliance:</strong> Section 89 of the RPwD Act 2016 imposes significant financial penalties for failing to establish inclusive infrastructure and barrier-free options for students with physical or sensory disabilities.
                </div>
              </div>
            </div>

            <div className="mt-12 p-4 bg-slate-950 text-slate-400 rounded-xl flex items-center gap-3 text-xs">
              <Building className="w-5 h-5 text-[#1d56cf] shrink-0" />
              <span>Initiative managed by Training and Human Development Organization (THDO)</span>
            </div>
          </div>

          {/* Form Capture Column */}
          <div className="md:col-span-5 reveal-item delay-200">
            <div className="bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-md h-full flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-950 mb-2">Request Free Diagnostic Audit</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light mb-6">
                  Schedule a complimentary 10-minute assessment call to understand which sections of your campus require physical or educational retrofitting.
                </p>

                {formSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mb-3" />
                    <h4 className="font-bold text-slate-900">Diagnostic Request Logged</h4>
                    <p className="text-slate-500 text-xs mt-2">
                      Redirecting you to view the simulated email sequence template...
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Principal / Admin Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Dr. / Prof. / Mr. Name"
                        className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">School / College Name</label>
                      <input
                        type="text"
                        name="schoolName"
                        required
                        value={formData.schoolName}
                        onChange={handleInputChange}
                        placeholder="e.g. Hillside Academy"
                        className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Work Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="principal@hillside.edu"
                        className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Contact Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Affiliation / Board</label>
                      <select
                        name="board"
                        value={formData.board}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-[#1d56cf] bg-slate-50 cursor-pointer"
                      >
                        <option>CBSE</option>
                        <option>ICSE</option>
                        <option>State Board</option>
                        <option>IB / CIE</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#1d56cf] hover:bg-[#1546b0] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#1d56cf]/10 hover:scale-[1.01] active:scale-95 cursor-pointer"
                    >
                      Book 10-Min Assessment Call
                    </button>
                  </form>
                )}
              </div>

              <div className="text-[10px] text-slate-400 text-center font-mono mt-6">
                Your credentials are secure and handled under THDO data privacy regulations.
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
