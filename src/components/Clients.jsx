"use client";

import { clientsData } from "@/lib/data";
import { useInView } from "@/lib/useInView";

export default function Clients() {
  const [ref, isInView] = useInView();

  return (
    <section
      id="clients"
      ref={ref}
      className="py-16 lg:py-24 bg-gradient-to-b from-surface to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold text-center text-text-primary mb-12 ${
            isInView ? "animate-slide-up" : "opacity-0"
          }`}
        >
          {clientsData.heading}{" "}
          <span className="gradient-text">{clientsData.highlight}</span>
        </h2>
      </div>

      {/* Infinite scrolling marquee */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-surface to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-surface to-transparent z-10" />

        <div className="flex animate-marquee">
          {/* Duplicate logos for seamless loop */}
          {[...clientsData.logos, ...clientsData.logos].map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 mx-8 lg:mx-12 flex items-center justify-center"
            >
              <div className="px-8 py-5 bg-white rounded-2xl border border-border/50 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 group cursor-default min-w-[180px] flex items-center justify-center">
                <span className="text-xl lg:text-2xl font-bold text-text-secondary/60 group-hover:text-primary/80 transition-colors duration-300 tracking-wide">
                  {logo}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
