"use client";

import { cn } from "@heroui/react";
import Image from "next/image";
import { useState } from "react";
import { HideOnScroll } from "../animations/HideOnScroll";
import { Reveal } from "../animations/Reveal";
import { SlideIn } from "../animations/SlideIn";

type SubpageHeaderProps = {
  heading: string;
  subheading: string;
  imgSrc: string;
  imgWidth: number;
  imgHeight: number;
  /**
   * The image is a transparent cut-out: text goes left on mobile and the image
   * sits next to the text. Otherwise the image is a photo on the right edge,
   * faded into the background.
   */
  cutout?: boolean;
  /** Small link-like action after the heading, e.g. the CV "[.pdf]" joke. */
  headingAction?: { label: string; onPress: () => void };
};

/** Header band of a subpage: title, subtitle and an illustration. */
export const SubpageHeader = ({
  heading,
  subheading,
  imgSrc,
  imgWidth,
  imgHeight,
  cutout = false,
  headingAction,
}: SubpageHeaderProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <HideOnScroll variant="hero">
      <div className="relative flex min-h-hero w-full items-center justify-start overflow-hidden border-b border-divider sm:justify-center">
        <div
          className={cn(
            "z-10 flex flex-col gap-2 px-6 sm:w-4/5",
            cutout
              ? "w-2/3 items-start pr-0 sm:items-center sm:px-0"
              : "w-full items-center",
          )}
        >
          <Reveal slide>
            <h1 className="type-page-title text-center">
              {heading}
              {headingAction && (
                <button
                  type="button"
                  onClick={headingAction.onPress}
                  className="ml-[0.25em] hidden text-primary hover:underline md:inline-block"
                >
                  {headingAction.label}
                </button>
              )}
            </h1>
          </Reveal>
          <Reveal slide>
            <p className={cn("type-section", !cutout && "text-center")}>
              {subheading}
            </p>
          </Reveal>
        </div>
        <div className="w-0 sm:w-1/5" />
        <SlideIn
          from={75}
          play={imageLoaded}
          className="absolute h-full w-full"
        >
          <div className="relative h-full w-full">
            <Image
              src={imgSrc}
              alt=""
              width={imgWidth}
              height={imgHeight}
              priority
              onLoad={() => setImageLoaded(true)}
              className={cn(
                "absolute bottom-0 block h-full w-auto transition-[right] duration-1000 max-md:max-h-full max-md:max-w-none",
                cutout
                  ? "-right-20 sm:right-0 lg:right-52 xl:right-72 2xl:right-[28rem]"
                  : "-right-52 md:right-0",
              )}
            />
          </div>
        </SlideIn>
        {!cutout && (
          <div
            className="absolute -right-52 bottom-0 block bg-gradient-to-l from-transparent to-background to-90% transition-[right] duration-1000 md:right-0"
            style={{ width: imgWidth, height: imgHeight }}
            aria-hidden="true"
          />
        )}
      </div>
    </HideOnScroll>
  );
};
