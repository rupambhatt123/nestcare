"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BannerVariant } from "@/types/website";

interface BannerProps {
  data: BannerVariant;
}

export default function Banner({ data }: BannerProps) {
  return (
    <section className="relative overflow-hidden bg-orange-50 min-h-[440px] sm:min-h-[480px] md:min-h-0 flex items-center">
      {/* Phone View Background Image + Overlay */}
      <div className="md:hidden absolute inset-0">
        <img
          src={data.backgroundImage}
          alt={data.titleHighlight}
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0.62) 55%, rgba(15,23,42,0.82) 100%)",
          }}
        />
      </div>

      {/* Desktop Split Image */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-1/2">
        <img
          src={data.backgroundImage}
          alt={data.titleHighlight}
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-y-0 left-0 w-32 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, #fff7ed 0%, rgba(255,247,237,0) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-24 lg:py-28">
        <div className="w-full md:w-1/2 md:pr-10 space-y-4 sm:space-y-5">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.03em] leading-[1.08] text-white md:text-slate-950"
          >
            {data.titleLine1}{" "}
            <span className="font-normal text-orange-400 md:text-orange-600">
              {data.titleHighlight}
            </span>{" "}
            {data.titleLine2}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="text-sm font-light tracking-[-0.01em] text-slate-200 md:text-slate-700 leading-relaxed max-w-lg"
          >
            {data.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2"
          >
            {data.buttons.map((btn, idx) => (
              <Link
                key={btn.href + btn.label}
                href={btn.href}
                className={
                  idx === 0
                    ? "inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-orange-600 text-white hover:bg-orange-700 text-xs font-semibold tracking-[0.08em] uppercase transition-colors shadow-sm"
                    : "inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/95 hover:bg-white border border-orange-200 text-slate-900 text-xs font-medium tracking-[0.06em] uppercase transition-colors shadow-sm"
                }
              >
                <span>{btn.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
