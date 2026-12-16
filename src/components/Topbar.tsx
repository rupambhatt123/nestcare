"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { TopbarVariant } from "@/types/website";

interface TopbarProps {
  data: TopbarVariant;
}

export default function Topbar({ data }: TopbarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-slate-950 text-slate-200 border-b border-slate-800/80 text-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
        <div className="hidden md:flex items-center gap-6 min-w-0">
          <span className="inline-flex items-center gap-1.5 truncate text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <span className="truncate">{data.address}</span>
          </span>
          <a
            href={`tel:${data.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <span>{data.phone}</span>
          </a>
          <a
            href={`mailto:${data.email}`}
            className="inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors shrink-0"
          >
            <Mail className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <span>{data.email}</span>
          </a>
        </div>

        <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-4">
          <a
            href={`tel:${data.phone.replace(/\s+/g, "")}`}
            className="inline-flex md:hidden items-center gap-1.5 text-slate-300 hover:text-orange-400"
          >
            <Phone className="w-3.5 h-3.5 text-orange-500" />
            <span>{data.phone}</span>
          </a>

          <Link
            href={data.quoteButtonLink}
            className="inline-flex items-center gap-1 font-semibold tracking-wider text-orange-400 hover:text-orange-300 transition-colors"
          >
            <span>{data.quoteButtonText}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}