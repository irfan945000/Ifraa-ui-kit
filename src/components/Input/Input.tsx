import React, { InputHTMLAttributes, forwardRef, ReactNode } from 'react';
import { theme } from '../../theme';
import { ComponentSize } from '../../types';
import { cx } from '../../utils';

export type InputVariant = 'outlined' | 'filled' | 'standard';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: InputVariant;
  inputSize?: ComponentSize;
  error?: boolean;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = 'outlined',
      inputSize = 'md',
      error = false,
      startAdornment,
      endAdornment,
      fullWidth = true,
      disabled,
      className,
      style,
      type = 'text',
      ...props
    },
    ref
  ) => {
    const getSizeStyles = (): React.CSSProperties => {
      switch (inputSize) {
        case 'sm':
          return {
            padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
            fontSize: theme.typography.fontSize.sm,
            height: '34px',
          };
        case 'lg':
          return {
            padding: `${theme.spacing.sm} ${theme.spacing.md}`,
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

    const getVariantStyles = (): React.CSSProperties => {
      const borderColor = error
        ? theme.colors.error.main
        : theme.colors.neutral.gray300;

      switch (variant) {
        case 'filled':
          return {
            backgroundColor: theme.colors.neutral.gray100,
            border: `1px solid ${error ? theme.colors.error.main : 'transparent'}`,
            borderRadius: theme.borderRadius.md,
          };
        case 'standard':
          return {
            backgroundColor: 'transparent',
            border: 'none',
            borderBottom: `2px solid ${borderColor}`,
            borderRadius: '0px',
          };
        case 'outlined':
        default:
          return {
            backgroundColor: theme.colors.neutral.white,
            border: `1px solid ${borderColor}`,
            borderRadius: theme.borderRadius.md,
          };
      }
    };

    const containerStyles: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      width: fullWidth ? '100%' : 'auto',
      position: 'relative',
      fontFamily: theme.typography.fontFamily.sans,
      boxSizing: 'border-box',
      transition: 'border-color 0.2s, box-shadow 0.2s',
      opacity: disabled ? 0.6 : 1,
      ...getVariantStyles(),
      ...style,
    };

    const inputStyles: React.CSSProperties = {
      flex: 1,
      width: '100%',
      border: 'none',
      outline: 'none',
      background: 'transparent',
      color: theme.colors.neutral.gray900,
      fontFamily: theme.typography.fontFamily.sans,
      boxSizing: 'border-box',
      ...getSizeStyles(),
    };

    return (
      <div
        className={cx(
          'ifra-input-container',
          `ifra-input-container--${variant}`,
          `ifra-input-container--${inputSize}`,
          error && 'ifra-input-container--error',
          disabled && 'ifra-input-container--disabled',
          className
        )}
        style={containerStyles}
      >
        {startAdornment && (
          <span
            className="ifra-input__adornment-start"
            style={{ paddingLeft: theme.spacing.sm, display: 'flex', alignItems: 'center' }}
          >
            {startAdornment}
          </span>
        )}
        <input ref={ref} type={type} disabled={disabled} style={inputStyles} {...props} />
        {endAdornment && (
          <span
            className="ifra-input__adornment-end"
            style={{ paddingRight: theme.spacing.sm, display: 'flex', alignItems: 'center' }}
          >
            {endAdornment}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
