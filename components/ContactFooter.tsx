"use client";

import { Mail, Phone, MapPin, Send, ExternalLink, Gem } from "lucide-react";
import Link from "next/link";

const contactInfo = [
  {
    icon: MapPin,
    label: "Location",
    value: "Harare, Zimbabwe",
    sub: "National Headquarters",
    href: "https://maps.google.com/?q=Harare,Zimbabwe",
  },
  {
    icon: Mail,
    label: "Email",
    value: "zawima.org@gmail.com",
    sub: "We respond within 48 hours",
    href: "mailto:zawima.org@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+263 77 307 8066",
    sub: "Mon – Fri, 8am – 5pm CAT",
    href: "tel:+263773078066",
  },
];

const footerLinks = {
  Organisation: ["About ZAWIMA", "Vision & Mission", "Leadership", "Annual Reports"],
  Programmes: ["Ending GBV", "Safety & Health", "Sustainable Mining", "Capacity Building"],
  Membership: ["Join ZAWIMA", "Member Associations", "Benefits", "Resources"],
};

export default function ContactFooter() {
  return (
    <>
      <section id="contact" className="relative py-28 lg:py-36 bg-[#fafaf9] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <div className="section-divider mb-6" />
              <p className="text-xs font-semibold tracking-[0.2em] text-[#c8963c] uppercase mb-3">Get In Touch</p>
              <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
                Ready to <span className="gold-text">Join the Movement?</span>
              </h2>
              <p className="text-neutral-600 leading-relaxed mb-10 max-w-lg">
                Whether you represent a mining association, are an individual
                woman miner, or a partner organisation. Let&apos;s build this future together.
              </p>
              <div className="space-y-5">
                {contactInfo.map((info) => (
                  <a key={info.label} href={info.href} className="flex items-center gap-5 group">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-neutral-100 flex items-center justify-center flex-shrink-0 group-hover:border-[#c8963c]/30 transition-all duration-300">
                      <info.icon size={18} className="text-[#c8963c]" />
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400 uppercase tracking-wider mb-0.5">{info.label}</p>
                      <p className="text-neutral-900 font-semibold group-hover:text-[#c8963c] transition-colors duration-200">
                        {info.value} <ExternalLink size={12} className="inline ml-1.5 opacity-50" />
                      </p>
                      <p className="text-xs text-neutral-500">{info.sub}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-xl shadow-black/5 border border-neutral-100">
              <h3 className="text-xl font-bold text-neutral-900 mb-6">Send us a message</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">Full Name</label>
                    <input type="text" placeholder="Your full name" required className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900 text-sm focus:outline-none focus:border-[#c8963c]/60 focus:bg-white transition-all duration-200" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">Email Address</label>
                    <input type="email" placeholder="your@email.com" required className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900 text-sm focus:outline-none focus:border-[#c8963c]/60 focus:bg-white transition-all duration-200" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-500 uppercase tracking-wider mb-2">Message</label>
                  <textarea rows={5} placeholder="Tell us about yourself..." required className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-neutral-900 text-sm focus:outline-none focus:border-[#c8963c]/60 focus:bg-white transition-all duration-200 resize-none" />
                </div>
                <button type="submit" className="group w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-[#c8963c] to-[#a0762c] text-white font-bold text-sm hover:shadow-lg hover:shadow-[#c8963c]/30 hover:scale-[1.02] transition-all duration-300">
                  Send Message
                  <Send size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer is typically kept dark even in light themes for contrast, but let's make it a lighter slate or keep it dark as it's common */}
      <footer className="bg-neutral-900 text-white pt-16 pb-8 border-t-[4px] border-[#c8963c]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#c8963c] to-[#a0762c] flex items-center justify-center">
                  <Gem size={16} className="text-[#0d0d0d]" strokeWidth={2.2} />
                </div>
                <span className="text-sm font-bold tracking-widest text-white uppercase">ZAWIMA</span>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed mb-5 max-w-[220px]">
                Empowering women and girls across Zimbabwe&apos;s mining sector since 2016.
              </p>
            </div>
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-xs font-bold tracking-[0.15em] text-[#c8963c] uppercase mb-5">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-sm text-neutral-300 hover:text-white transition-colors duration-200">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-neutral-500">© {new Date().getFullYear()} ZAWIMA. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="text-xs text-neutral-500 hover:text-white">Privacy Policy</Link>
              <Link href="#" className="text-xs text-neutral-500 hover:text-white">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
