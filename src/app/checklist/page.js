"use client";

import React, { useState, useEffect } from "react";
import {
  CheckCircle2,
  ArrowLeft,
  FileText,
  ShieldCheck,
  Building,
  Info,
  Calendar,
  ChevronRight
} from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import Modal from "../../components/ui/Modal";

const checklistCategories = [
  {
    title: "Social & Communication",
    description: "How your child interacts and communicates with others.",
    items: [
      { id: "soc1", label: "Does not consistently respond to their name when called." },
      { id: "soc2", label: "Avoids eye contact or prefers to play alone." },
      { id: "soc3", label: "Delayed speech, or doesn't talk as much as other children their age." },
      { id: "soc4", label: "Doesn't point at objects to show interest (e.g., pointing at an airplane)." },
      { id: "soc5", label: "Struggles to understand other people's feelings or express their own." }
    ]
  },
  {
    title: "Behaviors & Routines",
    description: "Specific habits, movements, and reactions to daily life.",
    items: [
      { id: "beh1", label: "Repeats the same words or phrases over and over (Echolalia)." },
      { id: "beh2", label: "Gets very upset or anxious by minor changes in their daily routine." },
      { id: "beh3", label: "Has repetitive movements like flapping hands, rocking their body, or spinning in circles." },
      { id: "beh4", label: "Plays with toys the same way every time (e.g., just lining them up instead of pretending)." },
      { id: "beh5", label: "Shows an unusually intense interest in certain specific objects or parts of objects." }
    ]
  },
  {
    title: "Sensory Reactions",
    description: "How your child reacts to the physical world around them.",
    items: [
      { id: "sen1", label: "Has unusual or intense reactions to certain sounds, smells, or textures (e.g., covers ears for vacuum cleaner)." },
      { id: "sen2", label: "Is an extremely picky eater (e.g., refuses foods based on color or texture)." },
      { id: "sen3", label: "Seems indifferent to pain or temperature." },
      { id: "sen4", label: "Fascinated by lights, moving objects, or spinning wheels." }
    ]
  }
];

