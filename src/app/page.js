"use client";

import React, { useState, useEffect } from "react";

// Layout
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// Sections
import Hero from "../components/sections/Hero";
import Problems from "../components/sections/Problems";
import Domains from "../components/sections/Domains";
// import Solutions from "../components/sections/Solutions";
import Area from "../components/sections/Area";
import Services from "../components/sections/Services";
import ImpactDashboard from "../components/sections/ImpactDashboard";
import Resources from "../components/sections/Resources";
import ChecklistDownload from "../components/sections/ChecklistDownload";
import FunnelDemo from "../components/sections/FunnelDemo";
import ContactForm from "../components/sections/ContactForm";
import AboutUs from "../components/sections/AboutUs";
import Team from "../components/sections/Team";
import ValueForSchools from "../components/sections/ValueForSchools";
import Methodology from "../components/sections/Methodology";
import Testimonials from "../components/sections/Testimonials";
import Gallery from "../components/sections/Gallery";
import Workshops from "../components/sections/Workshops";

// UI
import Modal from "../components/ui/Modal";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("audit"); 
  
  // Accessibility states
  const [highContrast, setHighContrast] = useState(false);
  const [textScale, setTextScale] = useState("md"); 

  // Lead capture forms state (For Modal)
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    orgName: "",
    orgType: "School / College",
    interest: "Accessibility Audit",
    message: ""
  });

  // Nurture Email Simulation State
  const [selectedNurtureEmail, setSelectedNurtureEmail] = useState(1);
  const nurtureEmails = [
    {
      id: 1,
      day: "Day 1 (Immediate)",
      subject: "Your Free Accessibility Self-Audit Checklist is Here + NEP 2020 Compliance Quick Guide",
      preheader: "Understand the RPwD Act 2016 physical compliance requirements.",
      content: "Dear User,\n\nThank you for downloading the InclusivAll Accessibility Self-Audit Checklist..."
    },
    {
      id: 2,
      day: "Day 3",
      subject: "Common Pitfalls in CWSN Infrastructure (And How to Avoid Them)",
      preheader: "Are your ramps and washrooms truly accessible?",
      content: "Hello,\n\nMany institutions believe building a ramp is enough for compliance. However..."
    },
    {
      id: 3,
      day: "Day 7",
      subject: "Success Story: How Hillcrest Public Achieved 100% Barrier-Free Certification",
      preheader: "See the real impact of our holistic retrofitting approach.",
      content: "Hi there,\n\nWhen Hillcrest Public School approached us, they were facing compliance warnings..."
    }
  ];

  const navItems = ["Home", "Audit", "Checklist", "Gallery"];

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

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#1d56cf] selection:text-white antialiased ${highContrast ? "high-contrast" : ""} text-scale-${textScale}`}>
      
      <Navbar 
        navItems={navItems} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
        openModal={openModal} 
      />

      <main>
        <Hero openModal={openModal} />
        <AboutUs />
        <Problems />
        <Domains />
        {/* <Solutions /> */}
        <Area />
        <Services openModal={openModal} />
        <ValueForSchools />
        <Methodology />
        <Testimonials />
        <Workshops />
        <Team />
        <Gallery />
        <ImpactDashboard openModal={openModal} />
        <Resources 
          selectedNurtureEmail={selectedNurtureEmail} 
          setSelectedNurtureEmail={setSelectedNurtureEmail} 
          nurtureEmails={nurtureEmails} 
        />
        <ChecklistDownload />
        <FunnelDemo />
        <ContactForm />
      </main>

      <Footer navItems={navItems} setActiveTab={setActiveTab} />
      
      <Modal 
        modalOpen={modalOpen} 
        setModalOpen={setModalOpen} 
        modalType={modalType} 
        formData={formData} 
        setFormData={setFormData} 
        formSubmitted={formSubmitted} 
        setFormSubmitted={setFormSubmitted} 
      />

    </div>
  );
}
