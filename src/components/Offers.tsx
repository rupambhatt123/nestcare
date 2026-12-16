"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { OffersVariant } from "@/types/website";

interface OffersProps {
  data?: OffersVariant;
}

export default function Offers({ data }: OffersProps) {
  const pathname = usePathname();
  const [currentIndex, setCurrentIndex] = useState(0);

  const isOffersPage = pathname === "/offers";
  const items = Array.isArray(data?.items) ? data.items : [];
  const totalItems = items.length;

  const handlePrev = () => {
    if (totalItems === 0) return;
    setCurrentIndex((prev) => (prev <= 0 ? totalItems - 1 : prev - 1));
  };

  const handleNext = () => {
    if (totalItems === 0) return;
    setCurrentIndex((prev) => (prev >= totalItems - 1 ? 0 : prev + 1));
  };

  const resolveOfferHref = (offer: (typeof items)[number]): string => {
    const candidate =
      (offer as { ctaHref?: string; href?: string; slug?: string }).ctaHref ||
      (offer as { href?: string }).href ||
      ((offer as { slug?: string }).slug
        ? `/offers/${(offer as { slug?: string }).slug}`
        : "/book");
    return candidate || "/book";
  };

  const viewAllHref: string =
    (data as { viewAllHref?: string } | undefined)?.viewAllHref || "/offers";

  if (isOffersPage) {
    return (
      <section className="relative py-10 lg:py-14 bg-gradient-to-b from-orange-50/80 via-amber-50/35 to-white text-slate-950 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-orange-200/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-orange-100/50 blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-[11px] font-semibold tracking-[0.06em] uppercase">
              {data?.badge ?? "Special Offers"}
            </span>
            <h2 className="text-2xl sm:text-4xl font-light text-slate-950 tracking-[-0.03em] leading-[1.12]">
              {data?.title ?? "Exclusive Deals"}
            </h2>
            <p className="text-xs sm:text-sm md:text-base font-light text-slate-600">
              {data?.description ?? ""}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4">
            {items.map((offer, idx) => (
              <motion.div
                key={offer.id ?? idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group rounded-2xl bg-white border border-orange-100 hover:border-orange-300 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-stretch"
              >
                <div className="w-full sm:w-60 md:w-72 h-40 sm:h-44 shrink-0 relative overflow-hidden bg-orange-50">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="px-4 py-3.5 sm:px-6 sm:py-4 flex-1 flex flex-col justify-between gap-2.5">
                  <div className="space-y-1">
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                      {offer.tag}
                    </span>
                    <h3 className="text-lg sm:text-xl font-normal tracking-[-0.02em] text-slate-900 group-hover:text-orange-600 transition-colors leading-snug">
                      {offer.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-light text-slate-600 leading-snug line-clamp-1">
                      {offer.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-orange-100">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xl sm:text-2xl font-medium text-orange-600">
                        {offer.price}
                      </span>
                      <span className="text-xs sm:text-sm font-light text-slate-400 line-through">
                        {offer.originalPrice}
                      </span>
                    </div>

                    <Link
                      href={resolveOfferHref(offer)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold tracking-[0.06em] uppercase transition-colors"
                    >
                      <span>{data?.ctaText ?? "Claim Offer"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-8 lg:py-10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-36 rounded-full bg-orange-500/15 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5"
        >
          <div className="space-y-1">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-[10px] font-semibold tracking-[0.06em] uppercase">
              {data?.badge ?? "Special Offers"}
            </span>
            <h2 className="text-xl sm:text-3xl font-light tracking-[-0.03em] leading-tight">
              {data?.title ?? "Exclusive Deals"}
            </h2>
            <p className="text-xs sm:text-sm font-light text-slate-300">
              {data?.description ?? ""}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-orange-500/40 bg-orange-500/10 hover:bg-orange-600 text-orange-300 hover:text-white text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors"
            >
              <span>{data?.viewAllText ?? "View All"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {totalItems > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous offer"
                  className="w-9 h-9 rounded-full border border-orange-500/30 bg-slate-900 hover:bg-orange-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next offer"
                  className="w-9 h-9 rounded-full border border-orange-500/30 bg-slate-900 hover:bg-orange-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </motion.div>

        <div className="overflow-hidden rounded-2xl">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {items.map((offer, idx) => (
              <div key={offer.id ?? idx} className="w-full shrink-0">
                <div className="group rounded-2xl bg-slate-900/95 border border-orange-500/25 hover:border-orange-500/60 overflow-hidden shadow-md transition-all flex flex-col sm:flex-row">
                  <div className="w-full sm:w-56 md:w-64 h-40 sm:h-48 shrink-0 relative overflow-hidden bg-slate-800">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-slate-950/55 via-transparent to-transparent" />
                  </div>

                  <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.08em] px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/25">
                        {offer.tag}
                      </span>
                      <h3 className="text-lg sm:text-2xl font-normal tracking-[-0.02em] text-white">
                        {offer.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-light text-slate-300 line-clamp-2">
                        {offer.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xl sm:text-2xl font-normal text-orange-400">
                          {offer.price}
                        </span>
                        <span className="text-xs sm:text-sm font-light text-slate-500 line-through">
                          {offer.originalPrice}
                        </span>
                      </div>

                      <Link
                        href={resolveOfferHref(offer)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold tracking-[0.06em] uppercase transition-colors"
                      >
                        <span>{data?.ctaText ?? "Claim Offer"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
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
