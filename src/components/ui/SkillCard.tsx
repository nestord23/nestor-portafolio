import { m, type Variants } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { EASE_OUT, VIEWPORT_ONCE, riseInStaggered } from "../../lib/animations";
import { Chip } from "./Chip";

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

interface SkillCardProps {
  category: SkillCategory;
  index: number;
}

const titleVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: EASE_OUT } },
};

export const SkillCard = ({ category, index }: SkillCardProps) => {
  const Icon = category.icon;

  return (
    <m.article
      variants={riseInStaggered(index)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="brutal-card flex h-full flex-col gap-4 p-6 text-ink transition-transform duration-200 hover:-translate-y-1"
    >
      <div className="flex items-center gap-3 border-b-2 border-ink pb-3">
        <Icon size={24} strokeWidth={2.5} aria-hidden="true" />
        <h3 className="title-md uppercase">{category.title}</h3>
      </div>
      <m.div
        variants={titleVariants}
        className="flex flex-wrap gap-2"
      >
        {category.skills.map((skill) => (
          <Chip key={skill} inner tone="paper">
            {skill}
          </Chip>
        ))}
      </m.div>
    </m.article>
  );
};
