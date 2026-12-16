"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { ContactVariant } from "@/types/website";

interface ContactProps {
  data: ContactVariant;
}

export default function Contact({ data }: ContactProps) {
  return (
    <section className="relative py-8 lg:py-10 bg-gradient-to-b from-orange-50/70 via-amber-50/25 to-white overflow-x-clip">
      <div className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full bg-orange-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-2"
        >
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
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white border border-orange-200/80 hover:border-orange-300 shadow-2xs transition-colors flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="min-w-0 space-y-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-orange-700">
                {data.office.title}
              </h3>
              <p className="text-xs sm:text-sm font-light text-slate-700 leading-relaxed">
                {data.office.address}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-orange-200/80 hover:border-orange-300 shadow-2xs transition-colors flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div className="min-w-0 space-y-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-orange-700">
                {data.call.title}
              </h3>
              <a
                href={`tel:${data.call.phone.replace(/\s+/g, "")}`}
                className="inline-block px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-600 text-xs sm:text-sm font-medium text-slate-900 hover:text-white transition-colors"
              >
                {data.call.phone}
              </a>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white border border-orange-200/80 hover:border-orange-300 shadow-2xs transition-colors flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0 space-y-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-orange-700">
                {data.email.title}
              </h3>
              <a
                href={`mailto:${data.email.email}`}
                className="inline-block px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-600 text-xs sm:text-sm font-medium text-slate-900 hover:text-white transition-colors break-all"
              >
                {data.email.email}
              </a>
              {data.email.note && (
                <p className="text-[11px] font-light text-slate-500">
                  {data.email.note}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden border border-orange-200/80 shadow-xs h-64 sm:h-72 bg-orange-50/40">
          <iframe
            src={data.mapLocation.embedUrl}
            title={data.mapLocation.label}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
