import React, { useState, ReactNode } from 'react';
import { theme } from '../theme';

export const Chip: React.FC<{ label: string; onDelete?: () => void; icon?: ReactNode }> = ({ label, onDelete, icon }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.35rem',
      backgroundColor: '#e0e7ff',
      color: '#3730a3',
      padding: '4px 10px',
      borderRadius: '9999px',
      fontSize: '0.8rem',
      fontWeight: 500,
      fontFamily: theme.typography.fontFamily.sans,
    }}
  >
    {icon && <span>{icon}</span>}
    <span>{label}</span>
    {onDelete && (
      <span onClick={onDelete} style={{ cursor: 'pointer', opacity: 0.7, fontSize: '0.75rem', marginLeft: '2px' }}>✕</span>
    )}
  </span>
);

export const Tag: React.FC<{ children: ReactNode; color?: string; bg?: string }> = ({
  children,
  color = '#1e293b',
  bg = '#f1f5f9',
}) => (
  <span
    style={{
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: '4px',
      fontSize: '0.75rem',
      fontWeight: 600,
      backgroundColor: bg,
      color,
      fontFamily: theme.typography.fontFamily.sans,
    }}
  >
    {children}
  </span>
);

export const Stat: React.FC<{ label: string; value: string; change?: string; isPositive?: boolean }> = ({
  label,
  value,
  change,
  isPositive = true,
}) => (
  <div style={{ padding: '1rem', backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
    <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>{label}</div>
    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: '4px 0' }}>{value}</div>
    {change && (
      <div style={{ fontSize: '0.75rem', fontWeight: 600, color: isPositive ? '#16a34a' : '#dc2626' }}>
        {isPositive ? '↑' : '↓'} {change}
      </div>
    )}
  </div>
);

export const Accordion: React.FC<{ title: string; children: ReactNode }> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden', marginBottom: '0.5rem' }}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: '0.85rem 1rem',
          backgroundColor: '#f8fafc',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          fontWeight: 600,
          fontSize: '0.9rem',
        }}
      >
        <span>{title}</span>
        <span>{isOpen ? '▲' : '▼'}</span>
      </div>
      {isOpen && <div style={{ padding: '1rem', backgroundColor: '#ffffff', borderTop: '1px solid #e2e8f0', fontSize: '0.875rem' }}>{children}</div>}
    </div>
  );
};

export const EmptyState: React.FC<{ title?: string; description?: string; action?: ReactNode }> = ({
  title = 'No Data Available',
  description = 'There are no records to display at this moment.',
  action,
}) => (
  <div style={{ padding: '3rem 1.5rem', textAlign: 'center', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px border-dashed #cbd5e1' }}>
    <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📦</div>
    <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', fontWeight: 600 }}>{title}</h3>
    <p style={{ margin: '0 0 1rem', color: '#64748b', fontSize: '0.875rem' }}>{description}</p>
    {action}
  </div>
);
