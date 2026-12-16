"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  Tag,
  CheckCircle,
  Users,
  Leaf,
  BadgeDollarSign,
} from "lucide-react";
import { WhyChooseUsFeature, WhyChooseUsVariant } from "@/types/website";

interface WhyChooseUsProps {
  data: WhyChooseUsVariant;
}

function renderFeatureIcon(icon: WhyChooseUsFeature["icon"]) {
  const cls = "w-4 h-4 text-orange-600";
  switch (icon) {
    case "clock":
      return <Clock className={cls} />;
    case "tag":
      return <Tag className={cls} />;
    case "check":
      return <CheckCircle className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "leaf":
      return <Leaf className={cls} />;
    case "dollar":
      return <BadgeDollarSign className={cls} />;
    case "shield":
    default:
      return <ShieldCheck className={cls} />;
  }
}

export default function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section className="relative py-7 lg:py-9 bg-gradient-to-b from-orange-50/60 via-white to-orange-50/30 overflow-x-clip">
      <div className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full bg-orange-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7 space-y-3"
        >
          <span className="inline-block px-3 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[11px] font-semibold tracking-[0.06em] uppercase">
            {data.badge}
          </span>

          <h2 className="text-xl sm:text-3xl lg:text-4xl font-light text-slate-950 tracking-[-0.03em] leading-[1.12]">
            {data.title}{" "}
            <span className="font-normal text-orange-600">{data.titleHighlight}</span>
          </h2>

          <p className="text-xs sm:text-sm font-light text-slate-600 leading-relaxed max-w-2xl">
            {data.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
            {data.features.map((feat) => (
              <div
                key={feat.id}
                className="p-3 rounded-xl border border-orange-100 bg-white/95 hover:border-orange-300 transition-colors shadow-2xs space-y-1"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-orange-100/90 flex items-center justify-center shrink-0">
                    {renderFeatureIcon(feat.icon)}
                  </div>
                  <h3 className="text-xs sm:text-sm font-medium tracking-[-0.02em] text-slate-900">
                    {feat.title}
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs font-light text-slate-600 leading-snug pl-9">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl overflow-hidden border border-orange-200/80 shadow-sm aspect-[16/10] lg:aspect-[5/4] max-h-[380px] w-full">
            <img
              src={data.image}
              alt={`${data.title} ${data.titleHighlight}`}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
