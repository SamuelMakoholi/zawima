"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import {
  Zap,
  Scale,
  Leaf,
  Heart,
  Globe,
  Shield,
  Target,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";

const values = [
  {
    id: "empowerment",
    icon: Zap,
    title: "Empowerment",
    tagline: "Unlocking human potential",
    description: "We invest in the skills, knowledge and confidence of women and girls.",
    color: "#c8963c",
  },
  {
    id: "equity",
    icon: Scale,
    title: "Equity",
    tagline: "Fair access for all",
    description: "We champion equal rights, opportunities and representation.",
    color: "#e8b96a",
  },
  {
    id: "sustainability",
    icon: Leaf,
    title: "Sustainability",
    tagline: "Mining for the future",
    description: "Responsible extraction that protects communities and ecosystems.",
    color: "#34d399",
  },
  {
    id: "solidarity",
    icon: Heart,
    title: "Solidarity",
    tagline: "United we stand",
    description: "35+ associations moving as one — amplifying voices together.",
    color: "#f87171",
  },
  {
    id: "advocacy",
    icon: Globe,
    title: "Advocacy",
    tagline: "Shaping policy",
    description: "Engaging government to reform laws marginalising women.",
    color: "#60a5fa",
  },
  {
    id: "safety",
    icon: Shield,
    title: "Safety",
    tagline: "Zero harm, always",
    description: "Promoting health and safety protections for every woman.",
    color: "#c8963c",
  },
  {
    id: "accountability",
    icon: Target,
    title: "Accountability",
    tagline: "Transparent leadership",
    description: "Holding partners to the highest standards of governance.",
    color: "#e8b96a",
  },
  {
    id: "education",
    icon: BookOpen,
    title: "Education",
    tagline: "Knowledge as power",
    description: "Building literacy around rights and business development.",
    color: "#a78bfa",
  },
];

function ValueCard({ value, index }: { value: (typeof values)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div
      ref={ref}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0px) scale(1)" : "translateY(20px) scale(0.97)",
        transition: `opacity 0.6s ease ${index * 0.07}s, transform 0.6s ease ${index * 0.07}s`,
      }}
    >
      <div
        className="relative rounded-2xl p-6 bg-white overflow-hidden shadow-sm border border-neutral-100 hover:shadow-lg transition-all duration-500 cursor-default"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        role="article"
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `linear-gradient(135deg, ${value.color}05, transparent)` }}
        />
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 shadow-sm"
          style={{ background: hovered ? `${value.color}15` : "#f8f9fa", border: `1px solid ${hovered ? value.color+"30" : "#eee"}` }}
        >
          <value.icon size={20} color={hovered ? value.color : "#64748b"} />
        </div>
        <h3 className="text-base font-bold text-neutral-900 mb-1 transition-colors duration-300">
          {value.title}
        </h3>
        <p className="text-xs font-medium tracking-wide text-neutral-500 uppercase mb-3">
          {value.tagline}
        </p>
        <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: hovered ? "120px" : "0px", opacity: hovered ? 1 : 0 }}>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {value.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ValuesSection() {
  return (
    <section id="values" className="relative py-28 lg:py-36 bg-[#fafaf9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="section-divider mx-auto mb-6" />
          <p className="text-xs font-semibold tracking-[0.2em] text-[#c8963c] uppercase mb-3">
            What Drives Us
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Core Values & <span className="gold-text">Strategic Goals</span>
          </h2>
          <p className="text-neutral-600 max-w-xl mx-auto">
            Hover over each card to explore the principles that guide our work across Zimbabwe.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {values.map((value, i) => (
            <ValueCard key={value.id} value={value} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
