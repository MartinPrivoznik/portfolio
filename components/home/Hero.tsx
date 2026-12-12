import Image from "next/image";
import { getTranslation } from "@/app/i18n";
import { siteConfig } from "@/config/site";
import heroImg from "@/public/images/hero-min.webp";
import { HeroBand, heroCutoutImageClass } from "../ui/HeroBand";
import { HeroText } from "./HeroText";

/** Home page header: greeting and main links on the left, portrait on the right. */
export const Hero = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <HeroBand
      size="large"
      media={
        <Image
          src={heroImg}
          alt={t(siteConfig.name)}
          priority
          className={heroCutoutImageClass}
          sizes="(max-width: 768px) 40vw, 25vw"
        />
      }
    >
      <HeroText lang={lang} />
    </HeroBand>
  );
};
