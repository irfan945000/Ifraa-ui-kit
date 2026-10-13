import React from 'react';

export const PageBreadcrumb: React.FC<{ items: { label: string; href?: string }[] }> = ({ items }) => (
  <nav style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
    {items.map((item, idx) => (
      <React.Fragment key={idx}>
        {idx > 0 && <span style={{ color: '#cbd5e1' }}>/</span>}
        {item.href ? (
          <a href={item.href} style={{ color: '#4f46e5', textDecoration: 'none', fontWeight: 500 }}>{item.label}</a>
        ) : (
          <span style={{ color: '#475569', fontWeight: 600 }}>{item.label}</span>
        )}
      </React.Fragment>
    ))}
  </nav>
);

export const Steps: React.FC<{ items: { title: string; description?: string }[]; active: number }> = ({ items, active }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', position: 'relative' }}>
    {items.map((it, idx) => {
      const isDone = idx < active;
      const isCurrent = idx === active;
      return (
        <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, textAlign: 'center' }}>
          <div
            style={{
              width: '32px', height: '32px', borderRadius: '50%',
              backgroundColor: isDone || isCurrent ? '#4f46e5' : '#e2e8f0',
              color: isDone || isCurrent ? '#ffffff' : '#64748b',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 600, fontSize: '0.85rem', marginBottom: '4px',
            }}
          >
            {isDone ? '✓' : idx + 1}
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: isCurrent ? 600 : 400, color: isCurrent ? '#0f172a' : '#64748b' }}>{it.title}</div>
        </div>
      );
    })}
  </div>
);
