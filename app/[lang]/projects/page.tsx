import { ProjectsView } from "@/components/projects/ProjectsView";
import { RealProjects } from "@/components/projects/RealProjects";
import { UselessProjects } from "@/components/projects/UselessProjects";
import { buildPageMetadata } from "@/helpers/metadata";
import type { LocaleParams } from "@/types";

export const generateMetadata = async ({ params }: LocaleParams) =>
  buildPageMetadata({
    lang: (await params).lang,
    path: "/projects",
    titleKey: "projects",
    descriptionKey: "projectsDescription",
  });

export default async function ProjectsPage({ params }: LocaleParams) {
  const { lang } = await params;
  return (
    <ProjectsView
      realProjects={<RealProjects lang={lang} />}
      uselessProjects={<UselessProjects lang={lang} />}
    />
  );
}
