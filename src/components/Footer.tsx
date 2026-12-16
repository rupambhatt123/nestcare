"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Globe, Share2, MessageCircle } from "lucide-react";
import { FooterVariant, NavLink, SocialLinks } from "@/types/website";

interface FooterProps {
  data: FooterVariant;
  siteName: string;
  tagline: string;
  logo: string;
  navLinks: NavLink[];
  socialLinks: SocialLinks;
}

export default function Footer({
  data,
  siteName,
  logo,
  navLinks,
  socialLinks,
}: FooterProps) {
  const serviceLinks =
    navLinks.find((item) => item.path === "/services")?.children?.slice(0, 6) ?? [];
  const footerLogo = data.logo || "/finalwhitelogo.png" || logo;

  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.4 }}
      className="relative bg-slate-950 text-slate-300 border-t border-orange-500/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        <div className="space-y-3">
          <Link href="/" className="inline-flex items-center">
            <img
              src={footerLogo}
              alt={siteName}
              className="h-20 sm:h-24 w-auto max-w-[260px] sm:max-w-[320px] object-contain shrink-0"
            />
          </Link>

          <p className="text-xs font-light text-slate-400 leading-relaxed line-clamp-3">
            {data.about}
          </p>

          <div className="flex items-center gap-2 pt-0.5">
            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-600 text-slate-300 hover:text-white transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
            </a>
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-600 text-slate-300 hover:text-white transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
            </a>
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-orange-500/50 hover:bg-orange-600 text-slate-300 hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-400 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-1.5 text-xs font-light">
            {navLinks.map((link) => (
              <li key={link.path + link.title}>
                <Link
                  href={link.path}
                  className="text-slate-400 hover:text-orange-400 transition-colors"
                >
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-400 mb-3">
            Popular Services
          </h3>
          <ul className="space-y-1.5 text-xs font-light">
            {serviceLinks.map((service) => (
              <li key={service.path}>
                <Link
                  href={service.path}
                  className="text-slate-400 hover:text-orange-400 transition-colors"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5 text-xs font-light">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-400 mb-3">
            Contact Info
          </h3>
          <p className="flex items-start gap-2 text-slate-400 leading-relaxed">
            <MapPin className="w-3.5 h-3.5 text-orange-500 mt-0.5 shrink-0" />
            <span>{data.location}</span>
          </p>
          <p className="flex items-center gap-2 text-slate-400">
            <Phone className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <a
              href={`tel:${data.phone.replace(/\s+/g, "")}`}
              className="hover:text-orange-400 transition-colors"
            >
              {data.phone}
            </a>
          </p>
          <p className="flex items-center gap-2 text-slate-400">
            <Mail className="w-3.5 h-3.5 text-orange-500 shrink-0" />
            <a
              href={`mailto:${data.email}`}
              className="hover:text-orange-400 transition-colors"
            >
              {data.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800/90 bg-slate-950/90 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px] font-light text-slate-400">
          <span>{data.copyright}</span>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={data.privacyPolicyHref || "/privacy-policy"}
              className="hover:text-orange-400 transition-colors"
            >
              {data.privacyPolicyLabel || "Privacy Policy"}
            </Link>
            <Link
              href={data.termsHref || "/terms"}
              className="hover:text-orange-400 transition-colors"
            >
              {data.termsLabel || "Terms & Conditions"}
            </Link>
          </div>

          <span className="text-slate-400">
            {data.poweredByLabel || "Powered by"}{" "}
            <a
              href={data.poweredByHref || "https://lestow.com"}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-orange-400 hover:text-orange-300 transition-colors"
            >
              {data.poweredByBrand || "Lestow"}
            </a>
          </span>
        </div>
      </div>
    </motion.footer>
  );
}
