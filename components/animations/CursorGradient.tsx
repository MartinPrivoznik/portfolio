"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Soft light that follows the mouse across the page. Desktop dark mode only:
 * on a light background it would be invisible.
 */
export const CursorGradient = () => {
  const [position, setPosition] = useState<{ x: number; y: number }>();
  const lastClientY = useRef<number>(undefined);

  useEffect(() => {
    const onMouseMove = ({ clientX, clientY }: MouseEvent) => {
      lastClientY.current = clientY;
      setPosition({ x: clientX, y: clientY + window.scrollY });
    };
    const onScroll = () => {
      if (lastClientY.current === undefined) return;
      const y = lastClientY.current + window.scrollY;
      setPosition((current) => current && { ...current, y });
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden opacity-10 transition duration-300 md:dark:block lg:absolute"
      style={
        position && {
          backgroundImage: `radial-gradient(300px at ${position.x}px ${position.y}px, white, transparent 80%)`,
        }
      }
    />
  );
};
