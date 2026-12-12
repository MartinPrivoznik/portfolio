import { Chip, cn } from "@heroui/react";
import type { SkillTag } from "@/types";

type SkillChipsProps = {
  skills: SkillTag[];
  size?: "sm" | "md";
  className?: string;
};

/** Technologies used in a position, main ones highlighted in the primary colour. */
export const SkillChips = ({ skills, size = "md", className }: SkillChipsProps) => (
  <ul className={cn("flex flex-wrap gap-2", className)}>
    {skills.map((skill) => (
      <li key={skill.text}>
        <Chip
          size={size}
          variant={size === "sm" ? "flat" : "solid"}
          color={skill.importance}
        >
          {skill.text}
        </Chip>
      </li>
    ))}
  </ul>
);
