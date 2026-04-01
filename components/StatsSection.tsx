"use client";

import { Users, HardHat, GraduationCap, Briefcase, ChevronRight } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "35+",
    label: "Member Associations",
    description: "Nationally federated",
    color: "#c8963c",
  },
  {
    icon: Briefcase,
    value: "500+",
    label: "Women Technocrats",
    description: "Mining engineers & professionals",
    color: "#e8b96a",
  },
  {
    icon: HardHat,
    value: "10,000+",
    label: "Artisanal Miners",
    description: "Small-scale & informal sector",
    color: "#c8963c",
  },
  {
    icon: GraduationCap,
    value: "2,000+",
    label: "Students",
    description: "Future mining leaders",
    color: "#e8b96a",
  },
];

// Duplicate for seamless loop
const tickerItems = [...stats, ...stats, ...stats];

export default function StatsSection() {
  return (
    <section id="membership" className="relative py-20 overflow-hidden bg-white border-y border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-12">
        <div className="text-center">
          <div className="section-divider mx-auto mb-6" style={{ background: "linear-gradient(90deg, transparent, #c8963c, transparent)" }} />
          <p className="text-xs font-semibold tracking-[0.2em] text-[#c8963c] uppercase mb-3">Our Reach</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900">
            Growing Stronger, Together
          </h2>
        </div>
      </div>

      <div className="relative overflow-hidden" role="region" aria-label="Membership statistics">
        {/* Edge fades for light mode */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />

        <div className="ticker-track flex gap-6 w-max px-6">
          {tickerItems.map((stat, idx) => (
            <div
              key={`${stat.label}-${idx}`}
              className="flex-shrink-0 bg-neutral-50 border border-neutral-100 rounded-2xl px-8 py-6 min-w-[260px] flex items-center gap-5 hover:shadow-md transition-all duration-300 cursor-default group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-white shadow-sm border border-neutral-100"
              >
                <stat.icon size={22} color={stat.color} />
              </div>
              <div>
                <div
                  className="text-2xl font-bold leading-none mb-1 text-transparent bg-clip-text"
                  style={{ background: `linear-gradient(135deg, ${stat.color}, #a0762c)`, WebkitBackgroundClip: "text" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-neutral-800 leading-tight">
                  {stat.label}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
