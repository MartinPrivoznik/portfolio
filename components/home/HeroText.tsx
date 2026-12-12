import { getTranslation } from "@/app/i18n";
import { Reveal } from "../animations/Reveal";
import { CtaLink } from "../ui/CtaLink";

// Narrower buttons on phones, so both fit on one line next to the portrait.
const compactOnMobile = "max-sm:min-w-16 max-sm:px-3";

/** Greeting, tagline and the two main calls to action of the home page. */
export const HeroText = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  return (
    <>
      <Reveal slide once>
        <h1 className="type-display">
          {`${t("helloIm")}\u00a0`}
          <span className="text-primary">{t("martin")}</span>
        </h1>
      </Reveal>
      <Reveal slide once>
        <p className="type-section">{t("heroSubheading1")}</p>
      </Reveal>
      <Reveal slide once>
        <div className="flex flex-wrap gap-2 pt-2 sm:gap-3">
          <CtaLink lang={lang} href="/cv" className={compactOnMobile}>
            {t("cv")}
          </CtaLink>
          <CtaLink
            lang={lang}
            href="/contact"
            variant="secondary"
            className={compactOnMobile}
          >
            {t("contactMe")}
          </CtaLink>
        </div>
      </Reveal>
    </>
  );
};
