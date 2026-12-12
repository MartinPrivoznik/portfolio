"use client";

import { cn } from "@heroui/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * - `hero`: page header band, fades out as soon as it starts leaving the top.
 * - `soft`: content sections, stay visible until their bottom edge reaches
 *   the upper third of the viewport, so tall sections don't fade early.
 */
const presets = {
  hero: {
    offset: ["start start", "end start"],
    opacity: [0, 0.5],
    scale: [0, 0.8],
    minScale: 0.8,
  },
  soft: {
    offset: ["end 0.35", "end start"],
    opacity: [0, 1],
    scale: [0, 1],
    minScale: 0.95,
  },
} as const;

type HideOnScrollProps = {
  children: React.ReactNode;
  variant?: keyof typeof presets;
  className?: string;
};

/** Fades and shrinks its content while it scrolls out at the top. */
export const HideOnScroll = ({
  children,
  variant = "soft",
  className,
}: HideOnScrollProps) => {
  const preset = presets[variant];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [...preset.offset],
  });
  const opacity = useTransform(scrollYProgress, [...preset.opacity], [1, 0]);
  const scale = useTransform(
    scrollYProgress,
    [...preset.scale],
    [1, preset.minScale],
  );

  return (
    <motion.div ref={ref} style={{ opacity }} className={cn("w-full", className)}>
      <motion.div style={{ scale }} className="h-full">
        {children}
      </motion.div>
    </motion.div>
  );
};
