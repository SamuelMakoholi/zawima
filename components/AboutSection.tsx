"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Eye, Target, Gem, Award } from "lucide-react";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: text */}
          <div ref={ref}>
            <div className="section-divider mb-6" />
            <p className="text-xs font-semibold tracking-[0.2em] text-[#c8963c] uppercase mb-4">Who We Are</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
              A National Voice for <span className="gold-text">Women in Mining</span>
            </h2>
            <p className="text-neutral-600 text-lg leading-relaxed mb-6">
              The Zimbabwe Association of Women in Mining Associations (ZAWIMA)
              is a national membership-based umbrella organization established
              to strengthen, represent, and support women and girls across the
              mining sector.
            </p>
            <p className="text-neutral-600 leading-relaxed mb-8">
              We unite technocrats, artisanal small-scale miners, and students
              under a single platform — advocating for policy change, capacity
              building, and sustainable livelihoods.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Gem, label: "35+ Associations", sub: "Across 9 provinces" },
                { icon: Award, label: "2016 Founded", sub: "Nearly a decade strong" },
              ].map((item) => (
                <div key={item.label} className="bg-neutral-50 rounded-2xl p-4 flex flex-col gap-2 border border-black/5">
                  <item.icon size={20} className="text-[#c8963c]" />
                  <span className="text-sm font-semibold text-neutral-900">{item.label}</span>
                  <span className="text-xs text-neutral-500">{item.sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Vision/Mission Cards */}
          <div className="relative space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-[#c8963c]/10 border border-[#c8963c]/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#c8963c]/5 rounded-bl-full" />
              <div className="flex items-center gap-3 mb-4 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#c8963c] to-[#a0762c] flex items-center justify-center shadow-md">
                  <Eye size={18} className="text-white" />
                </div>
                <span className="text-xs font-bold tracking-[0.2em] text-[#c8963c] uppercase">Our Vision</span>
              </div>
              <p className="text-neutral-800 text-lg font-medium leading-snug relative z-10">
                A Zimbabwe where women and girls thrive as equal,{" "}
                <span className="gold-text font-bold">empowered leaders</span>{" "}
                in every facet of the mining sector.
              </p>
            </div>

            <div className="bg-neutral-50 rounded-3xl p-8 shadow-md border border-neutral-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#c8963c]/30 flex items-center justify-center">
                  <Target size={18} className="text-[#c8963c]" />
                </div>
                <span className="text-xs font-bold tracking-[0.2em] text-[#c8963c] uppercase">Our Mission</span>
              </div>
              <p className="text-neutral-600 leading-relaxed">
                To advocate for the rights of women and girls in mining by
                strengthening member associations, promoting capacity
                building, driving policy reform, and facilitating access
                to sustainable economic opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
