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
  size = 38,
}) => {
  if (kind === 'opal') {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <polygon points="18,3 28.5,8.5 33,18 28.5,27.5 18,33 7.5,27.5 3,18 7.5,8.5" fill="#193C2D" stroke="#6E9B84" strokeWidth="1.2" />
        <polygon points="18,3 28.5,8.5 23.5,14 18,10.5" fill="#DCE8E1" />
        <polygon points="18,3 18,10.5 12.5,14 7.5,8.5" fill="#FFFFFF" />
        <polygon points="7.5,8.5 12.5,14 12.5,22 3,18" fill="#6E9B84" />
        <polygon points="28.5,8.5 33,18 23.5,22 23.5,14" fill="#6E9B84" fillOpacity="0.68" />
        <polygon points="12.5,14 18,10.5 23.5,14 23.5,22 18,25.5 12.5,22" fill="#DCE8E1" fillOpacity="0.92" />
        <polygon points="12.5,22 18,25.5 18,33 7.5,27.5" fill="#193C2D" stroke="#6E9B84" strokeWidth="0.8" />
      </svg>
    );
  }

  if (kind === 'ruby') {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <polygon points="10,3.5 26,3.5 31.5,9 31.5,27 26,32.5 10,32.5 4.5,27 4.5,9" fill="#193C2D" stroke="#FFFFFF" strokeWidth="1.2" />
        <polygon points="10,3.5 26,3.5 22.5,8.5 13.5,8.5" fill="#FFFFFF" />
        <polygon points="4.5,9 10,3.5 13.5,8.5 9.5,13" fill="#DCE8E1" />
        <polygon points="26,3.5 31.5,9 26.5,13 22.5,8.5" fill="#6E9B84" />
        <polygon points="9.5,13 13.5,8.5 22.5,8.5 26.5,13 26.5,23 22.5,27.5 13.5,27.5 9.5,23" fill="#6E9B84" />
        <polygon points="13.5,13 22.5,13 22.5,23 13.5,23" fill="#DCE8E1" />
        <polygon points="30.5,2 31.2,4.6 33.8,5.3 31.2,6 30.5,8.6 29.8,6 27.2,5.3 29.8,4.6" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <polygon points="9,6.5 27,6.5 33,14.5 18,32.5 3,14.5" fill="#193C2D" stroke="#6E9B84" strokeWidth="1.2" />
      <polygon points="9,6.5 18,6.5 14,14.5 3,14.5" fill="#FFFFFF" />
      <polygon points="18,6.5 27,6.5 22,14.5 14,14.5" fill="#DCE8E1" />
      <polygon points="27,6.5 33,14.5 22,14.5" fill="#6E9B84" />
      <polygon points="3,14.5 14,14.5 18,32.5" fill="#6E9B84" fillOpacity="0.72" />
      <polygon points="14,14.5 22,14.5 18,32.5" fill="#FFFFFF" />
      <polygon points="22,14.5 33,14.5 18,32.5" fill="#DCE8E1" fillOpacity="0.65" />
      <polygon points="30.5,1.5 31.3,4.2 34,5 31.3,5.8 30.5,8.5 29.7,5.8 27,5 29.7,4.2" fill="#6E9B84" />
    </svg>
  );
};
