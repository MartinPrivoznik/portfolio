import { cn } from "@heroui/react";
import { HideOnScroll } from "../animations/HideOnScroll";
import { SlideIn } from "../animations/SlideIn";

/**
 * Cutout portrait sizing. On mobile the column is too narrow to fit the
 * portrait by width (it would end up small at the bottom), so it is sized by
 * height, pushed to the right edge (`ml-auto`), and may run past it on the
 * narrowest screens. From `md` it fits the column.
 */
export const heroCutoutImageClass =
  "ml-auto h-4/5 w-auto max-w-none md:h-full md:w-full md:max-w-full md:object-contain md:object-right-bottom";

type HeroBandProps = {
  /** Text column: title, subtitle and optional actions. */
  children: React.ReactNode;
  /**
   * Image for the right column. A photo fills it (`h-full w-full` with `object-*`);
   * a cutout uses `heroCutoutImageClass`.
   */
  media: React.ReactNode;
  /**
   * - `cutout`: transparent portrait standing on the bottom border, next to the text.
   * - `photo`: rectangular photo, faded into the background on both sides;
   *   on mobile it sits dimmed behind the text.
   */
  mediaKind?: "cutout" | "photo";
  size?: "default" | "large";
  /** Hold the image's slide-in until it has loaded. */
  mediaReady?: boolean;
};

/**
 * Page header band shared by every page. Its edges match the navbar's
 * (`max-w-shell` + `px-6`), so the title starts under the logo on every page.
 */
export const HeroBand = ({
  children,
  media,
  mediaKind = "cutout",
  size = "default",
  mediaReady = true,
}: HeroBandProps) => {
  const cutout = mediaKind === "cutout";
  return (
    // The border stays outside HideOnScroll, so it keeps the full width while the band shrinks.
    <div className="relative overflow-hidden border-b border-divider">
      <HideOnScroll variant="hero">
        <div className="mx-auto w-full max-w-shell px-6">
          <div
            className={cn(
              "relative flex w-full",
              // On mobile the text sets the height; a tall minimum only adds empty space.
              size === "large" ? "min-h-hero md:min-h-hero-lg" : "min-h-hero",
            )}
          >
            <div
              className={cn(
                "z-10 flex flex-col justify-center gap-3 py-8 pr-2 md:py-10 md:pr-4",
                // Between `sm` and `lg` the text needs the room more than the portrait.
                cutout ? "w-3/5 sm:w-2/3 lg:w-3/5" : "w-full md:w-1/2",
              )}
            >
              {children}
            </div>
            {/* Absolute, so the image never sets the band height: the text and min height do. */}
            <div
              className={cn(
                "absolute inset-y-0 right-0",
                cutout
                  ? "w-2/5 pt-6 sm:w-1/3 lg:w-2/5"
                  : "w-full opacity-40 md:w-3/5 md:opacity-100",
              )}
            >
              {/* The fades travel with the image, so its edges never show while it slides in. */}
              <SlideIn
                from={40}
                play={mediaReady}
                className={cn(
                  "relative h-full w-full",
                  cutout && "flex items-end",
                )}
              >
                {media}
                {!cutout && (
                  <>
                    <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-background to-transparent" />
                    <div className="absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent" />
                  </>
                )}
              </SlideIn>
            </div>
          </div>
        </div>
      </HideOnScroll>
    </div>
  );
};
