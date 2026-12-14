import type { CSSProperties } from 'react';

/** Static CSS poster (decorative). Shown before WebGL, on low-end devices and as the fallback. */
export function Poster({
  variant = 'hero',
  className,
  style,
}: {
  variant?: 'hero' | 'fleet';
  className?: string;
  style?: CSSProperties;
}) {
  const hero = variant === 'hero';
  return (
    <div
      aria-hidden="true"
      className={className}
      data-three-poster={variant}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: hero
          ? 'radial-gradient(60% 55% at 68% 60%, rgba(8,124,65,0.28) 0%, rgba(8,124,65,0) 70%), radial-gradient(40% 30% at 72% 82%, rgba(199,25,36,0.18) 0%, rgba(199,25,36,0) 70%), linear-gradient(180deg,#0b1218 0%,#101820 55%,#070b0f 100%)'
          : 'radial-gradient(55% 50% at 50% 62%, rgba(8,124,65,0.22) 0%, rgba(8,124,65,0) 70%), linear-gradient(180deg,#121b23 0%,#0d141a 100%)',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 800 260"
        preserveAspectRatio="xMidYMax meet"
        style={{
          position: 'absolute',
          left: hero ? '30%' : '8%',
          right: hero ? '-4%' : '8%',
          bottom: '8%',
          width: hero ? '74%' : '84%',
          opacity: 0.9,
        }}
      >
        <ellipse cx="400" cy="232" rx="360" ry="12" fill="rgba(0,0,0,0.55)" />
        <rect x="20" y="120" width="470" height="14" rx="3" fill="#1b252d" />
        <rect x="30" y="108" width="450" height="14" rx="2" fill="#2a343c" />
        <rect x="500" y="64" width="190" height="130" rx="14" fill="#C71924" />
        <path d="M640 74h42l22 60h-64z" fill="#0c1318" />
        <rect x="690" y="150" width="46" height="40" rx="6" fill="#161e24" />
        <rect x="500" y="132" width="190" height="8" fill="#087C41" />
        <rect x="726" y="164" width="12" height="10" rx="2" fill="#ffe9a8" />
        <rect x="110" y="168" width="520" height="14" fill="#161e24" />
        {[150, 210, 560, 620, 690].map((x) => (
          <g key={x}>
            <circle cx={x} cy="196" r="30" fill="#0c0f12" />
            <circle cx={x} cy="196" r="15" fill="#aeb6bd" />
          </g>
        ))}
      </svg>
    </div>
  );
}
