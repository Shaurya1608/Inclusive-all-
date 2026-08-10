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
    id: 2, 
    src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop", 
    alt: "Students learning together in an accessible environment", 
    category: "Classrooms",
    span: "col-span-1 row-span-1" 
  },
  { 
    id: 3, 
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop", 
    alt: "Teacher helping student with specialized learning tools", 
    category: "Classrooms",
    span: "col-span-1 row-span-1" 
  },
  { 
    id: 4, 
    src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=2070&auto=format&fit=crop", 
    alt: "Accessible school infrastructure and ramps", 
    category: "Infrastructure",
    span: "col-span-1 md:col-span-2 row-span-1" 
  },
  { 
    id: 5, 
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop", 
    alt: "School assembly with inclusive seating", 
    category: "Events",
    span: "col-span-1 row-span-1" 
  },
  { 
    id: 6, 
    src: "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?q=80&w=2072&auto=format&fit=crop", 
    alt: "Special education learning materials", 
    category: "Infrastructure",
    span: "col-span-1 row-span-2" 
  },
  { 
    id: 7, 
    src: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop", 
    alt: "Accessible library spaces", 
    category: "Infrastructure",
    span: "col-span-1 md:col-span-2 row-span-1" 
  },
  { 
    id: 8, 
    src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=2040&auto=format&fit=crop", 
    alt: "Teachers training workshop", 
    category: "Training",
    span: "col-span-1 row-span-1" 
  },
  { 
    id: 9, 
    src: "/others/circleplay2.jpg", 
    alt: "Circle play", 
    category: "Events",
    span: "col-span-1 row-span-1" 
  },
  { 
    id: 10, 
    src: "/others/circleplay.jpg", 
    alt: "Circle play 2", 
    category: "Events",
    span: "col-span-1 row-span-1" 
  },
  {
    id: 11,
    src: "/others/kendravidyalay.jpg",
    alt: "Kendriya Vidyalaya Award Show",
    category: "Events",
    span: "col-span-1 row-span-1"
  },
  {
    id: 12,
    type: "video",
    src: "/videos/WhatsApp Video 2026-07-31 at 1.06.50 AM.mp4",
    alt: "Playful activity public orientation approach",
    category: "Events",
    span: "col-span-1 md:col-span-2 row-span-2"
  }
];
