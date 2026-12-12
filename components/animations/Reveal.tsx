"use client";

import { cn } from "@heroui/react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 75 },
  visible: { opacity: 1, y: 0 },
};

const wipe = {
  hidden: { left: 0 },
  visible: { left: "100%" },
};

type RevealProps = {
  children: React.ReactNode;
  /** Adds a primary-coloured bar that wipes away to uncover the content. Used for headings. */
  slide?: boolean;
  className?: string;
  /** Play only the first time, e.g. in page headers that the visitor scrolls back to. */
  once?: boolean;
};

/** Fades its content up into place each time it scrolls into view. */
export const Reveal = ({
  children,
  slide = false,
  className,
  once = false,
}: RevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", slide && "w-fit", className)}
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate={controls}
        transition={{ duration: 0.5, delay: slide ? 0.3 : 0.2 }}
        className="flex h-full flex-col"
      >
        {children}
      </motion.div>
      {slide && (
        <motion.div
          variants={wipe}
          initial="hidden"
          animate={controls}
          transition={{ duration: 0.5, ease: "easeIn" }}
          className="absolute inset-y-1 right-0 z-20 bg-primary"
          aria-hidden="true"
        />
      )}
    </div>
  );
};
