import { cn } from "@heroui/react";
import Image from "next/image";

type CompanyLogoProps = {
  src: string;
  /** `lg` steps down to the `md` size on phones, where the header is only two lines. */
  size?: "md" | "lg";
  className?: string;
};

/**
 * Company logo on a white tile, styled like the techstack icons:
 * greyscale by default, in colour when the surrounding `group` is hovered.
 * Decorative: the company name is always shown next to it.
 */
export const CompanyLogo = ({
  src,
  size = "md",
  className,
}: CompanyLogoProps) => (
  <div
    className={cn(
      size === "lg" ? "size-12 sm:size-16" : "size-12",
      "shrink-0 overflow-hidden rounded-xl bg-white border border-default-200 shadow-sm transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-md",
      className,
    )}
  >
    <Image
      src={src}
      alt=""
      width={size === "lg" ? 64 : 48}
      height={size === "lg" ? 64 : 48}
      className="h-full w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
    />
  </div>
);
