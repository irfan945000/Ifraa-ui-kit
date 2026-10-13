import React, { ButtonHTMLAttributes, forwardRef, ReactNode } from 'react';
import { theme } from '../../theme';
import { ComponentSize, ComponentVariant } from '../../types';
import { cx } from '../../utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ComponentVariant;
  size?: ComponentSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      className,
      style,
      type = 'button',
      ...props
    },
    ref
  ) => {
    // Dynamic styles based on theme & props
    const getVariantStyles = (): React.CSSProperties => {
      switch (variant) {
        case 'secondary':
          return {
            backgroundColor: theme.colors.secondary[700],
            color: theme.colors.neutral.white,
            border: '1px solid transparent',
          };
        case 'outline':
          return {
            backgroundColor: 'transparent',
            color: theme.colors.primary[600],
            border: `1.5px solid ${theme.colors.primary[500]}`,
          };
        case 'ghost':
          return {
            backgroundColor: 'transparent',
            color: theme.colors.secondary[700],
            border: '1px solid transparent',
          };
        case 'danger':
          return {
            backgroundColor: theme.colors.error.main,
            color: theme.colors.error.contrastText,
            border: '1px solid transparent',
          };
        case 'primary':
        default:
          return {
            backgroundColor: theme.colors.primary[600],
            color: theme.colors.neutral.white,
            border: '1px solid transparent',
          };
      }
    };

    const getSizeStyles = (): React.CSSProperties => {
      switch (size) {
        case 'sm':
          return {
            padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
            fontSize: theme.typography.fontSize.sm,
            height: '32px',
          };
        case 'lg':
          return {
            padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
            fontSize: theme.typography.fontSize.lg,
            height: '48px',
          };
        case 'md':
        default:
          return {
            padding: `${theme.spacing.xs} ${theme.spacing.md}`,
            fontSize: theme.typography.fontSize.md,
            height: '40px',
          };
      }
    };

    const baseStyles: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.xs,
      fontFamily: theme.typography.fontFamily.sans,
      fontWeight: theme.typography.fontWeight.medium,
      borderRadius: theme.borderRadius.md,
      cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
      opacity: disabled || isLoading ? 0.6 : 1,
      transition: 'all 0.2s ease-in-out',
      outline: 'none',
      width: fullWidth ? '100%' : 'auto',
      boxShadow: variant === 'primary' ? theme.shadows.sm : 'none',
      boxSizing: 'border-box',
      ...getVariantStyles(),
      ...getSizeStyles(),
      ...style,
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cx('ifra-button', `ifra-button--${variant}`, `ifra-button--${size}`, className)}
        style={baseStyles}
        {...props}
      >
        {isLoading ? (
          <span
            data-testid="loading-spinner"
            style={{
              display: 'inline-block',
              width: '1em',
              height: '1em',
              border: '2px solid currentColor',
              borderRightColor: 'transparent',
              borderRadius: '50%',
              animation: 'ifra-spin 0.75s linear infinite',
            }}
          />
        ) : (
          <>
            {leftIcon && <span className="ifra-button__icon-left">{leftIcon}</span>}
            <span>{children}</span>
            {rightIcon && <span className="ifra-button__icon-right">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
