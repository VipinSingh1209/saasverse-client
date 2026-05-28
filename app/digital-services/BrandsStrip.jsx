"use client";

import Image from "next/image";

const brands = [
  { name: "Capgemini", logo: "/images/CapgeminiLogo.png" },
  { name: "Cognizant", logo: "/images/CognizantLogo.png" },
  { name: "Fujitsu", logo: "/images/FujitsuLogo.png" },
  { name: "Genpact", logo: "/images/genpactlogo.png" },
  { name: "HCL", logo: "/images/HCLLogo.png" },
  { name: "IBM", logo: "/images/ibmlogo.png" },
  { name: "iLearning", logo: "/images/Ilearninglogo.png" },
  { name: "Tata", logo: "/images/TataLogo.png" },
  { name: "Wiley Edge", logo: "/images/WileyEdgelogo.png" },
  { name: "Databricks", logo: "/images/Databricks.webp" },
  { name: "Doordash", logo: "/images/Doordash.webp" },
  { name: "Elkay", logo: "/images/Elkay.webp" },
  { name: "Five9", logo: "/images/Five9.webp" },
  { name: "IngersolRand", logo: "/images/IngersolRand.webp" },
  { name: "Lafarge", logo: "/images/Lafarge.webp" },
  { name: "Lkpackaging", logo: "/images/Lkpackaging.webp" },
  { name: "Marlab", logo: "/images/Marlab.webp" },
  { name: "origin", logo: "/images/origin.webp" },
  { name: "SpringEducationGroup", logo: "/images/SpringEducationGroup.webp" },
  { name: "SYSCO", logo: "/images/SYSCO.webp" },
  { name: "Telstra", logo: "/images/Telstra.webp" },
  { name: "XPO", logo: "/images/XPO.webp" },
];

export default function BrandsStrip() {
  return (
    <section className="relative overflow-hidden bg-black py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_45%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent)]" />

      <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.08)_0%,transparent_70%)]" />
      <div className="absolute right-1/4 bottom-10 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.08)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-20 text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.5em] text-white">
            TRUSTED PARTNERS
          </p>

          <h2 className="bg-gradient-to-b text-white font-medium bg-clip-text text-5xl font-light text-transparent md:text-7xl">
            Brands We’ve Built For
          </h2>

          <p className="mx-auto mt-6  max-w-2xl text-white">
            Collaborating with world-class enterprises to craft premium digital
            experiences.
          </p>

          <div className="mx-auto mt-8 h-px w-32 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.08)_0%,transparent_70%)]" />
        </div>

        <div className="relative overflow-hidden py-10">
          <div className="absolute left-0 top-0 z-20 h-full w-32 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.08)_0%,transparent_70%)]" />
          <div className="absolute right-0 top-0 z-20 h-full w-32 bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.08)_0%,transparent_70%)]" />

          <div className="flex w-max animate-marquee items-center gap-20">
            {[...brands, ...brands].map((brand, i) => (
              <div
                key={i}
                className="group relative flex items-center justify-center transition-all duration-700 hover:scale-110"
              >
                <div className="absolute inset-0 rounded-full  blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                <div className="relative h-26 w-44 opacity-100 transition-all duration-700 group-hover:opacity-100">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    className="object-contain grayscale transition-all duration-700 group-hover:grayscale-0"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 28s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
