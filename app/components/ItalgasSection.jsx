"use client";
import React, { useEffect, useState, useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GlobeParticles = ({
  isPlaying = true,
  isHovered = false,
  scrollProgress,
}) => {
  const pointsRef = useRef();

  const [positions] = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 180;
    canvas.height = 90;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, 180, 90);
    ctx.fillStyle = "#ffffff";

    ctx.beginPath();
    ctx.moveTo(15, 15);
    ctx.lineTo(55, 12);
    ctx.lineTo(50, 35);
    ctx.lineTo(38, 40);
    ctx.lineTo(25, 30);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(38, 40);
    ctx.lineTo(55, 45);
    ctx.lineTo(48, 75);
    ctx.lineTo(40, 85);
    ctx.lineTo(35, 60);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(48, 8, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(70, 15);
    ctx.lineTo(165, 15);
    ctx.lineTo(160, 45);
    ctx.lineTo(125, 45);
    ctx.lineTo(110, 35);
    ctx.lineTo(85, 38);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(78, 38);
    ctx.lineTo(105, 38);
    ctx.lineTo(110, 52);
    ctx.lineTo(95, 75);
    ctx.lineTo(85, 70);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(145, 68, 9, 0, Math.PI * 2);
    ctx.fill();

    const imgData = ctx.getImageData(0, 0, 180, 90);
    const data = imgData.data;
    const tempPos = [];
    const r = 3;

    for (let y = 0; y < 90; y++) {
      for (let x = 0; x < 180; x++) {
        const index = (y * 180 + x) * 4;
        if (data[index] > 128) {
          const lat = (y / 90) * Math.PI - Math.PI / 2;
          const lon = (x / 180) * Math.PI * 2 - Math.PI;
          tempPos.push(
            -r * Math.cos(lat) * Math.sin(lon) + (Math.random() - 0.5) * 0.06,
            -r * Math.sin(lat) + (Math.random() - 0.5) * 0.06,
            r * Math.cos(lat) * Math.cos(lon) + (Math.random() - 0.5) * 0.06,
          );
        }
      }
    }

    for (let k = 0; k < 800; k++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const dist = r + (Math.random() - 0.5) * 0.3;
      tempPos.push(
        dist * Math.sin(phi) * Math.cos(theta),
        dist * Math.sin(phi) * Math.sin(theta),
        dist * Math.cos(phi),
      );
    }

    return [new Float32Array(tempPos)];
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const scrollVal = scrollProgress ? scrollProgress.current : 0.5;
      if (isPlaying) {
        pointsRef.current.rotation.y =
          state.clock.getElapsedTime() * 0.08 + scrollVal * Math.PI * 1.5;
        pointsRef.current.rotation.x =
          Math.sin(state.clock.getElapsedTime() * 0.3) * 0.03 +
          (scrollVal - 0.5) * 0.4;
      } else {
        pointsRef.current.rotation.y = scrollVal * Math.PI * 1.5;
        pointsRef.current.rotation.x = (scrollVal - 0.5) * 0.4;
      }
      const floatY = isHovered
        ? Math.sin(state.clock.getElapsedTime() * 0.8) * 0.35
        : 0;
      const parallaxY = (scrollVal - 0.5) * -1.8;
      pointsRef.current.position.y = THREE.MathUtils.lerp(
        pointsRef.current.position.y,
        floatY + parallaxY,
        0.08,
      );
    }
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
    <group rotation={[0.3, -0.5, 0]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          map={particleTexture}
          color="#0284c7"
          transparent
          opacity={1.0}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>
    </group>
  );
};

const SVG3DBird = ({ pathClass, delay = 0, duration = 12 }) => (
  <div
    className={`absolute pointer-events-none z-10 ${pathClass}`}
    style={{
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
    }}
  >
    <div
      className="absolute w-[40px] h-[40px] flex items-center justify-center"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className="absolute left-[50%] top-[50%] w-[16px] h-[10px] bg-white border border-sky-100 rounded-sm"
        style={{
          transformOrigin: "left center",
          animation: "flapLeft 0.8s ease-in-out infinite",
          clipPath: "polygon(0 0, 100% 50%, 0 100%)",
        }}
      />
      <div
        className="absolute right-[50%] top-[50%] w-[16px] h-[10px] bg-white border border-sky-100 rounded-sm"
        style={{
          transformOrigin: "right center",
          animation: "flapRight 0.8s ease-in-out infinite",
          clipPath: "polygon(0 0, 100% 50%, 0 100%)",
        }}
      />
    </div>
  </div>
);

