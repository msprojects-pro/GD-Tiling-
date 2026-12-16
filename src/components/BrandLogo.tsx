interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const textColor = variant === 'dark' ? 'text-[#FFFFFF]' : 'text-[#171717]';
  const tileStroke = variant === 'dark' ? '#FFFFFF' : '#171717';
  const accentFill = '#C5A34A';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="12.5" height="12.5" stroke={tileStroke} strokeWidth="1.6" />
        <rect x="17.5" y="2" width="12.5" height="12.5" fill={accentFill} />
        <rect x="2" y="17.5" width="12.5" height="12.5" fill={tileStroke} />
        <rect x="17.5" y="17.5" width="12.5" height="12.5" stroke={tileStroke} strokeWidth="1.6" />
      </svg>
      <span className={`font-display text-2xl font-bold tracking-tight ${textColor}`}>
        G.D Tiling
      </span>
    </span>
  );
}
