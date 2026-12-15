import type { LucideIcon } from "lucide-react";
import {
  Atom,
  Blocks,
  Braces,
  Code2,
  Database,
  FileCode2,
  Server,
  Settings2,
} from "lucide-react";

const TECH_ICONS: Record<string, LucideIcon> = {
  React: Atom,
  JavaScript: FileCode2,
  TypeScript: Braces,
  "Node.js": Server,
  Rust: Settings2,
  Astro: Blocks,
  CSS3: Code2,
  HTML5: Code2,
  WebSockets: Server,
  MongoDB: Database,
};

interface TechIconProps {
  tech: string;
  size?: number;
  className?: string;
}

export const TechIcon = ({ tech, size = 16, className = "" }: TechIconProps) => {
  const Icon = TECH_ICONS[tech] ?? Code2;
  return (
    <Icon
      size={size}
      strokeWidth={2}
      aria-hidden="true"
      focusable="false"
      className={className}
    />
  );
};
