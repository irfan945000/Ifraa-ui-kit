import React, { InputHTMLAttributes, forwardRef } from 'react';
import { theme } from '../../theme';
import { cx } from '../../utils';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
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
    const trackStyles: React.CSSProperties = {
      position: 'relative',
      display: 'inline-block',
      width: '44px',
      height: '24px',
      backgroundColor: checked ? theme.colors.primary[600] : theme.colors.neutral.gray300,
      borderRadius: '9999px',
      transition: 'background-color 0.2s ease',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
    };

    const handleStyles: React.CSSProperties = {
      position: 'absolute',
      top: '2px',
      left: checked ? '22px' : '2px',
      width: '20px',
      height: '20px',
      backgroundColor: theme.colors.neutral.white,
      borderRadius: '50%',
      transition: 'left 0.2s ease',
      boxShadow: theme.shadows.sm,
    };

    return (
      <label
        className={cx('ifra-switch-label', className)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: theme.spacing.sm,
          cursor: disabled ? 'not-allowed' : 'pointer',
          fontFamily: theme.typography.fontFamily.sans,
          fontSize: theme.typography.fontSize.md,
          userSelect: 'none',
          ...style,
        }}
      >
        <span style={trackStyles}>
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
          <span style={handleStyles} />
        </span>
        {label && <span>{label}</span>}
      </label>
    );
  }
);

Switch.displayName = 'Switch';
