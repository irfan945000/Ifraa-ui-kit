import React, { ReactNode } from 'react';

export const FormPageHeader: React.FC<{ title: string; description?: string; onBack?: () => void }> = ({ title, description, onBack }) => (
  <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid #e2e8f0' }}>
    {onBack && (
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#2563eb', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', marginBottom: '0.25rem' }}>
        ← Back to List
      </button>
    )}
    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0, color: '#0f172a' }}>{title}</h2>
    {description && <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.875rem' }}>{description}</p>}
  </div>
);

export const ProjectSwitcher: React.FC<{ projects: string[]; active: string; onSelect: (p: string) => void }> = ({ projects, active, onSelect }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#0f172a', color: '#fff', padding: '0.4rem 0.85rem', borderRadius: '8px', fontSize: '0.85rem' }}>
    <span>📁</span>
    <select
      value={active}
      onChange={(e) => onSelect(e.target.value)}
      style={{ background: 'none', border: 'none', color: '#fff', fontWeight: 600, outline: 'none', cursor: 'pointer' }}
    >
      {projects.map((p) => (
        <option key={p} value={p} style={{ color: '#0f172a' }}>{p}</option>
      ))}
    </select>
  </div>
);

export const RegionSelector: React.FC<{ regions: string[]; active: string; onSelect: (r: string) => void }> = ({ regions, active, onSelect }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#f1f5f9', padding: '3px 8px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600 }}>
    <span>🌎</span>
    <select value={active} onChange={(e) => onSelect(e.target.value)} style={{ background: 'none', border: 'none', fontWeight: 600, outline: 'none', cursor: 'pointer' }}>
      {regions.map((r) => (
        <option key={r} value={r}>{r}</option>
      ))}
    </select>
  </div>
);

export const FormSummaryPanel: React.FC<{ items: { label: string; value: string }[] }> = ({ items }) => (
  <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
    <h4 style={{ margin: '0 0 0.75rem', fontSize: '0.85rem', textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.05em' }}>Configuration Summary</h4>
    {items.map((it, idx) => (
      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
        <span style={{ color: '#64748b' }}>{it.label}</span>
        <span style={{ fontWeight: 600, color: '#0f172a' }}>{it.value}</span>
      </div>
    ))}
  </div>
);

export const Space: React.FC<{ size?: 'sm' | 'md' | 'lg'; direction?: 'horizontal' | 'vertical'; children: ReactNode }> = ({
  size = 'md', direction = 'horizontal', children,
}) => {
  const getGap = () => {
    switch (size) {
      case 'sm': return '8px';
      case 'lg': return '24px';
      case 'md': default: return '16px';
    }
  };
  return (
    <div style={{ display: 'flex', flexDirection: direction === 'vertical' ? 'column' : 'row', gap: getGap() }}>
      {children}
    </div>
  );
};
