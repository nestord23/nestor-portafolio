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
        <path
          d="M20 38.8v1.8M22.5 38.8v1.8M37.5 38.8v1.8M40 38.8v1.8"
          strokeWidth={1.4}
          fill="none"
        />

        {/* Melena en púas */}
        <path d={mane} fill={primary} />

        {/* Rostro */}
        <path
          d="M22.5 13.5Q30 9.5 37.5 13.5L38 21Q37 28 30 28.5Q23 28 22 21Z"
          fill={face}
          strokeWidth={2.4}
        />
        <path
          d="M24.3 14.2l4 2.2M35.7 14.2l-4 2.2"
          strokeWidth={2}
          fill="none"
        />
        <circle cx="27.2" cy="18" r="1.1" fill={ink} stroke="none" />
        <circle cx="32.8" cy="18" r="1.1" fill={ink} stroke="none" />
        <path d="M28.3 19h3.4l-1.7 2z" fill={ink} strokeWidth={1.2} />

        {/* Boca abierta rugiendo */}
        <path
          d="M26 22.5Q30 21.2 34 22.5L32.8 26.5Q30 28 27.2 26.5Z"
          fill={ink}
          strokeWidth={1.5}
        />
        <path
          d="M26.8 22.6l1.1 2.4 1.1-2.2zM31 22.4l1.1 2.2 1.1-2.4z"
          fill={face}
          stroke="none"
        />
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

type RosarySeparatorProps = MarkProps & {
  /** Decena resaltada (1–5). 0 = ninguna. */
  activeDecade?: 0 | 1 | 2 | 3 | 4 | 5;
};

const BEAD = "#860038";
const ACTIVE = "#FDBB30";
const SMALL = 5; // radio Avemaría
const BIG = 8; // radio Padrenuestro / Gloria
const GAP = 3; // espacio entre cuentas
const GROUP_GAP = 7; // espacio extra entre secciones
const CROSS_W = 30;
const PAD = 3;
const H = 2 * BIG + 2 * PAD;
const CY = H / 2;

type BeadDef = { x: number; r: number; decade: number };

/* Se calcula una sola vez: posiciones de todas las cuentas */
const { beads, WIDTH } = (() => {
  const out: BeadDef[] = [];
  let x = PAD + CROSS_W + GROUP_GAP;

  const push = (r: number, decade: number) => {
    out.push({ x: x + r, r, decade });
    x += 2 * r + GAP;
  };

  // Cola: Padrenuestro, 3 Avemarías, Gloria
  push(BIG, 0);
  push(SMALL, 0);
  push(SMALL, 0);
  push(SMALL, 0);
  push(BIG, 0);

  // 5 decenas: 1 cuenta grande + 10 pequeñas
  for (let d = 1; d <= 5; d++) {
    x += GROUP_GAP;
    push(BIG, d);
    for (let i = 0; i < 10; i++) push(SMALL, d);
  }

  return { beads: out, WIDTH: x - GAP + PAD };
})();

export const RosarySeparator = ({
  className = "",
  activeDecade = 0,
}: RosarySeparatorProps) => (
  <svg
    role="img"
    aria-label="Rosario de cinco misterios"
    viewBox={`0 0 ${WIDTH} ${H}`}
    className={`block h-auto w-full text-ink ${className}`}
    fill="none"
  >
    {/* Crucifijo */}
    <g stroke="currentColor" strokeWidth={1.5} fill={BEAD}>
      <rect x={PAD + 10} y={CY - 9} width={6} height={18} />
      <rect x={PAD + 5} y={CY - 5} width={16} height={6} />
    </g>

    {/* Cuentas */}
    {beads.map((b, i) => (
      <circle
        key={i}
        cx={b.x}
        cy={CY}
        r={b.r}
        fill={b.decade !== 0 && b.decade === activeDecade ? ACTIVE : BEAD}
        stroke="currentColor"
        strokeWidth={1.5}
      />
    ))}
  </svg>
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

export const CourtLines = ({ className = "" }: MarkProps) => {
  // Mantiene el grosor de línea aunque el SVG se escale
  const p = { vectorEffect: "non-scaling-stroke" as const };

  // Mitad izquierda de la cancha (la derecha es un espejo)
  const Half = () => (
    <>
      {/* Pintura (zona) 4.9 m x 5.8 m */}
      <rect
        x="0"
        y="151.5"
        width="174"
        height="147"
        fill="currentColor"
        fillOpacity=".08"
        {...p}
      />

      {/* Círculo de tiro libre r = 1.8 m: mitad sólida y mitad punteada */}
      <path d="M174 171 A54 54 0 0 1 174 279" {...p} />
      <path d="M174 171 A54 54 0 0 0 174 279" strokeDasharray="8 7" {...p} />

      {/* Línea de triple: esquinas a 0.9 m de la banda, radio 6.75 m */}
      <path d="M0 27 H89.7 A202.5 202.5 0 0 1 89.7 423 H0" {...p} />

      {/* Semicírculo de zona restringida r = 1.25 m */}
      <path d="M0 187.5 H47.25 A37.5 37.5 0 0 1 47.25 262.5 H0" {...p} />

      {/* Tablero (1.8 m), soporte y aro */}
      <line x1="36" y1="198" x2="36" y2="252" strokeWidth={5} {...p} />
      <line x1="36" y1="225" x2="40.5" y2="225" {...p} />
      <circle cx="47.25" cy="225" r="6.75" {...p} />

      {/* Marcas laterales de la zona */}
      {[60, 90, 120, 150].map((x) => (
        <g key={x}>
          <line x1={x} y1="151.5" x2={x} y2="141" {...p} />
          <line x1={x} y1="298.5" x2={x} y2="309" {...p} />
        </g>
      ))}
    </>
  );

  return (
    // none estira la cancha al 100% del contenedor: sin franjas vacías en
    // pantallas anchas. El padding de 3 del viewBox evita recortar el trazo.
    <svg
      viewBox="-3 -3 846 456"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`court-lines ${className}`}
    >
      <g
        stroke="currentColor"
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      >
        {/* Perímetro, línea central y círculo central r = 1.8 m */}
        <rect x="0" y="0" width="840" height="450" {...p} />
        <line x1="420" y1="0" x2="420" y2="450" {...p} />
        <circle cx="420" cy="225" r="54" {...p} />
        <circle cx="420" cy="225" r="3" fill="currentColor" {...p} />

        <Half />
        <g transform="translate(840 0) scale(-1 1)">
          <Half />
        </g>
      </g>
    </svg>
  );
};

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
