"use client";

import { useEffect, useRef, useState } from "react";

const portfolioItems = [
  {
    id: 1,
    title: "CORIAN",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "AIRGUARD",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "TYPEV",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "DESIGN",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function DigitalPresenceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollDirection, setScrollDirection] = useState("down");
  const itemRefs = useRef([]);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      setScrollDirection(window.scrollY > lastScrollY ? "down" : "up");
      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.dataset.index));
          }
        });
      },
      {
        threshold: 0.5,
      },
    );

    itemRefs.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative flex flex-col lg:flex-row items-start bg-[#1f1e1e] text-white"
      style={{ minHeight: `${portfolioItems.length * 70}vh` }}
    >
      <div className="w-full lg:w-1/2">
        {portfolioItems.map((item, index) => (
          <div
            key={item.id}
            data-index={index}
            ref={(el) => (itemRefs.current[index] = el)}
            className="relative overflow-hidden p-4 sm:p-6 lg:p-10 perspective-[1200px] h-[55vh] md:h-[65vh] lg:h-[70vh]"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-all duration-700 rounded-[20px]"
              style={{
                transform:
                  activeIndex === index
                    ? "perspective(1400px) rotateX(0deg) scale(1.05)"
                    : scrollDirection === "down"
                      ? "perspective(1400px) rotateX(14deg) scale(0.9) translateY(80px)"
                      : "perspective(1400px) rotateX(-14deg) scale(0.9) translateY(-80px)",

                transformOrigin:
                  scrollDirection === "down" ? "center top" : "center bottom",

                filter:
                  activeIndex === index ? "brightness(1)" : "brightness(0.55)",
              }}
            />

            <div className="absolute inset-0 bg-[#1f1e1e]/45 rounded-[20px]" />

            <div
              className="w-[85%] sm:w-[70%] lg:w-[55%] absolute bottom-4 sm:bottom-6 lg:bottom-10 left-4 sm:left-6 lg:left-10 z-10 px-4 sm:px-6 lg:px-8 py-3 lg:py-5"
              style={{
                background: "#1f1e1e",
                clipPath: "polygon(0 0, 82% 0, 100% 100%, 0% 100%)",
                color: "#003e95",
              }}
            >
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold uppercase">
                {item.title}
              </h2>

              <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.3em] text-zinc-300">
                Premium Experience
              </p>
            </div>
          </div>
        ))}
      </div>

      <div
        className="w-full lg:w-1/2 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#1f1e1e]"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <div className="absolute inset-0 opacity-[0.15]">
          <svg viewBox="0 0 600 600" className="w-full h-full" fill="none">
            <path
              d="M400 40L560 220L470 500L220 540L80 340L180 120L400 40Z"
              stroke="#003e95"
              strokeWidth="1"
            />
            <path d="M400 40L220 540" stroke="#003e95" strokeWidth="0.5" />
            <path d="M560 220L80 340" stroke="#003e95" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="relative z-10 h-full flex items-center px-6 sm:px-8 lg:px-16 py-16 lg:py-0">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[0.9] uppercase">
              your <br />
              presence <br />
              digital <br />
              <span className="text-[#003e95]">at the top</span>
            </h2>

            <p className="mt-6 lg:mt-10 text-sm sm:text-base text-zinc-300 max-w-md leading-relaxed">
              Depuis plus de 20 ans, nous façonnons le relief numérique à
              travers des expériences immersives, des interfaces premium et des
              plateformes interactives haut de gamme.
            </p>

            <div className="flex gap-2 mt-8 lg:mt-10">
              {portfolioItems.map((_, i) => (
                <div
                  key={i}
                  className="h-[2px] transition-all duration-500"
                  style={{
                    width: activeIndex === i ? "40px" : "12px",
                    background:
                      activeIndex === i ? "#003e95" : "rgba(255,255,255,0.4)",
                  }}
                />
              ))}
            </div>

            <div className="mt-6 text-[10px] tracking-[0.35em] text-zinc-400">
              <span className="text-[#003e95] font-bold">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(portfolioItems.length).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
