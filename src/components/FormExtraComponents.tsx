import React, { TextareaHTMLAttributes, SelectHTMLAttributes, InputHTMLAttributes, useState } from 'react';
import { theme } from '../theme';
import { cx } from '../utils';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea: React.FC<TextareaProps> = ({ error, className, style, ...props }) => (
  <textarea
    className={cx('ifra-textarea', className)}
    style={{
      width: '100%',
      minHeight: '80px',
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      border: `1px solid ${error ? theme.colors.error.main : theme.colors.neutral.gray300}`,
      fontFamily: theme.typography.fontFamily.sans,
      fontSize: theme.typography.fontSize.sm,
      outline: 'none',
      boxSizing: 'border-box',
      resize: 'vertical',
      ...style,
    }}
    {...props}
  />
);

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: SelectOption[];
}

export const Select: React.FC<SelectProps> = ({ options, className, style, ...props }) => (
  <select
    className={cx('ifra-select', className)}
    style={{
      width: '100%',
      padding: `${theme.spacing.xs} ${theme.spacing.md}`,
      height: '40px',
      borderRadius: theme.borderRadius.md,
      border: `1px solid ${theme.colors.neutral.gray300}`,
      backgroundColor: theme.colors.neutral.white,
      fontFamily: theme.typography.fontFamily.sans,
      fontSize: theme.typography.fontSize.md,
      outline: 'none',
      cursor: 'pointer',
      boxSizing: 'border-box',
      ...style,
    }}
    {...props}
  >
    {options.map((opt) => (
      <option key={opt.value} value={opt.value}>
        {opt.label}
      </option>
    ))}
  </select>
);

export const Slider: React.FC<InputHTMLAttributes<HTMLInputElement>> = ({ value, onChange, min = 0, max = 100, style, ...props }) => (
  <input
    type="range"
    min={min}
    max={max}
    value={value}
    onChange={onChange}
    style={{
      width: '100%',
      accentColor: theme.colors.primary[600],
      cursor: 'pointer',
      ...style,
    }}
    {...props}
  />
);

export const NumberInput: React.FC<InputHTMLAttributes<HTMLInputElement>> = ({ value, onChange, style, ...props }) => (
  <input
    type="number"
    value={value}
    onChange={onChange}
    style={{
      width: '100%',
      height: '40px',
      padding: `0 ${theme.spacing.md}`,
      borderRadius: theme.borderRadius.md,
      border: `1px solid ${theme.colors.neutral.gray300}`,
      fontFamily: theme.typography.fontFamily.sans,
      fontSize: theme.typography.fontSize.md,
      outline: 'none',
      boxSizing: 'border-box',
      ...style,
    }}
    {...props}
  />
);

export const FileUpload: React.FC<{ onFileSelect?: (file: File) => void }> = ({ onFileSelect }) => {
  const [fileName, setFileName] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFileName(file.name);
      if (onFileSelect) onFileSelect(file);
    }
  };

  return (
    <div
      style={{
        border: `2px dashed ${theme.colors.neutral.gray300}`,
        borderRadius: theme.borderRadius.lg,
        padding: '1.5rem',
        textAlign: 'center',
        backgroundColor: theme.colors.neutral.gray100,
        cursor: 'pointer',
        position: 'relative',
      }}
    >
      <input
        type="file"
        onChange={handleChange}
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          opacity: 0,
          cursor: 'pointer',
        }}
      />
      <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>📁</div>
      <div style={{ fontSize: '0.875rem', fontWeight: 600, color: theme.colors.neutral.gray800 }}>
        {fileName ? fileName : 'Click or Drag & Drop file to upload'}
      </div>
      <div style={{ fontSize: '0.75rem', color: theme.colors.neutral.gray500, marginTop: '2px' }}>
        PNG, JPG, PDF up to 10MB
      </div>
    </div>
  );
};

export const ColorPicker: React.FC<{ value?: string; onChange?: (val: string) => void }> = ({ value = '#6366f1', onChange }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
    <input
      type="color"
      value={value}
      onChange={(e) => onChange && onChange(e.target.value)}
      style={{
        width: '36px',
        height: '36px',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
      }}
    />
    <span style={{ fontFamily: 'monospace', fontSize: '0.85rem', fontWeight: 600 }}>{value}</span>
  </div>
);
