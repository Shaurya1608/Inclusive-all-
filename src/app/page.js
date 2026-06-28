"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Menu,
  X,
  CheckCircle2,
  ChevronRight,
  FileText,
  Users,
  Award,
  Layers,
  Sparkles,
  Calculator,
  ShieldAlert,
  Download,
  Mail,
  Phone,
  Eye,
  AlertCircle,
  Building,
  GraduationCap,
  Accessibility
} from "lucide-react";

function AnimatedCounter({ value, duration = 2000, suffix = "", prefix = "", decimals = 0 }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = React.useRef(null);

  useEffect(() => {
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

  useEffect(() => {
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

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("audit"); // "audit", "contact", "checklist"
  
  // Accessibility states
  const [highContrast, setHighContrast] = useState(false);
  const [textScale, setTextScale] = useState("md"); // "sm", "md", "lg"

  // Lead capture forms state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    orgName: "",
    orgType: "School / College", // "School / College", "Municipal Corporation", "CSR Head / Corporate", "Govt Department"
    interest: "Accessibility Audit",
    message: ""
  });

  // Checklist lead state
  const [checklistEmail, setChecklistEmail] = useState("");
  const [checklistName, setChecklistName] = useState("");
  const [checklistSubmitted, setChecklistSubmitted] = useState(false);

  // SROI Calculator state
  const [investment, setInvestment] = useState(10); // in Lakhs INR
  const [instType, setInstType] = useState("School"); // "School", "College", "Municipal Cluster"

  // Nurture Email Simulation State
  const [selectedNurtureEmail, setSelectedNurtureEmail] = useState(1);

  const navItems = ["Home", "About", "Services", "Who We Serve", "Impact Dashboard", "Resources", "Funnel Demo", "Contact"];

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

  const openModal = (type) => {
    setModalType(type);
    setModalOpen(true);
    setFormSubmitted(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      orgName: "",
      orgType: "School / College",
      interest: type === "audit" ? "Accessibility Audit" : "General Consultation",
      message: ""
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    // Simulate API call & subsequent nurture emails triggers
    setTimeout(() => {
      setModalOpen(false);
      setFormSubmitted(false);
      // Auto redirect/focus user to the lead nurture section so they see the emails
      const demoSection = document.getElementById("funnel-demo");
      if (demoSection) {
        demoSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 2000);
  };

  const handleChecklistSubmit = (e) => {
    e.preventDefault();
    setChecklistSubmitted(true);
    // Open checklist visualizer automatically
    setTimeout(() => {
      const demoSection = document.getElementById("funnel-demo");
      if (demoSection) {
        demoSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 1500);
  };

  // SROI calculation logic
  const calculateSROI = () => {
    const multiplier = instType === "School" ? 4.2 : instType === "College" ? 3.8 : 5.1;
    const impactVal = (investment * multiplier).toFixed(1);
    const studentsReached = Math.round(investment * (instType === "School" ? 18 : instType === "College" ? 28 : 45));
    const complianceScore = Math.min(65 + Math.round(investment * 2.5), 100);
    const certificationLevel = complianceScore >= 95 ? "Platinum Tier" : complianceScore >= 80 ? "Gold Tier" : "Silver Tier";
    
    return {
      impactVal,
      studentsReached,
      complianceScore,
      certificationLevel,
      ratio: `1:${multiplier}`
    };
  };

  const sroiResult = calculateSROI();

  // Nurture Emails content
  const nurtureEmails = [
    {
      id: 1,
      day: "Day 1 (Immediate)",
      subject: "Your Free Accessibility Self-Audit Checklist is Here + NEP 2020 Compliance Quick Guide",
      preheader: "Understand the RPwD Act 2016 physical compliance requirements.",
      content: `Dear User,

Thank you for downloading the InclusivAll Accessibility Self-Audit Checklist. This guide is your first step towards aligning your institution with the Rights of Persons with Disabilities (RPwD) Act 2016 and NEP 2020.

What's next?
1. Complete the 15-point inspection of your primary entry, classrooms, and washrooms.
2. Identify critical barrier points (ramps under 1:12 slope, tactile paths, braille signage).
3. Review your team's sensitivity training score.

If you have any questions, reply directly to this email to book your complimentary 10-minute consultation call with our barrier-free architectural consultants.

Best regards,
Nurture Team, InclusivAll`
    },
    {
      id: 2,
      day: "Day 3 (48 Hours Later)",
      subject: "The Cost of Non-Compliance vs. SROI Benefits of Inclusive Infrastructure",
      preheader: "Discover how school retrofits boost ESG ratings and brand image.",
      content: `Dear User,

Did you know that section 16 of the RPwD Act 2016 mandates all government-recognized educational institutions to provide barrier-free campuses and training?

Beyond legal safety:
- CSR funding accessibility project investments are Schedule VII company mandates.
- Upgrading to inclusive infrastructure generates a Social Return on Investment (SROI) ratio of 1:4.2.
- Accessibility boosts admission rates by accommodating student populations that require diverse support.

We specialize in turnkey solutions (Audit → Retrofit → Training → Supply) to shield your institution from legal penalties while boosting institutional ranking.

Click here to view our case studies.

Best regards,
InclusivAll B2B Advisory`
    },
    {
      id: 3,
      day: "Day 5 (120 Hours Later)",
      subject: "Case Study: How 15 Municipal Schools Achieved 100% Inclusive Compliance",
      preheader: "From high-barrier toilets to fully-equipped barrier-free campuses.",
      content: `Dear User,

We recently worked with a Municipal Corporation to retrofit 15 primary school buildings under a CSR partnership.

The results:
- 120+ Children with Special Needs (CWSN) returned to full-time mainstream schooling.
- 60 teachers trained in disability-sensitive teaching methodologies.
- Safe, standard-compliant ramps, tactile paths, and height-adjustable desks deployed.

Your institution can do the same without disrupting current operations. Our retrofits happen during breaks/weekends.

Book a free call now to receive a customized timeline for your school.

Best regards,
Director of Partnership, InclusivAll`
    }
  ];

  return (
    <div className={`min-h-screen bg-white text-slate-900 font-sans selection:bg-teal-500 selection:text-white antialiased ${highContrast ? "high-contrast" : ""} text-scale-${textScale}`}>

      {/* HEADER / NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/50 shadow-sm transition-all duration-300">
        <div className="max-w-[85rem] mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" aria-label="InclusivAll Homepage">
            <img 
              src="/logo/inclusive-logo.png" 
              alt="InclusivAll Logo" 
              className="h-9 w-auto object-contain group-hover:scale-105 transition-all duration-300"
            />
            <span className="text-sm font-bold tracking-tight text-[#1d56cf] uppercase">
              InclusivAll
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                onClick={() => setActiveTab(item)}
                className="relative py-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-600 hover:text-[#1d56cf] transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#1d56cf] hover:after:w-full after:transition-all after:duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Action Link & Contacts */}
          <div className="hidden md:flex items-center gap-4 text-[11px] font-bold uppercase tracking-wider">
            <button 
              onClick={() => openModal("audit")} 
              className="px-4 py-2 border border-[#1d56cf]/25 text-[#1d56cf] hover:bg-[#1d56cf]/5 rounded-xl transition-all duration-300 font-bold cursor-pointer"
            >
              Book Audit
            </button>
            <a 
              href="#checklist-download" 
              className="px-4 py-2.5 bg-[#1d56cf] hover:bg-[#1546b0] text-white rounded-xl shadow-sm shadow-[#1d56cf]/10 hover:scale-[1.02] active:scale-95 transition-all duration-300 font-bold"
            >
              Get Checklist
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* HERO SECTION (Centered Editorial Masterpiece) */}
      <section className="relative w-full bg-white flex flex-col justify-center py-12 md:py-16 px-6 z-10 border-b border-slate-100/60 scroll-mt-16">
        <div className="max-w-[85rem] mx-auto w-full text-center space-y-8">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1d56cf]/20 bg-[#1d56cf]/5 text-[10px] font-black tracking-widest text-[#1d56cf] uppercase mx-auto animate-reveal-up animation-delay-100">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1d56cf] animate-pulse" />
            THDO Compliance Initiative
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] max-w-5xl mx-auto animate-reveal-up animation-delay-200">
            Achieve Complete <span className="text-[#1d56cf]">RPwD Act</span> & NEP 2020 Compliance
          </h1>

          {/* Description */}
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-light max-w-2xl mx-auto animate-reveal-up animation-delay-300">
            We help schools, colleges, and municipal bodies audit, design, retrofit, and capacity-build campuses to support children with disabilities (CWSN) under standardized frameworks.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 animate-reveal-up animation-delay-400">
            <button
              onClick={() => openModal("audit")}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#1d56cf] hover:bg-[#1546b0] text-white font-bold text-xs uppercase tracking-wider transition-all hover:scale-[1.01] active:scale-95 shadow-md shadow-[#1d56cf]/10 cursor-pointer"
            >
              Book Campus Audit
              <ArrowRight className="w-4 h-4" />
            </button>
            
            <a
              href="#checklist-download"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs uppercase tracking-wider transition-all"
            >
              Get Free Checklist
              <Download className="w-4 h-4" />
            </a>
          </div>

          {/* Wide Rounded Media Banner */}
          <div className="w-full max-w-[85rem] mx-auto rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 h-[380px] md:h-[520px] lg:h-[600px] relative group mt-12 animate-reveal-up animation-delay-500">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-102"
              style={{
                backgroundImage: "url('/landing/imnclusive-landing.png')",
              }}
            />
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
            
            {/* Floating Info Badge */}
            <div className="absolute bottom-6 left-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/25 shadow-lg text-left hidden sm:block">
              <span className="text-[9px] font-black uppercase tracking-widest text-[#1d56cf] block mb-0.5">Empowering CWSN Students</span>
              <p className="text-slate-800 text-xs font-bold leading-snug">
                120+ Campuses Audited & Retrofitted across India.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* TRUSTED PARTNERS & TARGETS SECTION */}
      <section id="who-we-serve" className="w-full bg-white py-12 md:py-16 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center">
        <div className="max-w-[85rem] mx-auto px-6 w-full">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Category indicator & descriptive head */}
            <div className="md:col-span-4 space-y-6 text-left reveal-item">
              <div className="flex items-center gap-2.5">
                <div className="w-3.5 h-3.5 border border-slate-800 flex items-center justify-center shrink-0">
                  <div className="w-1.5 h-1.5 bg-slate-800" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">
                  TRUSTED VERTICALS
                </span>
              </div>
              
              <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Our Trusted Partners & Target Segments
              </h2>
              
              <p className="text-slate-500 text-sm leading-relaxed font-light">
                We work across public and private sectors, aligning with compliance frameworks to deploy standardized accessibility infrastructure.
              </p>
            </div>

            {/* Right Column: 4 Detailed Grid Cards */}
            <div className="md:col-span-8 grid sm:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 border border-slate-100 hover:border-[#1d56cf]/20 hover:bg-[#1d56cf]/5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-default reveal-item delay-100">
                <div className="w-10 h-10 rounded-lg bg-[#1d56cf]/10 flex items-center justify-center text-[#1d56cf] mb-4 group-hover:scale-105 transition-transform duration-300">
                  <Building className="w-5 h-5" />
                </div>
                <h3 className="font-black text-xs tracking-widest text-slate-850 uppercase mb-2">Municipalities</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  Modernize state-run primary schools to meet standard physical accessibility metrics quickly and efficiently.
                </p>
              </div>

              <div className="p-6 bg-slate-50 border border-slate-100 hover:border-[#1d56cf]/20 hover:bg-[#1d56cf]/5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-default reveal-item delay-200">
                <div className="w-10 h-10 rounded-lg bg-[#1d56cf]/10 flex items-center justify-center text-[#1d56cf] mb-4 group-hover:scale-105 transition-transform duration-300">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="font-black text-xs tracking-widest text-slate-850 uppercase mb-2">School Boards</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  Meet NEP 2020 inclusion metrics, attract more student profiles, and shield your trust from regulatory and compliance complaints.
                </p>
              </div>

              <div className="p-6 bg-slate-50 border border-slate-100 hover:border-[#1d56cf]/20 hover:bg-[#1d56cf]/5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-default reveal-item delay-300">
                <div className="w-10 h-10 rounded-lg bg-[#1d56cf]/10 flex items-center justify-center text-[#1d56cf] mb-4 group-hover:scale-105 transition-transform duration-300">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-black text-xs tracking-widest text-slate-850 uppercase mb-2">CSR/ESG Initiatives</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  Allocate Schedule VII corporate social responsibility mandates directly to standardized social infrastructure with SROI validation.
                </p>
              </div>

              <div className="p-6 bg-slate-50 border border-slate-100 hover:border-[#1d56cf]/20 hover:bg-[#1d56cf]/5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-default reveal-item delay-400">
                <div className="w-10 h-10 rounded-lg bg-[#1d56cf]/10 flex items-center justify-center text-[#1d56cf] mb-4 group-hover:scale-105 transition-transform duration-300">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="font-black text-xs tracking-widest text-slate-850 uppercase mb-2">Govt Education Depts</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  Deploy system-wide audits and retrofitting campaigns across entire districts with standardized reporting.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="w-full bg-white py-12 md:py-16 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center">
        <div className="max-w-[85rem] mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            {/* Left Column: Bullet Label */}
            <div className="md:col-span-4 flex items-center gap-2 md:pt-2 reveal-item">
              <div className="w-3.5 h-3.5 border border-slate-800 flex items-center justify-center shrink-0">
                <div className="w-1.5 h-1.5 bg-slate-800" />
              </div>
              <span className="text-[10px] font-black tracking-widest text-slate-800 uppercase">ABOUT US</span>
            </div>

            {/* Right Column: Heading, description, stats, image aligned vertically */}
            <div className="md:col-span-8 space-y-8">
              {/* Heading Row */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 reveal-item delay-100">
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight max-w-2xl">
                  We don't just audit spaces — <span className="text-[#1d56cf]">we make inclusion seamless!</span>
                </h2>
              </div>

              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed font-light max-w-3xl reveal-item delay-200">
                InclusivAll is a specialized B2B compliance and retrofitting initiative by the Training and Human Development Organization (THDO). We help educational trusts, municipal school boards, and corporate partners navigate the statutory requirements of the RPwD Act 2016 and NEP 2020 by designing, engineering, and auditing barrier-free learning and workspace environments.
              </p>

              {/* Stats Indicators (Aligned on the left with text) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-t border-slate-100/80 reveal-item delay-300">
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-mono">
                    <AnimatedCounter value={120} suffix="+" />
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2">Campuses Audited</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-mono">
                    <AnimatedCounter value={8500} suffix="+" />
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2">CWSN Kids Supported</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-mono">
                    <AnimatedCounter value={4.2} prefix="1:" decimals={1} />
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2">Average SROI Ratio</div>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-mono">
                    <AnimatedCounter value={100} suffix="%" />
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2">Audits Passed</div>
                </div>
              </div>

              {/* Banner Graphic (Aligned on the left with text) */}
              <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-100/80 h-[200px] md:h-[280px] relative group reveal-item delay-400">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: "url('/landing/imnclusive-landing.png')",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="w-full bg-white py-12 md:py-16 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center">
        <div className="max-w-[85rem] mx-auto px-6">
          {/* Header Row */}
          <div className="grid md:grid-cols-12 gap-8 items-start mb-12 pb-6 border-b border-slate-200/60 reveal-item">
            {/* Left Column: Bullet Label */}
            <div className="md:col-span-2 flex items-center gap-2 md:pt-2">
              <div className="w-3.5 h-3.5 border border-slate-800 flex items-center justify-center shrink-0">
                <div className="w-1.5 h-1.5 bg-slate-800" />
              </div>
              <span className="text-[10px] font-black tracking-widest text-slate-800 uppercase">SERVICES</span>
            </div>

            {/* Middle Column: Main Title */}
            <div className="md:col-span-8">
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Provide turnkey school <span className="text-[#1d56cf]">accessibility support</span> for institutions of any scale
              </h2>
            </div>

            {/* Right Column: CTA Link */}
            <div className="md:col-span-2 md:text-right md:pt-3">
              <button
                onClick={() => openModal("audit")}
                className="text-xs font-bold text-[#1d56cf] hover:text-[#1546b0] inline-flex items-center gap-1 group/link cursor-pointer"
              >
                Book Audit <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Cards Grid: 4 columns inline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Campuses Auditing */}
            <div className="bg-slate-50 border border-slate-100 hover:border-[#1d56cf]/20 hover:bg-[#1d56cf]/5 rounded-3xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[320px] group cursor-default reveal-item delay-100">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#1d56cf]/10 text-[#1d56cf] flex items-center justify-center mb-6 group-hover:scale-105 group-hover:bg-[#1d56cf] group-hover:text-white transition-all duration-300">
                  <Eye className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-black tracking-wider text-slate-805 uppercase mb-3">Campuses Auditing</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  We audit buildings to map out physical and curriculum barrier gaps based on standard statutory RPwD Act checklists.
                </p>
              </div>
              <button 
                onClick={() => openModal("audit")} 
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1d56cf] border border-slate-200 group-hover:border-[#1d56cf] group-hover:bg-[#1d56cf] group-hover:text-white hover:scale-110 hover:shadow-md transition-all cursor-pointer mt-6"
                aria-label="Book campus audit"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Card 2: Physical Retrofitting */}
            <div className="bg-slate-50 border border-slate-100 hover:border-[#1d56cf]/20 hover:bg-[#1d56cf]/5 rounded-3xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[320px] group cursor-default reveal-item delay-200">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#1d56cf]/10 text-[#1d56cf] flex items-center justify-center mb-6 group-hover:scale-105 group-hover:bg-[#1d56cf] group-hover:text-white transition-all duration-300">
                  <Layers className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-black tracking-wider text-slate-805 uppercase mb-3">Physical Retrofitting</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  Standard ramps, tactile tile corridors, wide doors, height-adjustable furniture, and inclusive washrooms.
                </p>
              </div>
              <a 
                href="#checklist-download" 
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1d56cf] border border-slate-200 group-hover:border-[#1d56cf] group-hover:bg-[#1d56cf] group-hover:text-white hover:scale-110 hover:shadow-md transition-all mt-6"
                aria-label="Learn more about physical retrofitting"
              >
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Card 3: Capacity Building */}
            <div className="bg-slate-50 border border-slate-100 hover:border-[#1d56cf]/20 hover:bg-[#1d56cf]/5 rounded-3xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[320px] group cursor-default reveal-item delay-300">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#1d56cf]/10 text-[#1d56cf] flex items-center justify-center mb-6 group-hover:scale-105 group-hover:bg-[#1d56cf] group-hover:text-white transition-all duration-300">
                  <GraduationCap className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-black tracking-wider text-slate-805 uppercase mb-3">Capacity Building</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  Training for staff and teachers on inclusive teaching methodologies, assistive devices, and sensitivity.
                </p>
              </div>
              <a 
                href="#funnel-demo" 
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1d56cf] border border-slate-200 group-hover:border-[#1d56cf] group-hover:bg-[#1d56cf] group-hover:text-white hover:scale-110 hover:shadow-md transition-all mt-6"
                aria-label="Learn more about capacity building"
              >
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Card 4: Assistive Supplies */}
            <div className="bg-slate-50 border border-slate-100 hover:border-[#1d56cf]/20 hover:bg-[#1d56cf]/5 rounded-3xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[320px] group cursor-default reveal-item delay-400">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#1d56cf]/10 text-[#1d56cf] flex items-center justify-center mb-6 group-hover:scale-105 group-hover:bg-[#1d56cf] group-hover:text-white transition-all duration-300">
                  <Accessibility className="w-6 h-6 stroke-[1.5]" />
                </div>
                <h3 className="text-base font-black tracking-wider text-slate-805 uppercase mb-3">Assistive Supplies</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light">
                  Supplying Braille charts, audio signs, sensory room setups, adaptive keyboards, and customized signage.
                </p>
              </div>
              <a 
                href="#checklist-download" 
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1d56cf] border border-slate-200 group-hover:border-[#1d56cf] group-hover:bg-[#1d56cf] group-hover:text-white hover:scale-110 hover:shadow-md transition-all mt-6"
                aria-label="Learn more about assistive supplies"
              >
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </section>


      {/* IMPACT DASHBOARD & SROI CALCULATOR */}
      <section id="impact-dashboard" className="w-full bg-white py-12 md:py-16 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center">
        <div className="max-w-[85rem] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 reveal-item">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1d56cf]/20 bg-[#1d56cf]/5 text-[10px] font-bold tracking-wider text-[#1d56cf] uppercase mb-4">
              Real-time Metrics & Tools
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our Measured Impact & ROI Estimator
            </h2>
            <p className="mt-4 text-slate-500 text-sm leading-relaxed font-light">
              B2B and CSR investments need quantifiable social proof. Trace our collective impact and model your ESG SROI below.
            </p>
          </div>

          {/* Premium Unified Stats Bar */}
          <div className="bg-white border border-[#1d56cf]/10 rounded-3xl p-8 shadow-sm flex flex-col md:flex-row justify-around items-center gap-6 mb-12 reveal-item delay-100">
            <div className="flex flex-col items-center text-center px-4">
              <div className="text-4xl font-black text-[#1d56cf] tracking-tight font-mono">
                <AnimatedCounter value={120} suffix="+" />
              </div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2">Campuses Audited</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-slate-100" />
            <div className="flex flex-col items-center text-center px-4">
              <div className="text-4xl font-black text-[#1d56cf] tracking-tight font-mono">
                <AnimatedCounter value={8500} suffix="+" />
              </div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2">CWSN Kids Supported</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-slate-100" />
            <div className="flex flex-col items-center text-center px-4">
              <div className="text-4xl font-black text-[#1d56cf] tracking-tight font-mono">
                <AnimatedCounter value={4.2} prefix="1:" decimals={1} />
              </div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2">Average SROI Ratio</div>
            </div>
            <div className="hidden md:block w-px h-10 bg-slate-100" />
            <div className="flex flex-col items-center text-center px-4">
              <div className="text-4xl font-black text-[#1d56cf] tracking-tight font-mono">
                <AnimatedCounter value={100} suffix="%" />
              </div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2">Audits Passed</div>
            </div>
          </div>

          {/* SROI Calculator Tool */}
          <div className="bg-white border border-[#1d56cf]/10 rounded-3xl p-6 md:p-8 shadow-md grid md:grid-cols-12 gap-8 items-stretch reveal-item delay-200">
            {/* Left side: Inputs */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="w-5 h-5 text-[#1d56cf]" />
                  <h3 className="font-bold text-lg text-slate-900">CSR/ESG Social Return Estimator</h3>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed font-light mb-6">
                  Select your planned allocation amount and target institution category to calculate the estimated Social Return on Investment (SROI) metric.
                </p>
              </div>

              <div className="space-y-6">
                {/* Range Slider */}
                <div>
                  <div className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex justify-between">
                    <span>Target Investment:</span>
                    <span className="text-[#1d56cf] font-black font-mono text-sm">₹{investment} Lakhs</span>
                  </div>
                  <div className="relative mt-2">
                    <input
                      type="range"
                      min="5"
                      max="100"
                      step="5"
                      value={investment}
                      onChange={(e) => setInvestment(Number(e.target.value))}
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#1d56cf]"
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
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                    Institution Profile
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { type: "School", label: "School", desc: "NEP & RPwD Core", icon: Building },
                      { type: "College", label: "College", desc: "HEI Access", icon: GraduationCap },
                      { type: "Municipal Cluster", label: "Municipal", desc: "District Scale", icon: Layers }
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const isSelected = instType === opt.type;
                      return (
                        <button
                          key={opt.type}
                          type="button"
                          onClick={() => setInstType(opt.type)}
                          className={`p-4 rounded-2xl text-left border flex flex-col justify-between h-28 transition-all duration-300 cursor-pointer ${
                            isSelected
                              ? "bg-[#1d56cf] text-white border-[#1d56cf] shadow-md shadow-[#1d56cf]/20 scale-[1.01]"
                              : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:border-slate-350"
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${isSelected ? "text-white" : "text-[#1d56cf]"}`} />
                          <div>
                            <div className={`text-xs font-bold ${isSelected ? "text-white" : "text-slate-900"}`}>{opt.label}</div>
                            <div className={`text-[9px] font-medium leading-none mt-1 ${isSelected ? "text-blue-100" : "text-slate-400"}`}>{opt.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Results Panel */}
            <div className="md:col-span-5 bg-[#1d56cf]/5 border border-[#1d56cf]/10 rounded-2xl p-6 flex flex-col justify-between min-h-[300px]">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#1d56cf] block mb-1">Estimated Impact Summary</span>
                <div className="text-xs text-slate-500 font-light leading-relaxed">
                  Based on standard assessment models for <span className="font-semibold text-slate-800">{instType}s</span>:
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 my-5">
                <div className="bg-white p-3.5 rounded-xl border border-slate-100/80 border-l-4 border-l-[#1d56cf] shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-bold">SROI Value Yielded</span>
                  <span className="text-xl font-black text-slate-900 font-mono">₹{sroiResult.impactVal}L</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-slate-100/80 border-l-4 border-l-teal-500 shadow-sm">
                  <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-bold">CWSN Kids Helped</span>
                  <span className="text-xl font-black text-[#1d56cf] font-mono">{sroiResult.studentsReached}+</span>
                </div>
              </div>

              {/* Dynamic Compliance Progress Bar */}
              <div className="border-t border-[#1d56cf]/15 pt-4 mb-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 font-medium">Compliance Factor:</span>
                  <span className="font-bold text-teal-700 font-mono">{sroiResult.complianceScore}% ({sroiResult.certificationLevel})</span>
                </div>
                <div className="w-full bg-slate-200/60 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#1d56cf] to-teal-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${sroiResult.complianceScore}%` }}
                  />
                </div>
              </div>

              <button
                onClick={() => openModal("audit")}
                className="w-full py-3.5 rounded-xl bg-[#1d56cf] hover:bg-[#1546b0] text-white font-bold text-xs uppercase tracking-wider transition-all hover:scale-[1.01] active:scale-95 shadow-md shadow-[#1d56cf]/10 cursor-pointer"
              >
                Schedule Detailed Audit Design
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* RESOURCE HUB */}
      <section id="resources" className="w-full bg-white py-12 md:py-16 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center">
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

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE CHECKLIST SECTION */}
      <section id="checklist-download" className="w-full bg-white py-12 md:py-16 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center">
        <div className="max-w-[85rem] mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading & Value Details */}
            <div className="md:col-span-6 space-y-6 text-left reveal-item">
              {/* Header label */}
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 border border-slate-800 flex items-center justify-center shrink-0">
                  <div className="w-1.5 h-1.5 bg-slate-800" />
                </div>
                <span className="text-[10px] font-black tracking-widest text-slate-800 uppercase">CHECKLIST</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Get the Free Accessibility Self-Audit Checklist
              </h2>
              
              <p className="text-slate-500 text-sm leading-relaxed font-light">
                Evaluate your primary entry points, restrooms, corridors, and teaching material accessibility status against standard statutory RPwD guidelines.
              </p>

              {/* Benefit Bullet List */}
              <ul className="space-y-4 pt-4 border-t border-slate-100">
                <li className="flex items-start gap-3 text-xs text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-[#1d56cf] shrink-0 mt-0.5" />
                  <span><strong>15-Point Inspection Matrix:</strong> Complete diagnostic checklist built for administrators and school boards.</span>
                </li>
                <li className="flex items-start gap-3 text-xs text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-[#1d56cf] shrink-0 mt-0.5" />
                  <span><strong>Engineering Benchmarks:</strong> Clear slope gradient rules, tactile tile layouts, and railing heights.</span>
                </li>
                <li className="flex items-start gap-3 text-xs text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-[#1d56cf] shrink-0 mt-0.5" />
                  <span><strong>NEP 2020 Integration:</strong> Audit criteria mapped directly to CWSN educational inclusion targets.</span>
                </li>
              </ul>
            </div>

            {/* Right Column: Dynamic Form Card */}
            <div className="md:col-span-6 reveal-item delay-200">
              <div className="bg-[#1d56cf]/5 border border-[#1d56cf]/10 rounded-3xl p-6 md:p-8 shadow-sm">
                {checklistSubmitted ? (
                  <div className="p-6 bg-white border border-[#1d56cf]/15 rounded-2xl text-center shadow-sm space-y-4">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    <h4 className="font-bold text-base text-slate-900">Checklist Ready to Download!</h4>
                    <p className="text-slate-500 text-xs font-light leading-relaxed">
                      Your diagnostic copy has been initialized. We have also triggered the automated lead nurturing email simulation sequence below for your preview.
                    </p>
                    <a 
                      href="/checklist-placeholder.pdf"
                      onClick={(e) => {
                        e.preventDefault();
                        alert("Downloading Checklist PDF standard structure mock-up...");
                      }}
                      className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#1d56cf] hover:bg-[#1546b0] text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                    >
                      <Download className="w-4 h-4" /> Download PDF Now
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleChecklistSubmit} className="space-y-4 text-left">
                    <div className="space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#1d56cf]">Request Free Access</span>
                      <h3 className="font-bold text-base text-slate-900">Download Diagnostic PDF</h3>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Your Name</label>
                        <input 
                          type="text" 
                          required
                          value={checklistName}
                          onChange={(e) => setChecklistName(e.target.value)}
                          placeholder="Principal / Admin Name"
                          className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Work Email</label>
                        <input 
                          type="email" 
                          required
                          value={checklistEmail}
                          onChange={(e) => setChecklistEmail(e.target.value)}
                          placeholder="admin@school.edu"
                          className="w-full px-4 py-3 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] bg-white transition-all"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-3.5 rounded-xl bg-[#1d56cf] hover:bg-[#1546b0] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#1d56cf]/10 hover:scale-[1.01] active:scale-95 cursor-pointer"
                    >
                      Receive Free Checklist via Email
                    </button>
                    
                    <p className="text-[9px] text-slate-400 text-center font-mono">
                      *Downloading registers you in our lead sequence visible in the section below.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE LEAD FUNNEL VISUALIZER */}
      <section id="funnel-demo" className="w-full bg-white py-12 md:py-16 scroll-mt-20 flex flex-col justify-center">
        <div className="max-w-[85rem] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 reveal-item">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1d56cf]/20 bg-[#1d56cf]/5 text-[10px] font-bold tracking-wider text-[#1d56cf] uppercase mb-4">
              Marketing System Simulation
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Automated Email Nurture Flow
            </h2>
            <p className="mt-4 text-slate-500 text-sm leading-relaxed font-light">
              When a lead downloads the audit checklist, they enter an automated sequence that converts them from cold interest to booking a consultation. Click the days below to preview the nurturing campaign.
            </p>
          </div>

          <div className="bg-[#1d56cf]/5 border border-[#1d56cf]/10 rounded-3xl p-6 md:p-8 shadow-sm grid md:grid-cols-3 gap-6 reveal-item delay-150">
            {/* Timeline sidebar */}
            <div className="md:col-span-1 border-r border-slate-200/80 pr-0 md:pr-6 flex flex-row md:flex-col gap-3 md:gap-4 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0">
              {nurtureEmails.map((email) => (
                <button
                  key={email.id}
                  onClick={() => setSelectedNurtureEmail(email.id)}
                  className={`p-4 rounded-xl text-left border shrink-0 md:shrink-1 transition-all cursor-pointer flex flex-col justify-between ${
                    selectedNurtureEmail === email.id
                      ? "bg-[#1d56cf] border-[#1d56cf] text-white shadow-md shadow-[#1d56cf]/20 scale-[1.01]"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300"
                  }`}
                >
                  <span className={`text-[10px] font-black uppercase tracking-widest block mb-1 ${
                    selectedNurtureEmail === email.id ? "text-blue-200" : "text-[#1d56cf]"
                  }`}>
                    {email.day}
                  </span>
                  <span className={`text-xs font-bold truncate max-w-[180px] md:max-w-none block ${
                    selectedNurtureEmail === email.id ? "text-white" : "text-slate-800"
                  }`}>
                    {email.subject}
                  </span>
                  <span className={`text-[9px] block mt-2 ${
                    selectedNurtureEmail === email.id ? "text-blue-150" : "text-slate-400"
                  }`}>
                    Goal: Build Trust & Compliance awareness
                  </span>
                </button>
              ))}
            </div>

            {/* Email client preview */}
            <div className="md:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-2 pb-4 border-b border-slate-100 text-xs text-slate-500">
                  <div className="w-2 h-2 rounded-full bg-[#1d56cf] pulsing-dot" />
                  <span>Sender: <strong className="text-slate-800 font-semibold">InclusivAll Partnerships (via THDO)</strong></span>
                </div>

                <div className="py-4 border-b border-slate-100">
                  <div className="text-xs text-slate-450 mb-1">
                    Subject:
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {nurtureEmails[selectedNurtureEmail - 1].subject}
                  </h4>
                </div>

                <div className="py-4 text-xs text-slate-600 font-sans whitespace-pre-line leading-relaxed h-[220px] overflow-y-auto font-light">
                  {nurtureEmails[selectedNurtureEmail - 1].content}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4 text-[10px] text-slate-400">
                <span>Sequence Status: active auto-responder template</span>
                <button 
                  onClick={() => openModal("audit")}
                  className="px-4 py-2.5 bg-[#1d56cf] hover:bg-[#1546b0] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all hover:scale-[1.01] active:scale-95 shadow-md shadow-[#1d56cf]/10 cursor-pointer"
                >
                  Book consultation simulation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="w-full bg-white py-12 md:py-16 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center">
        <div className="max-w-[85rem] mx-auto px-6 w-full">
          {/* Header label */}
          <div className="flex items-center gap-2 mb-10 reveal-item">
            <div className="w-3.5 h-3.5 border border-slate-800 flex items-center justify-center shrink-0">
              <div className="w-1.5 h-1.5 bg-slate-800" />
            </div>
            <span className="text-[10px] font-black tracking-widest text-slate-800 uppercase">CONTACT</span>
          </div>

          {/* Large Bold Heading */}
          <div className="mb-20 reveal-item delay-100">
            <h2 className="text-6xl sm:text-8xl font-black text-slate-900 tracking-tighter leading-none uppercase">
              Contact <span className="text-[#1d56cf]">us</span>
            </h2>
          </div>

          {/* Columns */}
          <div className="grid md:grid-cols-12 gap-12 items-start">
            {/* Left Column: Contact details */}
            <div className="md:col-span-4 space-y-6 text-sm font-light text-slate-500 reveal-item delay-200">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Email</span>
                <a href="mailto:partnerships@inclusivall.org" className="text-slate-800 hover:text-[#1d56cf] transition-colors">
                  partnerships@inclusivall.org
                </a>
              </div>
              
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Phone</span>
                <a href="tel:+91805550190" className="text-slate-800 hover:text-[#1d56cf] transition-colors">
                  +91 (80) 555-0190
                </a>
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Headquarters</span>
                <p className="text-slate-800 leading-relaxed">
                  THDO Campus, Accessibility Wing,<br />
                  Bangalore, KA 560001, India
                </p>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="md:col-span-8 reveal-item delay-300">
              <form onSubmit={handleFormSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">First Name (required)</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-transparent border-b border-slate-200 focus:border-[#1d56cf] outline-none py-2 text-slate-800 font-light text-sm transition-colors"
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-slate-200 focus:border-[#1d56cf] outline-none py-2 text-slate-800 font-light text-sm transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Email (required)</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full bg-transparent border-b border-slate-200 focus:border-[#1d56cf] outline-none py-2 text-slate-800 font-light text-sm transition-colors"
                    placeholder="jane@organization.com"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Message (required)</label>
                  <textarea 
                    required 
                    rows={4}
                    className="w-full bg-transparent border-b border-slate-200 focus:border-[#1d56cf] outline-none py-2 text-slate-800 font-light text-sm transition-colors resize-none"
                    placeholder="Tell us about your campus or project requirements..."
                  />
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="bg-[#1d56cf] hover:bg-[#1546b0] text-white py-4 px-10 text-xs font-black tracking-widest uppercase transition-all shadow-md shadow-[#1d56cf]/10 hover:scale-[1.01] active:scale-95 cursor-pointer"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-50 text-slate-800 py-16 border-t border-[#1d56cf]/10">
        <div className="max-w-[85rem] mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img 
                src="/logo/inclusive-logo.png" 
                alt="InclusivAll Logo" 
                className="h-8 w-auto object-contain"
              />
              <span className="text-lg font-bold tracking-tight text-[#1d56cf] uppercase">InclusivAll</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed text-xs font-light">
              A professional initiative by the Training and Human Development Organization (THDO). Committed to delivering compliant barrier-free campus solutions across India.
            </p>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-6 text-[#1d56cf]">Target Verticals</h4>
            <div className="flex flex-col gap-3 text-xs">
              <a href="/landing/schools" className="text-slate-500 hover:text-[#1d56cf] transition-colors duration-200">School Boards Portal</a>
              <a href="/landing/csr" className="text-slate-500 hover:text-[#1d56cf] transition-colors duration-200">CSR & ESG Partnerships</a>
              <a href="#services" className="text-slate-500 hover:text-[#1d56cf] transition-colors duration-200">Municipal Tenders</a>
              <a href="#services" className="text-slate-500 hover:text-[#1d56cf] transition-colors duration-200">Assistive Solutions Supplies</a>
            </div>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-widest mb-6 text-[#1d56cf]">Regulatory Links</h4>
            <div className="flex flex-col gap-3 text-xs">
              <a href="#resources" className="text-slate-500 hover:text-[#1d56cf] transition-colors duration-200">NEP 2020 Compliance Grid</a>
              <a href="#resources" className="text-slate-500 hover:text-[#1d56cf] transition-colors duration-200">RPwD Act 2016 Directives</a>
              <a href="#resources" className="text-slate-500 hover:text-[#1d56cf] transition-colors duration-200">Inclusive Engineering slopes</a>
              <button 
                onClick={() => setHighContrast(!highContrast)} 
                className="text-left text-[#1d56cf] hover:text-[#1546b0] font-bold transition-colors duration-200 cursor-pointer"
              >
                Toggle High Contrast Mode
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-[85rem] mx-auto px-6 mt-16 pt-8 border-t border-[#1d56cf]/10 text-slate-400 text-xs flex flex-col md:flex-row justify-between gap-4">
          <div>© {new Date().getFullYear()} InclusivAll / THDO. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600 transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600 transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* LEAD CAPTURE MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col text-slate-950">
            
            {/* Modal Header */}
            <div className="bg-[#1d56cf] p-6 text-white relative">
              <button 
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 text-white/75 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-all"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-teal-400 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">InclusivAll Partnerships</span>
              </div>
              
              <h3 className="text-lg font-bold">
                {modalType === "audit" ? "Schedule a Free Campuses Access Audit" : "Send us a Message"}
              </h3>
              <p className="text-slate-300 text-xs mt-1">
                {modalType === "audit" 
                  ? "Book a 10-minute diagnostic session with our barrier-free architectural team." 
                  : "Submit your compliance or training requests below."
                }
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {formSubmitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mb-4 border border-teal-200">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="font-bold text-base text-slate-900">Request Successfully Received!</h4>
                  <p className="text-slate-500 text-xs mt-2 max-w-xs">
                    Your institutional contact record has been added to our active responder database.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Principal / Executive Name"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Institution/Corporate Name</label>
                      <input 
                        type="text" 
                        name="orgName"
                        required
                        value={formData.orgName}
                        onChange={handleInputChange}
                        placeholder="e.g. Public School Trust"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 bg-slate-50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Work Email</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="admin@school.org"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 bg-slate-50"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 bg-slate-50"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Account Category</label>
                    <select 
                      name="orgType"
                      value={formData.orgType}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 bg-slate-50 cursor-pointer"
                    >
                      <option>School / College</option>
                      <option>Municipal Corporation</option>
                      <option>CSR Head / Corporate</option>
                      <option>Govt Department</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Primary Message</label>
                    <textarea 
                      name="message"
                      rows="2"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="e.g. Need compliance timeline assessment for three campuses."
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500 bg-slate-50 resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md active:scale-98 cursor-pointer"
                  >
                    Submit Access Audit Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
