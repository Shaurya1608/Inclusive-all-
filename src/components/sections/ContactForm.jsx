import React, { useState } from 'react';
import { Mail, Phone, Building } from 'lucide-react';

export default function ContactForm() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", message: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const res = await fetch("/api/send-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormSubmitted(true);
        setFormData({ firstName: "", lastName: "", email: "", message: "" });
      } else {
        alert("There was an error submitting your message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Please try again.");
    } finally {
      setIsSending(false);
    }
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
              {formSubmitted ? (
                <div className="bg-white p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mb-4 border border-teal-200">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent Successfully!</h3>
                  <p className="text-slate-600 text-sm">Thank you for reaching out. We will get back to you shortly.</p>
                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="mt-6 text-[#1d56cf] font-bold text-sm hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-8">
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">First Name (required)</label>
                      <input 
                        type="text" 
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required 
                        className="w-full bg-transparent border-b border-slate-200 focus:border-[#1d56cf] outline-none py-2 text-slate-800 font-light text-sm transition-colors"
                        placeholder="Jane"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Last Name</label>
                      <input 
                        type="text" 
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full bg-transparent border-b border-slate-200 focus:border-[#1d56cf] outline-none py-2 text-slate-800 font-light text-sm transition-colors"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Email (required)</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                      className="w-full bg-transparent border-b border-slate-200 focus:border-[#1d56cf] outline-none py-2 text-slate-800 font-light text-sm transition-colors"
                      placeholder="jane@organization.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Message (required)</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required 
                      rows={4}
                      className="w-full bg-transparent border-b border-slate-200 focus:border-[#1d56cf] outline-none py-2 text-slate-800 font-light text-sm transition-colors resize-none"
                      placeholder="Tell us about your campus or project requirements..."
                    />
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit"
                      disabled={isSending}
                      className="bg-[#1d56cf] hover:bg-[#1546b0] text-white py-4 px-10 text-xs font-black tracking-widest uppercase transition-all shadow-md shadow-[#1d56cf]/10 hover:scale-[1.01] active:scale-95 cursor-pointer disabled:opacity-70 disabled:pointer-events-none flex items-center gap-2"
                    >
                      {isSending ? (
                        <>
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        "Submit"
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}