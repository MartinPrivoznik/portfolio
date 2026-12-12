import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  cn,
  Divider,
  Image,
} from "@heroui/react";
import { getTranslation } from "@/app/i18n";
import type { Position } from "@/types";
import { Reveal } from "../animations/Reveal";
import { PositionCompany } from "../shared/PositionCompany";
import { SectionHeading } from "../ui/SectionHeading";
import { SkillChips } from "../ui/SkillChips";

type PositionCardsProps = {
  lang: string;
  title: string;
  positions: Position[];
  /**
   * - `1`: a single column filling its container, e.g. half of a row.
   * - `2`: two cards per row from `lg`; an odd last card is centred.
   */
  columns?: 1 | 2;
};

/** Home page overview of positions as a grid of cards. */
export const PositionCards = async ({
  lang,
  title,
  positions,
  columns = 1,
}: PositionCardsProps) => {
  const { t } = await getTranslation(lang);
  return (
    <div className="flex w-full flex-col items-center">
      <SectionHeading>{title}</SectionHeading>
      <div
        className={cn(
          "grid w-full gap-5 pt-4",
          // Four tracks with cards spanning two, so a lone last card can start
          // in the second track and sit exactly in the middle.
          columns === 2 && "max-w-wide lg:grid-cols-4",
        )}
      >
        {positions.map((position) => (
          <Reveal
            key={position.name}
            className={cn(
              columns === 2 && "lg:col-span-2 lg:last:odd:col-start-2",
            )}
          >
            <Card className="h-full border-1 border-divider dark:border-0">
              <CardHeader className="flex gap-3">
                <Image
                  alt=""
                  height={40}
                  radius="sm"
                  src={position.logoUrl}
                  width={40}
                />
                <div className="flex min-w-0 flex-col">
                  <h3 className="type-card-title">{t(position.role)}</h3>
                  <PositionCompany position={position} />
                </div>
              </CardHeader>
              <Divider />
              <CardBody className="h-full gap-5">
                <p>{t(position.description)}</p>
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
