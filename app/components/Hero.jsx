"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Starfield from "./Starfield";
import Globe from "./Globe";
import { ArrowRight, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Hero = ({ light = false }) => {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const globeContainerRef = useRef(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out", duration: 1.2 },
      });

      const words = headingRef.current.querySelectorAll(".word");

      tl.from(words, {
        y: 50,
        opacity: 0,
        rotateX: -35,
        stagger: 0.07,
        duration: 1.5,
      })
        .from(subtitleRef.current, { y: 20, opacity: 0 }, "-=1")
        .from(ctaRef.current, { y: 20, opacity: 0 }, "-=0.8")
        .from(
          globeContainerRef.current,
          { scale: 0.85, opacity: 0, duration: 2 },
          "-=1.4",
        );

      gsap.to(globeContainerRef.current, {
        y: -18,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const headingText = "Transforming Salesforce Into Global Impact";
  const wordsArray = headingText.split(" ");

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-black"
    >
      <div
        className="absolute inset-0 pointer-events-none -z-20 opacity-[0.06]"
        style={{
          backgroundImage: `
                        repeating-linear-gradient(45deg,rgba(255,255,255,0.08) 0px,rgba(255,255,255,0.08) 1px,transparent 1px,transparent 58px),
                        repeating-linear-gradient(-45deg,rgba(255,255,255,0.08) 0px,rgba(255,255,255,0.08) 1px,transparent 1px,transparent 58px)
                    `,
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 40%, black 40%, transparent 95%)",
        }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30 -z-20" />

      <div
        className="absolute inset-0 pointer-events-none -z-10 hidden md:block"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59,130,246,0.12), transparent 80%)`,
        }}
      />

      <Starfield />

      <div className="absolute top-0 right-0 w-[300px] h-[300px] md:w-[700px] md:h-[700px] bg-blue-700/10 blur-[120px] md:blur-[180px] rounded-full -z-20" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] md:w-[500px] md:h-[500px] bg-indigo-700/10 blur-[100px] md:blur-[160px] rounded-full -z-20" />

      <div className="container mx-auto px-5 sm:px-8 lg:px-14 relative z-10 py-24 md:py-0 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="space-y-6 md:space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">
            <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4 text-blue-400" />
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-zinc-300 font-medium">
              Enterprise Innovation
            </span>
          </div>

          <h1
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white"
          >
            {wordsArray.map((word, i) => (
              <span
                key={i}
                className="inline-block overflow-hidden mr-[0.18em]"
              >
                <span
                  className={`word inline-block ${
                    word === "Global" || word === "Impact"
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-[#001f4d] via-[#003e95] to-[#0ea5e9]"
                      : ""
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p
            ref={subtitleRef}
            className="text-base md:text-lg text-zinc-400 max-w-xl leading-relaxed mx-auto lg:mx-0 "
          >
            We architect elite Salesforce ecosystems engineered for scale,
            precision, and measurable commercial impact.
          </p>
        </div>

        <div
          ref={globeContainerRef}
          className="relative h-[280px] sm:h-[380px] md:h-[480px] lg:h-[650px] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-blue-500/5 blur-[140px] rounded-full" />
          <Globe />
        </div>
      </div>
    </section>
  );
};

export default Hero;
