import React, { useState } from 'react';
import { Mail, Phone, Building } from 'lucide-react';

export default function ContactForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", orgName: "",
    orgType: "School / College", interest: "Accessibility Audit", message: ""
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <>
      {/* CONTACT SECTION */}
      <section id="contact" className="w-full bg-blue-50 min-h-[100vh] py-12 md:py-16 border-b border-slate-100/60 scroll-mt-20 flex flex-col justify-center">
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
            <div className="md:col-span-5 space-y-8 text-sm font-light text-slate-500 reveal-item delay-200">
              
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Ready to Build a More Inclusive and Future-Ready School?</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  Partner with us to create accessible, inclusive, and high-quality learning environments aligned with <strong className="text-slate-900">NEP 2020</strong> and global best practices. Whether you're a school, school board, government organization, or CSR partner, we're here to help you drive meaningful change and ensure every child has the opportunity to thrive.
                </p>
                <p className="text-slate-600 leading-relaxed text-sm mt-3 font-medium">
                  Together, let's create a future where every child has access to inclusive, equitable, and empowering education.
                </p>
              </div>


            </div>

            {/* Right Column: Form */}
            <div className="md:col-span-6 md:col-start-7 reveal-item delay-300">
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
    </>
  );
}