"use client";

import { whoShouldJoinData } from "@/lib/data";
import { useInView } from "@/lib/useInView";

export default function WhoShouldJoin() {
  const [ref, isInView] = useInView();

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`relative bg-gradient-to-br from-primary via-primary-dark to-accent rounded-3xl p-1 shadow-2xl shadow-primary/20 ${
            isInView ? "animate-scale-in" : "opacity-0"
          }`}
        >
          <div className="bg-gradient-to-br from-primary via-primary-dark to-accent rounded-[22px] p-8 sm:p-10 lg:p-14">
            {/* Section header */}
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-2">
                {whoShouldJoinData.heading}{" "}
                <span className="text-blue-200">{whoShouldJoinData.highlight}</span>
              </h2>
              <p className="text-xl text-blue-100 font-medium">
                {whoShouldJoinData.subheading}
              </p>
            </div>

            {/* Audience Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whoShouldJoinData.audiences.map((audience, i) => (
                <div
                  key={i}
                  className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 group ${
                    isInView ? "animate-slide-up" : "opacity-0"
                  }`}
                  style={{ animationDelay: `${0.3 + i * 0.1}s` }}
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {audience.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {audience.title}
                  </h3>
                  <p className="text-sm text-blue-100/80 leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
