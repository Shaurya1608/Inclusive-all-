"use client";

import React, { useState, useMemo } from "react";
import {
  CheckCircle2,
  FileText,
  ShieldCheck,
  Building,
  Info,
  Calendar,
  ChevronRight,
  ChevronLeft,
  AlertTriangle,
  Send,
  RotateCcw,
  Baby,
  User,
  Mail,
  ClipboardList,
  CheckCheck,
  ArrowRight,
} from "lucide-react";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import Modal from "../../components/ui/Modal";

// ─── CHECKLIST DATA (from scanned documents) ───────────────────────────────

const AGE_GROUPS = [
  {
    id: "1-3m",
    label: "1–3 Months",
    icon: "👶",
    color: "#a855f7",
    bg: "#faf5ff",
    border: "#f3e8ff",
    redFlagsOnly: false,
    categories: [
      {
        id: "movement",
        title: "Movement",
        icon: "🏃",
        items: [
          "Raises head and cheek when lying on stomach (3 mos.)",
          "Supports upper body with arms when lying on stomach (3 mos.)",
          "Stretches legs out when lying on stomach or back (2-3 mos.)",
          "Opens and shuts hands (2-3 mos.)",
          "Pushes down on his legs when his feet are placed on firm surface (3 mos.)"
        ]
      },
      {
        id: "visual",
        title: "Visual",
        icon: "👀",
        items: [
          "Watches face intently (2-3 mos.)",
          "Follows moving objects (2 mos.)",
          "Recognizes familiar objects and people at a distance (3 mos.)",
          "Starts using hands and eyes in coordination (3 mos.)"
        ]
      },
      {
        id: "hearing_speech",
        title: "Hearing and Speech",
        icon: "🗣️",
        items: [
          "Smiles at the sound of voice (2-3 mos.)",
          "Cooing noises; vocal play (begins at 3 mos.)",
          "Attends to sound (1-3 mos.)",
          "Startles to loud noise (1-3 mos.)"
        ]
      },
      {
        id: "social_emotional",
        title: "Social/Emotional",
        icon: "🤝",
        items: [
          "Begins to develop a social smile (1-3 mos.)",
          "Enjoys playing with other people and may cry when playing stops (2-3 mos.)",
          "Becomes more communicative and expressive with face and body (2-3 mos.)",
          "Imitates some movements and facial expressions"
        ]
      }
    ],
    redFlags: [
      "Doesn't seem to respond to loud noises",
      "Doesn't follow moving objects with eyes by 2 to 3 months",
      "Doesn't smile at the sound of your voice by 2 months",
      "Doesn't grasp and hold objects by 3 months",
      "Doesn't smile at people by 3 months",
      "Cannot support head well at 3 months",
      "Doesn't reach for and grasp toys by 3 to 4 months",
      "Doesn't bring objects to mouth by 4 months",
      "Doesn't push down with legs when feet are placed on a firm surface by 4 months",
      "Has trouble moving one or both eyes in all directions",
      "Crosses eyes most of the time (occasional crossing of the eyes is normal in these first months)"
    ]
  },
  {
    id: "4-7m",
    label: "4–7 Months",
    icon: "🍼",
    color: "#8b5cf6",
    bg: "#f5f3ff",
    border: "#ede9fe",
    redFlagsOnly: false,
    categories: [
      {
        id: "movement",
        title: "Movement",
        icon: "🏃",
        items: [
          "Pushes up on extended arms (5 mos.)",
          "Pulls to sitting with no head lag (5 mos.)",
          "Sits with support of his hands (5-6 mos.)",
          "Sits unsupported for short periods (6-8 mos.)",
          "Supports whole weight on legs (6-7 mos.)",
          "Grasps feet (6 mos.)",
          "Transfers objects from hand to hand (6-7 mos.)",
          "Uses raking grasp (not pincer) (6 mos.)"
        ]
      },
      {
        id: "visual",
        title: "Visual",
        icon: "👀",
        items: [
          "Looks for toy beyond tracking range (5-6 mos.)",
          "Tracks moving objects with ease (4-7 mos.)",
          "Grasps objects dangling in front of him (5-6 mos.)",
          "Looks for fallen toys (5-7 mos.)"
        ]
      },
      {
        id: "language",
        title: "Language",
        icon: "💬",
        items: [
          "Distinguishes emotions by tone of voice (4-7 mos.)",
          "Responds to sound by making sounds (4-6 mos.)",
          "Uses voice to express joy and displeasure (4-6 mos.)",
          "Syllable repetition begins (5-7 mos.)"
        ]
      },
      {
        id: "cognitive",
        title: "Cognitive",
        icon: "🧠",
        items: [
          "Finds partially hidden objects (6-7 mos.)",
          "Explores with hands and mouth (4-7 mos.)",
          "Struggles to get objects that are out of reach (5-7 mos.)"
        ]
      },
      {
        id: "social_emotional",
        title: "Social Emotional",
        icon: "🤝",
        items: [
          "Enjoys social play (4-7 mos.)",
          "Interested in mirror images (5-7 mos.)",
          "Responds to other people's expression of emotion (4-7 mos.)"
        ]
      }
    ],
    redFlags: [
      "Seems very stiff, tight muscles",
      "Seems very floppy, like a rag doll",
      "Head still flops back when body is pulled to sitting position (by 5 months still exhibits head lag)",
      "Shows no affection for the person who cares for them",
      "Doesn't seem to enjoy being around people",
      "One or both eyes consistently turn in or out",
      "Persistent tearing, eye drainage, or sensitivity to light",
      "Does not respond to sounds around them",
      "Has difficulty getting objects to mouth",
      "Does not turn head to locate sounds by 4 months",
      "Doesn't roll over (stomach to back) by 6 months",
      "Cannot sit with help by 6 months (not by themselves)",
      "Does not laugh or make squealing sounds by 5 months",
      "Does not actively reach for objects by 6 months",
      "Does not follow objects with both eyes",
      "Does not bear some weight on legs by 5 months",
    ],
  },
  {
    id: "8-12m",
    label: "8–12 Months",
    icon: "🧸",
    color: "#0284c7",
    bg: "#f0f9ff",
    border: "#bae6fd",
    redFlagsOnly: false,
    categories: [
      {
        id: "movement",
        title: "Movement",
        icon: "🏃",
        items: [
          "Gets to sitting position without assistance (8–10 mos.)",
          "Crawls forward on belly",
          "Assumes hand and knee position",
          "Creeps on hands and knees",
          "Gets from sitting to crawling or prone position (10–12 mos.)",
          "Pulls self up to standing position",
          "Walks holding on to furniture",
          "Stands momentarily without support",
          "May walk two or three steps without support",
        ],
      },
      {
        id: "hand",
        title: "Hand & Finger Skills",
        icon: "✋",
        items: [
          "Uses pincer grasp (grasp using thumb and index finger) (7–10 mos.)",
          "Bangs two one-inch cubes together",
          "Puts objects into container (10–12 mos.)",
          "Takes objects out of container (10–12 mos.)",
          "Pokes with index finger",
          "Tries to imitate scribbling",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive",
        icon: "🧠",
        items: [
          "Explores objects in many different ways — shaking, banging, throwing, dropping (8–10 mos.)",
          "Finds hidden objects easily (10–12 mos.)",
          "Looks at correct picture when image is named",
          "Imitates gestures (9–12 mos.)",
        ],
      },
      {
        id: "language",
        title: "Language Milestones",
        icon: "💬",
        items: [
          "Responds to simple verbal requests",
          'Responds to "no"',
          "Makes simple gestures such as shaking head for no",
          "Babbles with inflection (8\u201310 mos.)",
          'Babbles "dada" and "mama" (8\u201310 mos.)',
          'Says "dada" and "mama" for specific person (11\u201312 mos.)',
          'Uses exclamations such as "oh-oh"',
        ],
      },
      {
        id: "social",
        title: "Social / Emotional",
        icon: "🤝",
        items: [
          "Shy or anxious with strangers (8–12 mos.)",
          "Cries when mother or father leaves (8–12 mos.)",
          "Enjoys imitating people in his play (10–12 mos.)",
          "Shows specific preferences for certain people and toys (8–12 mos.)",
          "Prefers mother and/or regular care provider over all others (8–12 mos.)",
          "Repeats sounds or gestures for attention (10–12 mos.)",
          "Finger-feeds himself (8–12 mos.)",
          "Extends arm or leg to help when being dressed",
        ],
      },
    ],
    redFlags: [
      "Does not crawl",
      "Drags one side of body while crawling (for over one month)",
      "Cannot stand when supported",
      "Does not search for objects that are hidden (10–12 mos.)",
      'Says no single words ("mama" or "dada")',
      "Does not learn to use gestures such as waving or shaking head",
      "Does not sit steadily by 10 months",
      'Does not show interest in "peek-a-boo" or "patty cake" by 8 mos.',
      'Does not babble by 8 mos. ("dada," "baba," "mama")',
    ],
  },
  {
    id: "12-24m",
    label: "12–24 Months",
    icon: "👣",
    color: "#059669",
    bg: "#f0fdf4",
    border: "#bbf7d0",
    redFlagsOnly: false,
    categories: [
      {
        id: "movement",
        title: "Movement",
        icon: "🏃",
        items: [
          "Walks alone (12–16 mos.)",
          "Pulls toys behind him while walking (13–16 mos.)",
          "Carries large toy or several toys while walking (12–15 mos.)",
          "Begins to run stiffly (16–18 mos.)",
          "Walks into ball (18–24 mos.)",
          "Climbs onto and down from furniture unsupported (16–24 mos.)",
          "Walks up and down stairs holding on to support (18–24 mos.)",
        ],
      },
      {
        id: "hand",
        title: "Hand & Finger Skills",
        icon: "✋",
        items: [
          "Scribbles spontaneously (14–16 mos.)",
          "Turns over container to pour out contents (12–18 mos.)",
          "Builds tower of four blocks or more (20–24 mos.)",
        ],
      },
      {
        id: "language",
        title: "Language",
        icon: "💬",
        items: [
          "Points to object or picture when it's named for them (18–24 mos.)",
          "Recognizes names of familiar people, objects, and body parts (18–24 mos.)",
          "Says several single words (15–18 mos.)",
          "Uses two-word sentences (18–24 mos.)",
          "Follows simple, one-step instructions (14–18 mos.)",
          "Repeats words overheard in conversations (16–18 mos.)",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive",
        icon: "🧠",
        items: [
          "Finds objects even when hidden under 2 or 3 covers",
          "Begins to sort shapes and colors (20–24 mos.)",
          "Begins make-believe play (20–24 mos.)",
        ],
      },
      {
        id: "social",
        title: "Social",
        icon: "🤝",
        items: [
          "Imitates behavior of others, especially adults and older children (18–24 mos.)",
          "Increasingly enthusiastic about company or other children (20–24 mos.)",
          "Demonstrates increasing independence (18–24 mos.)",
          "Begins to show defiant behavior (18–24 mos.)",
          "Episodes of separation anxiety increase toward midyear, then fade",
        ],
      },
    ],
    redFlags: [
      "Cannot walk by 18 months",
      "Fails to develop a mature heel-toe walking pattern after several months of walking, or walks exclusively on toes",
      "Does not speak at least 15 words by 18 months",
      "Does not use two-word sentences by age 2",
      "By 15 months does not seem to know the function of common household objects (brush, telephone, bell, fork, spoon)",
      "Does not imitate actions or words by 24 mos.",
      "Does not follow simple one-step instructions by 24 mos.",
    ],
  },
  {
    id: "24-36m",
    label: "24–36 Months",
    icon: "🧩",
    color: "#d97706",
    bg: "#fffbeb",
    border: "#fde68a",
    redFlagsOnly: false,
    categories: [
      {
        id: "movement",
        title: "Movement",
        icon: "🏃",
        items: [
          "Climbs well (24–30 mos.)",
          "Walks down stairs alone, placing both feet on each step (26–28 mos.)",
          "Walks up stairs alternating feet with support (24–30 mos.)",
          "Swings leg to kick ball (24–30 mos.)",
          "Runs easily (24–26 mos.)",
          "Pedals tricycle (30–36 mos.)",
          "Bends over easily without falling (24–30 mos.)",
        ],
      },
      {
        id: "hand",
        title: "Hand & Finger Skills",
        icon: "✋",
        items: [
          "Makes vertical, horizontal, circular strokes with pencil or crayon (30–36 mos.)",
          "Turns book pages one at a time (24–30 mos.)",
          "Builds a tower of more than 6 blocks (24–30 mos.)",
          "Holds a pencil in writing position (30–36 mos.)",
          "Screws and unscrews jar lids, nuts, and bolts (24–30 mos.)",
          "Turns rotating handles (24–30 mos.)",
        ],
      },
      {
        id: "language",
        title: "Language",
        icon: "💬",
        items: [
          "Recognizes and identifies almost all common objects and pictures (26–32 mos.)",
          "Understands most sentences (24–40 mos.)",
          "Understands physical relationships (on, in, under) (30–36 mos.)",
          "Can say name, age, and sex (30–36 mos.)",
          "Uses pronouns (I, you, me, we, they) (24–30 mos.)",
          "Strangers can understand most of words (30–36 mos.)",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive",
        icon: "🧠",
        items: [
          "Makes mechanical toys work (30–36 mos.)",
          "Matches an object in hand or room to a picture in a book (24–30 mos.)",
          "Plays make-believe with dolls, animals, and people (24–36 mos.)",
          "Sorts objects by color (30–36 mos.)",
          "Completes puzzles with 3 or 4 pieces (24–36 mos.)",
          'Understands concept of "two" (26\u201332 mos.)',
        ],
      },
      {
        id: "social",
        title: "Social / Emotional",
        icon: "🤝",
        items: [
          "Separates easily from parents (by 36 mo.)",
          "Expresses a wide range of emotions (24–36 mos.)",
          "Objects to major changes in routine (24–36 mos.)",
        ],
      },
    ],
    redFlags: [
      "Frequent falling and difficulty with stairs",
      "Persistent drooling or very unclear speech",
      "Inability to build a tower of more than 4 blocks",
      "Difficulty manipulating small objects",
      "Inability to copy a circle by 3 years old",
      "Inability to communicate in short phrases",
      "No involvement in pretend play",
      "Failure to understand simple instructions",
      "Little interest in other children",
      "Extreme difficulty separating from primary caregiver",
    ],
  },
  {
    id: "3-4y",
    label: "3–4 Years",
    icon: "🎨",
    color: "#db2777",
    bg: "#fdf2f8",
    border: "#fbcfe8",
    redFlagsOnly: false,
    categories: [
      {
        id: "movement",
        title: "Movement",
        icon: "🏃",
        items: [
          "Hops and stands on one foot up to 5 seconds",
          "Goes upstairs and downstairs without support",
          "Kicks ball forward",
          "Throws ball overhand",
          "Catches bounced ball most of the time",
          "Moves forward and backward",
          "Uses riding toys",
        ],
      },
      {
        id: "hand",
        title: "Hand & Finger Skills",
        icon: "✋",
        items: [
          "Copies square shapes",
          "Draws a person with 2–4 body parts",
          "Uses scissors",
          "Draws circles and squares",
          "Begins to copy some capital letters",
          "Can feed self with spoon",
        ],
      },
      {
        id: "language",
        title: "Language Milestones",
        icon: "💬",
        items: [
          'Understands the concepts of "same" and "different"',
          "Has mastered some basic rules of grammar",
          "Speaks in sentences of 5–6 words",
          "Asks questions",
          "Speaks clearly enough for strangers to understand",
          "Tells stories",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive Milestones",
        icon: "🧠",
        items: [
          "Correctly names some colors",
          "Understands the concept of counting and may know a few numbers",
          "Begins to have a clearer sense of time",
          "Follows three-part commands",
          "Recalls parts of a story",
          "Understands the concept of same / different",
          "Engages in fantasy play",
          'Understands causality ("I can make things happen")',
        ],
      },
      {
        id: "social",
        title: "Social Milestones",
        icon: "🤝",
        items: [
          "Interested in new experiences",
          "Cooperates / plays with other children",
          'Plays "mom" or "dad"',
          "More inventive in fantasy play",
          "Dresses and undresses",
          "More independent",
        ],
      },
      {
        id: "emotional",
        title: "Emotional Milestones",
        icon: "💛",
        items: [
          "Often cannot distinguish between fantasy and reality",
          "May have imaginary friends or see monsters",
        ],
      },
    ],
    redFlags: [
      "Cannot jump in place",
      "Cannot ride a trike",
      "Cannot grasp a crayon between thumb and fingers",
      "Has difficulty scribbling",
      "Cannot copy a circle",
      "Cannot stack 4 blocks",
      "Still clings or cries when parents leave him",
      "Shows no interest in interactive games",
      "Ignores other children",
      "Doesn't respond to people outside the family",
      "Doesn't engage in fantasy play",
      "Resists dressing, sleeping, using the toilet",
      "Lashes out without any self-control when angry or upset",
      "Doesn't use sentences of more than three words",
      'Doesn\'t use "me" or "you" appropriately',
    ],
  },
  {
    id: "4-5y",
    label: "4\u20135 Years",
    icon: "🌟",
    color: "#0056FF",
    bg: "#eff6ff",
    border: "#bfdbfe",
    redFlagsOnly: false,
    categories: [
      {
        id: "movement",
        title: "Movement",
        icon: "🏃",
        items: [
          "Stands on one foot for 10 seconds or longer",
          "Hops, somersaults",
          "Swings, climbs",
          "May be able to skip",
        ],
      },
      {
        id: "hand",
        title: "Hand & Finger Skills",
        icon: "✋",
        items: [
          "Copies triangle and other geometric patterns",
          "Draws person with body",
          "Prints some letters",
          "Dresses and undresses without assistance",
          "Uses fork, spoon",
          "Usually cares for own toilet needs",
        ],
      },
      {
        id: "language",
        title: "Language Milestones",
        icon: "💬",
        items: [
          "Recalls parts of a story",
          "Speaks sentences of more than 5 words",
          "Uses future tense",
          "Tells longer stories",
          "Says name and address",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive Milestones",
        icon: "🧠",
        items: [
          "Can count 10 or more objects",
          "Correctly names at least 4 colors",
          "Better understands the concept of time",
          "Knows about things used every day in the home (money, food, etc.)",
        ],
      },
      {
        id: "social",
        title: "Social Milestones",
        icon: "🤝",
        items: [
          "Wants to please and be with friends",
          "More likely to agree to rules",
          "Likes to sing, dance, and act",
          "Shows more independence",
        ],
      },
    ],
    redFlags: [
      "Exhibits extremely aggressive, fearful or timid behavior",
      "Is unable to separate from parents",
      "Is easily distracted and unable to concentrate on any single activity for more than 5 minutes",
      "Shows little interest in playing with other children",
      "Refuses to respond to people in general",
      "Rarely uses fantasy or imitation in play",
      "Seems unhappy or sad much of the time",
      "Avoids or seems aloof with other children and adults",
      "Doesn't express a wide range of emotions",
      "Has trouble eating, sleeping or using the toilet",
      "Can't differentiate between fantasy and reality",
      "Seems unusually passive",
      "Can't understand two-part commands and prepositions",
      "Can't give his first and last name",
      "Doesn't use plurals or past tense",
      "Cannot build a tower of 6 to 8 blocks",
      "Seems uncomfortable holding a crayon",
      "Has trouble taking off clothing",
      "Can't brush teeth or wash and dry hands",
    ],
  },
];

// ─── HELPER ────────────────────────────────────────────────────────────────

function makeItemKey(groupId, catId, idx) {
  return `${groupId}__${catId}__${idx}`;
}
function makeRedFlagKey(groupId, idx) {
  return `${groupId}__rf__${idx}`;
}

// ─── STEPS ─────────────────────────────────────────────────────────────────
const STEP_AGE = 0;
const STEP_INFO = 1;
const STEP_CHECKLIST = 2;
const STEP_SUBMIT = 3;
const STEP_DONE = 4;

// ─── MAIN PAGE ─────────────────────────────────────────────────────────────
export default function ChecklistPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Checklist");
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", orgName: "", orgType: "School / College", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const navItems = ["Home", "Audit", "Checklist", "Gallery"];

  // Checklist state
  const [step, setStep] = useState(STEP_AGE);
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [childInfo, setChildInfo] = useState({ childName: "", dob: "", guardian: "", dateObserved: new Date().toISOString().split("T")[0], mobile: "", email: "" });
  const [checkedItems, setCheckedItems] = useState({});
  const [notes, setNotes] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const selectedGroup = useMemo(() => AGE_GROUPS.find((g) => g.id === selectedGroupId), [selectedGroupId]);

  // Total items for progress
  const totalItems = useMemo(() => {
    if (!selectedGroup) return 0;
    const catTotal = selectedGroup.categories.reduce((s, c) => s + c.items.length, 0);
    return catTotal + selectedGroup.redFlags.length;
  }, [selectedGroup]);

  const checkedCount = useMemo(() => Object.values(checkedItems).filter(Boolean).length, [checkedItems]);

  const toggle = (key) => setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleAgeSelect = (id) => {
    setSelectedGroupId(id);
    setCheckedItems({});
    setNotes("");
    setStep(STEP_INFO);
  };

  const handleInfoNext = (e) => {
    e.preventDefault();
    setStep(STEP_CHECKLIST);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleChecklistNext = () => {
    setStep(STEP_SUBMIT);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSendEmail = async (e) => {
    e?.preventDefault();
    if (!selectedGroup) return;
    setSending(true);
    setSendError("");

    // Build categories payload
    const categoriesPayload = selectedGroup.categories.map((cat) => ({
      icon: cat.icon,
      title: cat.title,
      observedItems: cat.items.filter((_, i) => checkedItems[makeItemKey(selectedGroup.id, cat.id, i)]),
    }));

    const redFlagsChecked = selectedGroup.redFlags.filter(
      (_, i) => checkedItems[makeRedFlagKey(selectedGroup.id, i)]
    );

    try {
      const res = await fetch("/api/send-checklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: parentEmail,
          childName: childInfo.childName,
          guardian: childInfo.guardian,
          dob: childInfo.dob,
          dateObserved: childInfo.dateObserved,
          mobile: childInfo.mobile,
          email: childInfo.email,
          ageGroup: selectedGroup.label,
          categories: categoriesPayload,
          redFlags: selectedGroup.redFlags,
          redFlagsChecked,
          totalChecked: checkedCount,
          totalItems,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        setSendError(data.error || "Failed to send email. Please try again.");
        setSending(false);
        return;
      }

      setSending(false);
      setStep(STEP_DONE);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setSendError("Network error. Please check your connection.");
      setSending(false);
    }
  };

  const handleReset = () => {
    setStep(STEP_AGE);
    setSelectedGroupId(null);
    setCheckedItems({});
    setNotes("");
    setParentEmail("");
    setChildInfo({ childName: "", dob: "", guardian: "", dateObserved: new Date().toISOString().split("T")[0], mobile: "", email: "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#0056FF] selection:text-white antialiased">
      <Navbar
        navItems={navItems}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        openModal={() => setModalOpen(true)}
      />

      <main className="pt-10 pb-24 relative overflow-hidden">
        {/* Background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none -z-10" />
        <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-indigo-100/30 rounded-full blur-[80px] pointer-events-none -z-10" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* ── HERO HEADER (always visible) ── */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-[#0056FF]/10 text-[#0056FF] rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm">
              <FileText className="w-5 h-5" />
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mb-2">
              Developmental <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2277FF] to-[#0056FF]">Checklist</span>
            </h1>
            <p className="text-slate-500 text-sm font-medium max-w-xl mx-auto mb-4">
              Age-wise milestones &amp; red flags — Birth to 5 years
            </p>
            <div className="bg-amber-50/80 border border-amber-200/60 rounded-xl p-2.5 flex items-start gap-2 max-w-2xl mx-auto text-left shadow-sm">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-[11.5px] leading-relaxed text-amber-800 font-medium">
                <strong className="font-bold">Important:</strong> This tool helps parents and educators track early developmental milestones. It is <strong>not a medical diagnosis</strong>. Please consult a specialist for professional evaluation.
              </p>
            </div>
          </div>

          {/* ── STEP INDICATOR ── */}
          {step > STEP_AGE && step < STEP_DONE && (
            <div className="flex items-center justify-center gap-2 mb-8">
              {["Age", "Child Info", "Checklist", "Submit"].map((label, i) => (
                <React.Fragment key={i}>
                  <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${
                    step === i + 1
                      ? "bg-[#0056FF] text-white shadow-md shadow-blue-200"
                      : step > i + 1
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-400"
                  }`}>
                    {step > i + 1 ? <CheckCheck className="w-3 h-3" /> : <span>{i + 1}</span>}
                    <span className="hidden sm:inline">{label}</span>
                  </div>
                  {i < 3 && <div className={`h-px w-6 rounded-full ${step > i + 1 ? "bg-emerald-300" : "bg-slate-200"}`} />}
                </React.Fragment>
              ))}
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              STEP 0 — AGE GROUP SELECTION
          ════════════════════════════════════════════════════════════════ */}
          {step === STEP_AGE && (
            <div className="animate-fade-in-up">
              <h2 className="text-center text-sm font-bold text-slate-700 mb-4">Select your child's age group</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl mx-auto">
                {AGE_GROUPS.map((group) => (
                  <button
                    key={group.id}
                    onClick={() => handleAgeSelect(group.id)}
                    className="group relative flex flex-col items-center gap-1.5 p-4 rounded-2xl border-2 bg-white hover:border-current transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer text-center"
                    style={{ borderColor: group.border, "--hover-color": group.color }}
                  >
                    {/* Overlay — rendered FIRST so content layers above it */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ background: group.bg }}
                    />
                    {/* Content — wrapped in relative so it stacks above the overlay */}
                    <div className="relative flex flex-col items-center gap-1.5 w-full">
                      <span className="text-2xl">{group.icon}</span>
                      <span className="text-[13px] font-extrabold text-slate-800">{group.label}</span>
                      {group.redFlagsOnly && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
                          Red Flags
                        </span>
                      )}
                    </div>
                    <ChevronRight
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                      style={{ color: group.color }}
                    />
                  </button>
                ))}
              </div>
              <p className="text-center text-[12px] text-slate-400 font-medium mt-6">
                Source: Developmental Checklists Birth to Five — First Look &amp; Early Childhood Direction Center (2006)
              </p>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              STEP 1 — CHILD INFO
          ════════════════════════════════════════════════════════════════ */}
          {step === STEP_INFO && selectedGroup && (
            <div className="max-w-xl mx-auto animate-fade-in-up">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center gap-3" style={{ background: selectedGroup.bg }}>
                  <span className="text-3xl">{selectedGroup.icon}</span>
                  <div>
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Age Group</p>
                    <h2 className="text-base font-extrabold text-slate-900">{selectedGroup.label}</h2>
                  </div>
                </div>
                <form onSubmit={handleInfoNext} className="p-5 space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      <Baby className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />Child's Name
                    </label>
                    <input
                      type="text"
                      required
                      value={childInfo.childName}
                      onChange={(e) => setChildInfo({ ...childInfo, childName: e.target.value })}
                      placeholder="Enter child's name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#0056FF] focus:ring-2 focus:ring-[#0056FF]/20 transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Date of Birth</label>
                      <input
                        type="date"
                        value={childInfo.dob}
                        onChange={(e) => setChildInfo({ ...childInfo, dob: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#0056FF] focus:ring-2 focus:ring-[#0056FF]/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Date Observed</label>
                      <input
                        type="date"
                        value={childInfo.dateObserved}
                        onChange={(e) => setChildInfo({ ...childInfo, dateObserved: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#0056FF] focus:ring-2 focus:ring-[#0056FF]/20 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      <User className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />Parent / Guardian Name
                    </label>
                    <input
                      type="text"
                      required
                      value={childInfo.guardian}
                      onChange={(e) => setChildInfo({ ...childInfo, guardian: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#0056FF] focus:ring-2 focus:ring-[#0056FF]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">Mobile Number</label>
                    <input
                      type="tel"
                      value={childInfo.mobile}
                      onChange={(e) => setChildInfo({ ...childInfo, mobile: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#0056FF] focus:ring-2 focus:ring-[#0056FF]/20 transition-all"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(STEP_AGE)}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0056FF] text-white text-sm font-bold hover:bg-[#2277FF] shadow-[0_4px_14px_0_rgba(0,86,255,0.3)] hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      Start Checklist <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              STEP 2 — CHECKLIST
          ════════════════════════════════════════════════════════════════ */}
          {step === STEP_CHECKLIST && selectedGroup && (
            <div className="animate-fade-in-up">
              {/* Progress Bar */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 mb-5 flex items-center gap-4">
                <div className="shrink-0">
                  <span className="text-2xl">{selectedGroup.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-slate-800">{selectedGroup.label} Checklist</span>
                    <span className="text-[12px] font-bold" style={{ color: selectedGroup.color }}>
                      {checkedCount} / {totalItems} observed
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: totalItems ? `${(checkedCount / totalItems) * 100}%` : "0%",
                        background: selectedGroup.color,
                      }}
                    />
                  </div>
                </div>
                <button
                  onClick={() => setStep(STEP_INFO)}
                  className="shrink-0 flex items-center gap-1 text-[12px] text-slate-500 hover:text-slate-800 font-semibold transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Back
                </button>
              </div>

              {/* Milestone Categories */}
              {!selectedGroup.redFlagsOnly && selectedGroup.categories.map((cat) => (
                <div key={cat.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm mb-4 overflow-hidden hover:border-slate-300 transition-all">
                  <div className="flex items-center gap-2 px-5 py-3.5 border-b border-slate-100 bg-slate-50/60">
                    <span className="text-base">{cat.icon}</span>
                    <h3 className="text-[13px] font-extrabold text-slate-800">{cat.title}</h3>
                    <span className="ml-auto text-[11px] text-slate-400 font-medium">
                      {cat.items.filter((_, i) => checkedItems[makeItemKey(selectedGroup.id, cat.id, i)]).length}/{cat.items.length}
                    </span>
                  </div>
                  <div className="p-2 sm:p-3">
                    {cat.items.map((item, i) => {
                      const key = makeItemKey(selectedGroup.id, cat.id, i);
                      const checked = !!checkedItems[key];
                      return (
                        <label
                          key={key}
                          className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                            checked ? "bg-blue-50/60" : "hover:bg-slate-50"
                          }`}
                        >
                          <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                            <input
                              type="checkbox"
                              className="peer w-4.5 h-4.5 w-[18px] h-[18px] appearance-none border-2 border-slate-300 rounded-[5px] cursor-pointer checked:border-[#0056FF] transition-all"
                              style={checked ? { backgroundColor: selectedGroup.color, borderColor: selectedGroup.color } : {}}
                              checked={checked}
                              onChange={() => toggle(key)}
                            />
                            <CheckCircle2
                              className="w-3 h-3 text-white absolute pointer-events-none transition-opacity"
                              style={{ opacity: checked ? 1 : 0 }}
                              strokeWidth={3.5}
                            />
                          </div>
                          <span
                            className={`text-[13px] leading-relaxed transition-colors ${
                              checked ? "font-semibold" : "text-slate-600 font-medium"
                            }`}
                            style={checked ? { color: selectedGroup.color } : {}}
                          >
                            {item}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Red Flags Section */}
              <div className="bg-red-50 rounded-2xl border border-red-200 shadow-sm mb-4 overflow-hidden">
                <div className="flex items-center gap-2 px-5 py-3.5 border-b border-red-200 bg-red-100/60">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <h3 className="text-[13px] font-extrabold text-red-800">
                    Developmental Red Flags — {selectedGroup.label}
                  </h3>
                  <span className="ml-auto text-[11px] text-red-500 font-medium">
                    {selectedGroup.redFlags.filter((_, i) => checkedItems[makeRedFlagKey(selectedGroup.id, i)]).length}/{selectedGroup.redFlags.length}
                  </span>
                </div>
                <div className="p-2 sm:p-3">
                  <p className="text-[11px] text-red-600 font-medium px-3 pb-2">
                    Tick any signs you have observed. If several are present, consult a specialist.
                  </p>
                  {selectedGroup.redFlags.map((item, i) => {
                    const key = makeRedFlagKey(selectedGroup.id, i);
                    const checked = !!checkedItems[key];
                    return (
                      <label
                        key={key}
                        className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                          checked ? "bg-red-100/70" : "hover:bg-red-100/40"
                        }`}
                      >
                        <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                          <input
                            type="checkbox"
                            className="peer w-[18px] h-[18px] appearance-none border-2 border-red-300 rounded-[5px] cursor-pointer transition-all"
                            style={checked ? { backgroundColor: "#dc2626", borderColor: "#dc2626" } : {}}
                            checked={checked}
                            onChange={() => toggle(key)}
                          />
                          <CheckCircle2
                            className="w-3 h-3 text-white absolute pointer-events-none transition-opacity"
                            style={{ opacity: checked ? 1 : 0 }}
                            strokeWidth={3.5}
                          />
                        </div>
                        <span
                          className={`text-[13px] leading-relaxed transition-colors ${
                            checked ? "text-red-700 font-semibold" : "text-red-800 font-medium"
                          }`}
                        >
                          {item}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Continue */}
              <div className="flex justify-end mt-2">
                <button
                  onClick={handleChecklistNext}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0056FF] text-white text-sm font-bold hover:bg-[#2277FF] shadow-[0_4px_14px_0_rgba(0,86,255,0.3)] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Continue to Submit <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              STEP 3 — NOTES + EMAIL
          ════════════════════════════════════════════════════════════════ */}
          {step === STEP_SUBMIT && selectedGroup && (
            <div className="max-w-2xl mx-auto animate-fade-in-up">
              {/* Summary card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mb-4">
                <h3 className="text-sm font-extrabold text-slate-800 mb-3 flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-[#0056FF]" />
                  Checklist Summary
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
                  <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
                    <p className="text-2xl font-extrabold text-[#0056FF]">{checkedCount}</p>
                    <p className="text-[11px] text-slate-500 font-semibold mt-0.5">Items Observed</p>
                  </div>
                  <div className="bg-red-50 rounded-xl p-3 border border-red-100">
                    <p className="text-2xl font-extrabold text-red-600">
                      {selectedGroup.redFlags.filter((_, i) => checkedItems[makeRedFlagKey(selectedGroup.id, i)]).length}
                    </p>
                    <p className="text-[11px] text-slate-500 font-semibold mt-0.5">Red Flags</p>
                  </div>
                  <div className="col-span-2 sm:col-span-1 bg-slate-50 rounded-xl p-3 border border-slate-100">
                    <p className="text-2xl font-extrabold text-slate-700">{selectedGroup.label}</p>
                    <p className="text-[11px] text-slate-500 font-semibold mt-0.5">Age Group</p>
                  </div>
                </div>
              </div>

              {/* Notes + email form */}
              <form onSubmit={handleSendEmail} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    Other Observations (optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any other behaviors or concerns you have noticed..."
                    rows={4}
                    className="w-full px-3.5 py-3 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0056FF] focus:ring-2 focus:ring-[#0056FF]/20 transition-all resize-y"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                    <Mail className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />Your Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={parentEmail}
                    onChange={(e) => setParentEmail(e.target.value)}
                    placeholder="Enter your email to receive the report"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#0056FF] focus:ring-2 focus:ring-[#0056FF]/20 transition-all"
                  />
                  <p className="text-[11px] text-slate-400 font-medium mt-1.5">
                    The full checklist report will be sent directly to this email address.
                  </p>
                </div>

                {sendError && (
                  <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-xl">
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-[12px] text-red-700 font-semibold">{sendError}</p>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(STEP_CHECKLIST)}
                    disabled={sending}
                    className="flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    type="submit"
                    disabled={sending}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0056FF] text-white text-sm font-bold hover:bg-[#2277FF] shadow-[0_4px_14px_0_rgba(0,86,255,0.3)] hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    {sending ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <><Send className="w-4 h-4" /> Send Checklist Report</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ════════════════════════════════════════════════════════════════
              STEP 4 — SUCCESS
          ════════════════════════════════════════════════════════════════ */}
          {step === STEP_DONE && selectedGroup && (
            <div className="max-w-2xl mx-auto animate-fade-in-up">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-12 text-center">
                <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-5 border-2 border-emerald-100">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                  Checklist Sent!
                </h2>
                <p className="text-slate-500 text-sm font-medium mb-6">
                  Your email app should have opened with the full report for{" "}
                  <strong className="text-slate-800">{childInfo.childName || "your child"}</strong> ({selectedGroup.label}).
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-6 text-center">
                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                    <p className="text-3xl font-extrabold text-[#0056FF]">{checkedCount}</p>
                    <p className="text-[12px] text-slate-500 font-semibold mt-1">Total Observations</p>
                  </div>
                  <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                    <p className="text-3xl font-extrabold text-red-600">
                      {selectedGroup.redFlags.filter((_, i) => checkedItems[makeRedFlagKey(selectedGroup.id, i)]).length}
                    </p>
                    <p className="text-[12px] text-slate-500 font-semibold mt-1">Red Flags Noted</p>
                  </div>
                </div>

                {/* Red Flags warning */}
                {selectedGroup.redFlags.filter((_, i) => checkedItems[makeRedFlagKey(selectedGroup.id, i)]).length > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-left mb-5">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[13px] font-bold text-amber-800 mb-1">Red Flags Detected</p>
                        <p className="text-[12px] text-amber-700 leading-relaxed">
                          You noted {selectedGroup.redFlags.filter((_, i) => checkedItems[makeRedFlagKey(selectedGroup.id, i)]).length} developmental red flag(s). We strongly encourage you to discuss these with a pediatrician or child development specialist. Early intervention makes a significant difference.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleSendEmail}
                    className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-100 text-slate-700 text-sm font-bold hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" /> Send Again
                  </button>
                  <button
                    onClick={() => setModalOpen(true)}
                    className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0056FF] text-white text-sm font-bold hover:bg-[#2277FF] shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" /> Book Consultation
                  </button>
                </div>
                <button
                  onClick={handleReset}
                  className="mt-4 flex items-center gap-1.5 text-[12px] text-slate-400 hover:text-slate-700 font-semibold transition-colors mx-auto cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Start Over
                </button>
              </div>
            </div>
          )}

          {/* Footer badges */}
          <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-[12px] text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0056FF]" /> Secure &amp; Private
            </span>
            <span className="flex items-center gap-1.5">
              <Building className="w-4 h-4 text-[#0056FF]" /> Educational Resource
            </span>
          </div>
        </div>
      </main>

      <Footer navItems={navItems} setActiveTab={setActiveTab} />

      {modalOpen && (
        <Modal
          modalOpen={modalOpen}
          setModalOpen={setModalOpen}
          modalType="consult"
          formData={formData}
          setFormData={setFormData}
          formSubmitted={formSubmitted}
          setFormSubmitted={setFormSubmitted}
        />
      )}
    </div>
  );
}
