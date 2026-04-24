"use client";

import { domainData } from "@/lib/data";
import { useInView } from "@/lib/useInView";

export default function DomainExpertise() {
  const [headingRef, headingInView] = useInView();

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-surface to-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          ref={headingRef}
          className={`text-center max-w-2xl mx-auto mb-16 ${
            headingInView ? "animate-slide-up" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary mb-4">
            {domainData.heading}{" "}
            <span className="gradient-text">{domainData.highlight}</span>
          </h2>
          <p className="text-lg text-text-secondary">
            {domainData.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {domainData.items.map((item, i) => {
            const [ref, inView] = useInView();
            return (
              <div
                key={i}
                ref={ref}
                className={`group bg-white rounded-2xl p-6 border border-border/50 hover:border-primary/20 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-default ${
                  i === domainData.items.length - 1 ? "sm:col-span-2 lg:col-span-1 sm:max-w-md sm:mx-auto lg:max-w-none" : ""
                } ${inView ? "animate-scale-in" : "opacity-0"}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
