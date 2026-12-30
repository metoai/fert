import React from 'react';

interface BrandEmblemProps {
  /** 'light' = white mark on dark surface; 'dark' = #193C2D on white; 'editorial' = #0E2219 with #6E9B84 star */
  variant?: 'light' | 'dark' | 'editorial';
  size?: number;
  className?: string;
  decorative?: boolean;
  animated?: boolean;
}

/**
 * FERT CREATIVES faceted F-crystal + 4-point star emblem.
 * Keeps flat geometry (no drop shadows, no stretch) and built-in >= 1x star clear space.
 */
export const BrandEmblem: React.FC<BrandEmblemProps> = ({
  variant = 'light',
  size = 40,
  className = '',
  decorative = false,
  animated = false,
}) => {
  const crystalFill =
    variant === 'light'
      ? '#FFFFFF'
      : variant === 'editorial'
        ? '#0E2219'
        : '#193C2D';

  const starFill =
    variant === 'light'
      ? '#6E9B84'
      : variant === 'editorial'
        ? '#6E9B84'
        : '#193C2D';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-22 -24 292 292"
      width={size}
      height={size}
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      className={`${animated ? 'brand-emblem-animated ' : ''}${className}`.trim()}
      aria-hidden={decorative ? 'true' : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'FERT CREATIVES'}
    >
      <polygon className={animated ? 'facet facet-1' : undefined} points="34,96 90.5,134 102.5,214.5 43,151" fill={crystalFill} />
      <polygon className={animated ? 'facet facet-2' : undefined} points="109.5,32 108.5,64 66.5,107.5 36,86" fill={crystalFill} />
      <polygon className={animated ? 'facet facet-3' : undefined} points="118,29 183.5,83.5 118,119.5" fill={crystalFill} />
      <polygon className={animated ? 'facet facet-4' : undefined} points="185.5,96 179.5,133.5 118,164.5 118,132" fill={crystalFill} />
      <polygon className={animated ? 'facet facet-5' : undefined} points="153.5,156 152.5,173.5 118,214.5 118,174" fill={crystalFill} />
      <polygon
        className={`brand-star${animated ? ' facet-star' : ''}`}
        points="194,26.5 199,47.5 218.5,53.5 199,60.5 194,80.5 189,60.5 168.5,53.5 189,47.5"
        fill={starFill}
      />
    </svg>
  );
};

interface BrandLockupProps {
  variant?: 'light' | 'dark' | 'editorial';
  emblemSize?: number;
}

/**
 * Primary Horizontal Lockup matching Brand Guidelines:
 * F-crystal emblem | hairline divider | FERT / CREATIVES wordmark.
 */
export const BrandLockup: React.FC<BrandLockupProps> = ({
  variant = 'light',
  emblemSize = 38,
}) => {
  const textColor =
    variant === 'light'
      ? '#FFFFFF'
      : variant === 'editorial'
        ? '#0E2219'
        : '#193C2D';
  const dividerColor =
    variant === 'light' ? 'rgba(255, 255, 255, 0.36)' : 'rgba(25, 60, 45, 0.28)';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.7rem',
        lineHeight: 1,
      }}
    >
      <BrandEmblem variant={variant} size={emblemSize} decorative />
      <span
        aria-hidden="true"
        style={{
          width: '1px',
          height: '28px',
          backgroundColor: dividerColor,
          flexShrink: 0,
        }}
      />
      <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span
          className="latin-wordmark"
          style={{
            color: textColor,
            fontSize: '1.08rem',
            letterSpacing: '0.04em',
            lineHeight: 1,
          }}
        >
          FERT
        </span>
        <span
          style={{
            fontFamily: 'var(--font-latin-ui)',
            color: textColor,
            fontSize: '0.58rem',
            fontWeight: 500,
            letterSpacing: '0.2em',
            lineHeight: 1,
            opacity: 0.9,
          }}
        >
          CREATIVES
        </span>
      </span>
    </span>
  );
};
