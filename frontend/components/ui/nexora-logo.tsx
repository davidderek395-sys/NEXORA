/**
 * NexoraLogo
 *
 * NEXORA brand mark — a hexagonal node with an integrated "N" letterform,
 * communicating intelligence, connectivity, and technology.
 *
 * Usage:
 *   <NexoraLogo size={32} />          — icon mark only
 *   <NexoraLogo size={32} wordmark />  — icon + wordmark
 */

interface NexoraLogoProps {
  /** Icon size in pixels (width = height). Default: 32 */
  size?: number;
  /** Show the NEXORA wordmark beside the icon. Default: false */
  wordmark?: boolean;
  /** Additional className for the wrapper element */
  className?: string;
}

export function NexoraLogo({ size = 32, wordmark = false, className }: NexoraLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className ?? ""}`}
      aria-label="Nexora"
    >
      <NexoraIcon size={size} />
      {wordmark && (
        <span
          style={{ fontSize: Math.round(size * 0.5), lineHeight: 1 }}
          className="font-bold tracking-tight text-[hsl(var(--foreground))]"
        >
          NEXORA
        </span>
      )}
    </span>
  );
}

/** Standalone icon — the hexagonal-N mark */
export function NexoraIcon({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Gradient definitions */}
      <defs>
        <linearGradient id="nexora-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id="nexora-bg-sm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      {/* Hexagonal background */}
      <path
        d="M20 2L36 11V29L20 38L4 29V11L20 2Z"
        fill="url(#nexora-bg)"
      />

      {/* Subtle inner glow ring */}
      <path
        d="M20 5L33 12.5V27.5L20 35L7 27.5V12.5L20 5Z"
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1"
      />

      {/* N letterform — bold diagonal strokes */}
      <path
        d="M13 27V13L27 27V13"
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Node dots at connection points */}
      <circle cx="13" cy="13" r="2" fill="white" fillOpacity="0.9" />
      <circle cx="27" cy="27" r="2" fill="white" fillOpacity="0.9" />
      <circle cx="27" cy="13" r="2" fill="white" fillOpacity="0.9" />
    </svg>
  );
}

/** Full-colour horizontal lockup for auth pages and marketing */
export function NexoraLockup({ className }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-3 ${className ?? ""}`}>
      <NexoraIcon size={48} />
      <div className="text-center">
        <p className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          NEXORA
        </p>
        <p className="text-xs font-medium tracking-widest text-[hsl(var(--accent))] uppercase mt-0.5">
          Asset Intelligence Platform
        </p>
      </div>
    </div>
  );
}
