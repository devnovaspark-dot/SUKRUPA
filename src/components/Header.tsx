"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SukrupaLogo } from "./SukrupaLogo";

interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  shortLabel?: string;
  href: string;
  matchPrefix: string;
  children?: NavDropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", matchPrefix: "/" },
  {
    label: "About",
    href: "/about",
    matchPrefix: "/about",
    children: [
      { label: "Our story", href: "/about#story", description: "From Bengaluru to communities across the USA" },
      { label: "Mission & vision", href: "/about#mission", description: "Education, life skills, and global peace" },
      { label: "Leadership & team", href: "/about#leadership", description: "The people guiding our work" },
    ],
  },
  {
    label: "Buddies Beyond Borders",
    href: "/buddies-beyond-borders",
    matchPrefix: "/buddies-beyond-borders",
    children: [
      { label: "Program overview", href: "/buddies-beyond-borders" },
      { label: "Learning pillars", href: "/buddies-beyond-borders#pillars" },
      { label: "Age groups", href: "/buddies-beyond-borders#ages" },
      { label: "School chapters", href: "/buddies-beyond-borders#chapter" },
      { label: "Participation", href: "/buddies-beyond-borders#join" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    matchPrefix: "/programs",
    children: [
      { label: "SuKalp Global Connect", href: "/programs/sukalp" },
      { label: "Learning and culture", href: "/programs/culture" },
      { label: "Natural farming", href: "/programs/farming" },
      { label: "Entrepreneurship", href: "/programs/enterprise" },
      { label: "Elderly connect", href: "/programs/elders" },
      { label: "Sustainability", href: "/programs/sustain" },
      { label: "Student projects", href: "/programs/projects" },
    ],
  },
  { label: "Events", href: "/events", matchPrefix: "/events" },
  {
    label: "Impact & Stories",
    href: "/impact",
    matchPrefix: "/impact",
    children: [
      { label: "Community stories", href: "/impact#stories" },
      { label: "Reports & outcomes", href: "/impact#reports" },
    ],
  },
  {
    label: "Community & Get Involved",
    shortLabel: "Get Involved",
    href: "/community",
    matchPrefix: "/community",
    children: [
      { label: "Ways to help", href: "/community" },
      { label: "Partner communities", href: "/community#partners" },
      { label: "Send an inquiry", href: "/community#inquiry" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    matchPrefix: "/resources",
    children: [
      { label: "News & articles", href: "/resources" },
      { label: "Policies & notices", href: "/policies" },
    ],
  },
  { label: "Contact", href: "/contact", matchPrefix: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (prefix: string) => {
    if (prefix === "/") return pathname === "/";
    return pathname.startsWith(prefix);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
          scrolled
            ? "bg-navy-deep border-white/15 shadow-[0_12px_32px_rgba(4,24,40,0.32)]"
            : "bg-navy border-white/10 shadow-[0_4px_20px_rgba(4,24,40,0.16)]"
        }`}
      >
        <div
          ref={navRef}
          className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4"
        >
          {/* Official Brand Logo — melts seamlessly on navy */}
          <Link
            href="/"
            aria-label="SUKRUPA USA home"
            className="shrink-0 inline-flex items-center hover:opacity-90 transition-opacity"
          >
            <SukrupaLogo className="w-[140px] sm:w-[152px] h-auto" />
          </Link>

          {/* Desktop Navigation — clean, crisp, zero nested tray */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.matchPrefix);
              const isOpen = openMenu === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenMenu(item.label)}
                  onMouseLeave={() => item.children && setOpenMenu(null)}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative px-2.5 py-2 rounded-lg text-[13.5px] font-semibold whitespace-nowrap transition-all ${
                        active
                          ? "text-sun-yellow bg-white/6"
                          : "text-white/85 hover:text-white hover:bg-white/6"
                      } ${item.children ? "pr-1" : ""}`}
                    >
                      {item.shortLabel ? (
                        <>
                          <span className="2xl:hidden">{item.shortLabel}</span>
                          <span className="hidden 2xl:inline">{item.label}</span>
                        </>
                      ) : (
                        item.label
                      )}
                      {active && (
                        <span className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] rounded-full bg-sun-yellow" />
                      )}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-label={`${item.label} menu`}
                        onClick={() => setOpenMenu(isOpen ? null : item.label)}
                        className={`p-1 -ml-0.5 rounded-md transition-colors cursor-pointer ${
                          active
                            ? "text-sun-yellow"
                            : "text-white/55 hover:text-white"
                        }`}
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  <AnimatePresence>
                    {item.children && isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="absolute left-0 top-full pt-2.5 z-50 min-w-[240px]"
                      >
                        <div className="rounded-3xl bg-white border border-line shadow-[0_20px_50px_rgba(7,38,61,0.14)] p-2">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-2xl px-3.5 py-2.5 hover:bg-sky-mist/70 transition-colors group"
                            >
                              <div className="text-sm font-semibold text-navy group-hover:text-brand-blue flex items-center justify-between gap-2">
                                <span>{sub.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                              </div>
                              {sub.description && (
                                <p className="text-xs text-muted mt-0.5 leading-snug">
                                  {sub.description}
                                </p>
                              )}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/donate"
              className="hidden sm:inline-flex items-center gap-2.5 rounded-full btn-skeu-yellow text-navy font-bold text-sm pl-5 pr-1.5 py-1.5 transition-all group"
            >
              <span>Donate</span>
              <span className="w-8 h-8 rounded-full badge-skeu-dark text-sun-yellow flex items-center justify-center transition-transform duration-200 group-hover:rotate-6 group-hover:scale-105">
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.4} />
              </span>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full btn-skeu-ghost text-white transition-all cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 xl:hidden bg-navy/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto h-full w-full max-w-[380px] bg-white shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-line">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center rounded-full bg-navy px-4 py-2"
                >
                  <SukrupaLogo className="w-[122px] h-auto" />
                </Link>
                <button
                  type="button"
                  aria-label="Close navigation"
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 rounded-full bg-cloud flex items-center justify-center text-navy"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.matchPrefix);
                  const expanded = mobileExpanded === item.label;
                  return (
                    <div key={item.label} className="rounded-2xl overflow-hidden">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex-1 px-4 py-3 text-[16px] font-semibold rounded-2xl transition-colors ${
                            active ? "bg-sky-mist text-navy" : "text-navy hover:bg-cloud"
                          }`}
                        >
                          {item.label}
                        </Link>
                        {item.children && (
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-label={`Toggle ${item.label} links`}
                            onClick={() =>
                              setMobileExpanded(expanded ? null : item.label)
                            }
                            className="p-3 text-muted hover:text-navy"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                expanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>
                      {item.children && expanded && (
                        <div className="pl-5 pr-3 pb-2 space-y-0.5">
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className="block px-3 py-2 rounded-xl text-sm text-muted hover:text-navy hover:bg-cloud transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="p-4 border-t border-line bg-cloud/60">
                <Link
                  href="/donate"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-between rounded-full bg-sun-yellow text-navy font-bold pl-6 pr-2 py-2.5 shadow-sm"
                >
                  <span>Donate today</span>
                  <span className="w-9 h-9 rounded-full bg-navy text-sun-yellow flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
