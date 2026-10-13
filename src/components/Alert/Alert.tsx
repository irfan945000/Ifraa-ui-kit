import React, { HTMLAttributes, ReactNode } from 'react';
import { theme } from '../../theme';
import { cx } from '../../utils';

export type AlertSeverity = 'success' | 'warning' | 'info' | 'error';

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  severity?: AlertSeverity;
  icon?: ReactNode;
  onClose?: () => void;
}

export const Alert: React.FC<AlertProps> = ({
  children,
  severity = 'info',
  icon,
  onClose,
  className,
  style,
  ...props
}) => {
  const getSeverityStyles = () => {
    switch (severity) {
      case 'success':
        return {
          bg: '#e6f4ea',
          color: '#137333',
          border: '#ceead6',
          defaultIcon: '✓',
        };
      case 'warning':
        return {
          bg: '#fef7e0',
          color: '#b06000',
          border: '#feefc3',
          defaultIcon: '⚠️',
        };
      case 'error':
        return {
          bg: '#fce8e6',
          color: '#c5221f',
          border: '#fad2cf',
          defaultIcon: '✕',
        };
      case 'info':
      default:
        return {
          bg: '#e8f0fe',
          color: '#1a73e8',
          border: '#d2e3fc',
          defaultIcon: 'ℹ',
        };
    }
  };

  const config = getSeverityStyles();

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: `${theme.spacing.xs} ${theme.spacing.md}`,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: config.bg,
    color: config.color,
    border: `1px solid ${config.border}`,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.sans,
    fontWeight: theme.typography.fontWeight.medium,
    gap: theme.spacing.sm,
    boxSizing: 'border-box',
    ...style,
  };

  return (
    <div
      className={cx('ifra-alert', `ifra-alert--${severity}`, className)}
      style={containerStyles}
      role="alert"
      {...props}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.sm }}>
        <span className="ifra-alert__icon" style={{ display: 'flex', alignItems: 'center', fontSize: '1rem' }}>
          {icon !== undefined ? icon : config.defaultIcon}
        </span>
        <div className="ifra-alert__content">{children}</div>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close alert"
          style={{
            background: 'none',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            padding: '2px 4px',
            fontSize: '1rem',
            lineHeight: 1,
            opacity: 0.8,
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};
