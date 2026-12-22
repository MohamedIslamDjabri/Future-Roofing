"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { companyInfo, headerCtas, navigationLinks } from "@/Constants/data";
import { SafeImage } from "@/Components/Common/SafeImage";
import { ARCHITECTURAL_EASE, snappySpring } from "@/Components/Layout/motionVariants";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 text-on-navy border-b transition-all duration-300",
        scrolled
          ? "bg-navy-surface/95 backdrop-blur-md border-white/15 shadow-lg"
          : "bg-navy border-white/10 shadow-sm"
      )}
    >
      <div
        className={cn(
          "max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-6 transition-[height] duration-300",
          scrolled ? "h-16 md:h-[72px]" : "h-16 md:h-20"
        )}
      >
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center gap-3 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
        >
          <div className="relative h-10 w-10 md:h-11 md:w-11 shrink-0 overflow-hidden rounded-sm border border-white/15 bg-navy-surface transition-transform duration-200 group-hover:scale-105">
            <SafeImage
              src={companyInfo.logoSrc}
              alt={companyInfo.logoAlt}
              fill
              sizes="44px"
              priority
              className="object-cover"
              fallbackLabel={companyInfo.shortName}
            />
          </div>
          <span className="font-display font-bold text-sm sm:text-base tracking-wide text-on-navy uppercase whitespace-nowrap shrink-0 transition-colors duration-200 group-hover:text-accent-bright">
            {companyInfo.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navigationLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright rounded-sm",
                  active
                    ? "text-on-navy"
                    : "text-navy-muted hover:text-on-navy"
                )}
              >
                {link.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={snappySpring}
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-1 h-0.5 bg-accent-bright rounded-full"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-1 h-0.5 bg-accent-bright/70 rounded-full origin-left scale-x-0 transition-transform duration-200 ease-out group-hover:scale-x-100"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={companyInfo.phoneHref}
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-on-navy hover:bg-white/10 hover:border-white/40 transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            <Phone
              className="h-4 w-4 text-accent-bright transition-transform duration-200 group-hover:-rotate-12"
              aria-hidden="true"
            />
            <span>{headerCtas.callLabel}</span>
          </a>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink hover:bg-[#9c5d3b] hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            <span>{headerCtas.quoteLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileMenuOpen ? headerCtas.closeMenuLabel : headerCtas.openMenuLabel}
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-white/20 text-on-navy hover:bg-white/10 transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright shrink-0"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileMenuOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {mobileMenuOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
            className="lg:hidden border-t border-white/10 bg-navy-surface px-4 pb-6 pt-4 shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navigationLinks.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: idx * 0.04,
                      ease: ARCHITECTURAL_EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "block px-3 py-3 rounded-md text-base font-medium transition-colors",
                        active
                          ? "bg-white/10 text-accent-bright"
                          : "text-on-navy-surface hover:bg-white/5"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href={companyInfo.phoneHref}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-3 text-sm font-semibold text-on-navy hover:bg-white/10 transition-colors active:scale-[0.98]"
              >
                <Phone className="h-4 w-4 text-accent-bright" aria-hidden="true" />
                <span>
                  {headerCtas.callMobilePrefix} {companyInfo.phoneDisplay}
                </span>
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-ink hover:bg-[#9c5d3b] transition-colors active:scale-[0.98]"
              >
                <span>{headerCtas.quoteLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
