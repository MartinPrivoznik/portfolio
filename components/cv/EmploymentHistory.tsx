import { siteConfig } from "@/config/site";
import { RevealSlide } from "../animations/RevealSlide";
import { subtitle } from "../primitives";
import { Reveal } from "../animations/Reveal";
import { Chip, Link } from "@heroui/react";
import { useTranslation } from "@/app/i18n";
import { CompanyLogo } from "./CompanyLogo";

export const CvEmploymentHistory = async (props: { lang: string }) => {
  const { t } = await useTranslation(props.lang);
  const items = siteConfig.experiences;
  return (
    <div className="flex flex-col items-center w-full max-w-[900px]">
      <RevealSlide width="fit-content">
        <h3 className={subtitle({ class: "mt-2 text-center" })}>
          {t("employmentHistory")}
        </h3>
      </RevealSlide>
      <ol className="w-full px-5 mt-6">
        {items.map((s, i) => (
          <li key={i} className="relative pl-8 sm:pl-10 pb-8 last:pb-2">
            {/* timeline line, stops at the last item's dot */}
            {i < items.length - 1 && (
              <span
                className="absolute left-[7px] top-8 bottom-0 w-0.5 bg-default-200"
                aria-hidden="true"
              />
            )}
            <span
              className="absolute left-0 top-6 block h-4 w-4 rounded-full bg-primary ring-4 ring-primary/20"
              aria-hidden="true"
            />
            <Reveal fullWidth>
              <div className="group flex flex-col rounded-xl p-5 sm:p-6 bg-gradient-to-r from-default-50/40 to-default-100/40 border border-default-200/40 hover:border-primary/30 hover:shadow-sm transition-all duration-300">
                <div className="flex items-start gap-4">
                  <CompanyLogo src={s.logoUrl} name={s.name} />
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-x-4 gap-y-1 flex-1 min-w-0">
                    <div className="flex flex-col min-w-0">
                      <h4 className="text-lg font-semibold leading-snug">
                        {t(s.role)}
                      </h4>
                      <span className="text-default-600">
                        {s.name} ·{" "}
                        <Link
                          href={s.url}
                          isExternal
                          className="text-medium"
                        >
                          {s.urlText}
                        </Link>
                      </span>
                    </div>
                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-1 shrink-0 text-small text-default-500">
                      <span className="whitespace-nowrap">{t(s.period)}</span>
                      <span className="sm:hidden" aria-hidden="true">·</span>
                      <span className="whitespace-nowrap">{t(s.length)}</span>
                    </div>
                  </div>
                </div>
                <p className="pt-4 leading-relaxed text-default-700">
                  {t(s.description)}
                </p>
                {s.skills.length > 0 && (
                  <div className="flex gap-2 flex-wrap pt-4">
                    {s.skills.map((skill, j) => (
                      <Chip
                        key={j}
                        size="sm"
                        variant="flat"
                        // @ts-ignore
                        color={skill.importance}
                      >
                        {skill.text}
                      </Chip>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
};
