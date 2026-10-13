import React, { HTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';
import { theme } from '../theme';
import { cx } from '../utils';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export const Heading: React.FC<HeadingProps> = ({
  level = 2,
  children,
  className,
  style,
  ...props
}) => {
  const getFontSize = () => {
    switch (level) {
      case 1: return theme.typography.fontSize['4xl'];
      case 2: return theme.typography.fontSize['3xl'];
      case 3: return theme.typography.fontSize['2xl'];
      case 4: return theme.typography.fontSize.xl;
      case 5: return theme.typography.fontSize.lg;
      case 6: return theme.typography.fontSize.md;
    }
  };

  const Tag = `h${level}` as any;

  return (
    <Tag
      className={cx('ifra-heading', className)}
      style={{
        fontSize: getFontSize(),
        fontFamily: theme.typography.fontFamily.sans,
        fontWeight: theme.typography.fontWeight.semibold,
        color: theme.colors.neutral.gray900,
        margin: 0,
        ...style,
      }}
      {...props}
    >
      {children}
    </Tag>
  );
};

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  color?: string;
}

export const Text: React.FC<TextProps> = ({
  size = 'md',
  weight = 'regular',
  color = theme.colors.neutral.gray700,
  children,
  className,
  style,
  ...props
}) => (
  <p
    className={cx('ifra-text', className)}
    style={{
      fontSize: theme.typography.fontSize[size],
      fontWeight: theme.typography.fontWeight[weight],
      fontFamily: theme.typography.fontFamily.sans,
      color,
      margin: 0,
      lineHeight: theme.typography.lineHeight.normal,
      ...style,
    }}
    {...props}
  >
    {children}
  </p>
);

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  external?: boolean;
}

export const Link: React.FC<LinkProps> = ({
  children,
  href,
  external = false,
  className,
  style,
  ...props
}) => (
  <a
    href={href}
    target={external ? '_blank' : undefined}
    rel={external ? 'noopener noreferrer' : undefined}
    className={cx('ifra-link', className)}
    style={{
      color: theme.colors.primary[600],
      textDecoration: 'none',
      fontWeight: theme.typography.fontWeight.medium,
      fontFamily: theme.typography.fontFamily.sans,
      transition: 'color 0.15s ease',
      cursor: 'pointer',
      ...style,
    }}
    {...props}
  >
    {children}
  </a>
);

export const Code: React.FC<HTMLAttributes<HTMLElement>> = ({ children, style, ...props }) => (
  <code
    style={{
      fontFamily: theme.typography.fontFamily.mono,
      fontSize: '0.85em',
      backgroundColor: theme.colors.neutral.gray200,
      color: theme.colors.primary[800],
      padding: '2px 6px',
      borderRadius: theme.borderRadius.sm,
      ...style,
    }}
    {...props}
  >
    {children}
  </code>
);

export const List: React.FC<{ items: ReactNode[]; ordered?: boolean }> = ({ items, ordered = false }) => {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag style={{ paddingLeft: '1.25rem', margin: '0.5rem 0', fontFamily: theme.typography.fontFamily.sans }}>
      {items.map((item, idx) => (
        <li key={idx} style={{ marginBottom: '0.25rem', color: theme.colors.neutral.gray700 }}>
          {item}
        </li>
      ))}
    </Tag>
  );
};

export const Label: React.FC<HTMLAttributes<HTMLLabelElement>> = ({ children, style, ...props }) => (
  <label
    style={{
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.neutral.gray700,
      fontFamily: theme.typography.fontFamily.sans,
      display: 'inline-block',
      marginBottom: '4px',
      ...style,
    }}
    {...props}
  >
    {children}
  </label>
);
