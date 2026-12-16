"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ServicesVariant } from "@/types/website";

interface ServicesProps {
  data: ServicesVariant;
}

export default function Services({ data }: ServicesProps) {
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
    <section className="relative py-10 lg:py-14 bg-gradient-to-b from-orange-50/70 via-amber-50/30 to-white overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div className="space-y-2 min-w-0">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[11px] font-semibold tracking-[0.06em] uppercase">
              {data.badge}
            </span>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-light text-slate-950 tracking-[-0.03em] leading-tight whitespace-nowrap truncate">
              {data.title}
            </h2>
            <p className="text-xs sm:text-sm font-light text-slate-600 max-w-2xl">
              {data.description}
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-end md:self-auto shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous service"
              className="w-10 h-10 rounded-full border border-orange-200 bg-white hover:bg-orange-600 text-slate-800 hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next service"
              className="w-10 h-10 rounded-full border border-orange-200 bg-white hover:bg-orange-600 text-slate-800 hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
            }}
          >
            {data.items.map((service) => (
              <div
                key={service.slug}
                style={{ width: `${100 / visibleCount}%` }}
                className="shrink-0 px-2 sm:px-3"
              >
                <div className="group h-full bg-white rounded-xl border border-orange-100/90 overflow-hidden shadow-sm hover:shadow-md hover:border-orange-300 transition-all flex flex-col justify-between">
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-orange-50/50">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 sm:p-5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-normal tracking-[-0.02em] text-slate-900 group-hover:text-orange-600 transition-colors truncate">
                          {service.name}
                        </h3>
                        <span className="text-xs font-medium px-2.5 py-1 rounded-md bg-orange-50 text-orange-700 border border-orange-100 shrink-0">
                          From {service.priceFrom}
                        </span>
                      </div>
                      <p className="text-xs font-normal text-slate-500 truncate">
                        {service.heading}
                      </p>
                      <p className="text-xs sm:text-sm font-light text-slate-600 line-clamp-2">
                        {service.desc1}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-md bg-slate-950 hover:bg-orange-600 text-white text-xs font-medium tracking-[0.08em] uppercase transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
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
