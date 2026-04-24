"use client";

import { useState, useEffect, useCallback } from "react";
import { testimonialsData } from "@/lib/data";
import { useInView } from "@/lib/useInView";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [headingRef, headingInView] = useInView();
  const items = testimonialsData.items;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  // Auto-scroll
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-gradient-to-b from-surface to-white relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          ref={headingRef}
          className={`text-center max-w-2xl mx-auto mb-16 ${
            headingInView ? "animate-slide-up" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary">
            {testimonialsData.heading}{" "}
            <span className="gradient-text">{testimonialsData.highlight}</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {items.map((item, i) => (
                <div key={i} className="min-w-full px-4">
                  <div className="bg-white rounded-3xl p-8 sm:p-10 lg:p-12 border border-border/50 shadow-lg">
                    {/* Quote icon */}
                    <div className="mb-6">
                      <svg className="w-12 h-12 text-primary/20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zm-14.017 0v-7.391c0-5.704 3.731-9.57 8.983-10.609l.998 2.151c-2.433.917-3.998 3.638-3.998 5.849h4.001v10H-.001z" />
                      </svg>
                    </div>

                    <blockquote className="text-lg sm:text-xl text-text-primary leading-relaxed mb-8 font-medium">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {item.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-text-primary">{item.author}</p>
                        <p className="text-sm text-text-secondary">
                          {item.role}, {item.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white border border-border hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5 text-text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    current === i
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-border hover:bg-primary/30"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white border border-border hover:border-primary hover:bg-primary/5 flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5 text-text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
