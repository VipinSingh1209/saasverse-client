"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about-us" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact Us", href: "#footer" },
];

export default function PremiumNavbar() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ${
        showNavbar
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0"
      }`}
    >
      <div className="px-3 sm:px-4 md:px-8 py-3">
        <div className="relative overflow-hidden rounded-2xl md:rounded-full border border-[#003e95]/10 bg-white/75 backdrop-blur-2xl shadow-[0_15px_50px_rgba(0,0,0,0.08)]">
          <div className="absolute inset-0 bg-gradient-to-r from-[#003e95]/5 via-transparent to-[#003e95]/5 pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between gap-4 px-4 sm:px-6 md:px-8 py-3">
            
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="relative w-[100px] h-[50px] sm:w-[120px] sm:h-[65px] md:w-[140px] md:h-[80px] flex-shrink-0">
                <Image
                  src="/images/lastlogo.png"
                  alt="Saasverse logo"
                  fill
                  sizes="(max-width: 768px) 100px, 140px"
                  className="object-contain"
                  style={{ mixBlendMode: "multiply" }}
                  priority
                />
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
              {navItems.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="relative text-[15px] font-semibold text-zinc-700 hover:text-[#003e95] transition-all duration-300 group"
                >
                  {item.label}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#003e95] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center gap-3 flex-shrink-0">
              <a
                href="#footer"
                className="flex items-center gap-2 bg-[#003e95] text-white px-4 lg:px-6 py-2.5 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-[0_12px_35px_rgba(0,62,149,0.35)] text-sm"
              >
                Let&apos;s Talk
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm">
                  →
                </span>
              </a>

                   <a
  href="https://crm.saasverse.ai/apps/login"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center justify-center border border-[#003e95] text-[#003e95] px-4 lg:px-6 py-2.5 rounded-full font-semibold hover:bg-[#003e95] hover:text-white transition-all duration-300 text-sm whitespace-nowrap"
>
  Existing Customer
</a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col gap-1.5"
              aria-label="Open menu"
            >
              <span
                className={`w-7 h-[2px] bg-[#003e95] rounded-full transition-all ${
                  menuOpen ? "rotate-45 translate-y-[8px]" : ""
                }`}
              />
              <span
                className={`w-7 h-[2px] bg-[#003e95] rounded-full transition-all ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-7 h-[2px] bg-[#003e95] rounded-full transition-all ${
                  menuOpen ? "-rotate-45 -translate-y-[8px]" : ""
                }`}
              />
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-500 ${
              menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-6 pb-6 flex flex-col gap-4 border-t border-[#003e95]/10">
              {navItems.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-zinc-700 font-semibold hover:text-[#003e95] transition-all pt-4"
                >
                  {item.label}
                </Link>
              ))}

              <a
                href="#footer"
                className="mt-3 flex items-center justify-center gap-2 bg-[#003e95] text-white px-5 py-3 rounded-full font-semibold shadow-[0_12px_35px_rgba(0,62,149,0.35)]"
              >
                Let&apos;s Talk →
              </a>

              <a
  href="https://crm.saasverse.ai/apps/login"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center justify-center border border-[#003e95] text-[#003e95] px-4 lg:px-6 py-2.5 rounded-full font-semibold hover:bg-[#003e95] hover:text-white transition-all duration-300 text-sm whitespace-nowrap"
>
  Existing Customer
</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}