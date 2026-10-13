import React, { useState, ReactNode } from 'react';
import { theme } from '../theme';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => (
  <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: theme.typography.fontFamily.sans, fontSize: '0.85rem' }}>
    {items.map((item, idx) => (
      <React.Fragment key={idx}>
        {idx > 0 && <span style={{ color: '#94a3b8' }}>/</span>}
        {item.href ? (
          <a href={item.href} style={{ color: theme.colors.primary[600], textDecoration: 'none', fontWeight: 500 }}>
            {item.label}
          </a>
        ) : (
          <span style={{ color: '#475569', fontWeight: 600 }}>{item.label}</span>
        )}
      </React.Fragment>
    ))}
  </nav>
);

export const Dropdown: React.FC<{ trigger: ReactNode; items: { label: string; onClick?: () => void }[] }> = ({ trigger, items }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer' }}>
        {trigger}
      </div>
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            marginTop: '4px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            boxShadow: theme.shadows.lg,
            border: '1px solid #e2e8f0',
            minWidth: '160px',
            zIndex: 500,
            overflow: 'hidden',
          }}
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                if (item.onClick) item.onClick();
                setIsOpen(false);
              }}
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.85rem',
                color: '#334155',
                cursor: 'pointer',
                transition: 'background-color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f1f5f9')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const Stepper: React.FC<{ steps: string[]; currentStep: number }> = ({ steps, currentStep }) => (
  <div style={{ display: 'flex', alignItems: 'center', width: '100%', gap: '0.5rem' }}>
    {steps.map((step, idx) => {
      const isComplete = idx < currentStep;
      const isCurrent = idx === currentStep;
      return (
        <React.Fragment key={idx}>
          {idx > 0 && <div style={{ flex: 1, height: '2px', backgroundColor: isComplete ? theme.colors.primary[600] : '#e2e8f0' }} />}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div
              style={{
                width: '28px', height: '28px', borderRadius: '50%',
                backgroundColor: isComplete || isCurrent ? theme.colors.primary[600] : '#e2e8f0',
                color: isComplete || isCurrent ? '#ffffff' : '#64748b',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.8rem', fontWeight: 600,
              }}
            >
              {isComplete ? '✓' : idx + 1}
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: isCurrent ? 600 : 400, color: isCurrent ? '#0f172a' : '#64748b' }}>
              {step}
            </span>
          </div>
        </React.Fragment>
      );
    })}
  </div>
);
