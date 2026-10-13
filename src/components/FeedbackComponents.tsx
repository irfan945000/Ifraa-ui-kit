import React, { ReactNode } from 'react';
import { theme } from '../theme';

export const Spinner: React.FC<{ size?: number; color?: string }> = ({ size = 24, color = theme.colors.primary[600] }) => (
  <span
    style={{
      display: 'inline-block',
      width: `${size}px`,
      height: `${size}px`,
      border: `3px solid ${color}`,
      borderRightColor: 'transparent',
      borderRadius: '50%',
      animation: 'ifra-spin 0.75s linear infinite',
    }}
  />
);

export const CircularProgress: React.FC<{ value?: number; size?: number }> = ({ value = 65, size = 48 }) => (
  <div style={{ position: 'relative', width: `${size}px`, height: `${size}px`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
    <svg width={size} height={size} viewBox="0 0 36 36">
      <path
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="3.8"
      />
      <path
        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        fill="none"
        stroke={theme.colors.primary[600]}
        strokeWidth="3.8"
        strokeDasharray={`${value}, 100`}
      />
    </svg>
    <span style={{ position: 'absolute', fontSize: '0.7rem', fontWeight: 600 }}>{value}%</span>
  </div>
);

export const LinearProgress: React.FC<{ value?: number; height?: number }> = ({ value = 40, height = 8 }) => (
  <div
    style={{
      width: '100%',
      height: `${height}px`,
      backgroundColor: '#e2e8f0',
      borderRadius: '9999px',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        width: `${value}%`,
        height: '100%',
        backgroundColor: theme.colors.primary[600],
        borderRadius: '9999px',
        transition: 'width 0.3s ease',
      }}
    />
  </div>
);

export const Skeleton: React.FC<{ width?: string; height?: string; borderRadius?: string }> = ({
  width = '100%',
  height = '20px',
  borderRadius = '4px',
}) => (
  <div
    style={{
      width,
      height,
      borderRadius,
      backgroundColor: '#e2e8f0',
      backgroundImage: 'linear-gradient(90deg, #e2e8f0 0%, #f1f5f9 50%, #e2e8f0 100%)',
      animation: 'ifra-spin 1.5s ease-in-out infinite',
    }}
  />
);

export const Snackbar: React.FC<{ message: string; isOpen: boolean; onClose: () => void }> = ({
  message,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#0f172a',
        color: '#ffffff',
        padding: '0.75rem 1.5rem',
        borderRadius: '8px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        zIndex: 2000,
        fontFamily: theme.typography.fontFamily.sans,
        fontSize: '0.875rem',
      }}
    >
      <span>{message}</span>
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '1rem' }}>✕</button>
    </div>
  );
};

export const LoadingOverlay: React.FC<{ isLoading: boolean; children: ReactNode }> = ({ isLoading, children }) => (
  <div style={{ position: 'relative', width: '100%' }}>
    {children}
    {isLoading && (
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(2px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
        }}
      >
        <Spinner size={32} />
      </div>
    )}
  </div>
);
