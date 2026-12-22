"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageSquare } from "lucide-react";
import { aiAssistantConfig } from "@/Constants/data";
import { AssistantPanel } from "@/Components/AI/AssistantPanel";
import { ARCHITECTURAL_EASE } from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";
import { cn } from "@/lib/utils";

export function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={aiAssistantConfig.floatingButtonLabel}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        className={cn(
          "fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-ink shadow-lg transition-[background-color,box-shadow,opacity] duration-200 hover:bg-[#9c5d3b] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy",
          !open && !prefersReducedMotion && "animate-float-gentle",
          open && "opacity-0 pointer-events-none"
        )}
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        <span>{aiAssistantConfig.floatingButtonLabel}</span>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={aiAssistantConfig.cardTitle}
            className="fixed inset-0 z-50 flex justify-end"
          >
            <motion.button
              type="button"
              aria-label={aiAssistantConfig.closeLabel}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-navy-surface/60 backdrop-blur-[2px]"
            />

            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%", opacity: 0.85 }}
              animate={{ x: 0, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%", opacity: 0.85 }}
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.34,
                ease: ARCHITECTURAL_EASE,
              }}
              className="relative z-10 h-full w-full max-w-md shadow-2xl"
            >
              <AssistantPanel variant="drawer" onClose={() => setOpen(false)} />
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
