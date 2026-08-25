import React from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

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
    <div className="sticky top-0 z-50 w-full">
      {/* 
        Ultra-clean B2B Glassmorphism
      */}
      <header className="w-full bg-white/70 backdrop-blur-2xl border-b border-white/40 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] transition-all duration-300">
        <div className="max-w-[85rem] mx-auto px-5 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="InclusivAll Homepage">
            <div className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105 focus-visible:ring-2 focus-visible:ring-blue-600 outline-none rounded-lg p-1">
              <Image 
                src="/logo/inclusive-logo.png" 
                alt="InclusivAll Logo" 
                width={140}
                height={40}
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </div>
            <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900 drop-shadow-sm hidden sm:block">
              InclusivAll
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-3" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item}
                href={getRoute(item)}
                onClick={() => setActiveTab(item)}
                className="relative px-4 py-2 rounded-full text-[13px] font-bold tracking-wide transition-colors duration-300"
              >
                {activeTab === item && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-blue-50/80 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className={activeTab === item ? "text-blue-700" : "text-slate-500 hover:text-slate-900"}>
                  {item}
                </span>
              </Link>
            ))}
          </nav>

          {/* Action Link & Contacts */}
          <div className="hidden lg:flex items-center gap-4 text-[13px] font-bold">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link 
                href="/#contact"
                className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 shadow-[0_4px_12px_-3px_rgba(37,99,235,0.4)] hover:shadow-[0_8px_16px_-3px_rgba(37,99,235,0.5)] transition-all duration-300 cursor-pointer flex items-center justify-center"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-blue-600 transition-colors focus:outline-none bg-slate-50 hover:bg-slate-100 rounded-full"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu (Animated) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 w-full bg-white/90 backdrop-blur-2xl border-b border-slate-200/50 shadow-xl overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <nav className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <Link
                    key={item}
                    href={getRoute(item)}
                    onClick={() => {
                      setActiveTab(item);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-5 py-3.5 rounded-2xl text-sm font-bold tracking-wide transition-colors ${
                      activeTab === item 
                        ? "bg-blue-50 text-blue-700" 
                        : "text-slate-600 hover:text-blue-600 hover:bg-slate-50/80"
                    }`}
                  >
                    {item}
                  </Link>
                ))}
              </nav>
              
              <div className="h-px w-full bg-slate-100"></div>
              
              <Link 
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 text-center font-semibold text-sm shadow-[0_4px_12px_-3px_rgba(37,99,235,0.4)]"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}