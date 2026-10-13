import React, { forwardRef } from 'react';
import { theme } from '../../theme';
import { Input, InputProps } from '../Input';
import { generateId, cx } from '../../utils';

export interface TextFieldProps extends InputProps {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  required?: boolean;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      required = false,
      error,
      id: customId,
      className,
      style,
      ...inputProps
    },
    ref
  ) => {
    const inputId = customId || generateId('textfield');
    const isError = Boolean(error || errorMessage);

    const containerStyles: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing.xs,
      width: '100%',
      fontFamily: theme.typography.fontFamily.sans,
      boxSizing: 'border-box',
      ...style,
    };

    const labelStyles: React.CSSProperties = {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.medium,
      color: isError ? theme.colors.error.main : theme.colors.neutral.gray700,
    };

    const helperStyles: React.CSSProperties = {
      fontSize: theme.typography.fontSize.xs,
      color: isError ? theme.colors.error.main : theme.colors.neutral.gray500,
      marginTop: '2px',
    };

    return (
      <div className={cx('ifra-textfield', isError && 'ifra-textfield--error', className)} style={containerStyles}>
        {label && (
          <label htmlFor={inputId} style={labelStyles}>
            {label}
            {required && <span style={{ color: theme.colors.error.main, marginLeft: '2px' }}>*</span>}
          </label>
        )}
        <Input ref={ref} id={inputId} error={isError} {...inputProps} />
        {(errorMessage || helperText) && (
          <span className="ifra-textfield__helper" style={helperStyles}>
            {errorMessage || helperText}
          </span>
        )}
      </div>
    );
  }
);

TextField.displayName = 'TextField';
