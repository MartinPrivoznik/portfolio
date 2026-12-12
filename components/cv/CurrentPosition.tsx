import { siteConfig } from "@/config/site";
import { RevealSlide } from "../animations/RevealSlide";
import { subtitle } from "../primitives";
import { Reveal } from "../animations/Reveal";
import { Chip, Link } from "@heroui/react";
import { useTranslation } from "@/app/i18n";
import { CompanyLogo } from "./CompanyLogo";

export const CvCurrentPosition = async (props: { lang: string }) => {
  const { t } = await useTranslation(props.lang);
  return (
    <div className="flex flex-col items-center w-full h-full">
      <RevealSlide width="fit-content">
        <h3 className={subtitle({ class: "mt-2 text-center" })}>
          {t("currentPositions")}
        </h3>
      </RevealSlide>
      <div className="flex flex-col flex-1 w-full max-w-[600px] px-5 pt-6 pb-5 lg:pb-0 gap-3">
        {siteConfig.currentPositions.map((s, i) => (
          <Reveal fullWidth className="flex-1" key={i}>
            <div className="group flex flex-col h-full rounded-xl p-5 bg-gradient-to-r from-default-50/40 to-default-100/40 border border-default-200/40 hover:border-primary/30 hover:shadow-sm transition-all duration-300">
              <div className="flex items-center gap-4">
                <CompanyLogo src={s.logoUrl} name={s.name} size="lg" />
                <div className="flex flex-col min-w-0">
                  <h4 className="text-lg font-semibold leading-snug">
                    {t(s.role)}
                  </h4>
                  <span className="text-default-600">
                    {s.name} ·{" "}
                    <Link
                      href={s.url}
                      isExternal={!s.url.startsWith("/")}
                      className="text-medium"
                    >
                      {s.urlText}
                    </Link>
                  </span>
                  <span className="text-small text-default-500">
                    {t(s.period)} - {t(s.length)}
                  </span>
                </div>
              </div>
              <p className="pt-4 sm:text-justify text-default-700">
                {t(s.description)}
              </p>
              <div className="flex gap-2 flex-wrap mt-auto pt-5">
                {s.skills.map((skill, j) => (
                  // @ts-ignore
                  <Chip key={j} color={skill.importance}>
                    {skill.text}
                  </Chip>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
