"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { HeaderVariant } from "@/types/website";

interface HeaderProps {
  data: HeaderVariant;
  siteName: string;
}

export default function Header({ data, siteName }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const isPathActive = (targetPath: string) => {
    if (!pathname) return false;
    if (targetPath === "/") return pathname === "/";
    return pathname === targetPath || pathname.startsWith(`${targetPath}/`);
  };

  const isCtaActive = pathname === data.ctaButton.path;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0">
          <img
            src={data.logo}
            alt={siteName}
            className="h-16 sm:h-20 w-auto object-contain scale-150 origin-left"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {data.navLinks.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const active = isPathActive(item.path);

            return (
              <div
                key={item.path + item.title}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.title)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={item.path}
                    aria-current={active ? "page" : undefined}
                    className={`relative text-xs font-normal tracking-wider py-2 transition-colors ${
                      active
                        ? "text-orange-600"
                        : "text-slate-700 hover:text-orange-600"
                    }`}
                  >
                    {item.title}
                    <span
                      className={`block h-0.5 rounded-full bg-orange-600 transition-all duration-200 ${
                        active ? "w-full mt-0.5" : "w-0 mt-0.5"
                      }`}
                    />
                  </Link>
                  {hasChildren && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-colors ${
                        active ? "text-orange-600" : "text-slate-500"
                      }`}
                    />
                  )}
                </div>

                {hasChildren && openDropdown === item.title && (
                  <div className="absolute left-0 top-full pt-1 w-60 z-50">
                    <div className="bg-white border border-orange-100 rounded-xl shadow-lg py-2 grid grid-cols-1">
                      {item.children!.map((child) => {
                        const childActive = pathname === child.path;
                        return (
                          <Link
                            key={child.path}
                            href={child.path}
                            aria-current={childActive ? "page" : undefined}
                            className={`px-4 py-2 text-xs font-normal transition-colors ${
                              childActive
                                ? "bg-orange-50 text-orange-600 border-l-2 border-orange-600"
                                : "text-slate-700 hover:bg-orange-50 hover:text-orange-600"
                            }`}
                          >
                            {child.title}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href={data.ctaButton.path}
            aria-current={isCtaActive ? "page" : undefined}
            className={`px-5 py-2.5 rounded-lg text-white text-xs font-normal tracking-wider transition-colors shadow-sm ${
              isCtaActive
                ? "bg-orange-700 ring-2 ring-orange-300"
                : "bg-orange-600 hover:bg-orange-700"
            }`}
          >
            {data.ctaButton.text}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
              {data.navLinks.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const active = isPathActive(item.path);
                const isMobileSubOpen = mobileDropdown === item.title;

                return (
                  <div key={item.path + item.title} className="border-b border-slate-100 pb-2">
                    {hasChildren ? (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            href={item.path}
                            onClick={() => setMobileOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={`flex-1 py-1.5 px-2.5 rounded-lg text-sm font-normal transition-colors ${
                              active
                                ? "bg-orange-50 text-orange-600"
                                : "text-slate-800 hover:bg-orange-50 hover:text-orange-600"
                            }`}
                          >
                            {item.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileDropdown((prev) =>
                                prev === item.title ? null : item.title
                              )
                            }
                            aria-label={`Toggle ${item.title} submenu`}
                            className={`p-2 rounded-lg transition-colors ${
                              active
                                ? "bg-orange-50 text-orange-600"
                                : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"
                            }`}
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                isMobileSubOpen ? "rotate-180 text-orange-600" : ""
                              }`}
                            />
                          </button>
                        </div>

                        {isMobileSubOpen && (
                          <div className="pl-4 mt-1 space-y-1">
                            {item.children!.map((child) => {
                              const childActive = pathname === child.path;
                              return (
                                <Link
                                  key={child.path}
                                  href={child.path}
                                  onClick={() => setMobileOpen(false)}
                                  aria-current={childActive ? "page" : undefined}
                                  className={`block py-1 px-2.5 rounded-md text-xs font-normal transition-colors ${
                                    childActive
                                      ? "bg-orange-50 text-orange-600"
                                      : "text-slate-600 hover:bg-orange-50 hover:text-orange-600"
                                  }`}
                                >
                                  {child.title}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.path}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`block py-1.5 px-2.5 rounded-lg text-sm font-normal transition-colors ${
                          active
                            ? "bg-orange-50 text-orange-600"
                            : "text-slate-800 hover:bg-orange-50 hover:text-orange-600"
                        }`}
                      >
                        {item.title}
                      </Link>
                    )}
                  </div>
                );
              })}

              <div className="pt-2">
                <Link
                  href={data.ctaButton.path}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isCtaActive ? "page" : undefined}
                  className={`block w-full text-center px-4 py-3 rounded-lg text-white text-xs font-normal tracking-wider transition-colors ${
                    isCtaActive
                      ? "bg-orange-700 ring-2 ring-orange-300"
                      : "bg-orange-600 hover:bg-orange-700"
                  }`}
                >
                  {data.ctaButton.text}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
