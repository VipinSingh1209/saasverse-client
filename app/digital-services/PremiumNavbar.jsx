"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import emailjs from "@emailjs/browser";
import CaseStudyForm from "./CaseStudyForm";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about-us" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact Us", href: "#footer" },
];

export default function PremiumNavbar() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Portfolio
  const [portfolioModal, setPortfolioModal] = useState(false);
  const [portfolioSubmitted, setPortfolioSubmitted] = useState(false);
  const [portfolioLoading, setPortfolioLoading] = useState(false);
  const [portfolioError, setPortfolioError] = useState("");

  // Case Study
  const [caseStudyModal, setCaseStudyModal] = useState(false);

  const lastScrollY = useRef(0);

  /* =========================================================
     HIDE / SHOW NAVBAR ON SCROLL
  ========================================================= */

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

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =========================================================
     LOCK BODY SCROLL WHEN MODAL IS OPEN
  ========================================================= */

  useEffect(() => {
    if (portfolioModal || caseStudyModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [portfolioModal, caseStudyModal]);

  /* =========================================================
     PORTFOLIO
  ========================================================= */

  const openPortfolio = () => {
    setMenuOpen(false);
    setPortfolioError("");
    setPortfolioSubmitted(false);
    setPortfolioModal(true);
  };

  const closePortfolio = () => {
    setPortfolioModal(false);
    setPortfolioSubmitted(false);
    setPortfolioError("");
    setPortfolioLoading(false);
  };

  /* =========================================================
     CASE STUDY
  ========================================================= */

  const openCaseStudy = () => {
    setMenuOpen(false);
    setCaseStudyModal(true);
  };

  const closeCaseStudy = () => {
    setCaseStudyModal(false);
  };

  /* =========================================================
     PORTFOLIO FORM SUBMIT
  ========================================================= */

  const handlePortfolioSubmit = async (e) => {
    e.preventDefault();

    setPortfolioError("");

    const form = e.currentTarget;

    const name = form.elements.profile_name.value.trim();
    const email = form.elements.profile_email.value.trim();
    const company = form.elements.profile_company.value.trim();
    const phone = form.elements.profile_phone.value.trim();

    /* EMAIL VALIDATION */

    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    /* INDIAN PHONE VALIDATION */

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!name) {
      setPortfolioError("Please enter your full name.");
      return;
    }

    if (name.length < 2) {
      setPortfolioError("Please enter a valid full name.");
      return;
    }

    if (!emailRegex.test(email)) {
      setPortfolioError(
        "Please enter a valid business email address."
      );
      return;
    }

    if (!company) {
      setPortfolioError("Please enter your company name.");
      return;
    }

    if (!phoneRegex.test(phone)) {
      setPortfolioError(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    try {
      setPortfolioLoading(true);

      await emailjs.send(
        "service_7isxnke",
        "template_ukxkdd6",
        {
          name: name,
          email: email,
          phone: phone,
          company: company,
          subject: "Portfolio Request",
          message: `Portfolio requested by ${name} from ${company}.`,
        },
        "Nyne2oTRE0UX0KKSA"
      );

      /* GTM */

      if (
        typeof window !== "undefined" &&
        window.dataLayer
      ) {
        window.dataLayer.push({
          event: "generate_lead",
          form_name: "portfolio_form",
        });
      }

      setPortfolioSubmitted(true);
    } catch (error) {
      console.error("Portfolio EmailJS Error:", error);

      setPortfolioError(
        "Something went wrong while submitting. Please try again."
      );
    } finally {
      setPortfolioLoading(false);
    }
  };

  return (
    <>
      {/* =========================================================
          NAVBAR
      ========================================================= */}

      <header
        className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ${
          showNavbar
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
      >
        <div className="px-3 sm:px-4 md:px-8 py-3">
          <div className="relative overflow-hidden rounded-2xl md:rounded-full border border-[#003e95]/10 bg-white/75 backdrop-blur-2xl shadow-[0_15px_50px_rgba(0,0,0,0.08)]">

            {/* NAVBAR BACKGROUND GLOW */}

            <div className="absolute inset-0 bg-gradient-to-r from-[#003e95]/5 via-transparent to-[#003e95]/5 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between gap-4 px-4 sm:px-6 md:px-8 py-3">

              {/* =====================================================
                  LOGO
              ===================================================== */}

              <Link
                href="/"
                className="flex items-center"
                onClick={() => setMenuOpen(false)}
              >
                <div className="relative w-[100px] h-[50px] sm:w-[120px] sm:h-[65px] md:w-[140px] md:h-[80px] flex-shrink-0">

                  <Image
                    src="/images/lastlogo.png"
                    alt="Saasverse logo"
                    fill
                    sizes="(max-width: 768px) 100px, 140px"
                    className="object-contain"
                    style={{
                      mixBlendMode: "multiply",
                    }}
                    priority
                  />

                </div>
              </Link>

              {/* =====================================================
                  DESKTOP NAV
              ===================================================== */}

              <nav className="hidden lg:flex items-center gap-7 xl:gap-9">

                {navItems.map((item, i) => (
                  <Link
                    key={i}
                    href={item.href}
                    className="relative text-[15px] font-semibold text-zinc-700 hover:text-[#003e95] transition-all duration-300 group whitespace-nowrap"
                  >
                    {item.label}

                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#003e95] transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}

                {/* =================================================
                    CASE STUDY — NORMAL NAV ITEM
                ================================================= */}

                <button
                  type="button"
                  onClick={openCaseStudy}
                  className="relative text-[15px] font-semibold text-zinc-700 hover:text-[#003e95] transition-all duration-300 group whitespace-nowrap"
                >
                  Case Study

                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#003e95] transition-all duration-300 group-hover:w-full" />
                </button>

              </nav>

              {/* =====================================================
                  DESKTOP CTA BUTTONS
              ===================================================== */}

              <div className="hidden md:flex items-center gap-2 flex-shrink-0">

                {/* PORTFOLIO */}

                <button
                  type="button"
                  onClick={openPortfolio}
                  className="group flex items-center gap-2 border border-[#003e95] text-[#003e95] px-4 lg:px-5 py-2.5 rounded-full font-semibold hover:bg-[#003e95] hover:text-white transition-all duration-300 text-sm whitespace-nowrap"
                >
                  Portfolio

                
                </button>

                {/* LET'S TALK */}

                <a
                  href="#footer"
                  className="flex items-center gap-2 bg-[#003e95] text-white px-4 lg:px-6 py-2.5 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-[0_12px_35px_rgba(0,62,149,0.35)] text-sm whitespace-nowrap"
                >
                  Let&apos;s Talk

                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm">
                    →
                  </span>
                </a>

                {/* EXISTING CUSTOMER */}

                <a
                  href="https://crm.saasverse.ai/apps/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center border border-[#003e95] text-[#003e95] px-4 lg:px-6 py-2.5 rounded-full font-semibold hover:bg-[#003e95] hover:text-white transition-all duration-300 text-sm whitespace-nowrap"
                >
                  Existing Customer
                </a>

              </div>

              {/* =====================================================
                  MOBILE HAMBURGER
              ===================================================== */}

              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col gap-1.5"
                aria-label="Open menu"
                aria-expanded={menuOpen}
              >
                <span
                  className={`w-7 h-[2px] bg-[#003e95] rounded-full transition-all duration-300 ${
                    menuOpen
                      ? "rotate-45 translate-y-[8px]"
                      : ""
                  }`}
                />

                <span
                  className={`w-7 h-[2px] bg-[#003e95] rounded-full transition-all duration-300 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />

                <span
                  className={`w-7 h-[2px] bg-[#003e95] rounded-full transition-all duration-300 ${
                    menuOpen
                      ? "-rotate-45 -translate-y-[8px]"
                      : ""
                  }`}
                />
              </button>

            </div>

            {/* =====================================================
                MOBILE MENU
            ===================================================== */}

            <div
              className={`lg:hidden overflow-hidden transition-all duration-500 ${
                menuOpen
                  ? "max-h-[700px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-6 pb-6 flex flex-col gap-4 border-t border-[#003e95]/10">

                {/* NAV LINKS */}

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

                {/* CASE STUDY */}

                <button
                  type="button"
                  onClick={openCaseStudy}
                  className="text-left text-zinc-700 font-semibold hover:text-[#003e95] transition-all pt-2"
                >
                  Case Study
                </button>

                {/* PORTFOLIO */}

                <button
                  type="button"
                  onClick={openPortfolio}
                  className="mt-3 flex items-center justify-center gap-2 border border-[#003e95] text-[#003e95] px-5 py-3 rounded-full font-semibold hover:bg-[#003e95] hover:text-white transition-all duration-300"
                >
                  Portfolio

                  <span>↓</span>
                </button>

                {/* LET'S TALK */}

                <a
                  href="#footer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-[#003e95] text-white px-5 py-3 rounded-full font-semibold shadow-[0_12px_35px_rgba(0,62,149,0.35)]"
                >
                  Let&apos;s Talk →
                </a>

                {/* EXISTING CUSTOMER */}

                <a
                  href="https://crm.saasverse.ai/apps/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center border border-[#003e95] text-[#003e95] px-4 py-2.5 rounded-full font-semibold hover:bg-[#003e95] hover:text-white transition-all duration-300 text-sm whitespace-nowrap"
                >
                  Existing Customer
                </a>

              </div>
            </div>

          </div>
        </div>
      </header>

      {/* =========================================================
          PORTFOLIO MODAL
      ========================================================= */}

      {portfolioModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 py-6"
          onClick={closePortfolio}
        >
          <div
            className="relative w-full max-w-[520px] max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE */}

            <button
              type="button"
              onClick={closePortfolio}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-black transition-all"
              aria-label="Close portfolio form"
            >
              ✕
            </button>

            {!portfolioSubmitted ? (
              <>
                {/* HEADER */}

                <div className="pr-10">

                  <div className="inline-flex items-center rounded-full border border-[#003e95]/10 bg-[#003e95]/5 px-3 py-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#003e95]">
                      Portfolio
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl sm:text-3xl font-black text-[#1a1a2e]">
                    Explore Our Portfolio
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    Fill in your details and get access to our portfolio.
                  </p>

                </div>

                {/* FORM */}

                <form
                  className="mt-7 space-y-5"
                  onSubmit={handlePortfolioSubmit}
                  noValidate
                >

                  {/* NAME */}

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="profile_name"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1a1a2e] outline-none transition-all placeholder:text-gray-400 focus:border-[#003e95] focus:ring-4 focus:ring-[#003e95]/10"
                      required
                    />
                  </div>

                  {/* EMAIL */}

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                      Business Email
                    </label>

                    <input
                      type="email"
                      name="profile_email"
                      placeholder="Enter your business email"
                      autoComplete="email"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1a1a2e] outline-none transition-all placeholder:text-gray-400 focus:border-[#003e95] focus:ring-4 focus:ring-[#003e95]/10"
                      required
                    />
                  </div>

                  {/* COMPANY */}

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                      Company Name
                    </label>

                    <input
                      type="text"
                      name="profile_company"
                      placeholder="Enter your company name"
                      autoComplete="organization"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1a1a2e] outline-none transition-all placeholder:text-gray-400 focus:border-[#003e95] focus:ring-4 focus:ring-[#003e95]/10"
                      required
                    />
                  </div>

                  {/* PHONE */}

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="profile_phone"
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      inputMode="numeric"
                      autoComplete="tel"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1a1a2e] outline-none transition-all placeholder:text-gray-400 focus:border-[#003e95] focus:ring-4 focus:ring-[#003e95]/10"
                      onInput={(e) => {
                        e.currentTarget.value = e.currentTarget.value
                          .replace(/\D/g, "")
                          .slice(0, 10);
                      }}
                      required
                    />
                  </div>

                  {/* ERROR */}

                  {portfolioError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                      {portfolioError}
                    </div>
                  )}

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    disabled={portfolioLoading}
                    className="group w-full rounded-xl bg-[#003e95] py-4 text-sm font-bold text-white shadow-[0_15px_35px_rgba(0,62,149,0.25)] transition-all duration-300 hover:bg-[#002d70] hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {portfolioLoading ? (
                      <span className="flex items-center justify-center gap-2">

                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                        Submitting...

                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">

                        Get Portfolio

                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>

                      </span>
                    )}
                  </button>

                  <p className="text-center text-[11px] leading-relaxed text-gray-400">
                    Your information is confidential and will only be
                    used to process your request.
                  </p>

                </form>
              </>
            ) : (
              /* =====================================================
                 SUCCESS
              ===================================================== */

              <div className="py-8 text-center">

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-green-200 bg-green-50">
                  <svg
                    className="h-8 w-8 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <h2 className="mt-5 text-2xl font-black text-[#1a1a2e]">
                  Thank You!
                </h2>

                <p className="mt-2 text-gray-500">
                  Your details have been submitted successfully.
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  You can now access our portfolio.
                </p>

                {/* PDF BUTTONS */}

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                  {/* PREVIEW */}

                  <a
                    href="/documents/company-profile.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex-1 rounded-xl border border-[#003e95] px-5 py-3.5 text-sm font-bold text-[#003e95] transition-all duration-300 hover:bg-[#003e95] hover:text-white"
                  >
                    <span className="flex items-center justify-center gap-2">

                      Preview Portfolio

                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>

                    </span>
                  </a>

                  {/* DOWNLOAD */}

                  <a
                    href="/documents/company-profile.pdf"
                    download="Saasverse-Portfolio.pdf"
                    className="group flex-1 rounded-xl bg-[#003e95] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition-all duration-300 hover:bg-[#002d70]"
                  >
                    <span className="flex items-center justify-center gap-2">

                      Download Portfolio

                      <span className="transition-transform group-hover:translate-y-0.5">
                        ↓
                      </span>

                    </span>
                  </a>

                </div>

                {/* CLOSE */}

                <button
                  type="button"
                  onClick={closePortfolio}
                  className="mt-6 text-sm text-gray-400 transition hover:text-[#003e95]"
                >
                  Close
                </button>

              </div>
            )}

          </div>
        </div>
      )}

      {/* =========================================================
          CASE STUDY MODAL
      ========================================================= */}

      {caseStudyModal && (
        <CaseStudyForm onClose={closeCaseStudy} />
      )}
    </>
  );
}