import { useTranslation } from "@/app/i18n";
import { Reveal } from "../animations/Reveal";
import { CtaLink } from "../ui/CtaLink";

/** Greeting, tagline and the two main calls to action of the home page. */
export const HeroText = async ({ lang }: { lang: string }) => {
  const { t } = await useTranslation(lang);
  return (
    <div className="flex flex-col gap-3 py-3">
      <Reveal slide>
        <h1 className="type-display">
          {`${t("helloIm")}\u00a0`}
          <span className="text-primary">{t("martin")}</span>
        </h1>
      </Reveal>
      <Reveal slide>
        <p className="type-section">{t("heroSubheading1")}</p>
      </Reveal>
      <Reveal slide>
        <div className="flex flex-wrap gap-3 pt-2">
          <CtaLink lang={lang} href="/cv">
            {t("cv")}
          </CtaLink>
          <CtaLink lang={lang} href="/contact" variant="secondary">
            {t("contactMe")}
          </CtaLink>
        </div>
      </Reveal>
    </div>
  );
};
