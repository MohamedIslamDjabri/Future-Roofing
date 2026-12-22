"use client";

import { MotionConfig } from "motion/react";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <MotionConfig reducedMotion={prefersReducedMotion ? "always" : "never"}>
      {children}
    </MotionConfig>
  );
}
