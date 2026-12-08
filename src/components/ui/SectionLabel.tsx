import type { Tone } from "./BrutalButton";

const TONES: Record<Tone, string> = {
  wine: "bg-cavs-wine text-paper",
  gold: "bg-cavs-gold text-ink",
  paper: "bg-paper text-ink",
  navy: "bg-cavs-navy text-paper",
  white: "bg-white text-ink",
};

interface SectionLabelProps {
  children: string;
  tone?: Tone;
  className?: string;
}

export const SectionLabel = ({ children, tone = "wine", className = "" }: SectionLabelProps) => (
  <span className={`label-tag ${TONES[tone]} ${className}`}>{children}</span>
);
