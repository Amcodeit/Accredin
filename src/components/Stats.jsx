"use client";

import { statsData } from "@/lib/data";
import { useInView } from "@/lib/useInView";
import { useCountUp } from "@/lib/useCountUp";

function StatItem({ number, suffix, label, delay }) {
  const [ref, isInView] = useInView();
  const count = useCountUp(number, 2500, isInView);

  const formatNumber = (n) => {
    if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + "K";
    return n.toString();
  };

  return (
    <div
      ref={ref}
      className={`text-center group ${
        isInView ? "animate-scale-in" : "opacity-0"
      }`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="relative inline-block">
        <p className="text-5xl sm:text-6xl lg:text-7xl font-extrabold gradient-text leading-none">
          {formatNumber(count)}
          <span className="text-primary">{suffix}</span>
        </p>
        <div className="absolute -inset-4 bg-primary/5 rounded-2xl -z-10 scale-0 group-hover:scale-100 transition-transform duration-300" />
      </div>
      <p className="mt-4 text-sm sm:text-base text-text-secondary max-w-[240px] mx-auto leading-relaxed">
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  const [headingRef, headingInView] = useInView();

  return (
    <section id="stats" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <h2
          ref={headingRef}
          className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold text-center text-text-primary mb-16 ${
            headingInView ? "animate-slide-up" : "opacity-0"
          }`}
        >
          {statsData.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {statsData.items.map((item, i) => (
            <StatItem key={i} {...item} delay={0.1 + i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}
