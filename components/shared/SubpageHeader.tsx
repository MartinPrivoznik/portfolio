"use client";

import Image, { type StaticImageData } from "next/image";
import { cn } from "@heroui/react";
import { useState } from "react";
import { Reveal } from "../animations/Reveal";
import { HeroBand, heroCutoutImageClass } from "../ui/HeroBand";

type SubpageHeaderProps = {
  heading: string;
  subheading: string;
  /** Static import, so the URL changes with the file and no stale optimised copy is served. */
  image: StaticImageData;
  /**
   * The image is a transparent cut-out standing on the bottom border.
   * Otherwise it is a photo faded into the background.
   */
  cutout?: boolean;
  /** Which part of a photo stays visible when it is cropped, e.g. to keep a face in view. */
  photoPosition?: keyof typeof photoPositions;
  /** Small link-like action after the heading, e.g. the CV "[.pdf]" joke. */
  headingAction?: { label: string; onPress: () => void };
};

const photoPositions = {
  center: "object-center",
  "upper-right": "object-upper-right",
};

/** Header band of a subpage: title, subtitle and an illustration. */
export const SubpageHeader = ({
  heading,
  subheading,
  image,
  cutout = false,
  photoPosition = "center",
  headingAction,
}: SubpageHeaderProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <HeroBand
      mediaKind={cutout ? "cutout" : "photo"}
      mediaReady={imageLoaded}
      media={
        <Image
          src={image}
          alt=""
          priority
          // The files are already compressed for the web; optimising them again
          // re-encodes them a second time and leaves visible artefacts.
          unoptimized
          onLoad={() => setImageLoaded(true)}
          className={
            cutout
              ? heroCutoutImageClass
              : cn("h-full w-full object-cover", photoPositions[photoPosition])
          }
        />
      }
    >
      <Reveal slide once>
        <h1 className="type-page-title">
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
      <Reveal slide once>
        <p className="type-section">{subheading}</p>
      </Reveal>
    </HeroBand>
  );
};
