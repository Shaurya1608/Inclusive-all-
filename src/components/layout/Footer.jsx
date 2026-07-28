import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Accessibility, Mail, Phone, Building, X, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Footer({ navItems, setActiveTab }) {
  return (
    <footer className="bg-slate-50 text-slate-600 pt-16 pb-8 border-t border-slate-200 relative overflow-hidden z-0">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#1d56cf]/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-[85rem] mx-auto px-6 grid md:grid-cols-12 gap-8 lg:gap-12 relative z-10">
        
        {/* Brand & Newsletter Column */}
        <div className="md:col-span-5 lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 group cursor-pointer">
              <div className="bg-white rounded-lg p-1 shadow-sm border border-slate-100 transition-transform duration-300 group-hover:scale-105">
                <Image 
                  src="/logo/inclusive-logo.png" 
                  alt="InclusivAll Logo" 
                  width={120}
                  height={32}
                  className="h-6 w-auto object-contain"
                />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-slate-900 group-hover:text-[#1d56cf] transition-colors">InclusivAll</span>
            </div>
            
            <p className="text-slate-500 max-w-sm leading-relaxed text-xs font-medium mb-6">
              A professional initiative by the Training and Human Development Organization (THDO). Committed to delivering compliant barrier-free campus solutions across India.
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="text-[10px] font-bold text-slate-800 uppercase tracking-wider">Stay Updated</h5>
            <div className="flex relative max-w-sm group">
              <input 
                type="email" 
                placeholder="Enter your email..." 
                className="w-full pl-4 pr-24 py-2.5 bg-white border border-slate-200 rounded-full text-xs outline-none focus:border-[#1d56cf] focus:ring-1 focus:ring-[#1d56cf] transition-all shadow-sm text-slate-800 placeholder-slate-400" 
              />
              <button className="absolute right-1 top-1 bottom-1 px-4 rounded-full bg-[#1d56cf] hover:bg-blue-600 text-white text-[11px] font-semibold transition-all shadow-sm hover:shadow-blue-500/20 active:scale-95">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Columns Container */}
        <div className="md:col-span-7 lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
          
          {/* Column 1: Target Verticals */}
          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-wider mb-4 text-slate-800">Target Verticals</h4>
            <div className="flex flex-col gap-3 text-xs font-medium">
              <Link href="/landing/schools" className="text-slate-500 hover:text-[#1d56cf] hover:translate-x-1 transition-all flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-[#1d56cf] opacity-0 transition-opacity"></div>School Boards Portal</Link>
              <Link href="/landing/csr" className="text-slate-500 hover:text-[#1d56cf] hover:translate-x-1 transition-all flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-[#1d56cf] opacity-0 transition-opacity"></div>CSR & ESG Partnerships</Link>
              <a href="#services" className="text-slate-500 hover:text-[#1d56cf] hover:translate-x-1 transition-all flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-[#1d56cf] opacity-0 transition-opacity"></div>Municipal Tenders</a>
              <a href="#services" className="text-slate-500 hover:text-[#1d56cf] hover:translate-x-1 transition-all flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-[#1d56cf] opacity-0 transition-opacity"></div>Assistive Solutions Supplies</a>
            </div>
          </div>

          {/* Column 2: Regulatory Links */}
          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-wider mb-4 text-slate-800">Regulatory Links</h4>
            <div className="flex flex-col gap-3 text-xs font-medium">
              <a href="#resources" className="text-slate-500 hover:text-[#1d56cf] hover:translate-x-1 transition-all flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-[#1d56cf] opacity-0 transition-opacity"></div>NEP 2020 Compliance</a>
              <a href="#resources" className="text-slate-500 hover:text-[#1d56cf] hover:translate-x-1 transition-all flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-[#1d56cf] opacity-0 transition-opacity"></div>RPwD Act 2016</a>
              <a href="#resources" className="text-slate-500 hover:text-[#1d56cf] hover:translate-x-1 transition-all flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-[#1d56cf] opacity-0 transition-opacity"></div>Inclusive Engineering</a>
              
              <div className="pt-2">
                <button className="inline-flex items-center gap-1.5 px-3 py-1.5 -ml-3 rounded-md text-slate-600 hover:text-[#1d56cf] hover:bg-white border border-transparent hover:border-slate-200 font-bold transition-all cursor-pointer text-[11px] group">
                  <Accessibility className="w-3.5 h-3.5 text-[#1d56cf] group-hover:scale-110 transition-transform" />
                  High Contrast
                </button>
              </div>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-bold text-[10px] uppercase tracking-wider mb-4 text-slate-800">Contact Us</h4>
            <div className="flex flex-col gap-4 text-xs font-medium text-slate-500">
              <div className="flex items-start gap-2.5 group">
                <div className="p-1.5 rounded-md bg-white border border-slate-200 group-hover:border-slate-300 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-[#1d56cf]" />
                </div>
                <a href="mailto:partnerships@inclusivall.org" className="hover:text-[#1d56cf] transition-colors mt-0.5">
                  partnerships@inclusivall.org
                </a>
              </div>
              <div className="flex items-start gap-2.5 group">
                <div className="p-1.5 rounded-md bg-white border border-slate-200 group-hover:border-slate-300 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#1d56cf]" />
                </div>
                <a href="tel:+91805550190" className="hover:text-[#1d56cf] transition-colors mt-0.5">
                  +91 (80) 555-0190
                </a>
              </div>
              <div className="flex items-start gap-2.5 group">
                <div className="p-1.5 rounded-md bg-white border border-slate-200 group-hover:border-slate-300 transition-colors shrink-0">
                  <Building className="w-3.5 h-3.5 text-[#1d56cf]" />
                </div>
                <p className="leading-relaxed mt-0.5">
                  Office no - 803, Mahabir Tower,<br/>
                  Main Road, P.S. Hindpiri,<br/>
                  Ranchi, JHARKHAND 834001
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[85rem] mx-auto px-6 mt-12 pt-6 border-t border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-slate-500 text-[11px] font-medium">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} InclusivAll / THDO.</span>
            <span className="hidden sm:inline">All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#1d56cf] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#1d56cf] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
