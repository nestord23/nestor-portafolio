import type { LucideIcon } from "lucide-react";
import type { Tone } from "./BrutalButton";

const TONES: Record<Tone, string> = {
  wine: "bg-cavs-wine text-paper",
  gold: "bg-cavs-gold text-ink",
  paper: "bg-paper-muted text-ink",
  navy: "bg-cavs-navy text-paper",
  white: "bg-white text-ink",
};

interface ChipProps {
  children: string;
  tone?: Tone;
  icon?: LucideIcon;
  inner?: boolean;
  className?: string;
}

export const Chip = ({
  children,
  tone = "gold",
  icon: Icon,
  inner = false,
  className = "",
}: ChipProps) => (
  <span className={`${inner ? "chip-inner" : "chip"} ${TONES[tone]} ${className}`}>
    {Icon && <Icon size={13} strokeWidth={2} aria-hidden="true" />}
    {children}
  </span>
);
