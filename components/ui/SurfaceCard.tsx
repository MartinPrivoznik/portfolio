import { cn, tv } from "@heroui/react";
import type { VariantProps } from "tailwind-variants";

const surfaceCard = tv({
  base: "surface-card group flex flex-col",
  variants: {
    padding: {
      // Same side padding as `md`, but short rows (techstack) stay low.
      compact: "px-4 py-3 sm:px-5",
      md: "p-4 sm:p-5",
      lg: "p-4 sm:p-6",
    },
  },
  defaultVariants: { padding: "md" },
});

type SurfaceCardProps = VariantProps<typeof surfaceCard> & {
  children: React.ReactNode;
  className?: string;
};

/** Bordered gradient card. Its `group` lets children react to hovering the card. */
export const SurfaceCard = ({
  children,
  padding,
  className,
}: SurfaceCardProps) => (
  <div className={cn(surfaceCard({ padding }), className)}>{children}</div>
);
