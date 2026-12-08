interface MarkProps {
  size?: number;
  className?: string;
}

export const LionMark = ({
  size = 48,
  className = "",
  primary = "#14110F",
  accent = "#14110F",
}: MarkProps & { primary?: string; accent?: string }) => (
  <svg
    viewBox="0 0 64 64"
    width={size}
    height={size}
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <g stroke="#14110F" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M8 56h48v5H8z" fill={primary} />
      <path d="M22 56V40c0-5 4-8 9-8h3c5 0 8 3 8 8v16z" fill={accent} />
      <path
        d="M13 28l5-9-2-9 8 4 6-10 6 10 8-4-2 9 5 9-8 5-3 7H24l-3-7z"
        fill={primary}
      />
      <path d="M25 27c3-3 11-3 14 0v10c0 5-3 8-7 8s-7-3-7-8z" fill={accent} />
      <path d="M24 14l2-7 4 5 4-6 4 6 4-5 2 7" />
      <path d="M28 31h.01M36 31h.01" strokeWidth={3.5} />
      <path d="M30 38h4" strokeWidth={2.5} />
      <path d="M43 52c7 0 10-6 8-11" strokeWidth={2.5} />
      <path d="M32 40v4M20 33l-4-4M44 33l4-4" strokeWidth={1.8} />
    </g>
  </svg>
);

interface RosaryProps extends MarkProps {
  count?: number;
  activeIndex?: number;
  orientation?: "horizontal" | "vertical";
  beadColor?: string;
  activeColor?: string;
}

export const Rosary = ({
  count = 5,
  activeIndex = -1,
  orientation = "horizontal",
  size = 20,
  className = "",
  beadColor = "#F5EFE0",
  activeColor = "#FDBB30",
}: RosaryProps) => {
  const step = 28;
  const length = count * step + 8;
  const horizontal = orientation === "horizontal";
  const viewBox = horizontal ? `0 0 ${length} 28` : `0 0 28 ${length}`;
  const coordinates = Array.from({ length: count }, (_, index) =>
    horizontal ? { cx: 14 + index * step, cy: 14 } : { cx: 14, cy: 14 + index * step },
  );

  return (
    <svg
      viewBox={viewBox}
      width={horizontal ? length : 28}
      height={horizontal ? 28 : length}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g stroke="#14110F" strokeWidth={3}>
        <line
          x1={horizontal ? 14 : 14}
          y1={horizontal ? 14 : 14}
          x2={horizontal ? 14 + (count - 1) * step : 14}
          y2={horizontal ? 14 : 14 + (count - 1) * step}
        />
        {coordinates.map((point, index) => (
          <circle
            key={index}
            cx={point.cx}
            cy={point.cy}
            r={index === activeIndex ? size / 2 + 3 : size / 2}
            fill={index === activeIndex ? activeColor : beadColor}
            strokeWidth={2.5}
            className={index === activeIndex ? "bead bead-active" : "bead"}
          />
        ))}
      </g>
    </svg>
  );
};

export const RosaryPendant = ({ size = 56, className = "" }: MarkProps) => (
  <svg
    viewBox="0 0 56 56"
    width={size}
    height={size}
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <g stroke="#14110F" strokeWidth={3} fill="#F5EFE0">
      <circle cx="28" cy="8" r="5" />
      <circle cx="28" cy="18" r="5" />
      <circle cx="28" cy="28" r="5" />
      <circle cx="28" cy="39" r="7" fill="#006BB6" />
      <path d="M28 46v9M23.5 50.5h9" strokeWidth={4} stroke="#14110F" />
      <line x1="28" y1="8" x2="28" y2="46" strokeWidth={2} />
    </g>
  </svg>
);

export const RosarySeparator = ({ className = "" }: MarkProps) => (
  <div className={`flex w-full items-center justify-center gap-3 ${className}`}>
    <Rosary count={7} size={11} className="max-w-[38%]" beadColor="#860038" activeColor="#FDBB30" />
    <div className="stamp flex h-11 w-14 items-center justify-center border-[3px] border-ink bg-cavs-wine shadow-brutal-sm">
      <LionMark size={30} primary="#FDBB30" accent="#FDBB30" />
    </div>
    <Rosary count={7} size={11} className="max-w-[38%]" beadColor="#860038" activeColor="#FDBB30" />
  </div>
);

export const SaintMedal = ({ size = 48, className = "" }: MarkProps) => (
  <svg
    viewBox="0 0 48 48"
    width={size}
    height={size}
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <circle cx="24" cy="24" r="21" fill="none" stroke="#14110F" strokeWidth="3" />
    <circle cx="24" cy="24" r="16" fill="none" stroke="#14110F" strokeWidth="2" strokeDasharray="2 3" />
    <g stroke="#14110F" strokeWidth="3" strokeLinecap="square">
      <path d="M24 11v26M15 20h18" />
    </g>
  </svg>
);

export const CourtLines = ({ className = "" }: MarkProps) => (
  <svg
    viewBox="0 0 800 400"
    preserveAspectRatio="none"
    aria-hidden="true"
    focusable="false"
    className={`court-lines ${className}`}
  >
    <g stroke="currentColor" strokeWidth={4} fill="none">
      <rect x="8" y="8" width="784" height="384" />
      <line x1="400" y1="8" x2="400" y2="392" />
      <circle cx="400" cy="200" r="60" />
      <rect x="8" y="110" width="120" height="180" />
      <rect x="672" y="110" width="120" height="180" />
      <path d="M128 30 A220 220 0 0 1 128 370" />
      <path d="M672 30 A220 220 0 0 0 672 370" />
    </g>
  </svg>
);

export const GeometricSymbols = ({ size = 28, className = "" }: MarkProps) => (
  <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth={3}>
      <circle cx="14" cy="14" r="11" />
      <circle cx="14" cy="14" r="2.5" fill="currentColor" />
    </svg>
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth={3} strokeLinejoin="miter">
      <path d="M14 3 26 25H2z" />
    </svg>
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth={3}>
      <rect x="3" y="3" width="22" height="22" />
      <path d="M3 14h22" />
    </svg>
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth={3}>
      <path d="M14 2 26 14 14 26 2 14z" />
    </svg>
  </div>
);

export const SawdustFrieze = () => (
  <div className="sawdust-frieze" aria-hidden="true">
    {Array.from({ length: 44 }, (_, index) => (
      <span
        key={index}
        className="sawdust-diamond"
        style={{ background: index % 3 === 0 ? "#F5EFE0" : "#FDBB30" }}
      />
    ))}
  </div>
);
