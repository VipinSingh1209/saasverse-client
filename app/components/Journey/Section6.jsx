"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Section6 = () => {
  const sectionRef = useRef(null);
  const wordsRef = useRef(null);
  const letterboxTopRef = useRef(null);
  const letterboxBottomRef = useRef(null);

  const words = [
    "Innovation",
    "Trust",
    "Performance",
    "Scalability",
    "Security",
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: isMobile ? "+=300%" : "+=400%",
          pin: true,
          scrub: 1,
        },
      });

      tl.to([letterboxTopRef.current, letterboxBottomRef.current], {
        height: isMobile ? "8vh" : "12vh",
        duration: 0.5,
        ease: "power2.inOut",
      });

      const wordElements = wordsRef.current?.querySelectorAll(".strength-word");

      wordElements.forEach((el) => {
        tl.fromTo(
          el,
          {
            opacity: 0,
            scale: isMobile ? 0.85 : 0.7,
            filter: "blur(20px)",
            y: isMobile ? 30 : 50,
          },
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 1.5,
            ease: "expo.out",
          },
        ).to(
          el,
          {
            opacity: 0,
            scale: isMobile ? 1.1 : 1.3,
            filter: "blur(20px)",
            y: isMobile ? -30 : -50,
            duration: 1.5,
            ease: "expo.in",
          },
          "+=0.8",
        );
      });

      tl.to([letterboxTopRef.current, letterboxBottomRef.current], {
        height: "0vh",
        duration: 0.5,
        ease: "power2.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full bg-black flex items-center justify-center overflow-hidden"
    >
      <div
        ref={letterboxTopRef}
        className="fixed top-0 left-0 w-full h-0 z-50 border-b "
      />
      <div
        ref={letterboxBottomRef}
        className="fixed bottom-0 left-0 w-full h-0  z-50 border-t border-white/5"
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.08)_0%,transparent_70%)]" />

      <div
        ref={wordsRef}
        className="relative z-10 text-center w-full px-4 sm:px-8"
      >
        {words.map((word, i) => (
          <h3
            key={i}
            className="
                            strength-word
                            absolute
                            top-1/2
                            left-1/2
                            -translate-x-1/2
                            -translate-y-1/2
                            font-black
                            uppercase
                            opacity-0
                            pointer-events-none
                            text-[clamp(2rem,11vw,8rem)]
                            tracking-[0.08em]
                            sm:tracking-[0.15em]
                            whitespace-nowrap
                        "
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-300 to-zinc-700">
              {word}
            </span>
          </h3>
        ))}
      </div>

      <p
        className="
                absolute
                bottom-10
                sm:bottom-20
                text-[8px]
                sm:text-[10px]
                font-bold
                uppercase
                tracking-[0.4em]
                sm:tracking-[1em]
                text-white
                animate-pulse
                z-20
                text-center
                px-4
            "
      >
        Core Principles
      </p>
    </section>
  );
};

export default Section6;
