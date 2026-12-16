"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { GalleryVariant } from "@/types/website";

interface GalleryProps {
  data: GalleryVariant;
}

export default function Gallery({ data }: GalleryProps) {
  const [mobileIndex, setMobileIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = data.items ?? [];
  const maxMobileIndex = Math.max(0, items.length - 1);

  const handleMobilePrev = () => {
    setMobileIndex((prev) => (prev <= 0 ? maxMobileIndex : prev - 1));
  };

  const handleMobileNext = () => {
    setMobileIndex((prev) => (prev >= maxMobileIndex ? 0 : prev + 1));
  };

  const handleLightboxPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || items.length === 0) return null;
      return prev <= 0 ? items.length - 1 : prev - 1;
    });
  }, [items.length]);

  const handleLightboxNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || items.length === 0) return null;
      return prev >= items.length - 1 ? 0 : prev + 1;
    });
  }, [items.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handleLightboxPrev();
      if (e.key === "ArrowRight") handleLightboxNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handleLightboxPrev, handleLightboxNext]);

  return (
    <section className="relative py-8 lg:py-10 bg-gradient-to-b from-orange-50/50 via-white to-orange-50/30 overflow-x-clip">
      <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-orange-200/30 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-3 mb-5 sm:mb-6">
          <div className="space-y-1 min-w-0">
            <span className="inline-block px-3 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[11px] font-semibold tracking-[0.06em] uppercase">
              {data.badge}
            </span>
            <h2 className="text-xl sm:text-3xl font-light text-slate-950 tracking-[-0.03em] leading-tight whitespace-nowrap truncate">
              {data.title}
            </h2>
          </div>

          {items.length > 1 && (
            <div className="flex sm:hidden items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleMobilePrev}
                aria-label="Previous image"
                className="w-8 h-8 rounded-full border border-orange-200 bg-white hover:bg-orange-600 text-slate-800 hover:text-white flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleMobileNext}
                aria-label="Next image"
                className="w-8 h-8 rounded-full border border-orange-200 bg-white hover:bg-orange-600 text-slate-800 hover:text-white flex items-center justify-center shadow-2xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Phone View: 1 photo front + arrow slider */}
        <div className="sm:hidden overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${mobileIndex * 100}%)`,
            }}
          >
            {items.map((item, idx) => (
              <div key={item.id} className="w-full shrink-0 px-0.5">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={item.title || `Gallery photo ${idx + 1}`}
                  className="group relative block w-full aspect-[4/3] rounded-xl overflow-hidden border border-orange-100 hover:border-orange-400 bg-orange-50/40 shadow-2xs transition-all cursor-zoom-in"
                >
                  <img
                    src={item.image}
                    alt={item.title || `Gallery ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/65 text-white flex items-center justify-center">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop View: All photos visible together */}
        <div className="hidden sm:grid sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={item.title || `Gallery photo ${idx + 1}`}
              className="group relative block w-full aspect-[4/3] rounded-xl overflow-hidden border border-orange-100 hover:border-orange-400 bg-orange-50/40 shadow-2xs hover:shadow-md transition-all cursor-zoom-in"
            >
              <img
                src={item.image}
                alt={item.title || `Gallery ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-950/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Arrow Slide */}
      <AnimatePresence>
        {lightboxIndex !== null && items[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-orange-600 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleLightboxPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-orange-600 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.div
              key={items[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col items-center"
            >
              <img
                src={items[lightboxIndex].image}
                alt={items[lightboxIndex].title || `Gallery ${lightboxIndex + 1}`}
                className="max-h-[80vh] w-auto max-w-full rounded-2xl border border-orange-500/30 shadow-2xl object-contain"
              />
              <span className="mt-3 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-orange-300">
                {lightboxIndex + 1} / {items.length}
              </span>
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleLightboxNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-orange-600 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}