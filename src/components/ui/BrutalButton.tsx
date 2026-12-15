import type { MouseEvent, ReactNode } from "react";

export type Tone = "wine" | "gold" | "paper" | "navy" | "white";

const TONES: Record<Tone, string> = {
  wine: "bg-cavs-wine text-paper",
  gold: "bg-cavs-gold text-ink",
  paper: "bg-paper text-ink",
  navy: "bg-cavs-navy text-paper",
  white: "bg-white text-ink",
};

interface BrutalButtonProps {
  children: ReactNode;
  tone?: Tone;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  href?: string;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const BrutalButton = ({
  children,
  tone = "wine",
  onClick,
  href,
  external = false,
  className = "",
  ariaLabel,
}: BrutalButtonProps) => {
  const classes = `brutal-btn ${TONES[tone]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel}>
      {children}
    </button>
  );
};
