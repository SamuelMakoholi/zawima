"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function HeroSection() {
  const particlesRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = particlesRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // We only need particles over the hero container now
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;
    
    canvas.width = rect.width;
    canvas.height = rect.height;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3 - 0.15,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) p.y = canvas.height;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 150, 60, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section
      id="hero"
      className="relative pt-24 lg:pt-32 pb-16 flex items-center justify-center max-w-7xl mx-auto px-6 lg:px-8"
      aria-label="Hero section"
    >
      <div className="relative w-full h-full min-h-[85vh] rounded-3xl overflow-hidden shadow-2xl flex items-center">
        {/* Boxed Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.png"
            alt="A woman miner in Zimbabwe representing strength and empowerment"
            fill
            className="object-cover object-center"
            priority
            quality={90}
          />
          {/* Lighter gradient overlay since it's light theme, but keep image legible */}
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 via-neutral-900/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent" />
        </div>

        {/* Particle canvas */}
        <canvas
          ref={particlesRef}
          className="absolute inset-0 z-10 pointer-events-none"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-20 w-full px-8 md:px-16 pt-20 pb-16">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-8 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-[#c8963c] animate-pulse" />
              <span className="text-xs font-semibold tracking-widest text-white uppercase">
                National Membership Organization
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.08] tracking-tight mb-6">
              <span className="block text-white">Empowering</span>
              <span className="block gold-text">Women & Girls</span>
              <span className="block text-white">in Zimbabwe&apos;s</span>
              <span className="block text-white/90">Mining Sector.</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-white/80 leading-relaxed max-w-xl mb-10 font-light">
              ZAWIMA unites 35+ member associations to champion equity, safety, 
              and sustainable livelihoods for women across Zimbabwe&apos;s entire 
              mining value chain.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#c8963c] to-[#a0762c] text-white font-bold text-base hover:shadow-xl hover:shadow-[#c8963c]/30 hover:scale-105 transition-all duration-300"
              >
                Join Us Today
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold text-base hover:bg-white/20 transition-all duration-300"
              >
                Our Mission
                <ChevronRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </Link>
            </div>

            {/* Micro-stats inside the hero overlay */}
            <div className="mt-16 flex flex-wrap gap-8">
              {[
                { value: "35+", label: "Associations" },
                { value: "2016", label: "Established" },
                { value: "9", label: "Provinces" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-3xl font-bold gold-text drop-shadow-md">{stat.value}</span>
                  <span className="text-xs text-white/70 tracking-wider uppercase mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
