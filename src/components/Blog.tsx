"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { BlogVariant } from "@/types/website";

interface BlogProps {
  data: BlogVariant;
}

export default function Blog({ data }: BlogProps) {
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

  const maxIndex = Math.max(0, data.posts.length - visibleCount);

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
    <section className="relative py-10 lg:py-14 bg-gradient-to-b from-orange-50/50 via-white to-orange-50/25 overflow-hidden">
      <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8"
        >
          <div className="space-y-1.5 min-w-0">
            <span className="inline-block px-3 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[11px] font-semibold tracking-[0.06em] uppercase">
              {data.badge}
            </span>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-light text-slate-950 tracking-[-0.03em] leading-tight whitespace-nowrap truncate">
              {data.title}
            </h2>
            <p className="text-xs sm:text-sm font-light text-slate-600 max-w-2xl">
              {data.description}
            </p>
          </div>

          {data.posts.length > visibleCount && (
            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous blog post"
                className="w-9 h-9 rounded-full border border-orange-200 bg-white hover:bg-orange-600 text-slate-800 hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next blog post"
                className="w-9 h-9 rounded-full border border-orange-200 bg-white hover:bg-orange-600 text-slate-800 hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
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
            {data.posts.map((post) => (
              <div
                key={post.id}
                style={{ width: `${100 / visibleCount}%` }}
                className="shrink-0 px-2 sm:px-3"
              >
                <article className="group h-full rounded-xl border border-orange-100 hover:border-orange-300 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="aspect-[16/9] overflow-hidden bg-orange-50/40">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex flex-wrap items-center gap-3 text-[11px] font-light text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-orange-500" />
                          {post.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-orange-500" />
                          {post.author}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-normal tracking-[-0.02em] text-slate-900 group-hover:text-orange-600 transition-colors leading-snug line-clamp-1">
                        {post.title}
                      </h3>
                      <p className="text-xs font-light text-slate-600 line-clamp-2 leading-relaxed">
                        {post.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-600 hover:text-orange-700 transition-colors"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
