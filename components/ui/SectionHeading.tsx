import { cn } from "@heroui/react";
import { Reveal } from "../animations/Reveal";

type SectionHeadingProps = {
  children: React.ReactNode;
  as?: "h2" | "h3";
  align?: "center" | "start";
  className?: string;
};

/** Heading of a page section, revealed with the primary wipe. */
export const SectionHeading = ({
  children,
  as: Tag = "h2",
  align = "center",
  className,
}: SectionHeadingProps) => (
  <Reveal slide className={cn(align === "center" && "mx-auto", className)}>
    <Tag
      className={cn("type-section my-2", align === "center" && "text-center")}
    >
      {children}
    </Tag>
  </Reveal>
);
