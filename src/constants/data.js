import { ShieldCheck, Navigation, Network } from 'lucide-react';
import React from 'react';

export const teamMembers = [
  {
    role: "Project Director",
    description: "Provides strategic leadership, policy alignment with NEP 2020, institutional partnerships, and long-term organizational development.",
    icon: <Navigation className="w-6 h-6" />,
    color: "bg-blue-50 text-[#1d56cf] border-blue-100",
    cardColor: ""
  },
  {
    role: "Project Manager",
    description: "Leads project execution, coordinates school partnerships, oversees training programs, and ensures quality implementation across all initiatives.",
    icon: <ShieldCheck className="w-6 h-6" />,
    color: "bg-blue-50 text-[#1d56cf] border-blue-100",
    cardColor: ""
  },
  {
    role: "Project Coordinator",
    description: "Facilitates seamless communication between schools and teams, manages resources, and tracks daily operations to ensure goals are met efficiently.",
    icon: <Network className="w-6 h-6" />,
    color: "bg-blue-50 text-[#1d56cf] border-blue-100",
    cardColor: ""
  }
];

export const galleryImages = [
  { 
    id: 1, 
    src: "/landing/IMG_1883.jpg", 
    alt: "Inclusive classroom training session", 
    category: "Training",
    span: "col-span-1 md:col-span-2 row-span-2" 
  },
  { 
    id: 9, 
    src: "/others/circleplay2.jpg", 
    alt: "Circle play", 
    category: "Events",
    span: "col-span-1 md:col-span-1 row-span-1" 
  },
  { 
    id: 10, 
    src: "/others/circleplay.jpg", 
    alt: "Circle play 2", 
    category: "Events",
    span: "col-span-1 md:col-span-1 row-span-1" 
  },
  {
    id: 11,
    src: "/others/kendravidyalay.jpg",
    alt: "Kendriya Vidyalaya Award Show",
    category: "Events",
    span: "col-span-1 md:col-span-2 row-span-1"
  },
  {
    id: 12,
    type: "video",
    src: "/videos/WhatsApp Video 2026-07-31 at 1.06.50 AM.mp4",
    alt: "Playful activity public orientation approach",
    category: "Events",
    span: "col-span-1 md:col-span-4 row-span-2"
  }
];
