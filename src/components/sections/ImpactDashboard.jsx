import React, { useState, useMemo } from 'react';
import { Calculator, Building, GraduationCap, ArrowRight } from 'lucide-react';

function AnimatedCounter({ value, duration = 2000, suffix = "", prefix = "", decimals = 0 }) {
  const [count, setCount] = React.useState(0);
  const [hasStarted, setHasStarted] = React.useState(false);
  const elementRef = React.useRef(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasStarted) {
        setHasStarted(true);
      }
    }, { threshold: 0.1 });

    const el = elementRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) observer.unobserve(el);
      observer.disconnect();
    };
  }, [hasStarted]);

  React.useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // cubic ease out
      setCount(easeProgress * value);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, value, duration]);

  const formattedCount = decimals > 0 
    ? count.toFixed(decimals) 
    : Math.floor(count).toLocaleString("en-US");

  return (
    <span ref={elementRef}>
      {prefix}{formattedCount}{suffix}
    </span>
  );
}

export default function ImpactDashboard({ openModal }) {
  const [investment, setInvestment] = useState(10);
  const [instType, setInstType] = useState("School");

  const calculateSROI = () => {
    let sroiMultiplier = 4.2;
    let baseStudents = 120;
    let complianceLevel = 65;
    let cert = "Basic";

    if (instType === "School") {
      sroiMultiplier = 4.2;
      baseStudents = 18;
      complianceLevel = investment > 15 ? 98 : (investment > 5 ? 75 : 45);
      cert = complianceLevel > 90 ? "Gold Tier" : (complianceLevel > 60 ? "Silver Tier" : "Needs Action");
    } else if (instType === "College") {
      sroiMultiplier = 5.8;
      baseStudents = 35;
      complianceLevel = investment > 25 ? 95 : (investment > 10 ? 70 : 40);
      cert = complianceLevel > 90 ? "Grade A+" : (complianceLevel > 60 ? "Grade A" : "Grade B");
    } else {
      sroiMultiplier = 8.5;
      baseStudents = 250;
      complianceLevel = investment > 50 ? 92 : (investment > 20 ? 65 : 35);
      cert = complianceLevel > 85 ? "Model District" : (complianceLevel > 50 ? "Developing" : "Baseline");
    }

    return {
      impactVal: (investment * sroiMultiplier).toFixed(1),
      studentsReached: Math.floor(investment * baseStudents),
      complianceScore: complianceLevel,
      certificationLevel: cert
    };
  };

  const sroiResult = useMemo(() => calculateSROI(), [investment, instType]);

  return (
    <>
      {/* IMPACT DASHBOARD & SROI CALCULATOR */}
      <section id="impact-dashboard" className="w-full bg-white min-h-[100vh] py-16 md:py-24 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center relative overflow-hidden z-0">
        <div className="max-w-[85rem] mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-8 reveal-item relative">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[#E3E7FC]/50 rounded-full blur-[100px] -z-10" />
            
            <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-md border border-[#E3E7FC] bg-[#E3E7FC]/50 backdrop-blur-md text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-sm mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span> Our Impact
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.15] mb-4">
              From Learning to <br className="hidden sm:block"/>
              <span className="text-[#0056FF] relative inline-block mt-1">
                Self-Advocacy
              </span>
            </h2>
            
            <p className="text-slate-500 text-[13px] md:text-[14px] leading-relaxed font-medium mb-8 max-w-2xl mx-auto">
              Our educational approach equips children with the confidence and life skills needed to become independent decision-makers. Our ultimate goal is to empower every learner to lead a life of dignity, purpose, and independence.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
              {['Self-advocacy', 'Independent living', 'Social inclusion', 'Confidence', 'Employability', 'Meaningful community participation'].map((skill, index) => (
                <div 
                  key={index} 
                  className="px-4 py-2 bg-white border border-slate-200/80 rounded-full text-slate-600 text-[11px] md:text-[12px] font-semibold shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-0.5 hover:text-[#0056FF] hover:border-[#E3E7FC] transition-all duration-300 cursor-default"
                >
                  {skill}
                </div>
              ))}
            </div>
            
            <div className="w-full max-w-xs mx-auto h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-8"></div>
            
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight mb-3">
              Our Impact & Reach
            </h3>
            <p className="text-slate-500 text-[13px] md:text-[14px] leading-relaxed font-medium">
              See the difference we're making together, and calculate the real-world impact of your support.
            </p>
          </div>

          {/* Premium Unified Stats Bar */}
          <div className="bg-white border border-slate-100 rounded-[1.25rem] p-5 lg:p-6 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-shadow duration-300 flex flex-col md:flex-row justify-around items-center gap-5 mb-8 reveal-item delay-100">
            <div className="flex flex-col items-center text-center px-4">
              <div className="text-2xl lg:text-3xl font-black text-[#0056FF] tracking-tight font-mono">
                <AnimatedCounter value={120} suffix="+" />
              </div>
              <div className="text-[9px] uppercase font-bold tracking-wider text-slate-500 mt-1">Campuses Audited</div>
            </div>
            <div className="hidden md:block w-px h-8 bg-slate-200" />
            <div className="flex flex-col items-center text-center px-4">
              <div className="text-2xl lg:text-3xl font-black text-[#0056FF] tracking-tight font-mono">
                <AnimatedCounter value={8500} suffix="+" />
              </div>
              <div className="text-[9px] uppercase font-bold tracking-wider text-slate-500 mt-1">CWSN Kids Supported</div>
            </div>
            <div className="hidden md:block w-px h-8 bg-slate-200" />
            <div className="flex flex-col items-center text-center px-4">
              <div className="text-2xl lg:text-3xl font-black text-[#0056FF] tracking-tight font-mono">
                <AnimatedCounter value={4.2} prefix="1:" decimals={1} />
              </div>
              <div className="text-[9px] uppercase font-bold tracking-wider text-slate-500 mt-1">Average Impact Ratio</div>
            </div>
            <div className="hidden md:block w-px h-8 bg-slate-200" />
            <div className="flex flex-col items-center text-center px-4">
              <div className="text-2xl lg:text-3xl font-black text-[#0056FF] tracking-tight font-mono">
                <AnimatedCounter value={100} suffix="%" />
              </div>
              <div className="text-[9px] uppercase font-bold tracking-wider text-slate-500 mt-1">Audits Passed</div>
            </div>
          </div>

          {/* SROI Calculator Tool */}
          <div className="bg-white border border-slate-100 rounded-[1.25rem] p-5 lg:p-6 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-shadow duration-300 grid md:grid-cols-12 gap-5 items-stretch reveal-item delay-200">
            {/* Left side: Inputs */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Calculator className="w-4 h-4 text-[#0056FF]" />
                  <h3 className="font-bold text-[15px] text-slate-900">Calculate Your Impact</h3>
                </div>
                <p className="text-slate-500 text-[13px] leading-relaxed font-light mb-6">
                  See exactly how your investment transforms schools and supports children with intellectual disabilities.
                </p>
              </div>

              <div className="space-y-6">
                {/* Range Slider */}
                <div>
                  <div className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex justify-between">
                    <span>Investment Amount:</span>
                    <span className="text-[#0056FF] font-black font-mono text-[13px]">₹{investment} Lakhs</span>
                  </div>
                  <div className="relative mt-2">
                    <input
                      type="range"
                      min="5"
                      max="100"
                      step="5"
                      value={investment}
                      onChange={(e) => setInvestment(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0056FF]"
                      aria-label="Planned allocation amount in lakhs"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-2">
                      <span>₹5L</span>
                      <span>₹50L</span>
                      <span>₹100L</span>
                    </div>
                  </div>
                </div>

                {/* Profile selector cards */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">
                    Type of Institution
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { type: "School", label: "School", desc: "NEP & RPwD Core", icon: Building },
                      { type: "College", label: "College", desc: "HEI Access", icon: GraduationCap }
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const isSelected = instType === opt.type;
                      return (
                        <button
                          key={opt.type}
                          type="button"
                          onClick={() => setInstType(opt.type)}
                          className={`p-3.5 rounded-2xl text-left border flex flex-col justify-between h-24 transition-all duration-300 cursor-pointer ${
                            isSelected
                              ? "bg-[#0056FF] text-white border-[#0056FF] shadow-md shadow-[#0056FF]/20 scale-[1.01]"
                              : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-[#0056FF]"}`} />
                          <div className="mt-2">
                            <div className={`text-[11px] font-bold ${isSelected ? "text-white" : "text-slate-700"}`}>{opt.label}</div>
                            <div className={`text-[9px] font-medium leading-none mt-1 ${isSelected ? "text-blue-100" : "text-slate-500"}`}>{opt.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Results Panel */}
            <div className="md:col-span-5 bg-slate-50 border border-slate-100 rounded-[1rem] p-5 flex flex-col justify-between min-h-[200px]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#0056FF] block mb-1">Your Estimated Impact</span>
                <div className="text-[11px] text-slate-500 font-light leading-relaxed">
                  Based on standard assessment models for <span className="font-semibold text-slate-700">{instType}s</span>:
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 my-4">
                <div className="bg-white p-3 rounded-xl border border-slate-200 border-l-4 border-l-[#0056FF] shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">Total Value Created</span>
                  <span className="text-lg font-black text-slate-900 font-mono">₹{sroiResult.impactVal}L</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-200 border-l-4 border-l-teal-500 shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">CWSN Kids Helped</span>
                  <span className="text-lg font-black text-[#0056FF] font-mono">{sroiResult.studentsReached}+</span>
                </div>
              </div>

              {/* Dynamic Compliance Progress Bar */}
              <div className="border-t border-[#0056FF]/15 pt-4 mb-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-medium">Compliance Factor:</span>
                  <span className="font-bold text-teal-400 font-mono">{sroiResult.complianceScore}% ({sroiResult.certificationLevel})</span>
                </div>
                <div className="w-full bg-slate-200/60 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#0056FF] to-teal-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${sroiResult.complianceScore}%` }}
                  />
                </div>
              </div>

              <button
                onClick={() => openModal("audit")}
                className="w-full py-2.5 rounded-lg bg-[#0056FF] hover:bg-[#2277FF] text-white font-bold text-[11px] uppercase tracking-wider transition-all hover:scale-[1.01] active:scale-95 shadow-md shadow-[#0056FF]/20 cursor-pointer"
              >
                Start Transforming Schools
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}