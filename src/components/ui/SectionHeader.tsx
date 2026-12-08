import { m } from "framer-motion";
import { riseIn, VIEWPORT_ONCE } from "../../lib/animations";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

export const SectionHeader = ({
  title,
  subtitle,
  titleClassName = "text-ink",
  subtitleClassName = "text-ink-muted",
}: SectionHeaderProps) => (
  <m.header
    variants={riseIn}
    initial="hidden"
    whileInView="visible"
    viewport={VIEWPORT_ONCE}
    className="mb-12"
  >
    <h2 className={`display-lg ${titleClassName}`}>{title}</h2>
    {subtitle && <p className={`body-lg mt-4 max-w-3xl ${subtitleClassName}`}>{subtitle}</p>}
  </m.header>
);
