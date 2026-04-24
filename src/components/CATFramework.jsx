"use client";

import { catData } from "@/lib/data";
import { useInView } from "@/lib/useInView";

export default function CATFramework() {
  const [headingRef, headingInView] = useInView();

  return (
    <section id="cat" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-primary/3 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-72 h-72 bg-indigo-50/50 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          ref={headingRef}
          className={`text-center max-w-2xl mx-auto mb-16 ${
            headingInView ? "animate-slide-up" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary mb-4">
            {catData.heading}{" "}
            <span className="gradient-text">{catData.highlight}</span>{" "}
            {catData.suffix}
          </h2>
          <p className="text-lg text-text-secondary">{catData.description}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-0 md:gap-0 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-1/2 left-[16.67%] right-[16.67%] h-1 bg-gradient-to-r from-primary via-primary-dark to-accent rounded-full -translate-y-1/2 z-0" />

          {catData.pillars.map((pillar, i) => {
            const [ref, inView] = useInView();
            return (
              <div
                key={i}
                ref={ref}
                className={`relative z-10 flex flex-col items-center ${
                  inView ? "animate-scale-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {/* Letter circle */}
                <div
                  className="w-24 h-24 lg:w-28 lg:h-28 rounded-full flex items-center justify-center shadow-xl mb-6 group cursor-default transition-all duration-500 hover:scale-110 hover:shadow-2xl"
                  style={{
                    background: `linear-gradient(135deg, ${pillar.color}, ${pillar.color}dd)`,
                    boxShadow: `0 8px 32px ${pillar.color}40`,
                  }}
                >
                  <span className="text-4xl lg:text-5xl font-black text-white">
                    {pillar.letter}
                  </span>
                </div>

                {/* Content card */}
                <div className="bg-white rounded-2xl p-6 text-center max-w-xs border border-border/50 shadow-sm hover:shadow-lg transition-all duration-300">
                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                {/* Arrow (between cards on mobile) */}
                {i < catData.pillars.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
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