export default function ChecklistPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Checklist");
  const [modalType, setModalType] = useState(null);

  const [selectedItems, setSelectedItems] = useState([]);
  const [customObservation, setCustomObservation] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const navItems = ["Home", "Audit", "Checklist", "Gallery"];

  const openModal = (type) => {
    setModalType(type);
  };

  const closeModal = () => {
    setModalType(null);
  };

  const toggleItem = (id) => {
    setSelectedItems((prev) => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#0056FF] selection:text-white antialiased">
      <Navbar 
        navItems={navItems} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
        openModal={openModal} 
      />

      <main className="pt-10 pb-24 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-indigo-100/30 rounded-full blur-[80px] pointer-events-none -z-10"></div>

        <div className="max-w-[85rem] mx-auto px-6 lg:px-8 relative z-10">
          
          {!submitted ? (
            <>
              {/* Header */}
              <div className="text-center mb-10">
                <div className="w-12 h-12 bg-[#0056FF]/10 text-[#0056FF] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-4">
                  Early Observation <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2277FF] to-[#0056FF]">Checklist</span>
                </h1>
                
                <div className="bg-amber-50/80 border border-amber-200/60 rounded-xl p-3 flex items-start gap-2.5 max-w-2xl mx-auto text-left shadow-sm">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-[12px] leading-relaxed text-amber-800 font-medium">
                    <strong className="font-bold">Important:</strong> This tool is designed to help parents and educators identify early behavioral patterns associated with autism. It is <strong>not a medical diagnosis</strong>. Please consult a specialist for professional evaluation.
                  </p>
                </div>
              </div>

              {/* Checklist Form */}
              <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
                {checklistCategories.map((category, index) => (
                  <div 
                    key={index} 
                    className={`bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden transition-all duration-300 hover:shadow-md hover:border-[#0056FF]/30 group ${index === 2 ? 'lg:col-span-2 lg:max-w-4xl mx-auto w-full' : ''}`}
                  >
                    <div className="bg-slate-50/50 border-b border-slate-100 p-4 transition-colors group-hover:bg-[#0056FF]/[0.02]">
                      <h2 className="text-base font-bold text-slate-900">{category.title}</h2>
                      <p className="text-[12px] text-slate-500 font-medium mt-0.5">{category.description}</p>
                    </div>
                    <div className="p-2 sm:p-3 flex-1">
                      {category.items.map((item) => (
                        <label 
                          key={item.id} 
                          className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                            selectedItems.includes(item.id) ? "bg-[#0056FF]/5" : "hover:bg-slate-50"
                          }`}
                        >
                          <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                            <input 
                              type="checkbox" 
                              className="peer w-4 h-4 appearance-none border-2 border-slate-300 rounded-[4px] cursor-pointer checked:bg-[#0056FF] checked:border-[#0056FF] transition-all"
                              checked={selectedItems.includes(item.id)}
                              onChange={() => toggleItem(item.id)}
                            />
                            <CheckCircle2 className="w-3 h-3 text-white absolute pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" strokeWidth={3.5} />
                          </div>
                          <span className={`text-[13px] leading-relaxed transition-colors ${
                            selectedItems.includes(item.id) ? "text-[#0056FF] font-semibold" : "text-slate-600 font-medium group-hover:text-slate-800"
                          }`}>
                            {item.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Custom Input */}
                <div className="lg:col-span-2 w-full mt-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 transition-all duration-300 hover:shadow-md hover:border-[#0056FF]/30">
                  <h2 className="text-base font-bold text-slate-900 mb-1">Other Observations</h2>
                  <p className="text-[12px] text-slate-500 font-medium mb-4">Please describe any other behaviors or concerns you have noticed that aren't listed above.</p>
                  <textarea 
                    value={customObservation}
                    onChange={(e) => setCustomObservation(e.target.value)}
                    placeholder="Type your observations here..."
                    className="w-full min-h-[100px] p-4 text-[13px] text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0056FF] focus:ring-2 focus:ring-[#0056FF]/20 transition-all resize-y"
                  ></textarea>
                </div>

                <div className="lg:col-span-2 w-full pt-6 mt-2 border-t border-slate-100 flex flex-col items-center">
                  <p className="text-[12px] text-slate-500 mb-4 font-medium text-center max-w-md">
                    By submitting, you will receive an immediate summary of your observations and suggested next steps.
                  </p>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#0056FF] hover:bg-[#2277FF] text-white font-bold text-[13px] shadow-[0_4px_14px_0_rgba(0,86,255,0.39)] hover:shadow-[0_6px_20px_rgba(34,119,255,0.23)] transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Submit Observations
                  </button>
                </div>
              </form>
            </>
          ) : (
            /* Results Screen */
            <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-xl text-center animate-fade-in-up max-w-3xl mx-auto">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                Thank you for completing the checklist.
              </h2>
              
              <div className="max-w-2xl mx-auto space-y-6">
                <p className="text-slate-600 text-[15px] leading-relaxed font-medium">
                  You checked <strong className="text-black text-lg">{selectedItems.length}</strong> behavioral signs across the categories. 
                </p>

                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 text-left shadow-sm">
                  <h3 className="text-[15px] font-bold text-slate-900 mb-2">Recommended Next Steps</h3>
                  {selectedItems.length > 2 ? (
                    <p className="text-slate-600 text-[14px] leading-relaxed mb-4">
                      Because you noted several early signs, we highly encourage you to discuss these observations with a pediatrician or a child development specialist. Early intervention can make a massive difference in a child's developmental journey.
                    </p>
                  ) : (
                    <p className="text-slate-600 text-[14px] leading-relaxed mb-4">
                      While you noted a few signs, every child develops at their own pace. Continue observing their development and consult your pediatrician if you have ongoing concerns.
                    </p>
                  )}
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={() => openModal('consult')} 
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0056FF] text-white font-bold text-[13px] hover:bg-[#2277FF] transition-colors shadow-sm"
                    >
                      <Calendar className="w-4 h-4" /> Book a Consultation
                    </button>
                    <button 
                      onClick={() => {
                        setSubmitted(false);
                        setSelectedItems([]);
                        setCustomObservation("");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }} 
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-slate-100 text-slate-700 font-bold text-[13px] hover:bg-slate-200 transition-colors"
                    >
                      Reset Checklist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-[12px] text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0056FF]" /> Secure & Private
            </span>
            <span className="flex items-center gap-1.5">
              <Building className="w-4 h-4 text-[#0056FF]" /> Educational Resource
            </span>
          </div>

        </div>
      </main>

      <Footer navItems={navItems} setActiveTab={setActiveTab} />
      
      {modalType && (
        <Modal 
          isOpen={true} 
          onClose={closeModal} 
          modalType={modalType} 
        />
      )}
    </div>
  );
}
