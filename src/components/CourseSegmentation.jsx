"use client";

import { courseSegmentData } from "@/lib/data";
import { useInView } from "@/lib/useInView";

const colorMap = {
  blue: {
    bg: "bg-primary/5",
    border: "border-primary/20",
    header: "bg-gradient-to-r from-primary to-primary-dark",
    dot: "bg-primary",
  },
  indigo: {
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    header: "bg-gradient-to-r from-indigo-500 to-indigo-700",
    dot: "bg-indigo-500",
  },
  violet: {
    bg: "bg-violet-50",
    border: "border-violet-200",
    header: "bg-gradient-to-r from-violet-500 to-violet-700",
    dot: "bg-violet-500",
  },
  purple: {
    bg: "bg-purple-50",
    border: "border-purple-200",
    header: "bg-gradient-to-r from-purple-500 to-purple-700",
    dot: "bg-purple-500",
  },
};

export default function CourseSegmentation() {
  const [headingRef, headingInView] = useInView();

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headingRef}
          className={`text-center max-w-2xl mx-auto mb-16 ${
            headingInView ? "animate-slide-up" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary">
            {courseSegmentData.heading}{" "}
            <span className="gradient-text">{courseSegmentData.highlight}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courseSegmentData.cards.map((card, i) => {
            const [ref, inView] = useInView();
            const colors = colorMap[card.color];
            return (
              <div
                key={i}
                ref={ref}
                className={`group rounded-2xl overflow-hidden border ${colors.border} hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                  inView ? "animate-slide-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className={`${colors.header} px-6 py-4`}>
                  <h3 className="text-lg font-bold text-white">{card.title}</h3>
                </div>
                <div className={`${colors.bg} px-6 py-5 space-y-3`}>
                  {card.items.map((item, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${colors.dot} flex-shrink-0`} />
                      <span className="text-sm text-text-primary font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
