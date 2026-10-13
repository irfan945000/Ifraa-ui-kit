import React, { HTMLAttributes, forwardRef } from 'react';
import { theme } from '../../theme';
import { cx } from '../../utils';

export type CardVariant = 'elevated' | 'outlined' | 'flat';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  hoverable?: boolean;
}

export const CardHeader: React.FC<HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <div
    className={cx('ifra-card__header', className)}
    style={{
      padding: `${theme.spacing.lg} ${theme.spacing.lg} ${theme.spacing.xs} ${theme.spacing.lg}`,
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing.xs,
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);

export const CardTitle: React.FC<HTMLAttributes<HTMLHeadingElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <h3
    className={cx('ifra-card__title', className)}
    style={{
      margin: 0,
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.neutral.gray900,
      fontFamily: theme.typography.fontFamily.sans,
      ...style,
    }}
    {...props}
  >
    {children}
  </h3>
);

export const CardDescription: React.FC<HTMLAttributes<HTMLParagraphElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <p
    className={cx('ifra-card__description', className)}
    style={{
      margin: 0,
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.neutral.gray500,
      fontFamily: theme.typography.fontFamily.sans,
      ...style,
    }}
    {...props}
  >
    {children}
  </p>
);

export const CardContent: React.FC<HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <div
    className={cx('ifra-card__content', className)}
    style={{
      padding: theme.spacing.lg,
      color: theme.colors.neutral.gray700,
      fontSize: theme.typography.fontSize.md,
      fontFamily: theme.typography.fontFamily.sans,
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);

export const CardFooter: React.FC<HTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  style,
  ...props
}) => (
  <div
    className={cx('ifra-card__footer', className)}
    style={{
      padding: `${theme.spacing.sm} ${theme.spacing.lg} ${theme.spacing.lg} ${theme.spacing.lg}`,
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.sm,
      borderTop: `1px solid ${theme.colors.neutral.gray100}`,
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      variant = 'elevated',
      hoverable = false,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const getVariantStyles = (): React.CSSProperties => {
      switch (variant) {
        case 'outlined':
          return {
            backgroundColor: theme.colors.neutral.white,
            border: `1px solid ${theme.colors.neutral.gray200}`,
            boxShadow: 'none',
          };
        case 'flat':
          return {
            backgroundColor: theme.colors.neutral.gray100,
            border: 'none',
            boxShadow: 'none',
          };
        case 'elevated':
        default:
          return {
            backgroundColor: theme.colors.neutral.white,
            border: `1px solid ${theme.colors.neutral.gray100}`,
            boxShadow: theme.shadows.md,
          };
      }
    };

    const cardStyles: React.CSSProperties = {
      borderRadius: theme.borderRadius.xl,
      overflow: 'hidden',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      fontFamily: theme.typography.fontFamily.sans,
      boxSizing: 'border-box',
      ...getVariantStyles(),
      ...(hoverable
        ? {
            cursor: 'pointer',
          }
        : {}),
      ...style,
    };

    return (
      <div
        ref={ref}
        className={cx(
          'ifra-card',
          `ifra-card--${variant}`,
          hoverable && 'ifra-card--hoverable',
          className
        )}
        style={cardStyles}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
