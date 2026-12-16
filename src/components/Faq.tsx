"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, Mail } from "lucide-react";
import { FaqVariant } from "@/types/website";

interface FAQProps {
  data: FaqVariant;
}

export default function FAQ({ data }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-10 lg:py-12 bg-gradient-to-b from-orange-50/70 via-amber-50/30 to-white overflow-x-clip">
      <div className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full bg-orange-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div className="space-y-1 min-w-0">
            <span className="inline-block px-3 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[11px] font-semibold tracking-[0.06em] uppercase">
              {data.badge}
            </span>
            <h2 className="text-xl sm:text-3xl font-light text-slate-950 tracking-[-0.03em] leading-tight whitespace-nowrap truncate">
              {data.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-slate-600 md:max-w-md md:text-right">
            {data.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
            <div className="rounded-xl overflow-hidden border border-orange-100 aspect-[16/9] shadow-xs">
              <img
                src={data.sidebarImage}
                alt={data.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-3.5 py-2.5 rounded-xl bg-white border border-orange-200/80 shadow-xs flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-medium text-slate-950 whitespace-nowrap">
                  {data.supportCard.title}
                </h3>
                <p className="text-[11px] font-light text-slate-500 whitespace-nowrap">
                  {data.supportCard.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={`tel:${data.supportCard.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-600 hover:text-white text-[11px] font-medium transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3 h-3 shrink-0" />
                  <span>{data.supportCard.phone}</span>
                </a>
                <a
                  href={`mailto:${data.supportCard.email}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-600 hover:text-white text-[11px] font-medium transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3 h-3 shrink-0" />
                  <span>{data.supportCard.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-xl bg-white border transition-colors overflow-hidden shadow-xs ${
                    isOpen ? "border-orange-300" : "border-orange-100 hover:border-orange-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-medium text-slate-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-orange-600" : "text-slate-400"
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-3.5 text-xs sm:text-sm font-light text-slate-600 leading-relaxed border-t border-orange-100/70 pt-2.5">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
