"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { ARCHITECTURAL_EASE } from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <motion.div
      key={pathname}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}
