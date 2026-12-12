import { cn, Link } from "@heroui/react";
import type { Position } from "@/types";

/** Company name followed by a link to its website, under a position's role. */
export const PositionCompany = ({
  position,
  className,
}: {
  position: Position;
  className?: string;
}) => (
  <span className={cn("text-default-600", className)}>
    {`${position.name} · `}
    <Link
      href={position.url}
      isExternal={!position.url.startsWith("/")}
      className="text-medium"
    >
      {position.urlText}
    </Link>
  </span>
);
