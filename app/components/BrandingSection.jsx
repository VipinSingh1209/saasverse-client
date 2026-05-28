"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const cardData = [
  {
    id: "01",
    color: "from-[#5B4CFF] to-[#9A6CFF]",
    title: "Brand identities with depth.",
    desc: "Immersive systems crafted for brands that demand authority.",
  },
  {
    id: "02",
    color: "from-[#FF5C33] to-[#FF9966]",
    title: "Digital products that move.",
    desc: "Fluid interfaces engineered for delight and conversion.",
  },
  {
    id: "03",
    color: "from-[#00A6FF] to-[#00E0FF]",
    title: "Growth systems built to scale.",
    desc: "Precision campaigns powered by data and bold creative.",
  },
  {
    id: "04",
    color: "from-[#00D084] to-[#00F5A0]",
    title: "Global experiences that resonate.",
    desc: "Design ecosystems that expand your reach worldwide.",
  },
];

export default function BrandingSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.set(card, {
          transformPerspective: 2000,
          transformStyle: "preserve-3d",
        });

        gsap.fromTo(
          card,
          {
            rotateX: -35,
            y: 250,
            z: -400,
            opacity: 0,
          },
          {
            rotateX: 0,
            y: 0,
            z: 0,
            opacity: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "top center",
              scrub: 1.5,
            },
          },
        );

        if (index < cardsRef.current.length - 1) {
          gsap.to(card, {
            scale: 0.82,
            rotateX: 25,
            z: -300,
            y: -80,
            opacity: 0.35,
            filter: "blur(6px)",
            ease: "none",
            scrollTrigger: {
              trigger: cardsRef.current[index + 1],
              start: "top 75%",
              end: "top 20%",
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#060606] py-32 overflow-hidden"
      style={{ perspective: "2200px" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-24 text-center">
          <p className="text-zinc-500 uppercase tracking-[0.35em] text-xs mb-4">
            3D Experience
          </p>
          <h2 className="text-white text-6xl md:text-8xl font-black tracking-tight">
            Scroll Into
            <span className="block text-zinc-400">Depth</span>
          </h2>
        </div>

        <div className="relative">
          {cardData.map((card, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className={`sticky top-[8vh] h-[78vh] rounded-[42px] mb-8 bg-gradient-to-br ${card.color} shadow-[0_50px_120px_rgba(0,0,0,0.55)]`}
            >
              <div className="relative h-full rounded-[42px] bg-black/25 backdrop-blur-xl border border-white/10 p-14 flex flex-col justify-between overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/20 blur-[120px] rounded-full" />
                  <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-black/40 blur-[120px] rounded-full" />
                </div>

                <div className="flex justify-between relative z-10">
                  <span className="text-white/50 text-sm tracking-[0.25em]">
                    ({card.id})
                  </span>

                  <button className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:scale-110 transition-all">
                    <ArrowRight className="text-white" />
                  </button>
                </div>

                <div className="relative z-10 max-w-4xl">
                  <h3 className="text-white text-5xl md:text-7xl font-black leading-[0.95] mb-8">
                    {card.title}
                  </h3>

                  <p className="text-white/75 text-xl max-w-2xl leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-6 relative z-10">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className="h-36 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-xl hover:-translate-y-3 hover:rotate-2 transition-all duration-500 shadow-xl"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
