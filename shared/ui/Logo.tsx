/**
 * MOAI wordmark drawn from geometric strokes (unicase: arched m, round O, arched A, I).
 * Uses currentColor so it follows the light/dark theme.
 */
export function Logo({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 384 100" className={className} role="img" aria-label="MOAI">
      <g fill="none" stroke="currentColor" strokeWidth="22">
        {/* m */}
        <path d="M11 100V35a24.5 24.5 0 0 1 49 0v65M60 35a24.5 24.5 0 0 1 49 0v65" />
        {/* O */}
        <circle cx="184" cy="50" r="39" />
        {/* A */}
        <path d="M259 100V50a39 39 0 0 1 78 0v50M259 66h78" />
      </g>
      {/* I */}
      <rect x="362" y="0" width="22" height="100" fill="currentColor" />
    </svg>
  );
}
