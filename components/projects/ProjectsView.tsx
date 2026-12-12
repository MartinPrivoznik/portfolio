"use client";

import { Button } from "@heroui/react";
import { useState } from "react";
import { useTranslation } from "@/app/i18n/client";
import { Reveal } from "../animations/Reveal";
import { SubpageHeader } from "../shared/SubpageHeader";
import { PageSection } from "../ui/PageSection";

type ProjectsViewProps = {
  /** Server-rendered lists, so only the switch itself runs on the client. */
  realProjects: React.ReactNode;
  uselessProjects: React.ReactNode;
};

/** Projects page body; a button switches between real and "useless" projects. */
export const ProjectsView = ({
  realProjects,
  uselessProjects,
}: ProjectsViewProps) => {
  const { t } = useTranslation();
  const [showUseless, setShowUseless] = useState(false);

  return (
    <>
      <SubpageHeader
        heading={t(showUseless ? "uselessProjects" : "projects")}
        subheading={t(
          showUseless ? "uselessProjectsSubheading" : "projectsSubheading",
        )}
        imgSrc="/images/programmingHead-min.webp"
        imgWidth={500}
        imgHeight={300}
      />
      <PageSection>
        <Reveal>
          <Button
            color="primary"
            variant="flat"
            radius="full"
            className="font-semibold"
            onPress={() => setShowUseless(!showUseless)}
          >
            {t(showUseless ? "showUsefulProjects" : "showUselessProjects")}
          </Button>
        </Reveal>
        {showUseless ? uselessProjects : realProjects}
      </PageSection>
    </>
  );
};
