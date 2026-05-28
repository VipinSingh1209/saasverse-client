"use client";

import { useEffect, useRef, useState } from "react";
import ItalgasSection from "../components/ItalgasSection";

const cards = [
  {
    id: 1,
    title: "Salesforce Sales Cloud",
    desc: "A powerful customer relationship management platform designed to optimize sales workflows, automate processes, and drive business growth through real-time intelligence.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Salesforce Service Cloud",
    desc: "Redefining customer service with intelligent automation, Salesforce Service Cloud empowers teams to resolve issues efficiently.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Salesforce Marketing Cloud",
    desc: "Enables targeted engagement, data-driven campaigns, and measurable impact across every channel.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Salesforce Revenue Cloud",
    desc: "Simplifies quoting, pricing, and billing processes to accelerate growth.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Salesforce Health Cloud",
    desc: "Unifies clinical and non-clinical data for personalized care experiences.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function HeroMountainSection() {
  const sectionRef = useRef(null);
  const horizontalRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const total = sectionRef.current.offsetHeight - window.innerHeight;

      const current = Math.min(Math.max(-rect.top / total, 0), 1);
      setProgress(current);

      if (horizontalRef.current && current > 0.25) {
        const adjusted = (current - 0.25) / 0.75;
        const maxTranslate =
          horizontalRef.current.scrollWidth - window.innerWidth;

        horizontalRef.current.style.transform = `translateX(-${
          adjusted * maxTranslate
        }px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[320vh] md:h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#111111]">
        <div className="absolute inset-0 bg-[#111111]" />

        <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
          <svg
            className="absolute -top-20 -left-20 w-[350px] md:w-[700px] h-[350px] md:h-[700px] opacity-20 md:opacity-30"
            viewBox="0 0 600 600"
            fill="none"
          >
            <path
              d="M120 40L470 80L560 260L500 500L250 560L60 420L40 180L120 40Z"
              stroke="#003e95"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div
          className="absolute bottom-0 left-0 w-full h-[97%]"
          style={{
            background:
              "linear-gradient(180deg, #ffffff 0%, #fbfaf7 45%, #f1eee8 100%)",
            clipPath:
              "polygon(0 0, 18% 0, 23% 20%, 30% 5%, 36% 7%, 42% 0, 46% 6%, 52% 0, 56% 10%, 60% 6%, 66% 7%, 73% 0, 79% 8%, 86% 6%, 89% 18%, 93% 0, 100% 0, 100% 100%, 0 100%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "url('https://grainy-gradients.vercel.app/noise.svg')",
          }}
        />

        <div className="relative h-screen overflow-hidden">
          <div className="absolute inset-0 z-0">
            <ItalgasSection />
          </div>

          <div className="absolute inset-0 bg-black/10 z-10" />

          <div
            className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4 md:px-6 transition-all duration-700"
            style={{
              opacity: progress < 0.22 ? 1 : 0.12,
              transform: `scale(${1 - progress * 0.08})`,
            }}
          >
            <h1 className="uppercase leading-[0.95]">
              <span className="block text-black text-3xl sm:text-5xl md:text-7xl font-black tracking-tight">
                SALESFORCE ECOSYSTEM
              </span>

              <span className="block text-[#003e95] text-3xl sm:text-5xl md:text-7xl font-black tracking-tight mt-2">
                EXPERTISE
              </span>
            </h1>

            <p className="mt-5 md:mt-8 max-w-xs sm:max-w-2xl md:max-w-4xl text-black text-sm sm:text-lg md:text-2xl uppercase leading-[1.4]">
              Delivering intelligent, scalable Salesforce solutions that
              streamline operations and elevate customer experiences.
            </p>
          </div>
        </div>

        <div
          className="absolute bottom-6 md:bottom-14 left-0 w-full overflow-hidden z-30"
          style={{
            opacity: progress > 0.22 ? 1 : 0,
            transition: "opacity 0.6s ease",
          }}
        >
          <div
            ref={horizontalRef}
            className="flex gap-5 md:gap-10 px-[8vw] md:px-[42vw]"
            style={{
              width: "max-content",
              transition: "transform 0.1s linear",
            }}
          >
            {cards.map((card) => (
              <div
                key={card.id}
                className="group relative w-[280px] sm:w-[340px] md:w-[430px] h-[520px] sm:h-[480px] md:h-[540px] rounded-[24px] md:rounded-[32px] overflow-hidden"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,20,20,0.96), rgba(8,8,8,1))",
                  border: "1px solid rgba(255,255,255,0.06)",
                  boxShadow:
                    "0 25px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.04)",
                }}
              >
                <div
                  className="absolute -top-20 -right-16 w-[180px] md:w-[260px] h-[180px] md:h-[260px] rounded-full blur-[70px] opacity-30"
                  style={{ background: "#003e95" }}
                />

                <div className="absolute top-5 right-5 z-20">
                  <span className="text-white/20 text-4xl md:text-6xl font-black">
                    0{card.id}
                  </span>
                </div>

                <div className="relative h-[30%] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                </div>

                <div className="relative z-10 px-5 md:px-9 py-6 md:py-8 flex flex-col h-[70%]">
                  <div className="flex items-center gap-2 md:gap-3 mb-4">
                    <div className="w-8 md:w-10 h-[1px] bg-[#003e95]" />
                    <span className="text-[#003e95] text-[9px] md:text-[11px] uppercase tracking-[0.25em]">
                      Salesforce Platform
                    </span>
                  </div>

                  <h3 className="text-white text-2xl sm:text-3xl md:text-[42px] font-black uppercase leading-[1] tracking-tight">
                    {card.title}
                  </h3>

                  <p className="mt-4 md:mt-6 text-white/60 text-sm md:text-[17px] leading-[1.6]">
                    {card.desc}
                  </p>
                </div>

                <div
                  className="absolute inset-0 rounded-[24px] md:rounded-[32px] opacity-0 group-hover:opacity-100 transition-all duration-700"
                  style={{
                    border: "1px solid rgba(0,62,149,0.4)",
                    boxShadow: "0 0 40px rgba(0,62,149,0.18)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
