'use client';

/**
 * MyArchitect logo: modular blocks + ingress/egress arrows.
 * Minimal blueprint-style SVG.
 */
interface LogoProps {
  className?: string;
  size?: number;
}

export function Logo({ className = '', size = 40 }: LogoProps) {
  const s = size / 40;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Central blackbox rectangle */}
      <rect
        x={8 * s}
        y={12 * s}
        width={24 * s}
        height={16 * s}
        rx={2 * s}
        stroke="var(--accent)"
        strokeWidth={1.2 * s}
        fill="var(--bg-secondary)"
      />
      {/* Ingress arrow (left) */}
      <path
        d={`M ${4 * s} ${20 * s} L ${8 * s} ${20 * s}`}
        stroke="var(--accent)"
        strokeWidth={1.2 * s}
        strokeLinecap="round"
      />
      <path
        d={`M ${6 * s} ${18 * s} L ${8 * s} ${20 * s} L ${6 * s} ${22 * s}`}
        stroke="var(--accent)"
        strokeWidth={1.2 * s}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Egress arrow (right) */}
      <path
        d={`M ${32 * s} ${20 * s} L ${36 * s} ${20 * s}`}
        stroke="var(--accent)"
        strokeWidth={1.2 * s}
        strokeLinecap="round"
      />
      <path
        d={`M ${34 * s} ${18 * s} L ${32 * s} ${20 * s} L ${34 * s} ${22 * s}`}
        stroke="var(--accent)"
        strokeWidth={1.2 * s}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Small top block = contract */}
      <rect
        x={18 * s}
        y={6 * s}
        width={4 * s}
        height={4 * s}
        rx={1 * s}
        stroke="var(--accent-muted)"
        strokeWidth={0.8 * s}
        fill="var(--bg-tertiary)"
      />
    </svg>
  );
}
