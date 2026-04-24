"use client";

import { heroData } from "@/lib/data";
import { useInView } from "@/lib/useInView";

export default function Hero({ onEnquireClick }) {
  const [ref, isInView] = useInView();

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center pt-[72px] overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/50" />
      
      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl" />
      
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div
            className={`space-y-8 ${
              isInView ? "animate-slide-in-left" : "opacity-0"
            }`}
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/5 rounded-full border border-primary/10">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse-soft" />
                <span className="text-sm font-medium text-primary">
                  Enterprise Learning Solutions
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-text-primary">
                {heroData.heading.line1}{" "}
                <span className="gradient-text">{heroData.heading.highlight1}</span>
                <br />
                {heroData.heading.line2}{" "}
                <span className="gradient-text">{heroData.heading.highlight2}</span>
              </h1>

              <p className="text-lg sm:text-xl text-text-secondary max-w-lg leading-relaxed">
                {heroData.subheading}
              </p>
            </div>

            {/* Feature checklist */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              {heroData.features.map((feature, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2.5 ${
                    isInView ? "animate-slide-up" : "opacity-0"
                  }`}
                  style={{ animationDelay: `${0.3 + i * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-success/10 rounded-full flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-text-primary">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onEnquireClick}
                className="group px-8 py-4 bg-primary text-white text-base font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                {heroData.cta}
                <svg
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <a
                href="#edge"
                className="px-8 py-4 border-2 border-border text-text-primary text-base font-semibold rounded-xl hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div
            className={`relative hidden lg:block ${
              isInView ? "animate-slide-in-right" : "opacity-0"
            }`}
          >
            <div className="relative">
              {/* Main visual card */}
              <div className="relative bg-gradient-to-br from-primary via-primary-dark to-accent rounded-3xl p-1 shadow-2xl shadow-primary/20">
                <div className="bg-white rounded-[22px] p-8 space-y-6">
                  {/* Decorative header */}
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    <div className="flex-1 h-7 bg-surface rounded-lg" />
                  </div>
                  
                  {/* Mock dashboard */}
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="flex-1 h-24 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-primary">98%</p>
                          <p className="text-xs text-text-secondary">Completion Rate</p>
                        </div>
                      </div>
                      <div className="flex-1 h-24 bg-gradient-to-br from-indigo-100/80 to-indigo-50 rounded-xl flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-indigo-600">4.9★</p>
                          <p className="text-xs text-text-secondary">Avg Rating</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress bars */}
                    <div className="space-y-3">
                      {["Data Science", "AI & Machine Learning", "Leadership"].map(
                        (label, i) => (
                          <div key={i} className="space-y-1.5">
                            <div className="flex justify-between text-xs">
                              <span className="font-medium text-text-primary">{label}</span>
                              <span className="text-text-secondary">{[92, 87, 95][i]}%</span>
                            </div>
                            <div className="h-2 bg-surface rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                                style={{
                                  width: isInView ? `${[92, 87, 95][i]}%` : "0%",
                                  transitionDelay: `${0.8 + i * 0.2}s`,
                                }}
                              />
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl border border-border animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-primary">+45%</p>
                    <p className="text-xs text-text-secondary">Skill Growth</p>
                  </div>
                </div>
              </div>

              {/* Floating users badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-border animate-float" style={{ animationDelay: "3s" }}>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {["bg-primary", "bg-indigo-500", "bg-violet-500"].map((c, i) => (
                      <div key={i} className={`w-8 h-8 ${c} rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                        {["A", "B", "C"][i]}
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text-primary">10K+</p>
                    <p className="text-xs text-text-secondary">Learners</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
