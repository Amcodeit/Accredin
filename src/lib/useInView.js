"use client";

import { useState, useEffect, useRef } from "react";

/**
 * Custom hook for Intersection Observer — triggers animations on scroll
 * @param {Object} options - IntersectionObserver options
 * @param {boolean} triggerOnce - Only trigger once (default: true)
 * @returns {[React.RefObject, boolean]} - [ref, isInView]
 */
export function useInView(options = {}, triggerOnce = true) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold: 0.1, ...options }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [triggerOnce]);

  return [ref, isInView];
}
