import React from 'react';

export interface IfraLogoProps {
  size?: number;
  showText?: boolean;
  textColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const IfraLogo: React.FC<IfraLogoProps> = ({
  size = 36,
  showText = true,
  textColor = '#0b3c4d',
  className,
  style,
}) => {
  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${size * 0.25}px`,
        ...style,
      }}
    >
      {/* SVG Vector Ribbon Logo Mark */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <linearGradient id="ifraRibbonGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0d8a8a" />
            <stop offset="40%" stopColor="#1e3a8a" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="ifraDotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0d8a8a" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>

        {/* 'i' Dot Accent */}
        <circle cx="28" cy="22" r="7" fill="url(#ifraDotGrad)" />

        {/* 'i-f-R' Ribbon Path */}
        <path
          d="M 28,35 C 18,48 15,68 28,80 C 40,90 55,80 50,60 C 46,45 38,30 52,20 C 68,10 88,25 80,48 C 72,70 54,80 75,82"
          fill="none"
          stroke="url(#ifraRibbonGrad)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Crossbar 'f' Accent */}
        <path
          d="M 38,52 L 56,52"
          fill="none"
          stroke="url(#ifraRibbonGrad)"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* 'R' Tail Accent Dot */}
        <rect x="78" y="76" width="10" height="10" rx="3" fill="#38bdf8" />
      </svg>

      {/* Brand Text IFRA UI KIT */}
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
          <span
            style={{
              fontSize: `${size * 0.55}px`,
              fontWeight: 800,
              color: textColor,
              letterSpacing: '0.04em',
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
            }}
          >
            IFRA
          </span>
          <span
            style={{
              fontSize: `${size * 0.28}px`,
              fontWeight: 700,
              color: textColor,
              letterSpacing: '0.28em',
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              marginTop: '1px',
            }}
          >
            UI KIT
          </span>
        </div>
      )}
    </div>
  );
};
