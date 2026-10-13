import React, { useState, ReactNode } from 'react';
import { theme } from '../theme';
import { Button } from './Button';

export const ActionButton: React.FC<{ label: string; onClick?: () => void; icon?: ReactNode }> = ({ label, onClick, icon }) => (
  <Button size="sm" variant="primary" onClick={onClick} leftIcon={icon}>
    {label}
  </Button>
);

export const ActionMenu: React.FC<{ actions: { label: string; onClick: () => void }[] }> = ({ actions }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <Button size="sm" variant="outline" onClick={() => setOpen(!open)}>Actions ▾</Button>
      {open && (
        <div style={{ position: 'absolute', right: 0, top: '100%', marginTop: '4px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '6px', boxShadow: theme.shadows.lg, zIndex: 100, minWidth: '140px' }}>
          {actions.map((act, idx) => (
            <div key={idx} onClick={() => { act.onClick(); setOpen(false); }} style={{ padding: '6px 12px', fontSize: '0.8rem', cursor: 'pointer', color: '#334155' }}>
              {act.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const SearchBar: React.FC<{ placeholder?: string; onSearch?: (val: string) => void }> = ({ placeholder = 'Search resources...', onSearch }) => (
  <div style={{ display: 'flex', alignItems: 'center', backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '0 8px', width: '100%', maxWidth: '320px', height: '36px' }}>
    <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>🔍</span>
    <input
      type="text"
      placeholder={placeholder}
      onChange={(e) => onSearch && onSearch(e.target.value)}
      style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%', padding: '0 8px', fontSize: '0.85rem' }}
    />
  </div>
);

export const LoadingButton: React.FC<{ isLoading: boolean; children: ReactNode; onClick?: () => void }> = ({ isLoading, children, onClick }) => (
  <Button variant="primary" isLoading={isLoading} onClick={onClick}>
    {children}
  </Button>
);

export const Count: React.FC<{ count: number; onChange?: (val: number) => void }> = ({ count, onChange }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #cbd5e1', borderRadius: '6px', overflow: 'hidden' }}>
    <button onClick={() => onChange && onChange(Math.max(0, count - 1))} style={{ border: 'none', background: '#f1f5f9', padding: '4px 10px', cursor: 'pointer' }}>-</button>
    <span style={{ padding: '4px 12px', fontSize: '0.85rem', fontWeight: 600 }}>{count}</span>
    <button onClick={() => onChange && onChange(count + 1)} style={{ border: 'none', background: '#f1f5f9', padding: '4px 10px', cursor: 'pointer' }}>+</button>
  </div>
);

export const MultiSelect: React.FC<{ options: string[]; selected: string[]; onChange: (sel: string[]) => void }> = ({ options, selected, onChange }) => {
  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((s) => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
      {options.map((opt) => {
        const isSel = selected.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            style={{
              border: `1px solid ${isSel ? '#4f46e5' : '#cbd5e1'}`,
              backgroundColor: isSel ? '#e0e7ff' : '#ffffff',
              color: isSel ? '#3730a3' : '#475569',
              padding: '4px 10px',
              borderRadius: '9999px',
              fontSize: '0.8rem',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            {isSel ? '✓ ' : ''}{opt}
          </button>
        );
      })}
    </div>
  );
};
