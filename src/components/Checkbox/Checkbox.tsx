import React, { InputHTMLAttributes, forwardRef } from 'react';
import { theme } from '../../theme';
import { cx } from '../../utils';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      checked = false,
      disabled = false,
      label,
      onChange,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const boxStyles: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '18px',
      height: '18px',
      borderRadius: theme.borderRadius.sm,
      border: `1.5px solid ${checked ? theme.colors.primary[600] : theme.colors.neutral.gray400}`,
      backgroundColor: checked ? theme.colors.primary[600] : theme.colors.neutral.white,
      transition: 'all 0.15s ease',
      color: theme.colors.neutral.white,
      fontSize: '0.75rem',
      boxSizing: 'border-box',
    };

    return (
      <label
        className={cx('ifra-checkbox-label', className)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: theme.spacing.xs,
          cursor: disabled ? 'not-allowed' : 'pointer',
          fontFamily: theme.typography.fontFamily.sans,
          fontSize: theme.typography.fontSize.sm,
          color: theme.colors.neutral.gray800,
          userSelect: 'none',
          opacity: disabled ? 0.6 : 1,
          ...style,
        }}
      >
        <span style={boxStyles}>
          <input
            ref={ref}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            onChange={onChange}
            style={{
              opacity: 0,
              width: 0,
              height: 0,
              margin: 0,
              position: 'absolute',
            }}
            {...props}
          />
          {checked && '✓'}
        </span>
        {label && <span>{label}</span>}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
