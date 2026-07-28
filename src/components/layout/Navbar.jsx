import React from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

import Link from 'next/link';

export default function Navbar({ navItems, activeTab, setActiveTab, mobileMenuOpen, setMobileMenuOpen, openModal }) {
  const getRoute = (item) => {
    switch (item) {
      case 'Home': return '/';
      case 'Gallery': return '/gallery';
      case 'Audit': return '/#audit';
      case 'Checklist': return '/checklist';
      case 'Contact': return '/#contact';
      default: return `/#${item.toLowerCase().replaceAll(" ", "-")}`;
    }
  };

  return (
    <div className="sticky top-0 z-50 w-full animate-fade-in-up">
      {/* 
        Ultra-clean B2B Glassmorphism
      */}
      <header className="w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm transition-all duration-300">
        <div className="max-w-[85rem] mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="InclusivAll Homepage">
            <div className="bg-white rounded-lg p-1.5 border border-slate-100 shadow-[0_2px_8px_-2px_rgba(0,86,255,0.12)] transition-transform duration-300 group-hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#0056FF] outline-none">
              <Image 
                src="/logo/inclusive-logo.png" 
                alt="InclusivAll Logo" 
                width={120}
                height={32}
                className="h-6 w-auto object-contain"
              />
            </div>
            <span className="text-base lg:text-lg font-extrabold tracking-tight text-black">
              InclusivAll
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item}
                href={getRoute(item)}
                onClick={() => setActiveTab(item)}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold tracking-wide transition-all duration-300 ${
                  activeTab === item 
                    ? "bg-slate-100 text-[#0056FF]" 
                    : "text-slate-500 hover:text-black hover:bg-slate-50"
                }`}
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Action Link & Contacts */}
          <div className="hidden lg:flex items-center gap-3 text-[13px] font-bold">
            <Link 
              href="/#contact"
              className="px-5 py-2.5 rounded-lg bg-[#0056FF] text-white hover:bg-[#2277FF] shadow-[0_4px_14px_0_rgba(0,86,255,0.39)] hover:shadow-[0_6px_20px_rgba(34,119,255,0.23)] transition-all duration-300 cursor-pointer"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-[#0056FF] transition-colors focus:outline-none bg-slate-100/50 hover:bg-slate-100 rounded-lg"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      <div className={`lg:hidden w-full bg-white border-b border-slate-200 shadow-md transition-all duration-300 ${mobileMenuOpen ? 'block' : 'hidden'}`}>
        <div className="px-5 py-6 flex flex-col gap-4">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item}
                href={getRoute(item)}
                onClick={() => {
                  setActiveTab(item);
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-3 rounded-xl text-sm font-bold tracking-wide text-slate-600 hover:text-[#0056FF] hover:bg-slate-50 transition-colors"
              >
                {item}
              </Link>
            ))}
          </nav>
          
          <div className="h-px w-full bg-slate-100 my-2"></div>
          
          <div className="flex flex-col gap-3 mt-2">
            <Link 
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-[#0056FF] text-white hover:bg-[#2277FF] text-center font-semibold text-sm shadow-[0_4px_14px_0_rgba(0,86,255,0.39)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}