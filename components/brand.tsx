/**
 * jujulabs brand marks (spec: OS Life vault, Projects/Jujulabs/Brand.md).
 * Cube icon: the cube's front edge + bottom-left edge form one j, the right edge + bottom-right edge form the other,
 * with butter dots above both stems. Wordmark: Bricolage Grotesque 800 with a butter dot on both j's.
 */

type CubeIconProps = {
  size?: number;
  /** "tile" = cream strokes on the brown tile (default); "mark" = brown line cube, no tile, butter top face */
  variant?: "tile" | "mark";
  className?: string;
  title?: string;
};

export function CubeIcon({ size = 40, variant = "tile", className, title = "jujulabs" }: CubeIconProps) {
  const tile = variant === "tile";
  const j = tile ? "#FFFDF6" : "#3A2A12";
  const edge = tile ? "#A68E62" : "#3A2A12";
  const dot = tile ? "#F4E2A1" : "#E0B94A";
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title}
    >
      {tile && <rect width="64" height="64" rx="14" fill="#3A2A12" />}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M32 13 49 23 32 33 15 23Z M15 23V44"
          stroke={edge}
          strokeWidth={tile ? 2.2 : 3}
          fill={tile ? "none" : "#F4E2A1"}
        />
        <path d="M32 33V54L15 44" stroke={j} strokeWidth={tile ? 4.6 : 5.5} />
        <path d="M49 23V44L32 54" stroke={j} strokeWidth={tile ? 4.6 : 5.5} />
      </g>
      <circle cx="32" cy="25.4" r="3.2" fill={tile ? dot : "#3A2A12"} />
      <circle cx="49" cy="15.4" r="3.2" fill={dot} />
    </svg>
  );
}

type WordmarkProps = {
  className?: string;
  /** colour of the two j dots; defaults to the dark butter that reads on light backgrounds */
  dotColor?: string;
};

function DottedJ({ dotColor }: { dotColor: string }) {
  return (
    <span className="relative inline-block">
      {"ȷ"}
      <span
        aria-hidden="true"
        className="absolute rounded-full"
        style={{
          left: "57%",
          top: "0.12em",
          width: "0.19em",
          height: "0.19em",
          background: dotColor,
          transform: "translateX(-50%)",
        }}
      />
    </span>
  );
}

export function Wordmark({ className, dotColor = "#C99A1E" }: WordmarkProps) {
  return (
    <span
      className={className}
      style={{ fontFamily: "var(--font-bricolage)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1 }}
      aria-label="jujulabs"
      role="img"
    >
      <span aria-hidden="true">
        <DottedJ dotColor={dotColor} />u<DottedJ dotColor={dotColor} />ulabs
      </span>
    </span>
  );
}

export function Lockup({ size = 34, dotColor, className }: { size?: number; dotColor?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center ${className ?? ""}`} style={{ gap: size * 0.32 }}>
      <CubeIcon size={size} />
      <Wordmark dotColor={dotColor} className="inline-block" />
    </span>
  );
}
