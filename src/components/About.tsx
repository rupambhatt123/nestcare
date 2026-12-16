"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, Award, ArrowRight } from "lucide-react";
import { AboutVariant } from "@/types/website";

interface AboutProps {
  data: AboutVariant & {
    buttonLabel?: string;
    buttonHref?: string;
    buttons?: { label: string; href: string }[];
  };
}

export default function About({ data }: AboutProps) {
  const pathname = usePathname();
  const isAboutPage = pathname === "/about";

  const buttonLabel = data.buttonLabel || data.buttons?.[0]?.label;
  const buttonHref = data.buttonHref || data.buttons?.[0]?.href;

  return (
    <section className="relative overflow-hidden py-8 lg:py-11 bg-gradient-to-br from-orange-50/50 via-white to-orange-50/40">
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(251,146,60,0.32) 0%, rgba(254,215,170,0.16) 55%, transparent 75%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(249,115,22,0.22) 0%, rgba(255,237,213,0.1) 60%, transparent 80%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <div className="rounded-xl overflow-hidden shadow-sm border border-orange-100/80 aspect-[16/11]">
            <img
              src={data.image}
              alt={`${data.title} ${data.titleHighlight}`}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {(data.experienceYears || data.experienceLabel) && (
            <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-white/95 backdrop-blur-sm border border-orange-200/80 rounded-xl px-3.5 py-2.5 shadow-md flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-orange-600 text-white flex items-center justify-center shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                {data.experienceYears && (
                  <span className="block text-lg sm:text-xl font-normal text-orange-600 tracking-[-0.03em]">
                    {data.experienceYears}
                  </span>
                )}
                {data.experienceLabel && (
                  <span className="block text-[10px] font-medium uppercase tracking-[0.06em] text-slate-600">
                    {data.experienceLabel}
                  </span>
                )}
              </div>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="space-y-2.5"
        >
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-50/90 border border-orange-200/70 text-orange-600 text-[11px] font-medium tracking-[0.05em] uppercase">
            {data.badge}
          </span>

          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-light text-slate-950 tracking-[-0.03em] leading-[1.12]">
            {data.title}{" "}
            <span className="font-normal text-orange-600">{data.titleHighlight}</span>
          </h2>

          <p className="text-xs sm:text-sm font-normal text-slate-700 leading-snug">
            {data.subtitle}
          </p>

          <p className="text-xs sm:text-sm font-light text-slate-600 leading-relaxed">
            {data.description}
          </p>

          <ul className="space-y-1.5 pt-0.5">
            {data.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-xs sm:text-sm font-light text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {!isAboutPage && buttonLabel && buttonHref && (
            <div className="pt-2">
              <Link
                href={buttonHref}
                className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xs transition hover:bg-orange-700"
              >
                <span>{buttonLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
