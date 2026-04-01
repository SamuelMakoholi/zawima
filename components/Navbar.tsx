"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Gem } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/news", label: "News" },
    { href: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-dark"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" aria-label="ZAWIMA Home">
              <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-[#c8963c] to-[#a0762c] flex items-center justify-center shadow-md shadow-[#c8963c]/20 group-hover:shadow-[#c8963c]/40 transition-shadow duration-300">
                <Gem size={18} className="text-[#0d0d0d]" strokeWidth={2.2} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[15px] font-bold tracking-widest text-neutral-900 uppercase">
                  ZAWIMA
                </span>
                <span className="text-[9px] tracking-[0.15em] text-[#a0762c] uppercase font-medium">
                  Women in Mining
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors duration-200 group ${
                    pathname?.startsWith(link.href) ? "text-[#c8963c]" : "text-neutral-600 hover:text-[#c8963c]"
                  }`}
                >
                  {link.label}
                  <span className={`absolute -bottom-1 left-0 h-[2px] bg-[#c8963c] transition-all duration-300 ${
                    pathname?.startsWith(link.href) ? "w-full" : "w-0 group-hover:w-full"
                  }`} />
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#c8963c] to-[#a0762c] text-white text-sm font-semibold hover:shadow-lg hover:shadow-[#c8963c]/30 hover:scale-105 transition-all duration-300"
              >
                Join ZAWIMA
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden text-neutral-800 p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t border-[#c8963c]/10 px-6 py-6 flex flex-col gap-5 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-base font-medium transition-colors duration-200 ${
                  pathname?.startsWith(link.href) ? "text-[#c8963c]" : "text-neutral-600 hover:text-[#c8963c]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#c8963c] to-[#a0762c] text-white text-sm font-semibold text-center"
            >
              Join ZAWIMA
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
