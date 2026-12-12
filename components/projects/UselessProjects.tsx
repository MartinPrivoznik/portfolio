import { siteConfig } from "@/config/site";
import { Link, Image } from "@heroui/react";
import { Reveal } from "../animations/Reveal";
import { buildUrl } from "@/helpers/UrlBuilder";

export const UselessProjects = (props: { lang: string }) => {
  return (
    <div className="flex w-full flex-wrap justify-center gap-10 pt-2">
      {siteConfig.uselessProjects.map((p, i) => (
        <Reveal key={i}>
          <Link
            href={p.isExternal ? p.url : buildUrl(props.lang, p.url)}
            isExternal={p.isExternal}
          >
            <Image
              alt={p.url}
              className="max-h-72 rounded-xl object-cover"
              src={p.imgPath}
              height={270}
            />
          </Link>
        </Reveal>
      ))}
    </div>
  );
};
