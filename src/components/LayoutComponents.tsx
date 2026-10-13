import React, { HTMLAttributes, CSSProperties, ReactNode } from 'react';
import { theme } from '../theme';
import { cx } from '../utils';

export interface BoxProps extends HTMLAttributes<HTMLDivElement> {
  padding?: string;
  margin?: string;
  bg?: string;
  color?: string;
  borderRadius?: string;
}

export const Box: React.FC<BoxProps> = ({
  children,
  padding,
  margin,
  bg,
  color,
  borderRadius,
  className,
  style,
  ...props
}) => (
  <div
    className={cx('ifra-box', className)}
    style={{
      padding: padding || '0px',
      margin: margin || '0px',
      backgroundColor: bg || 'transparent',
      color: color || 'inherit',
      borderRadius: borderRadius || '0px',
      boxSizing: 'border-box',
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  maxWidth = 'lg',
  className,
  style,
  ...props
}) => {
  const getMaxWidth = () => {
    switch (maxWidth) {
      case 'sm': return '640px';
      case 'md': return '768px';
      case 'lg': return '1024px';
      case 'xl': return '1280px';
      case 'full': return '100%';
    }
  };

  return (
    <div
      className={cx('ifra-container', className)}
      style={{
        maxWidth: getMaxWidth(),
        margin: '0 auto',
        padding: `0 ${theme.spacing.md}`,
        width: '100%',
        boxSizing: 'border-box',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: 'row' | 'column';
  gap?: string;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
}

export const Stack: React.FC<StackProps> = ({
  children,
  direction = 'column',
  gap = theme.spacing.md,
  align = 'stretch',
  justify = 'flex-start',
  className,
  style,
  ...props
}) => (
  <div
    className={cx('ifra-stack', className)}
    style={{
      display: 'flex',
      flexDirection: direction,
      gap,
      alignItems: align,
      justifyContent: justify,
      boxSizing: 'border-box',
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  columns?: number | string;
  gap?: string;
}

export const Grid: React.FC<GridProps> = ({
  children,
  columns = 3,
  gap = theme.spacing.md,
  className,
  style,
  ...props
}) => (
  <div
    className={cx('ifra-grid', className)}
    style={{
      display: 'grid',
      gridTemplateColumns: typeof columns === 'number' ? `repeat(${columns}, 1fr)` : columns,
      gap,
      boxSizing: 'border-box',
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);

export interface FlexProps extends HTMLAttributes<HTMLDivElement> {
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: CSSProperties['flexWrap'];
  gap?: string;
}

export const Flex: React.FC<FlexProps> = ({
  children,
  align = 'center',
  justify = 'flex-start',
  wrap = 'nowrap',
  gap = theme.spacing.sm,
  className,
  style,
  ...props
}) => (
  <div
    className={cx('ifra-flex', className)}
    style={{
      display: 'flex',
      alignItems: align,
      justifyContent: justify,
      flexWrap: wrap,
      gap,
      boxSizing: 'border-box',
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);

export const Divider: React.FC<{ orientation?: 'horizontal' | 'vertical'; style?: CSSProperties }> = ({
  orientation = 'horizontal',
  style,
}) => (
  <div
    style={{
      backgroundColor: theme.colors.neutral.gray200,
      width: orientation === 'horizontal' ? '100%' : '1px',
      height: orientation === 'horizontal' ? '1px' : '100%',
      margin: orientation === 'horizontal' ? `${theme.spacing.sm} 0` : `0 ${theme.spacing.sm}`,
      ...style,
    }}
  />
);

export const Spacer: React.FC<{ size?: string }> = ({ size = theme.spacing.md }) => (
  <div style={{ width: size, height: size, flexShrink: 0 }} />
);

export const AspectRatio: React.FC<{ ratio?: number; children: ReactNode; style?: CSSProperties }> = ({
  ratio = 16 / 9,
  children,
  style,
}) => (
  <div
    style={{
      position: 'relative',
      width: '100%',
      paddingTop: `${(1 / ratio) * 100}%`,
      overflow: 'hidden',
      borderRadius: theme.borderRadius.md,
      ...style,
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    >
      {children}
    </div>
  </div>
);

export const Center: React.FC<HTMLAttributes<HTMLDivElement>> = ({ children, style, ...props }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%',
      ...style,
    }}
    {...props}
  >
    {children}
  </div>
);
