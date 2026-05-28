"use client";
import React, { useEffect, useState, useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WaveParticles = ({ light = true, scrollProgress }) => {
  const pointsRef = useRef();
  const count = 95 * 95;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    let i = 0;
    for (let x = 0; x < 95; x++) {
      for (let z = 0; z < 95; z++) {
        pos[i] = (x - 47.5) * 0.26;
        pos[i + 1] = 0;
        pos[i + 2] = (z - 47.5) * 0.26;
        i += 3;
      }
    }
    return pos;
  }, []);

  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX / window.innerWidth - 0.5;
      mouse.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (!pointsRef.current) return;
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    const posArray = positionsAttr.array;

    const scrollVal = scrollProgress ? scrollProgress.current : 0.5;

    let i = 0;
    for (let x = 0; x < 95; x++) {
      for (let z = 0; z < 95; z++) {
        const xCoord = (x - 47.5) * 0.26;
        const zCoord = (z - 47.5) * 0.26;

        const wave1 =
          Math.sin(xCoord * 0.22 + time * 0.35) *
          Math.cos(zCoord * 0.22 + time * 0.35) *
          1.6;
        const wave2 = Math.sin((xCoord - zCoord) * 0.12 - time * 0.5) * 1.1;
        const wave3 = Math.cos(xCoord * 0.06 + time * 0.18) * 1.5;

        let yVal = wave1 + wave2 + wave3;

        const dist = Math.sqrt(xCoord * xCoord + zCoord * zCoord);
        const taper = Math.max(0, 1 - dist / 15);

        posArray[i + 1] = yVal * taper * 1.6;

        i += 3;
      }
    }
    positionsAttr.needsUpdate = true;

    const targetRotX =
      -Math.PI / 4.5 + mouse.current.y * 0.12 + (scrollVal - 0.5) * 0.22;
    const targetRotY =
      -Math.PI / 6 + mouse.current.x * 0.12 + (scrollVal - 0.5) * 0.15;

    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      targetRotX,
      0.06,
    );
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      targetRotY,
      0.06,
    );
  });

  const particleTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, 32, 32);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(16, 16, 11, 0, Math.PI * 2);
    ctx.fill();

    return new THREE.CanvasTexture(canvas);
  }, []);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        map={particleTexture}
        color={light ? "#18181b" : "#ffffff"}
        transparent
        opacity={light ? 0.95 : 0.9}
        sizeAttenuation
        depthWrite={false}
        blending={light ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
};

const PartnersSection = ({ light = true }) => {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const scrollProgress = useRef(0.5);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);

    const ctx = gsap.context(() => {
      gsap.from(".partners-fade-in", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });
    }, containerRef);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className={`relative w-full min-h-[85vh] py-20 md:py-28 overflow-hidden flex items-center transition-colors duration-300 border-t select-none ${
        light
          ? "bg-[#FBFAF7] text-black border-zinc-200/60"
          : "bg-[#09090b] text-white border-zinc-900/50"
      }`}
    >
      <div
        className={`absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.05)_1px,transparent_1px)] bg-[size:45px_45px] pointer-events-none -z-10 ${
          light
            ? "[mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
            : "[mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)]"
        }`}
      />

      <div
        className="absolute inset-0 pointer-events-none -z-10 transition-opacity duration-300 opacity-60"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, ${
            light ? "rgba(99,102,241,0.04)" : "rgba(99,102,241,0.1)"
          }, transparent 80%)`,
        }}
      />

      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className={`absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] blur-[150px] rounded-full ${
            light ? "bg-indigo-500/[0.015]" : "bg-indigo-500/[0.02]"
          }`}
        />
        <div
          className={`absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-[150px] rounded-full ${
            light ? "bg-blue-500/[0.015]" : "bg-blue-500/[0.02]"
          }`}
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-16 grid lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center relative z-10 w-full">
        <div className="flex flex-col space-y-6 max-w-xl text-left">
          <span
            className={`partners-fade-in font-mono text-xs font-semibold tracking-[0.25em] uppercase ${
              light ? "text-zinc-500" : "text-zinc-500"
            }`}
          >
            Partners
          </span>
          <h2
            className={`partners-fade-in text-3xl md:text-5xl lg:text-[2.8rem] font-bold tracking-tight leading-[1.15] uppercase font-sans ${
              light ? "text-black" : "text-white"
            }`}
          >
            Partner at the edge <br className="hidden md:inline" /> of what's
            possible
          </h2>

          <div
            className={`partners-fade-in w-full border-t my-2 ${
              light ? "border-zinc-300/80" : "border-zinc-800/80"
            }`}
          />

          <p
            className={`partners-fade-in font-mono text-[11px] md:text-[12px] tracking-[0.08em] leading-relaxed uppercase max-w-[90%] ${
              light ? "text-zinc-600" : "text-zinc-400"
            }`}
          >
            Join forces with the ventures that are creating new markets. Partner
            early, transform fast, own the edge.
          </p>

          <div className="partners-fade-in pt-4">
            <button
              className={`partner-btn group relative px-8 py-4 text-[10px] font-mono tracking-[0.18em] uppercase transition-all duration-300 hover:scale-[1.03] cursor-pointer active:scale-98 overflow-hidden ${
                light
                  ? "text-zinc-800 hover:text-black"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              <span
                className={`absolute inset-0 transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100 -z-10 ${
                  light ? "bg-black/5" : "bg-white/5"
                }`}
              />
              <span
                className={`absolute top-0 left-0 w-2.5 h-2.5 border-t border-l transition-all duration-300 group-hover:w-full group-hover:h-full ${
                  light ? "border-zinc-400" : "border-zinc-500"
                }`}
              />
              <span
                className={`absolute top-0 right-0 w-2.5 h-2.5 border-t border-r transition-all duration-300 group-hover:w-full group-hover:h-full ${
                  light ? "border-zinc-400" : "border-zinc-500"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l transition-all duration-300 group-hover:w-full group-hover:h-full ${
                  light ? "border-zinc-400" : "border-zinc-500"
                }`}
              />
              <span
                className={`absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r transition-all duration-300 group-hover:w-full group-hover:h-full ${
                  light ? "border-zinc-400" : "border-zinc-500"
                }`}
              />
              Partner with us
            </button>
          </div>
        </div>

        <div className="relative w-full h-[350px] md:h-[450px] lg:h-[550px] flex items-center justify-center">
          <div
            className={`absolute top-[8%] left-[8%] z-20 backdrop-blur-md border rounded-xl px-3.5 py-2 shadow-lg flex items-center space-x-2 pointer-events-none transition-all duration-500 hover:-translate-y-1 ${
              light
                ? "bg-white/70 border-black/5"
                : "bg-zinc-950/70 border-white/5"
            }`}
          ></div>

          {mounted ? (
            <div className="w-full h-full">
              <Canvas camera={{ position: [0, 5, 12], fov: 45 }}>
                <Suspense fallback={null}>
                  <WaveParticles
                    light={light}
                    scrollProgress={scrollProgress}
                  />
                </Suspense>
              </Canvas>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-zinc-200 border-t-zinc-400 animate-spin" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
