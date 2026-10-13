import React, { HTMLAttributes } from 'react';
import { theme } from '../../theme';
import { cx } from '../../utils';

export interface TabItem {
  id: string;
  label: string;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  variant?: 'underline' | 'pills';
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  variant = 'underline',
  className,
  style,
  ...props
}) => {
  const containerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: variant === 'pills' ? theme.spacing.xs : '0px',
    borderBottom: variant === 'underline' ? `1px solid ${theme.colors.neutral.gray200}` : 'none',
    fontFamily: theme.typography.fontFamily.sans,
    ...style,
  };

  return (
    <div className={cx('ifra-tabs', `ifra-tabs--${variant}`, className)} style={containerStyles} {...props}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        
        const buttonStyles: React.CSSProperties = {
          background: variant === 'pills' && isActive ? theme.colors.primary[600] : 'none',
          color:
            variant === 'pills'
              ? isActive
                ? theme.colors.neutral.white
                : theme.colors.neutral.gray600
              : isActive
              ? theme.colors.primary[600]
              : theme.colors.neutral.gray600,
          border: 'none',
          borderBottom: variant === 'underline' && isActive ? `2px solid ${theme.colors.primary[600]}` : 'none',
          padding: `${theme.spacing.xs} ${theme.spacing.md}`,
          borderRadius: variant === 'pills' ? theme.borderRadius.md : '0px',
          fontWeight: isActive ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.medium,
          fontSize: theme.typography.fontSize.sm,
          cursor: 'pointer',
          transition: 'all 0.15s ease',
          outline: 'none',
        };

        return (
          <button
            key={tab.id}
            type="button"
            style={buttonStyles}
            onClick={() => onTabChange(tab.id)}
            role="tab"
            aria-selected={isActive}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
