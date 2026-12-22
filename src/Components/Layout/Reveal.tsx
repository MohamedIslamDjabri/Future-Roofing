"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import {
  ARCHITECTURAL_EASE,
  VIEWPORT_ONCE,
  cardRevealVariant,
} from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 20 }: RevealProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.45, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function StaggerGroup({ children, className, delay = 0 }: StaggerGroupProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const groupVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      variants={groupVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useSafeReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={cardRevealVariant} className={className}>
      {children}
    </motion.div>
  );
}

interface ParallaxBackdropProps {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}

export function ParallaxBackdrop({
  children,
  className,
  distance = 40,
}: ParallaxBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className="absolute -inset-y-12 inset-x-0 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 1.1,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useSafeReducedMotion();
  const count = useMotionValue(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (prefersReducedMotion) {
      node.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    if (!isInView) return;

    const controls = animate(count, target, {
      duration,
      ease: ARCHITECTURAL_EASE,
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${Math.round(latest)}${suffix}`;
        }
      },
    });

    return () => controls.stop();
  }, [count, duration, isInView, prefix, prefersReducedMotion, suffix, target]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {target}
      {suffix}
    </span>
  );
}
