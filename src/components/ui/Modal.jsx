import React from 'react';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Modal({ modalOpen, setModalOpen, modalType, formData, setFormData, formSubmitted, setFormSubmitted }) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const [isSending, setIsSending] = React.useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const res = await fetch("/api/send-audit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormSubmitted(true);
        setTimeout(() => {
          setModalOpen(false);
          setFormSubmitted(false);
          const demoSection = document.getElementById('funnel-demo');
          if (demoSection) {
            demoSection.scrollIntoView({ behavior: 'smooth' });
          }
        }, 2000);
      } else {
        alert("There was an error submitting your request. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  if (!modalOpen) return null;

  return (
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Principal / Executive Name"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] transition-all"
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
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Work Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="admin@institution.edu"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] transition-all"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Institution Name</label>
                  <input 
                    type="text" 
                    name="orgName"
                    required
                    value={formData.orgName}
                    onChange={handleInputChange}
                    placeholder="Name of your school/org"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">Institution Type</label>
                  <select 
                    name="orgType"
                    value={formData.orgType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] transition-all bg-white"
                  >
                    <option>School / College</option>
                    <option>Municipal Corporation</option>
                    <option>CSR Head / Corporate</option>
                    <option>Govt Department</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">How can we help?</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your campus or requirements..."
                  rows={3}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSending}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#1d56cf] hover:bg-[#1546b0] text-white rounded-xl shadow-lg shadow-[#1d56cf]/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 font-bold text-sm uppercase tracking-wider mt-4 disabled:opacity-70 disabled:pointer-events-none"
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
                  "Confirm Request"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}