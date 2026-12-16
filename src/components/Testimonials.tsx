"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TestimonialsVariant } from "@/types/website";

interface TestimonialsProps {
  data: TestimonialsVariant;
}

export default function Testimonials({ data }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, data.items.length - visibleCount);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section className="relative py-8 lg:py-10 bg-gradient-to-b from-orange-50/60 via-white to-orange-50/30 overflow-x-clip">
      <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-6"
        >
          <div className="space-y-1 min-w-0">
            <span className="inline-block px-3 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[11px] font-semibold tracking-[0.06em] uppercase">
              {data.badge}
            </span>
            <h2 className="text-xl sm:text-3xl font-light text-slate-950 tracking-[-0.03em] leading-tight whitespace-nowrap truncate">
              {data.title}
            </h2>
          </div>

          {data.items.length > visibleCount && (
            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-8 h-8 rounded-full border border-orange-200 bg-white hover:bg-orange-600 text-slate-800 hover:text-white flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-8 h-8 rounded-full border border-orange-200 bg-white hover:bg-orange-600 text-slate-800 hover:text-white flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
            }}
          >
            {data.items.map((item) => (
              <div
                key={item.id}
                style={{ width: `${100 / visibleCount}%` }}
                className="shrink-0 px-1.5 sm:px-2.5"
              >
                <div className="h-full bg-white rounded-xl border border-orange-100 hover:border-orange-300 p-4 sm:p-5 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <Quote className="w-5 h-5 text-orange-200" />
                    </div>

                    <p className="text-xs sm:text-sm font-light text-slate-700 leading-relaxed line-clamp-3">
                      &ldquo;{item.review}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-orange-100/80">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover border border-orange-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-medium text-slate-950 truncate">
                        {item.name}
                      </h3>
                      <p className="text-[11px] font-light text-slate-500 truncate">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}