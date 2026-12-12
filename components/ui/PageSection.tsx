import { cn } from "@heroui/react";

type PageSectionProps = {
  children: React.ReactNode;
  className?: string;
};

/** Main content area of a page, below its header. Owns the page's vertical rhythm. */
export const PageSection = ({ children, className }: PageSectionProps) => (
  <section
    className={cn(
      "container flex flex-col items-center gap-6 pb-8 pt-6 md:pb-12",
      className,
    )}
  >
    {children}
  </section>
);
