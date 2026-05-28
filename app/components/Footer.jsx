"use client";

import { Linkedin, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#e1e0df] border-t border-[#003e95]/10"
    >
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] rounded-full bg-[#003e95]/10 blur-[140px]" />

      <div className="absolute bottom-[-250px] right-[-150px] w-[600px] h-[600px] rounded-full bg-[#003e95]/10 blur-[160px]" />

      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, #003e95 1px, transparent 1px),
              linear-gradient(to bottom, #003e95 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-12">
        <div className="grid lg:grid-cols-[55%_45%] gap-20">
          <div>
            <p className="uppercase tracking-[0.45em] text-[#003e95] text-sm font-semibold">
              Let’s Build
            </p>

            <h2 className="mt-6 text-5xl md:text-7xl leading-[0.9] font-black uppercase text-black">
              Something <br />
              Exceptional
            </h2>

            <p className="mt-8 text-zinc-600 text-lg leading-relaxed max-w-xl">
              We create premium digital experiences blending strategy, immersive
              design, and powerful development.
            </p>

            <button className="group mt-12 flex items-center gap-4 bg-[#003e95] text-white px-8 py-5 rounded-full text-sm uppercase tracking-[0.3em] font-semibold shadow-[0_15px_40px_rgba(0,62,149,0.25)] hover:scale-[1.03] transition-all duration-500">
              Start Project
              <span className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div>
              <h3 className="text-black font-black uppercase text-xl mb-8">
                Navigation
              </h3>

              <div className="space-y-5">
                {[
                  { name: "Home", href: "/" },
                  { name: "About", href: "#about-us" },
                ].map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block text-zinc-600 hover:text-[#003e95] transition-colors duration-300 text-lg"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-black font-black uppercase text-xl mb-8">
                Contact
              </h3>

              <div className="space-y-5 text-zinc-600 text-lg">
                <p>info@saasverse.in</p>
                <p>+91 9001622254</p>
                <p>Jaipur, India</p>
              </div>

              <div className="flex gap-4 mt-10">
                {[Linkedin].map((Icon, index) => (
                  <a
                    key={index}
                    href="https://www.linkedin.com/company/saasverse-pvt-ltd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-full border border-[#003e95]/15 bg-white hover:bg-[#003e95] hover:text-white text-[#003e95] flex items-center justify-center transition-all duration-500 shadow-lg"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-28 pt-10 border-t border-[#003e95]/10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10">
          <div>
            <h1 className="text-[8vw] leading-none font-black uppercase text-[#003e95]/35 select-none">
              SAASVERSE
            </h1>
          </div>

          <div className="text-zinc-500 text-sm uppercase tracking-[0.3em]">
            © 2026 Saasverse pvt. ltd. — All Rights Reserved
          </div>
        </div>
      </div>
    </footer>
  );
}
