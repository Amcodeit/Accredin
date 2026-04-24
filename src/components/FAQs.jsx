"use client";

import { useState } from "react";
import { faqData } from "@/lib/data";
import { useInView } from "@/lib/useInView";

function AccordionItem({ question, answer, isOpen, onClick }) {
  return (
    <div className="border border-border/50 rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/20">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-surface/50 transition-colors duration-200"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-text-primary pr-4">
          {question}
        </span>
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center transition-all duration-300 ${
            isOpen ? "bg-primary rotate-180" : ""
          }`}
        >
          <svg
            className={`w-4 h-4 transition-colors duration-300 ${
              isOpen ? "text-white" : "text-primary"
            }`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="px-5 pb-5 text-text-secondary leading-relaxed border-t border-border/30 pt-4">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default function FAQs({ onEnquireClick }) {
  const [activeCategory, setActiveCategory] = useState(faqData.categories[0]);
  const [openIndex, setOpenIndex] = useState(0);
  const [headingRef, headingInView] = useInView();

  const currentFaqs = faqData.items[activeCategory] || [];

  return (
    <section id="faqs" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          ref={headingRef}
          className={`text-center max-w-2xl mx-auto mb-16 ${
            headingInView ? "animate-slide-up" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary">
            {faqData.heading}{" "}
            <span className="gradient-text">{faqData.highlight}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Category sidebar */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {faqData.categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenIndex(0);
                }}
                className={`px-5 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "bg-surface text-text-secondary hover:bg-primary/5 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}

            {/* Enquire CTA */}
            <div className="hidden lg:block mt-6 p-6 bg-gradient-to-br from-primary/5 to-indigo-50 rounded-2xl border border-primary/10">
              <p className="text-sm text-text-secondary mb-4">
                Still have questions? Let us help.
              </p>
              <button
                onClick={onEnquireClick}
                className="w-full px-5 py-3 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-md shadow-primary/20"
              >
                Enquire Now
              </button>
            </div>
          </div>

          {/* FAQ list */}
          <div className="space-y-3">
            {currentFaqs.map((faq, i) => (
              <AccordionItem
                key={`${activeCategory}-${i}`}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </div>

        {/* Mobile Enquire CTA */}
        <div className="lg:hidden mt-8 text-center">
          <button
            onClick={onEnquireClick}
            className="px-8 py-3.5 bg-primary text-white text-base font-semibold rounded-xl hover:bg-primary-dark transition-all duration-300 shadow-md shadow-primary/20"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </section>
  );
}
