import React from 'react';

interface IconProps {
  size?: number;
}

export const PlayIcon: React.FC<IconProps> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="7,5 20,12 7,19" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
    <line x1="6" y1="6" x2="18" y2="18" />
    <line x1="18" y1="6" x2="6" y2="18" />
  </svg>
);

export const ArrowUpRightIcon: React.FC<IconProps> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="8 7 17 7 17 16" />
  </svg>
);

export const ArrowDownIcon: React.FC<IconProps> = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export const ChevronLeftIcon: React.FC<IconProps> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const CopyIcon: React.FC<IconProps> = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="17" x2="20" y2="17" />
  </svg>
);

export type GemKind = 'opal' | 'ruby' | 'diamond';

export const PackageGemIcon: React.FC<{ kind: GemKind; size?: number }> = ({
  kind,
  size = 34,
}) => {
  if (kind === 'opal') {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <polygon points="18,3 29,9 33,18 29,27 18,33 7,27 3,18 7,9" fill="#193C2D" stroke="#6E9B84" strokeWidth="1.2" />
        <polygon points="18,3 29,9 24,14 18,11" fill="#DCE8E1" />
        <polygon points="18,3 18,11 12,14 7,9" fill="#FFFFFF" />
        <polygon points="7,9 12,14 12,22 3,18" fill="#6E9B84" />
        <polygon points="29,9 33,18 24,22 24,14" fill="#6E9B84" fillOpacity="0.65" />
        <polygon points="12,14 18,11 24,14 24,22 18,25 12,22" fill="#DCE8E1" fillOpacity="0.9" />
      </svg>
    );
  }

  if (kind === 'ruby') {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <polygon points="10,4 26,4 31,9 31,27 26,32 10,32 5,27 5,9" fill="#193C2D" stroke="#FFFFFF" strokeWidth="1.2" />
        <polygon points="10,4 26,4 22,9 14,9" fill="#FFFFFF" />
        <polygon points="5,9 10,4 14,9 10,13" fill="#DCE8E1" />
        <polygon points="26,4 31,9 26,13 22,9" fill="#6E9B84" />
        <polygon points="10,13 14,9 22,9 26,13 26,23 22,27 14,27 10,23" fill="#6E9B84" />
        <polygon points="14,13 22,13 22,23 14,23" fill="#DCE8E1" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <polygon points="9,6 27,6 33,14 18,32 3,14" fill="#193C2D" stroke="#6E9B84" strokeWidth="1.2" />
      <polygon points="9,6 18,6 14,14 3,14" fill="#FFFFFF" />
      <polygon points="18,6 27,6 22,14 14,14" fill="#DCE8E1" />
      <polygon points="27,6 33,14 22,14" fill="#6E9B84" />
      <polygon points="3,14 14,14 18,32" fill="#6E9B84" fillOpacity="0.7" />
      <polygon points="14,14 22,14 18,32" fill="#FFFFFF" />
      <polygon points="22,14 33,14 18,32" fill="#DCE8E1" fillOpacity="0.6" />
    </svg>
  );
};
