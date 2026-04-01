"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";
import {
  ShieldAlert,
  HeartPulse,
  TreePine,
  Gavel,
  BookOpen,
  Coins,
  ArrowUpRight,
} from "lucide-react";

const projects = [
  {
    id: "gbv",
    icon: ShieldAlert,
    title: "Ending Gender-Based Violence",
    category: "Safety & Rights",
    description: "Implementing community-based GBV prevention and referral networks within mining sites.",
    size: "large",
    accent: "#c8963c",
    tag: "Active Programme",
    image: "/women_meeting.png",
  },
  {
    id: "safety",
    icon: HeartPulse,
    title: "Safety & Occupational Health",
    category: "Health",
    description: "Training programmes on PPE, hazard recognition and emergency response tailored for women miners.",
    size: "small",
    accent: "#a0762c",
    tag: "Capacity Building",
    image: "/women_safety.png",
  },
  {
    id: "environment",
    icon: TreePine,
    title: "Sustainable Practices",
    category: "Environment",
    description: "Piloting mercury-free and environmentally responsible ASGM techniques.",
    size: "small",
    accent: "#4ade80",
    tag: "Pilot Project",
    image: "/women_mining_1.png",
  },
  {
    id: "policy",
    icon: Gavel,
    title: "Policy Reform & Advocacy",
    category: "Governance",
    description: "Engaging Parliament and the Mining Industry to embed gender equity into national mining laws.",
    size: "medium",
    accent: "#60a5fa",
    tag: "Ongoing Advocacy",
    image: "/news_image.png",
  },
  {
    id: "education",
    icon: BookOpen,
    title: "Capacity Building",
    category: "Education",
    description: "Workshops on mining rights, financial literacy, and cooperatives governance.",
    size: "medium",
    accent: "#a78bfa",
    tag: "Annual Programme",
    image: "/women_meeting.png",
  },
  {
    id: "finance",
    icon: Coins,
    title: "Access to Finance",
    category: "Economic Empowerment",
    description: "Connecting women miners with microfinance institutions and equipment leasing schemes.",
    size: "large",
    accent: "#f59e0b",
    tag: "Partnerships",
    image: "/women_mining_1.png",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const isLarge = project.size === "large";
  const isMedium = project.size === "medium";

  return (
    <div
      ref={ref}
      className={`
        ${isLarge ? "md:col-span-2" : isMedium ? "md:col-span-1" : "md:col-span-1"}
      `}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0px)" : "translateY(24px)",
        transition: `opacity 0.65s ease ${index * 0.08}s, transform 0.65s ease ${index * 0.08}s`,
      }}
    >
      <div
        id={`project-${project.id}`}
        className="group relative rounded-3xl h-full flex flex-col overflow-hidden bg-white shadow-sm border border-black/5 hover:shadow-xl hover:shadow-[#c8963c]/10 hover:-translate-y-1 transition-all duration-500"
        role="article"
        aria-label={`Project: ${project.title}`}
      >
        {/* Featured Image */}
        <div className="relative w-full h-48 overflow-hidden bg-neutral-100">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          <span
            className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] bg-white/90 backdrop-blur-sm font-bold uppercase tracking-widest text-neutral-800 shadow-sm"
          >
            {project.tag}
          </span>
          <div
            className="absolute -bottom-6 right-6 w-12 h-12 rounded-2xl flex items-center justify-center bg-white shadow-lg z-10"
            style={{ border: `2px solid ${project.accent}20` }}
          >
            <project.icon size={22} color={project.accent} />
          </div>
        </div>

        {/* Content */}
        <div className="p-7 flex-1 flex flex-col bg-white z-10">
          <p className="text-xs font-semibold tracking-wider text-neutral-400 uppercase mb-2">
            {project.category}
          </p>
          <h3 className="text-lg font-bold text-neutral-900 mb-3 leading-snug">
            {project.title}
          </h3>
          <p className="text-sm text-neutral-600 leading-relaxed mb-6 flex-1">
            {project.description}
          </p>
          <div className="flex items-center text-sm font-semibold mt-auto" style={{ color: project.accent }}>
            Learn More <ArrowUpRight size={16} className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkSection() {
  return (
    <section
      id="work"
      className="relative py-28 lg:py-36 overflow-hidden bg-[#fafaf9]"
      aria-labelledby="work-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 max-w-xl">
          <div className="section-divider mb-6" />
          <p className="text-xs font-semibold tracking-[0.2em] text-[#c8963c] uppercase mb-3">
            Impact Programmes
          </p>
          <h2
            id="work-heading"
            className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-4"
          >
            Our Work &{" "}
            <span className="gold-text">Projects</span>
          </h2>
          <p className="text-neutral-600 leading-relaxed">
            From grassroots safety training to national policy advocacy — six
            core programmes driving lasting change.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
