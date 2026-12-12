import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  Image,
} from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import type { Position } from "@/types";
import { Reveal } from "../animations/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SkillChips } from "../ui/SkillChips";

type PositionCardsProps = {
  lang: string;
  title: string;
  positions: Position[];
};

/** Home page overview of positions as a wrapping row of cards. */
export const PositionCards = async ({
  lang,
  title,
  positions,
}: PositionCardsProps) => {
  const { t } = await getTranslation(lang);
  return (
    <div className="flex w-full flex-col items-center">
      <SectionHeading>{title}</SectionHeading>
      <div className="flex flex-wrap justify-center gap-5 pt-4">
        {positions.map((position) => (
          <Reveal key={position.name}>
            <Card className="h-full max-w-card border-1 border-divider dark:border-0">
              <CardHeader className="flex gap-3">
                <Image
                  alt=""
                  height={40}
                  radius="sm"
                  src={position.logoUrl}
                  width={40}
                />
                <div className="flex flex-col">
                  <h3 className="type-card-title">
                    {t("positionAt", {
                      role: t(position.role),
                      company: position.name,
                    })}
                  </h3>
                  <p className="type-meta">{position.urlText}</p>
                </div>
              </CardHeader>
              <Divider />
              <CardBody className="h-full gap-5">
                <p className="type-body">{t(position.description)}</p>
                <SkillChips skills={position.skills} className="mt-auto" />
              </CardBody>
              <Divider />
              <CardFooter>
                <p className="type-meta">
                  {t(position.period)} · {t(position.length)}
                </p>
              </CardFooter>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
