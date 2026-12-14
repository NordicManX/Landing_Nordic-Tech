type LogoProps = { className?: string; showText?: boolean; size?: number };

export default function Logo({ className = "", showText = true, size = 36 }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        role="img"
        aria-label="Logo Nordic Tech"
      >
        <defs>
          <linearGradient id="nt-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop style={{ stopColor: "var(--logo-a)" }} />
            <stop offset="1" style={{ stopColor: "var(--logo-b)" }} />
          </linearGradient>
        </defs>
        <path
          d="M24 3 42 13.5v21L24 45 6 34.5v-21L24 3Z"
          stroke="url(#nt-grad)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M16 33V15l16 18V15"
          stroke="url(#nt-grad)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <span className="text-lg font-bold tracking-tight text-fg">
          Nordic <span className="text-gradient">Tech</span>
        </span>
      )}
    </span>
  );
}