const ItalgasSection = () => {
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const scrollProgress = useRef(0.5);
  const sectionRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        scrollProgress.current = self.progress;
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[95vh] bg-transparent text-black overflow-hidden flex items-center select-none"
    >
      <style>{`
        .bird-path-1 { animation: flyPath1 linear infinite; }
        .bird-path-2 { animation: flyPath2 linear infinite; }
        .bird-path-3 { animation: flyPath3 linear infinite; }
        .bird-path-4 { animation: flyPath4 linear infinite; }

        @keyframes flyPath1 {
          0%   { transform: translate(-5vw,  65vh) scale(0.3);  }
          50%  { transform: translate(45vw,  25vh) scale(0.65); }
          100% { transform: translate(105vw, -5vh) scale(1);    }
        }
        @keyframes flyPath2 {
          0%   { transform: translate(-5vw,  25vh) scale(0.2);  }
          50%  { transform: translate(40vw,  40vh) scale(0.55); }
          100% { transform: translate(105vw, 15vh) scale(0.9);  }
        }
        @keyframes flyPath3 {
          0%   { transform: translate(-5vw,  45vh) scale(0.25); }
          50%  { transform: translate(50vw,  20vh) scale(0.6);  }
          100% { transform: translate(105vw,-10vh) scale(0.95); }
        }
        @keyframes flyPath4 {
          0%   { transform: translate(-5vw,  75vh) scale(0.35); }
          50%  { transform: translate(48vw,  35vh) scale(0.7);  }
          100% { transform: translate(105vw,-15vh) scale(1.05); }
        }
        @keyframes flapLeft {
          0%,100% { transform: rotateY(-40deg) rotateZ(5deg);  }
          50%     { transform: rotateY(50deg)  rotateZ(-5deg); }
        }
        @keyframes flapRight {
          0%,100% { transform: scaleX(-1) rotateY(-40deg) rotateZ(5deg);  }
          50%     { transform: scaleX(-1) rotateY(50deg)  rotateZ(-5deg); }
        }
        @keyframes cloudDrift {
          0%,100% { transform: translate(0,0);       }
          50%     { transform: translate(30px,-15px); }
        }
        .animate-cloud { animation: cloudDrift 10s ease-in-out infinite; }

        /* Reduce bird count on mobile via media query */
        @media (max-width: 640px) {
          .bird-path-3, .bird-path-4 { display: none; }
        }
      `}</style>

      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-50 z-0">
        <div className="absolute top-[15%] left-[-5%] w-[250px] h-[180px] md:w-[400px] md:h-[250px] bg-white/70 rounded-full blur-[70px] animate-cloud" />
        <div
          className="absolute top-[45%] right-[-10%] w-[300px] h-[200px] md:w-[500px] md:h-[300px] bg-white/80 rounded-full blur-[90px] animate-cloud"
          style={{ animationDelay: "-3s" }}
        />
        <div
          className="absolute bottom-[-5%] left-[20%] w-[350px] h-[180px] md:w-[600px] md:h-[280px] bg-white/90 rounded-full blur-[80px] animate-cloud"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      {isPlaying && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 hidden sm:block">
          <SVG3DBird pathClass="bird-path-1" delay={0} duration={16} />
          <SVG3DBird pathClass="bird-path-2" delay={4} duration={20} />
          <SVG3DBird pathClass="bird-path-3" delay={8} duration={18} />
          <SVG3DBird pathClass="bird-path-4" delay={12} duration={22} />
        </div>
      )}

      <div className="container mx-auto px-5 sm:px-8 md:px-12 lg:px-20 relative z-10 w-full pt-16 pb-10 grid grid-cols-1 lg:grid-cols-[48%_52%] gap-8 lg:gap-12 items-center">
        <div className="flex flex-col space-y-6 text-left order-2 lg:order-1"></div>

        <div
          className="relative w-full h-[300px] sm:h-[380px] md:h-[480px] lg:h-[600px] flex items-center justify-center order-1 lg:order-2"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {mounted ? (
            <div className="w-full h-full">
              <Canvas
                camera={{ position: [0, 0, 8.5], fov: 45 }}
                style={{ width: "100%", height: "100%" }}
              >
                <Suspense fallback={null}>
                  <GlobeParticles
                    isPlaying={isPlaying}
                    isHovered={isHovered}
                    scrollProgress={scrollProgress}
                  />
                </Suspense>
              </Canvas>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-sky-300 border-t-sky-600 animate-spin" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ItalgasSection;
