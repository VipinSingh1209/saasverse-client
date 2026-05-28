'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Logo from '../components/Logo';
import DigitalPresenceSection from './DigitalPresenceSection';
import HeroMountainSection from './HeroMountainSection';
import Footer from '../components/Footer';
import PremiumFAQSection from './../components/PremiumFAQSection';
import Section6 from '../components/Journey/Section6';
import PremiumNavbar from './PremiumNavbar';

const DigitalServicesPage = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [runes, setRunes] = useState('D?PL<^[#?-N*_W=__*>^');
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?@#$^&*()_+-=<>[]';
    const interval = setInterval(() => {
      let result = '';
      for (let i = 0; i < 22; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
      }
      setRunes(result);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <>
      <PremiumNavbar />

      <main
        className="relative min-h-screen bg-[#050505] text-[#fbbf24] font-sans scroll-smooth select-none"
        style={{ overflowX: 'clip' }}
      >
        <section
          id="ascension-section"
          className="relative min-h-screen w-full bg-[#E5DCD3] text-zinc-950 overflow-hidden flex flex-col justify-center py-24 px-8 md:px-16 lg:px-24"
          style={{
            backgroundImage: "url('/images/mountain-bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-white/20 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/65 via-white/30 to-transparent z-10 pointer-events-none" />

          <div
            className="absolute top-0 left-0 w-full h-[180px] bg-[#050505] z-10 pointer-events-none"
            style={{
              clipPath:
                'polygon(0 0, 100% 0, 100% 68%, 85% 76%, 76% 28%, 68% 85%, 60% 42%, 53% 70%, 47% 35%, 41% 55%, 34% 45%, 24% 88%, 15% 20%, 0 52%)',
            }}
          />

          <div className="absolute top-0 left-0 w-full z-20 px-8 py-8 flex items-center justify-between pointer-events-none">
            <Link
              href="/"
              className="group flex items-center justify-center pointer-events-auto opacity-75 hover:opacity-100 transition-opacity"
            >
              <Logo
                className="w-10 h-10 transition-transform duration-500 group-hover:scale-105"
                gradient={true}
              />
            </Link>

            <div className="flex space-x-1.5 cursor-pointer hover:opacity-80 transition-opacity pointer-events-auto opacity-75">
              <div className="w-[3px] h-6 bg-gradient-to-b from-amber-600 to-amber-900 transform rotate-[25deg] rounded-full" />
              <div className="w-[3px] h-6 bg-gradient-to-b from-amber-700 to-amber-950 transform rotate-[25deg] rounded-full" />
              <div className="w-[3px] h-6 bg-gradient-to-b from-amber-800 to-amber-950 transform rotate-[25deg] rounded-full" />
            </div>
          </div>

          <div className="container mx-auto grid lg:grid-cols-[45%_55%] gap-12 items-center relative z-20 w-full pt-16">
            <div className="flex flex-col space-y-10 text-left mt-16 lg:mt-0 max-w-xl">
              <h2 className="text-4xl sm:text-xl md:text-7xl lg:text-[3.5rem] font-[700] tracking-tighter leading-[0.92] text-zinc-950 uppercase font-sans">
                TO THE <br />
                HEIGHT <br />
                <span className="text-[#003e95] bg-clip-text bg-gradient-to-r from-amber-700 to-amber-950">
                  OF YOUR <br />
                  AMBITIONS
                </span>
              </h2>

              <div className="space-y-6 max-w-md text-zinc-700 text-[13px] md:text-[14px] font-[350] tracking-wide leading-relaxed">
                <p>
                  At PIXILA, every project is an ascent. We design custom
                  technical pathways, secure each phase, and always aim higher.
                </p>
                <p>
                  Through bespoke web solutions, we empower businesses to stand
                  out, expand their audience, and strengthen their market
                  position.
                </p>
              </div>
            </div>

            <div className="relative w-full h-[450px] md:h-[550px] lg:h-[650px] flex items-center justify-center overflow-visible">
              <svg
                viewBox="0 0 500 700"
                className="w-full h-full object-contain overflow-visible select-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 330 700 L 500 700 L 500 0 L 440 0 L 400 130 L 370 230 L 415 360 L 350 480 L 390 590 Z"
                  fill="url(#cliffGrad)"
                />

                <polygon
                  points="440,0 400,130 500,80"
                  fill="#2d1502"
                  opacity="0.3"
                />
                <polygon
                  points="400,130 370,230 500,180"
                  fill="#451a03"
                  opacity="0.25"
                />
                <polygon
                  points="370,230 415,360 500,280"
                  fill="#78350f"
                  opacity="0.2"
                />
                <polygon
                  points="415,360 350,480 500,420"
                  fill="#92400e"
                  opacity="0.15"
                />
                <polygon
                  points="350,480 390,590 500,530"
                  fill="#b45309"
                  opacity="0.1"
                />

                <g className="climber-group transform translate-x-[45px] translate-y-[35px]">
                  <path
                    d="M 320 350 Q 290 410 360 460"
                    stroke="#fbbf24"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                    opacity="0.5"
                  />

                  <polygon
                    points="265,340 295,335 305,375 275,385"
                    fill="#78350f"
                    stroke="#92400e"
                    strokeWidth="0.5"
                  />
                  <polygon
                    points="265,340 275,385 255,370"
                    fill="#92400e"
                    stroke="#b45309"
                    strokeWidth="0.5"
                  />

                  <polygon
                    points="295,335 325,345 320,380 305,375"
                    fill="#d97706"
                    stroke="#fbbf24"
                    strokeWidth="0.5"
                  />

                  <polygon
                    points="315,310 330,315 332,328 318,328"
                    fill="#fbbf24"
                    stroke="#fef08a"
                    strokeWidth="0.5"
                  />

                  <polygon
                    points="325,345 355,305 363,310 330,350"
                    fill="#fbbf24"
                    stroke="#fef08a"
                    strokeWidth="0.5"
                  />

                  <polygon
                    points="295,335 312,325 320,332"
                    fill="#d97706"
                    stroke="#fbbf24"
                    strokeWidth="0.5"
                  />

                  <polygon
                    points="305,375 325,410 338,405 320,380"
                    fill="#92400e"
                    stroke="#b45309"
                    strokeWidth="0.5"
                  />
                  <polygon
                    points="338,405 346,425 336,428"
                    fill="#78350f"
                    stroke="#b45309"
                    strokeWidth="0.5"
                  />

                  <polygon
                    points="275,385 285,425 272,435"
                    fill="#78350f"
                    stroke="#b45309"
                    strokeWidth="0.5"
                  />

                  <g
                    className="cursor-pointer pointer-events-auto"
                    transform="translate(315, 360)"
                    onMouseEnter={() => setShowTooltip(true)}
                    onMouseLeave={() => setShowTooltip(false)}
                  >
                    <circle
                      r="15"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="1"
                      className="animate-ping opacity-60"
                    />
                    <circle
                      r="8"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="1.5"
                      className="animate-pulse"
                    />

                    <path
                      d="M 0,-4.5 L 4.5,0 L 0,4.5 L -4.5,0 Z"
                      fill="#fbbf24"
                      className="hover:scale-125 transition-transform duration-200"
                    />
                  </g>
                </g>

                <defs>
                  <linearGradient id="cliffGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#451a03" />
                    <stop offset="60%" stopColor="#27272a" />
                    <stop offset="100%" stopColor="#0c0a09" />
                  </linearGradient>
                </defs>
              </svg>

              <div
                className={`absolute top-[48%] right-[10%] md:right-[15%] lg:right-[22%] bg-zinc-950/95 text-white border border-amber-500/25 p-4 rounded-xl backdrop-blur-md shadow-2xl z-30 max-w-xs transition-all duration-300 font-sans text-left ${
                  showTooltip
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
                }`}
              >
                <div className="text-[9px] font-mono tracking-[0.25em] text-amber-500 uppercase mb-1">
                  Interactive Node
                </div>
                <h4 className="text-sm font-bold uppercase text-amber-200 mb-1">
                  Ascension Technique
                </h4>
                <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                  At PIXILA, we engineer robust frameworks, scale technical
                  requirements, and secure your workflows to reach peak
                  performance.
                </p>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-col items-center space-y-4 font-mono text-[9px] tracking-[0.45em] text-zinc-500 uppercase select-none pointer-events-none z-20">
            <svg
              className="w-2.5 h-2.5 text-zinc-500 animate-pulse"
              viewBox="0 0 10 10"
              fill="currentColor"
            >
              <path d="M 5,0 L 10,5 L 5,10 L 0,5 Z" />
            </svg>
            <span
              style={{ writingMode: 'vertical-rl' }}
              className="rotate-180 py-6 border-y border-zinc-400/20 my-2"
            >
              ALTITUDE 2842
            </span>
            <svg
              className="w-2.5 h-2.5 text-zinc-500 animate-pulse"
              viewBox="0 0 10 10"
              fill="currentColor"
            >
              <path d="M 5,0 L 10,5 L 5,10 L 0,5 Z" />
            </svg>
          </div>
        </section>

        <DigitalPresenceSection />
        <Section6 />
        <HeroMountainSection />

        <PremiumFAQSection />
        <Footer />

        <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.015] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </main>
    </>
  );
};

export default DigitalServicesPage;
