import React from 'react';
import { theme } from '../theme';
import { Badge } from './Badge';
import { Button } from './Button';
import { Input } from './Input';

export interface DataGridColumn {
  key: string;
  title: string;
}

export const DataGrid: React.FC<{ columns: DataGridColumn[]; data: any[] }> = ({ columns, data }) => (
  <div style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns.length}, 1fr)`, backgroundColor: '#f8fafc', padding: '0.75rem 1rem', fontWeight: 600, fontSize: '0.8rem', borderBottom: '1px solid #e2e8f0', color: '#475569' }}>
      {columns.map((col) => (
        <div key={col.key}>{col.title}</div>
      ))}
    </div>
    {data.map((row, idx) => (
      <div key={idx} style={{ display: 'grid', gridTemplateColumns: `repeat(${columns.length}, 1fr)`, padding: '0.75rem 1rem', fontSize: '0.85rem', borderBottom: idx < data.length - 1 ? '1px solid #f1f5f9' : 'none', color: '#1e293b' }}>
        {columns.map((col) => (
          <div key={col.key}>{row[col.key]}</div>
        ))}
      </div>
    ))}
  </div>
);

export const FilterBar: React.FC<{ onSearch?: (q: string) => void }> = ({ onSearch }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', backgroundColor: '#ffffff', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
    <div style={{ width: '260px' }}>
      <Input placeholder="Filter resources..." onChange={(e) => onSearch && onSearch(e.target.value)} startAdornment={<span>🔍</span>} />
    </div>
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Button size="sm" variant="outline">Status: All ▾</Button>
      <Button size="sm" variant="outline">Region: US-East ▾</Button>
    </div>
  </div>
);

export const JSONViewer: React.FC<{ data: object }> = ({ data }) => (
  <pre style={{ backgroundColor: '#0f172a', color: '#38bdf8', padding: '1rem', borderRadius: '8px', fontSize: '0.8rem', fontFamily: 'monospace', overflowX: 'auto' }}>
    {JSON.stringify(data, null, 2)}
  </pre>
);

export const StatusBadge: React.FC<{ status: 'running' | 'stopped' | 'failed' | 'pending' }> = ({ status }) => {
  const getVariant = () => {
    switch (status) {
      case 'running': return 'success';
      case 'stopped': return 'neutral';
      case 'failed': return 'error';
      case 'pending': return 'warning';
    }
  };
  return <Badge variant={getVariant()}>{status.toUpperCase()}</Badge>;
};

export const CommandPalette: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', paddingTop: '100px', zIndex: 3000 }}>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', width: '540px', maxHeight: '360px', boxShadow: theme.shadows.xl, overflow: 'hidden' }}>
        <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Input placeholder="Type a command or search..." autoFocus startAdornment={<span>⚡</span>} />
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', marginLeft: '0.5rem' }}>✕</button>
        </div>
        <div style={{ padding: '0.5rem', fontSize: '0.85rem' }}>
          <div style={{ padding: '0.5rem 0.75rem', borderRadius: '6px', cursor: 'pointer', backgroundColor: '#e0e7ff', color: '#3730a3', fontWeight: 600 }}>
            🚀 Deploy to Production
          </div>
          <div style={{ padding: '0.5rem 0.75rem', borderRadius: '6px', cursor: 'pointer' }}>
            ⚙️ Open Project Settings
          </div>
          <div style={{ padding: '0.5rem 0.75rem', borderRadius: '6px', cursor: 'pointer' }}>
            👥 Manage Workspace Team
          </div>
        </div>
      </div>
    </div>
  );
};
