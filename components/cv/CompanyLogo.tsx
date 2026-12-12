import { cn } from "@heroui/react";
import Image from "next/image";

/**
 * Company logo on a white tile, styled like the techstack icons:
 * greyscale by default, in colour when the surrounding `group` is hovered.
 * Decorative: the company name is always shown next to it.
 */
export const CompanyLogo = (props: { src: string; size?: "md" | "lg" }) => {
  const box = props.size === "lg" ? "size-16" : "size-12";
  const px = props.size === "lg" ? 64 : 48;

  return (
    <div
      className={cn(
        box,
        "shrink-0 overflow-hidden rounded-xl bg-white border border-default-200 shadow-sm transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-md",
      )}
    >
      <Image
        src={props.src}
        alt=""
        width={px}
        height={px}
        className="h-full w-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
      />
    </div>
  );
};
