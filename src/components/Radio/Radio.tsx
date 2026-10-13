import React, { InputHTMLAttributes, forwardRef } from 'react';
import { theme } from '../../theme';
import { cx } from '../../utils';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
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
    const outerCircleStyles: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '18px',
      height: '18px',
      borderRadius: '50%',
      border: `1.5px solid ${checked ? theme.colors.primary[600] : theme.colors.neutral.gray400}`,
      backgroundColor: theme.colors.neutral.white,
      transition: 'all 0.15s ease',
      boxSizing: 'border-box',
    };

    const innerDotStyles: React.CSSProperties = {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: theme.colors.primary[600],
      display: checked ? 'block' : 'none',
    };

    return (
      <label
        className={cx('ifra-radio-label', className)}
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
        <span style={outerCircleStyles}>
          <input
            ref={ref}
            type="radio"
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
          <span style={innerDotStyles} />
        </span>
        {label && <span>{label}</span>}
      </label>
    );
  }
);

Radio.displayName = 'Radio';
