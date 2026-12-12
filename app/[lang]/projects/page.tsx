"use client";

import { use } from "react";
import { useTranslation } from "@/app/i18n/client";
import { ProjectList } from "@/components/projects/ProjectList";
import { SubpageHeader } from "@/components/shared/SubpageHeader";
import { PageSection } from "@/components/ui/PageSection";
import IInternationalizedPageParams from "@/models/IInternationalizedPageParams";
import { useState } from "react";

export default function ProjectsPage({
  params,
}: {
  params: Promise<IInternationalizedPageParams>;
}) {
  const { lang } = use(params);
  const { t } = useTranslation();
  const [uselessProjects, setUselessProjects] = useState<boolean>(false);

  return (
    <>
      <SubpageHeader
        heading={`${uselessProjects ? `${t("Useless")} ` : ""}${t("projects")}`}
        subheading={`${t("showCaseOfSomeOfMy")} ${
          uselessProjects ? `${t("useless4pad")} ` : ""
        }${t("work")}`}
        imgSrc="/images/programmingHead-min.webp"
        imgWidth={500}
        imgHeight={300}
      />
      <PageSection>
        <ProjectList
          uselessProjects={uselessProjects}
          setUselessProjects={setUselessProjects}
          lang={lang}
        />
      </PageSection>
    </>
  );
}
