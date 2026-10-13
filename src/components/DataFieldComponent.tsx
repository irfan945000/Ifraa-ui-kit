import React, { ReactNode } from 'react';

export interface DataFieldProps {
  label: string;
  value: ReactNode;
  hint?: string;
}

export const DataField: React.FC<DataFieldProps> = ({ label, value, hint }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '0.75rem' }}>
    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
      {label}
    </span>
    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#0f172a' }}>
      {value}
    </div>
    {hint && <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{hint}</span>}
  </div>
);
