import React, { ReactNode, ButtonHTMLAttributes } from 'react';
import { Button, ButtonProps } from './Button';
import { theme } from '../theme';
import { cx } from '../utils';

export interface IconButtonProps extends ButtonProps {
  icon: ReactNode;
  'aria-label': string;
}

export const IconButton: React.FC<IconButtonProps> = ({ icon, style, ...props }) => (
  <Button
    style={{
      padding: '0px',
      width: props.size === 'sm' ? '32px' : props.size === 'lg' ? '48px' : '40px',
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style,
    }}
    {...props}
  >
    {icon}
  </Button>
);

export const ButtonGroup: React.FC<{ children: ReactNode; className?: string }> = ({ children, className }) => (
  <div
    className={cx('ifra-button-group', className)}
    style={{
      display: 'inline-flex',
      borderRadius: theme.borderRadius.md,
      overflow: 'hidden',
      boxShadow: theme.shadows.sm,
    }}
  >
    {children}
  </div>
);

export interface ToggleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({ selected = false, children, style, ...props }) => (
  <Button
    variant={selected ? 'primary' : 'outline'}
    style={{
      borderRadius: theme.borderRadius.md,
      ...style,
    }}
    {...props}
  >
    {children}
  </Button>
);

export const FloatingActionButton: React.FC<{ icon: ReactNode; onClick?: () => void; label?: string }> = ({
  icon,
  onClick,
  label,
}) => (
  <button
    type="button"
    onClick={onClick}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: theme.spacing.xs,
      padding: label ? '0 1.25rem' : '0',
      width: label ? 'auto' : '56px',
      height: '56px',
      borderRadius: '28px',
      backgroundColor: theme.colors.primary[600],
      color: '#ffffff',
      border: 'none',
      boxShadow: theme.shadows.xl,
      cursor: 'pointer',
      fontSize: '1.25rem',
      justifyContent: 'center',
      transition: 'transform 0.2s ease',
    }}
  >
    <span>{icon}</span>
    {label && <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{label}</span>}
  </button>
);
