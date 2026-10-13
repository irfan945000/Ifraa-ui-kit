import React, { HTMLAttributes } from 'react';
import { theme } from '../../theme';
import { cx } from '../../utils';

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'primary';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  pill?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  pill = false,
  className,
  style,
  ...props
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return { bg: '#dcfce7', color: '#15803d' };
      case 'warning':
        return { bg: '#fef9c3', color: '#a16207' };
      case 'error':
        return { bg: '#fee2e2', color: '#b91c1c' };
      case 'info':
        return { bg: '#e0f2fe', color: '#0369a1' };
      case 'primary':
        return { bg: theme.colors.primary[100], color: theme.colors.primary[700] };
      case 'neutral':
      default:
        return { bg: theme.colors.neutral.gray200, color: theme.colors.neutral.gray800 };
    }
  };

  const { bg, color } = getVariantStyles();

  const badgeStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '2px 8px',
    borderRadius: pill ? '9999px' : theme.borderRadius.sm,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.semibold,
    fontFamily: theme.typography.fontFamily.sans,
    backgroundColor: bg,
    color: color,
    lineHeight: 1.2,
    userSelect: 'none',
    boxSizing: 'border-box',
    ...style,
  };

  return (
    <span
      className={cx('ifra-badge', `ifra-badge--${variant}`, className)}
      style={badgeStyles}
      {...props}
    >
      {children}
    </span>
  );
};
