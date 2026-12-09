interface MarkProps {
  size?: number;
  className?: string;
}

export const LionMark = ({
  size = 48,
  className = "",
  primary = "#FDBB30", // melena, cuerpo y patas
  accent = "#860038", // escudo
  face = "#F5EFE0", // rostro y cruz
}: MarkProps & { primary?: string; accent?: string; face?: string }) => {
  const ink = "#14110F";

  // Siluetas que también se usan para la sombra dura offset.
  const mane =
    "M30 3.5L33.4 7.5L38.5 6.3L38.9 11.5L43.8 13.5L41 18L43.8 22.5L38.9 24.5L38.5 29.7L33.4 28.5L30 32.5L26.6 28.5L21.5 29.7L21.1 24.5L16.2 22.5L19 18L16.2 13.5L21.1 11.5L21.5 6.3L26.6 7.5Z";
  const body = "M19 30Q15 40 16 52V56H44V52Q45 40 41 30Z";
  const shield = "M21 34H39V46Q39 53 30 57Q21 53 21 46Z";
  const plinth = "M8 57H52V61H8Z";

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g
        transform="translate(5 2) scale(0.9)"
        stroke={ink}
        strokeWidth={3.2}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Sombra dura (neobrutalismo) */}
        <g transform="translate(3 3)" fill={ink}>
          <path d={mane} />
          <path d={body} />
          <path d={shield} />
          <path d={plinth} />
        </g>

        {/* Cola con mechón */}
        <path d="M44 50c7 0 9-6 7-11" fill="none" strokeWidth={2.6} />
        <circle cx="51" cy="38" r="2.6" fill={primary} />

        {/* Cuerpo y patas traseras */}
        <path d={body} fill={primary} />
        <path d="M13 57v-3a3.5 3.5 0 0 1 7 0v3z" fill={primary} />
        <path d="M40 57v-3a3.5 3.5 0 0 1 7 0v3z" fill={primary} />

        {/* Base */}
        <path d={plinth} fill={ink} />

        {/* Escudo con cruz pateada */}
        <path d={shield} fill={accent} />
        <path
          d="M28.4 41.4L26.8 36H33.2L31.6 41.4L37 39.8V46.2L31.6 44.6L33.2 50H26.8L28.4 44.6L23 46.2V39.8Z"
          fill={face}
          strokeWidth={1.8}
        />

        {/* Patas delanteras sujetando el escudo */}
        <circle cx="21" cy="35.5" r="3.2" fill={primary} />
        <circle cx="39" cy="35.5" r="3.2" fill={primary} />
        <path d="M20 38.8v1.8M22.5 38.8v1.8M37.5 38.8v1.8M40 38.8v1.8" strokeWidth={1.4} fill="none" />

        {/* Melena en púas */}
        <path d={mane} fill={primary} />

        {/* Rostro */}
        <path
          d="M22.5 13.5Q30 9.5 37.5 13.5L38 21Q37 28 30 28.5Q23 28 22 21Z"
          fill={face}
          strokeWidth={2.4}
        />
        <path d="M24.3 14.2l4 2.2M35.7 14.2l-4 2.2" strokeWidth={2} fill="none" />
        <circle cx="27.2" cy="18" r="1.1" fill={ink} stroke="none" />
        <circle cx="32.8" cy="18" r="1.1" fill={ink} stroke="none" />
        <path d="M28.3 19h3.4l-1.7 2z" fill={ink} strokeWidth={1.2} />

        {/* Boca abierta rugiendo */}
        <path d="M26 22.5Q30 21.2 34 22.5L32.8 26.5Q30 28 27.2 26.5Z" fill={ink} strokeWidth={1.5} />
        <path d="M26.8 22.6l1.1 2.4 1.1-2.2zM31 22.4l1.1 2.2 1.1-2.4z" fill={face} stroke="none" />
      </g>
    </svg>
  );
};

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
    horizontal
      ? { cx: 14 + index * step, cy: 14 }
      : { cx: 14, cy: 14 + index * step },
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
    <Rosary
      count={7}
      size={11}
      className="max-w-[38%]"
      beadColor="#860038"
      activeColor="#FDBB30"
    />
    <div className="stamp flex h-11 w-14 items-center justify-center border-[3px] border-ink bg-cavs-wine shadow-brutal-sm">
      <LionMark size={30} primary="#FDBB30" accent="#FDBB30" />
    </div>
    <Rosary
      count={7}
      size={11}
      className="max-w-[38%]"
      beadColor="#860038"
      activeColor="#FDBB30"
    />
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
    <circle
      cx="24"
      cy="24"
      r="21"
      fill="none"
      stroke="#14110F"
      strokeWidth="3"
    />
    <circle
      cx="24"
      cy="24"
      r="16"
      fill="none"
      stroke="#14110F"
      strokeWidth="2"
      strokeDasharray="2 3"
    />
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
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
    >
      <circle cx="14" cy="14" r="11" />
      <circle cx="14" cy="14" r="2.5" fill="currentColor" />
    </svg>
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinejoin="miter"
    >
      <path d="M14 3 26 25H2z" />
    </svg>
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
    >
      <rect x="3" y="3" width="22" height="22" />
      <path d="M3 14h22" />
    </svg>
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path d="M14 2 26 14 14 26 2 14z" />
    </svg>
  </div>
);

export const SawdustFrieze = () => (
  <div className="sawdust-frieze" aria-hidden="true" />
);
