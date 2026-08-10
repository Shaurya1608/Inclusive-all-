"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Filter } from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import Modal from "../../components/ui/Modal";
import { galleryImages } from "../../constants/data";

const categories = ["All", "Classrooms", "Infrastructure", "Training", "Events"];

export default function GalleryPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Gallery");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState("audit"); 
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", orgName: "", orgType: "School / College", interest: "Accessibility Audit", message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const navItems = ["Home", "Audit", "Checklist", "Gallery"];

  const openModal = (type) => {
    setModalType(type);
    setModalOpen(true);
    setFormSubmitted(false);
    setFormData({ name: "", email: "", phone: "", orgName: "", orgType: "School / College", interest: type === "audit" ? "Accessibility Audit" : "General Consultation", message: "" });
  };

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#1d56cf] selection:text-white antialiased">
      <Navbar 
        navItems={navItems} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
        openModal={openModal} 
      />
      
      <main className="pt-24 pb-24 relative overflow-hidden">
        {/* Dedicated Gallery Hero */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-20"></div>
        <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b from-blue-50/90 via-blue-50/40 to-transparent pointer-events-none -z-10"></div>
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#0056FF]/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
        
        <div className="max-w-[85rem] mx-auto px-6 mb-20 text-center mt-8">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full border border-blue-200/60 bg-blue-50/50 backdrop-blur-md text-[11px] font-bold tracking-widest text-[#0056FF] uppercase shadow-[0_4px_20px_rgba(0,86,255,0.08)] mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#0056FF] animate-pulse"></span>
            Visual Impact
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[4rem] font-extrabold text-slate-900 tracking-tight leading-[1.05] mb-6"
          >
            Our Work in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2277FF] to-[#0056FF]">Pictures.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 font-medium max-w-2xl mx-auto text-[15px] leading-relaxed"
          >
            Explore our comprehensive gallery showcasing accessible infrastructure upgrades, specialized learning environments, and the transformative impact of our training programs.
          </motion.p>
        </div>

        {/* Filter Bar */}
        <div className="max-w-[85rem] mx-auto px-6 mb-12 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-white/60 backdrop-blur-xl border border-slate-200/60 rounded-full shadow-sm max-w-fit mx-auto">
            <div className="hidden md:flex items-center gap-1.5 pl-4 pr-2 text-slate-400 font-semibold text-[13px] uppercase tracking-wider">
              <Filter className="w-3.5 h-3.5" /> Filter
            </div>
            <div className="w-px h-6 bg-slate-200 hidden md:block mx-2"></div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-[14px] font-semibold transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-[#0056FF] text-white shadow-[0_4px_12px_rgba(0,86,255,0.25)]"
                    : "bg-transparent text-slate-600 hover:text-[#0056FF] hover:bg-slate-100/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Expansive Grid */}
        <div className="max-w-[85rem] mx-auto px-6">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 auto-rows-[250px]"
          >
            <AnimatePresence>
              {filteredImages.map((image) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedImage(image)}
                  className={`relative rounded-3xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-300 ${image.span || 'col-span-1 row-span-1'}`}
                >
                  {image.type === 'video' ? (
                    <video
                      src={image.src}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      muted
                      loop
                      autoPlay
                      playsInline
                    />
                  ) : (
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url('${image.src}')` }}
                    />
                  )}
                  {/* Gradient Overlay & Category Tag */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold tracking-wide border border-white/30">
                      {image.category}
                    </span>
                  </div>

                  {/* Hover Zoom Icon & Title */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <div className="w-12 h-12 rounded-full bg-[#0056FF]/90 backdrop-blur-sm flex items-center justify-center text-white mb-3 shadow-lg shadow-blue-500/30 scale-75 group-hover:scale-100 transition-transform duration-500">
                      <ZoomIn className="w-6 h-6" />
                    </div>
                  </div>
                  
                  <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <p className="text-white font-medium text-sm drop-shadow-md line-clamp-2">{image.alt}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {filteredImages.length === 0 && (
            <div className="text-center py-20 text-slate-500">
              <p>No images found in this category.</p>
            </div>
          )}
        </div>
      </main>

      <Footer navItems={navItems} setActiveTab={setActiveTab} />
      
      <Modal 
        modalOpen={modalOpen} setModalOpen={setModalOpen} modalType={modalType} 
        formData={formData} setFormData={setFormData} formSubmitted={formSubmitted} setFormSubmitted={setFormSubmitted} 
      />

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 hover:scale-110 transition-all duration-300"
            >
              <X className="w-6 h-6" />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-6xl w-full max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl bg-black border border-white/10"
              onClick={(e) => e.stopPropagation()} 
            >
              {selectedImage.type === 'video' ? (
                <video 
                  src={selectedImage.src} 
                  controls
                  autoPlay
                  className="w-full h-full object-contain max-h-[85vh]"
                />
              ) : (
                <img 
                  src={selectedImage.src} 
                  alt={selectedImage.alt} 
                  className="w-full h-full object-contain max-h-[85vh]"
                />
              )}
              <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
                <span className="inline-block px-3 py-1 rounded-full bg-[#0056FF] text-white text-xs font-bold tracking-wide mb-3">
                  {selectedImage.category}
                </span>
                <p className="text-white font-medium text-xl md:text-2xl">{selectedImage.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
