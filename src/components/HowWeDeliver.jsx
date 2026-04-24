"use client";

import { howWeDeliverData } from "@/lib/data";
import { useInView } from "@/lib/useInView";

export default function HowWeDeliver() {
  const [headingRef, headingInView] = useInView();

  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28 bg-gradient-to-b from-surface to-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headingRef}
          className={`text-center max-w-2xl mx-auto mb-16 ${
            headingInView ? "animate-slide-up" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary mb-4">
            {howWeDeliverData.heading}{" "}
            <span className="gradient-text">{howWeDeliverData.highlight}</span>
          </h2>
          <p className="text-lg text-text-secondary">{howWeDeliverData.subheading}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-20 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 z-0" />

          {howWeDeliverData.steps.map((step, i) => {
            const [ref, inView] = useInView();
            return (
              <div
                key={i}
                ref={ref}
                className={`relative z-10 ${
                  inView ? "animate-slide-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {/* Step number */}
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center shadow-lg shadow-primary/25 rotate-3 hover:rotate-0 transition-transform duration-300">
                    <span className="text-2xl font-black text-white">
                      {step.step}
                    </span>
                  </div>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl p-6 text-center border border-border/50 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group">
                  <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow between steps on mobile */}
                {i < howWeDeliverData.steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-6">
                    <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
