"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqData = [
  {
    question: "What solutions does Saasverse offer?",
    answer:
      "Saasverse provides AI-powered Salesforce solutions including implementation, customization, workflow automation, cloud integration, and intelligent CRM optimization tailored to business growth.",
  },
  {
    question: "How does AI improve Salesforce efficiency?",
    answer:
      "AI enhances Salesforce by automating repetitive processes, generating smart insights, optimizing workflows, and enabling faster, data-driven business decisions.",
  },
  {
    question: "Which Salesforce platforms do we work with?",
    answer:
      "We specialize in Sales Cloud, Service Cloud, Marketing Cloud, Experience Cloud, AppExchange integrations, analytics, and custom Salesforce solutions.",
  },
  {
    question: "How can Saasverse accelerate business growth?",
    answer:
      "Saasverse accelerates business growth by providing AI-powered Salesforce solutions that streamline operations, enhance productivity, and enable data-driven decision-making.",
  },
  {
    question: "Why choose Saasverse?",
    answer:
      "Saasverse combines deep Salesforce expertise with next-generation AI innovation to deliver scalable, intelligent, and future-ready solutions built for measurable business impact.",
  },
];

export default function PremiumFAQSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#e1e0df]  py-32 px-6 md:px-12"
    >
      <div className="absolute top-0 left-[-200px] w-[500px] h-[500px] rounded-full bg-[#003e95]/10 blur-[120px]" />

      <div className="absolute bottom-[-250px] right-[-150px] w-[600px] h-[600px] rounded-full bg-[#003e95]/10 blur-[150px]" />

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

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-[35%_65%] gap-20">
        <div>
          <p className="uppercase tracking-[0.4em] text-[#003e95] text-sm font-semibold">
            FAQ
          </p>

          <h2 className="mt-6 text-5xl md:text-7xl leading-[0.9] font-black uppercase text-black">
            Questions <br />& Answers
          </h2>

          <p className="mt-8 text-zinc-600 text-lg leading-relaxed max-w-md">
            Everything you need to know about our premium digital experiences,
            creative process, and technical execution.
          </p>
        </div>

        <div className="space-y-6">
          {faqData.map((item, index) => {
            const isOpen = active === index;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[32px] border border-[#003e95]/10 bg-white/80 backdrop-blur-xl shadow-[0_10px_50px_rgba(0,0,0,0.06)] transition-all duration-500"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_top_left,rgba(0,62,149,0.08),transparent_45%)]" />

                <button
                  onClick={() => setActive(isOpen ? null : index)}
                  className="relative z-10 w-full flex items-center justify-between text-left px-8 py-8"
                >
                  <h3 className="text-xl md:text-2xl font-bold text-black uppercase leading-snug pr-10">
                    {item.question}
                  </h3>

                  <div className="min-w-[56px] min-h-[56px] rounded-full border border-[#003e95]/15 bg-[#003e95] flex items-center justify-center shadow-lg">
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-white" />
                    ) : (
                      <Plus className="w-5 h-5 text-white" />
                    )}
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-8 pb-8 text-zinc-600 text-lg leading-relaxed max-w-3xl">
                      {item.answer}
                    </div>
                  </div>
                </div>

                <div
                  className={`h-[2px] bg-[#003e95] transition-all duration-700 ${
                    isOpen ? "w-full" : "w-0"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
