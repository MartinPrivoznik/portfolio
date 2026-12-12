import Image from "next/image";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import heroImg from "@/public/images/hero-min.webp";
import { HideOnScroll } from "../animations/HideOnScroll";
import { SlideIn } from "../animations/SlideIn";
import { HeroText } from "./HeroText";

/** Home page header: greeting and main links on the left, portrait on the right. */
export const Hero = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
  <HideOnScroll variant="hero" className="pt-16">
    <div className="relative flex min-h-hero w-full border-b border-divider px-5 md:px-24">
      <div className="hidden w-1/6 lg:block" />
      <div className="flex w-2/3 items-center justify-center lg:w-3/6">
        <HeroText lang={lang} />
      </div>
      <SlideIn className="absolute -right-14 bottom-0 flex h-full w-full justify-end lg:relative lg:w-2/6"
      >
        <Image
          src={heroImg}
          alt={t(siteConfig.name)}
          width={800}
          height={600}
          priority
          className="absolute bottom-0 transition-[right] duration-1000 max-lg:max-h-full max-lg:w-auto lg:relative"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </SlideIn>
      <div className="hidden w-1/6 lg:block" />
    </div>
  </HideOnScroll>
);
};
