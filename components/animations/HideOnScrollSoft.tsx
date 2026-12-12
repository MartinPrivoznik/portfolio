"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const HideOnScrollSoft = (props: {
  children: React.ReactNode;
  fullWidth?: boolean;
}) => {
  const targetRef = useRef(null);
  // Track the element's bottom edge, not its height, so tall sections
  // stay visible until their end scrolls into the top part of the viewport.
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end 0.35", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  return (
    <motion.div
      className={props.fullWidth ? "w-full" : ""}
      style={{ opacity }}
      ref={targetRef}
    >
      <motion.div className="h-full" style={{ scale }}>{props.children}</motion.div>
    </motion.div>
  );
};
