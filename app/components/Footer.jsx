"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Linkedin,
  ArrowUpRight,
  X,
  Sparkles,
} from "lucide-react";

import ContactForm from "./ContactForm";

const partnerLogos = [
  {
    src: "/images/footer/c6.webp",
    alt: "Salesforce Crest Partner",
  },
  {
    src: "/images/footer/c1.webp",
    alt: "Certification Partner 1",
  },
  {
    src: "/images/footer/c5.webp",
    alt: "Certification Partner 2",
  },
  {
    src: "/images/footer/c4.webp",
    alt: "Certification Partner 3",
  },
  {
    src: "/images/footer/c3.webp",
    alt: "Certification Partner 4",
  },
  {
    src: "/images/footer/c2.webp",
    alt: "Certification Partner 5",
  },
  {
    src: "/images/footer/2.webp",
    alt: "Certification Partner 6",
  },
  {
    src: "/images/footer/4.webp",
    alt: "Certification Partner 7",
  },
  {
    src: "/images/footer/c8.webp",
    alt: "Certification Partner 8",
  },
];

const values = [
  {
    label: "Innovation",
  },
  {
    label: "Excellence",
  },
  {
    label: "Integrity",
  },
  {
    label: "Partnership",
  },
];

export default function Footer() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <footer
        id="footer"
        className="relative overflow-hidden bg-[#e1e0df] border-t border-[#003e95]/10"
      >
        {/* =====================================================
            BACKGROUND EFFECTS
        ====================================================== */}

        <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] rounded-full bg-[#003e95]/10 blur-[140px] pointer-events-none" />

        <div className="absolute bottom-[-250px] right-[-150px] w-[600px] h-[600px] rounded-full bg-[#003e95]/10 blur-[160px] pointer-events-none" />

        {/* Grid Background */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(to right, #003e95 1px, transparent 1px),
                linear-gradient(to bottom, #003e95 1px, transparent 1px)
              `,
              backgroundSize: "70px 70px",
            }}
          />
        </div>

        {/* =====================================================
            MAIN CONTAINER
        ====================================================== */}

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-12">

          {/* =====================================================
              MAIN FOOTER CONTENT
          ====================================================== */}

          <div className="grid lg:grid-cols-[55%_45%] gap-20">

            {/* ================= LEFT ================= */}

            <div>
              <p className="uppercase tracking-[0.45em] text-[#003e95] text-sm font-semibold">
                Let’s Build
              </p>

              <h2 className="mt-6 text-5xl md:text-7xl leading-[0.9] font-black uppercase text-black">
                Something <br />
                Exceptional
              </h2>

              <p className="mt-8 text-zinc-600 text-lg leading-relaxed max-w-xl">
                We create premium digital experiences blending strategy,
                immersive design, and powerful development.
              </p>

              {/* Start Project */}
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="group mt-12 flex items-center gap-4 bg-[#003e95] text-white px-8 py-5 rounded-full text-sm uppercase tracking-[0.3em] font-semibold shadow-[0_15px_40px_rgba(0,62,149,0.25)] hover:scale-[1.03] transition-all duration-500"
              >
                Start Project

                <span className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </button>
            </div>

            {/* ================= RIGHT ================= */}

            <div className="grid grid-cols-2 gap-10">

              {/* Navigation */}
              <div>
                <h3 className="text-black font-black uppercase text-xl mb-8">
                  Navigation
                </h3>

                <div className="space-y-5">
                  {[
                    {
                      name: "Home",
                      href: "/",
                    },
                    {
                      name: "About",
                      href: "#about-us",
                    },
                  ].map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="group block text-zinc-600 hover:text-[#003e95] transition-colors duration-300 text-lg"
                    >
                      <span className="inline-flex items-center gap-2">
                        {item.name}

                        <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-black font-black uppercase text-xl mb-8">
                  Contact
                </h3>

                <div className="space-y-5 text-zinc-600 text-lg">
                  <p>
                    <a
                      href="mailto:info@saasverse.in"
                      className="hover:text-[#003e95] transition-colors"
                    >
                      info@saasverse.in
                    </a>
                  </p>

                  <p>
                    <a
                      href="tel:+919001622254"
                      className="hover:text-[#003e95] transition-colors"
                    >
                      +91 9001622254
                    </a>
                  </p>

                  <p>Jaipur, India</p>
                </div>

                {/* LinkedIn */}
                <div className="flex gap-4 mt-10">
                  <a
                    href="https://www.linkedin.com/company/saasverse-pvt-ltd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Saasverse LinkedIn"
                    className="group w-14 h-14 rounded-full border border-[#003e95]/15 bg-white hover:bg-[#003e95] hover:text-white text-[#003e95] flex items-center justify-center transition-all duration-500 shadow-lg hover:-translate-y-1"
                  >
                    <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              CERTIFIED PARTNERSHIPS
          ====================================================== */}

          {/* =====================================================
    CERTIFIED PARTNERSHIPS & RECOGNITIONS
===================================================== */}

<section className="relative mt-28">

  {/* Main Black Section */}
  <div className="relative overflow-hidden rounded-[2rem] bg-black border border-white/10 px-5 py-10 md:px-10 md:py-12 shadow-[0_25px_80px_rgba(0,0,0,0.20)]">

    {/* Background Glow */}
    <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[500px] h-[250px] rounded-full bg-[#003e95]/20 blur-[100px] pointer-events-none" />

    <div className="absolute bottom-[-150px] right-[-100px] w-[350px] h-[350px] rounded-full bg-[#003e95]/10 blur-[100px] pointer-events-none" />

    {/* Grid */}
    <div
      className="absolute inset-0 opacity-[0.04] pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(to right, #ffffff 1px, transparent 1px),
          linear-gradient(to bottom, #ffffff 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}
    />

    {/* =================================================
        HEADER
    ================================================== */}

    <div className="relative z-10 flex flex-col items-center text-center mb-12">

      <div className="flex items-center gap-3 mb-5">

        <span className="w-8 md:w-12 h-px bg-white/20" />

        {/* <Sparkles className="w-4 h-4 text-[#4d8cff]" /> */}

        <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.35em] text-[#4d8cff]">
          Trusted & Recognized
        </span>

        {/* <Sparkles className="w-4 h-4 text-[#4d8cff]" /> */}

        <span className="w-8 md:w-12 h-px bg-white/20" />

      </div>

      <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
        Certified Partnerships
        <span className="text-[#4d8cff]"> & </span>
        Recognitions
      </h3>

      <p className="mt-4 max-w-2xl text-sm md:text-base text-white/50 leading-relaxed">
        Our expertise is backed by industry certifications,
        strategic partnerships, and trusted global platforms.
      </p>

    </div>

    {/* =================================================
        LOGO AREA
    ================================================== */}

    <div className="relative z-10 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] backdrop-blur-xl px-5 py-8 md:px-8 md:py-10">

      {/* Glow */}
      <div className="absolute top-[-80px] left-1/2 -translate-x-1/2 w-[400px] h-[180px] bg-[#003e95]/20 blur-[90px] pointer-events-none" />

      {/* Moving Shine */}
      <div className="absolute top-0 left-[-100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-[-20deg] animate-[shine_6s_ease-in-out_infinite] pointer-events-none" />

      {/* Logos */}
      <div className="relative flex flex-wrap items-center justify-center md:justify-between gap-6 md:gap-7">

        {partnerLogos.map(({ src, alt }, index) => (
          <div
            key={src}
            className="group relative flex items-center justify-center"
            style={{
              animationDelay: `${index * 120}ms`,
            }}
          >

            {/* Hover Glow */}
            <div className="absolute inset-0 rounded-2xl bg-[#003e95]/30 blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100" />

            {/* Logo */}
            <div className="relative w-[78px] h-[72px] md:w-[88px] md:h-[78px] rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:bg-white/[0.08] group-hover:border-[#4d8cff]/40 group-hover:-translate-y-2 group-hover:scale-105 transition-all duration-500">

              <Image
                src={src}
                alt={alt}
                width={60}
                height={55}
                className="w-[55px] h-[50px] object-contain opacity-80 group-hover:opacity-100 transition-all duration-500"
              />

            </div>
          </div>
        ))}

        {/* =================================================
            CLUTCH
        ================================================== */}

        <a
          href="https://clutch.co/profile/saasverse"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative"
        >

          {/* Hover Glow */}
          <div className="absolute inset-0 bg-[#003e95]/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Clutch Card */}
          <div className="relative h-[78px] w-[190px] md:w-[210px] rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:bg-white/[0.08] group-hover:border-[#4d8cff]/40 group-hover:-translate-y-2 transition-all duration-500">

            <Image
              src="/images/footer/1.webp"
              alt="Clutch Profile"
              width={200}
              height={65}
              className="w-[180px] h-[60px] object-contain opacity-90 transition-all duration-500 group-hover:scale-105"
              style={{
                filter:
                  "brightness(0) saturate(100%) invert(60%) sepia(80%) saturate(1500%) hue-rotate(190deg) brightness(100%) contrast(100%)",
              }}
            />

          </div>
        </a>
      </div>

      {/* Bottom Label */}
      <div className="relative mt-8 pt-6 border-t border-white/10 text-center">
        <p className="text-[10px] uppercase tracking-[0.35em] text-white/30 font-semibold">
          Excellence • Trust • Innovation
        </p>
      </div>

    </div>

    {/* =================================================
        VALUES
    ================================================== */}

    <div className="relative z-10 mt-8 pt-8 border-t border-white/10">

      <div className="flex flex-col md:flex-row items-center justify-between gap-6">

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/60">
          Our Values
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">

          {values.map(({ label }) => (
            <div
              key={label}
              className="group flex items-center gap-2"
            >

              <span className="relative flex h-2 w-2">

                <span className="absolute inline-flex h-full w-full rounded-full bg-[#4d8cff] opacity-50 group-hover:animate-ping" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4d8cff]" />

              </span>

              <span className="text-xs uppercase tracking-wider text-white/50 group-hover:text-white transition-colors duration-300">
                {label}
              </span>

            </div>
          ))}

        </div>
      </div>

    </div>

  </div>

</section>

{/* =====================================================
    DIVIDER
===================================================== */}

<div className="mt-16 border-t border-[#003e95]/10" />

          {/* =====================================================
              BOTTOM BRAND
          ====================================================== */}

          <div className="mt-8 pt-10 border-t border-[#003e95]/10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">

            <div className="overflow-hidden">
              <h1 className="text-[8vw] leading-none font-black uppercase text-[#003e95]/35 select-none hover:text-[#003e95]/50 transition-colors duration-700">
                SAASVERSE
              </h1>
            </div>

            <div className="text-zinc-500 text-sm uppercase tracking-[0.3em]">
              © 2026 Saasverse pvt. ltd. — All Rights Reserved
            </div>
          </div>
        </div>
      </footer>

      {/* =======================================================
          CONTACT FORM MODAL
      ======================================================== */}

      {showForm && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 py-8"
          onClick={() => setShowForm(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close Button */}

            <button
              type="button"
              onClick={() => setShowForm(false)}
              aria-label="Close contact form"
              className="absolute right-5 top-5 z-20 w-10 h-10 rounded-full bg-[#003e95] text-white flex items-center justify-center hover:scale-110 hover:rotate-90 transition-all duration-300 shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Contact Form */}

            <ContactForm />
          </div>
        </div>
      )}

      {/* =======================================================
          CUSTOM ANIMATION
      ======================================================== */}

      <style jsx>{`
        @keyframes shine {
          0% {
            left: -100%;
          }

          45% {
            left: 130%;
          }

          100% {
            left: 130%;
          }
        }
      `}</style>
    </>
  );
}