import React, { HTMLAttributes, forwardRef } from 'react';
import { theme } from '../../theme';
import { cx } from '../../utils';

export type AvatarSize = 'sm' | 'md' | 'lg';
export type AvatarStatus = 'online' | 'offline' | 'away' | 'busy';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  status?: AvatarStatus;
  icon?: React.ReactNode;
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      size = 'md',
      status,
      icon,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const getSizeDimension = () => {
      switch (size) {
        case 'sm':
          return { dim: 32, fontSize: '0.75rem', statusDim: 8 };
        case 'lg':
          return { dim: 56, fontSize: '1.25rem', statusDim: 14 };
        case 'md':
        default:
          return { dim: 42, fontSize: '1rem', statusDim: 10 };
      }
    };

    const getStatusColor = () => {
      switch (status) {
        case 'online':
          return '#22c55e';
        case 'offline':
          return '#9ca3af';
        case 'away':
          return '#eab308';
        case 'busy':
          return '#ef4444';
        default:
          return 'transparent';
      }
    };

    const { dim, fontSize, statusDim } = getSizeDimension();

    const getInitials = (n?: string) => {
      if (!n) return '?';
      const parts = n.trim().split(' ');
      if (parts.length >= 2) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
      }
      return parts[0].substring(0, 2).toUpperCase();
    };

    const containerStyles: React.CSSProperties = {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: `${dim}px`,
      height: `${dim}px`,
      borderRadius: '50%',
      backgroundColor: theme.colors.primary[100],
      color: theme.colors.primary[700],
      fontFamily: theme.typography.fontFamily.sans,
      fontWeight: theme.typography.fontWeight.semibold,
      fontSize,
      userSelect: 'none',
      boxSizing: 'border-box',
      border: `2px solid ${theme.colors.neutral.white}`,
      ...style,
    };

    return (
      <div
        ref={ref}
        className={cx('ifra-avatar', `ifra-avatar--${size}`, className)}
        style={containerStyles}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt={alt || name || 'avatar'}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              objectFit: 'cover',
            }}
          />
        ) : icon ? (
          icon
        ) : (
          <span>{getInitials(name)}</span>
        )}

        {status && (
          <span
            data-testid="avatar-status"
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: `${statusDim}px`,
              height: `${statusDim}px`,
              borderRadius: '50%',
              backgroundColor: getStatusColor(),
              border: `2px solid ${theme.colors.neutral.white}`,
            }}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
