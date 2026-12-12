import { siteConfig } from "@/config/site";
import Image from "next/image";
import { getTranslation } from "@/app/i18n";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SurfaceCard } from "../ui/SurfaceCard";

export const Techstack = async ({ lang }: { lang: string }) => {
  const { t } = await getTranslation(lang);
  const { techstack } = siteConfig.services;

  const categories = [
    { title: t("frameworks"), items: techstack.frameworks },
    { title: t("programmingLanguages"), items: techstack.programmingLanguages },
    { title: t("databases"), items: techstack.databases },
    { title: t("automation"), items: techstack.automation },
  ];

  return (
    <div className="flex flex-col items-center w-full">
      <SectionHeading>{t("techstack")}</SectionHeading>
      {/* Full width on phones; from `sm` the panel hugs its icons. */}
      <Reveal className="w-full sm:w-auto">
        <div className="w-full space-y-3 pt-4">
          {categories.map((category, i) => (
            <SurfaceCard
              key={i}
              padding="compact"
              className="gap-2 sm:flex-row sm:items-center sm:gap-3"
            >
              <h3 className="type-label min-w-32 sm:min-w-36">
                {category.title}
              </h3>
              <div className="flex items-center gap-2 flex-wrap">
                {category.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group/tech relative"
                    title={tech.name}
                  >
                    <div className="p-2 rounded-lg bg-content1/50 hover:bg-content1 transition-all duration-300 hover:scale-110 hover:shadow-md border border-transparent hover:border-primary/20">
                      <Image
                        src={tech.iconPath}
                        alt={tech.name}
                        width={32}
                        height={32}
                        className="size-8 object-contain grayscale group-hover/tech:grayscale-0 transition-all duration-300"
                      />
                    </div>
                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-foreground text-background text-tiny font-medium rounded-md opacity-0 group-hover/tech:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-10 shadow-lg">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </SurfaceCard>
          ))}
        </div>
      </Reveal>
    </div>
  );
};
