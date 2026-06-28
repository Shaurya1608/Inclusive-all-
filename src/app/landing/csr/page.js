"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Calculator,
  Download,
  AlertCircle,
  Building,
  Award,
  Accessibility,
  ArrowLeft
} from "lucide-react";

export default function CSRLanding() {
  const [highContrast, setHighContrast] = useState(false);
  const [textScale, setTextScale] = useState("md");
  const [investment, setInvestment] = useState(25);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    scope: "5-10 Schools",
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
      alert("Demo CSR lead logged. Triggering nurturing simulator on home page.");
      window.location.href = "/#funnel-demo";
    }, 2000);
  };

  const calculateSROI = () => {
    const multiplier = 4.8;
    const impactVal = (investment * multiplier).toFixed(1);
    const studentsReached = Math.round(investment * 35);
    const score = Math.min(70 + Math.round(investment * 1.5), 100);
    return { impactVal, studentsReached, score };
  };

  const sroi = calculateSROI();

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
            <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold">CSR / ESG Landing Portal</span>
          </div>
        </div>
      </header>

      <main className="max-w-[70rem] mx-auto px-4 py-12">
        <div className="grid md:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Info Column */}
          <div className="md:col-span-7 flex flex-col justify-between reveal-item delay-100">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#1d56cf]/20 bg-[#1d56cf]/5 text-[10px] font-bold tracking-wider text-[#1d56cf] uppercase mb-6">
                <Award className="w-4 h-4 text-[#1d56cf]" /> Schedule VII Corporate Mandate
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Standardized CSR Funding for School Inclusivity Projects
              </h1>
              <p className="mt-4 text-slate-600 text-sm leading-relaxed font-light">
                Direct your company's CSR/ESG allocation to turnkey school physical retrofitting. We provide complete certification, transparent SROI metrics, and legal compliance structures under the Companies Act mandate.
              </p>

              {/* SROI Widget */}
              <div className="bg-white border border-slate-100 rounded-2xl p-6 mt-8 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="w-4.5 h-4.5 text-[#1d56cf]" />
                  <h2 className="font-bold text-sm text-slate-900">SROI Estimator</h2>
                </div>
                
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase mb-2 flex justify-between">
                    <span>CSR Allocation:</span>
                    <span className="text-[#1d56cf] font-bold font-mono">₹{investment} Lakhs</span>
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={investment}
                    onChange={(e) => setInvestment(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1d56cf]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-slate-50 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase">Social Value Yielded</span>
                    <span className="text-base font-black text-slate-950 font-mono">₹{sroi.impactVal} Lakhs</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-medium">CWSN Kids Mainstreamed</span>
                    <span className="text-base font-black text-[#1d56cf] font-mono">{sroi.studentsReached}+ Students</span>
                  </div>
                </div>
              </div>

              {/* Key Features */}
              <div className="mt-8 space-y-4">
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1d56cf] shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong>100% Tax Deductible (Schedule VII):</strong> Projects explicitly comply with sub-clause directives on educational support for CWSN.
                  </p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1d56cf] shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong>Quantifiable Reporting:</strong> Receive quarterly audited reports detailing students reached, compliance levels, and SROI index values.
                  </p>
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
                <h3 className="font-bold text-base text-slate-950 mb-2">Request B2B Advisory Pack</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light mb-6">
                  Fill in your corporate coordinates to download our detailed compliance portfolio and school retrofitting case studies.
                </p>

                {formSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mb-3" />
                    <h4 className="font-bold text-slate-900">Portfolio Request Logged</h4>
                    <p className="text-slate-500 text-xs mt-2">
                      Redirecting you to view the simulated email sequence template...
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="CSR Director / Head"
                        className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Company / Organization</label>
                      <input
                        type="text"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="e.g. Acme Corporation"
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
                        placeholder="name@acme.com"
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
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Planned Retrofitting Scope</label>
                      <select
                        name="scope"
                        value={formData.scope}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-[#1d56cf] bg-slate-50 cursor-pointer"
                      >
                        <option>1-5 Schools</option>
                        <option>5-10 Schools</option>
                        <option>10+ Schools / Entire District</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#1d56cf] hover:bg-[#1546b0] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#1d56cf]/10 hover:scale-[1.01] active:scale-95 cursor-pointer"
                    >
                      Request Portfolios & Audit Briefing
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
