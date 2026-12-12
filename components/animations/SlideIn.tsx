"use client";

import { motion } from "framer-motion";

type SlideInProps = {
  children: React.ReactNode;
  /** Horizontal start offset in px; negative slides in from the left. */
  from?: number;
  /** Start the animation only when this becomes true, e.g. after an image loads. */
  play?: boolean;
  className?: string;
};

/** Slides and fades its content in horizontally on mount. */
export const SlideIn = ({
  children,
  from = -30,
  play = true,
  className,
}: SlideInProps) => (
  <motion.div
    initial={{ opacity: 0, x: from }}
    animate={play ? { opacity: 1, x: 0 } : undefined}
    transition={{ duration: 0.5 }}
    className={className}
  >
    {children}
  </motion.div>
);
