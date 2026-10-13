import React, { ReactNode, useState } from 'react';

export const ScrollArea: React.FC<{ children: ReactNode; maxHeight?: string }> = ({ children, maxHeight = '200px' }) => (
  <div style={{ maxHeight, overflowY: 'auto', paddingRight: '4px' }}>
    {children}
  </div>
);

export const VisuallyHidden: React.FC<{ children: ReactNode }> = ({ children }) => (
  <span style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>
    {children}
  </span>
);

export const Collapse: React.FC<{ isExpanded: boolean; children: ReactNode }> = ({ isExpanded, children }) => {
  if (!isExpanded) return null;
  return <div>{children}</div>;
};

export const Expand: React.FC<{ triggerLabel: string; children: ReactNode }> = ({ triggerLabel, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 600, cursor: 'pointer', padding: 0, fontSize: '0.85rem' }}
      >
        {isOpen ? '▲ Hide Details' : `▼ ${triggerLabel}`}
      </button>
      {isOpen && <div style={{ marginTop: '0.5rem' }}>{children}</div>}
    </div>
  );
};
