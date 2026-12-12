"use client";

import { useEffect, useState } from "react";

// Must match the sprite in styles/midfing.css.
const imageCount = 24;
const imageWidth = 250;

/** Sprite animation whose frame follows the mouse across the middle 60 % of the page. */
export const MiddleFinger = () => {
  const [backgroundPositionX, setBackgroundPositionX] = useState(0);

  useEffect(() => {
    const onMouseMove = ({ clientX }: MouseEvent) => {
      const width = document.body.clientWidth;
      const left = width * 0.2;
      const boundsWidth = width * 0.6;
      const position = clientX - left;
      if (position <= 0 || position >= boundsWidth) return;

      const frame = Math.floor(position / (boundsWidth / imageCount));
      setBackgroundPositionX(-frame * imageWidth);
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return <div className="midfing" style={{ backgroundPositionX }} />;
};
