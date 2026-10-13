import React, { useState, ReactNode } from 'react';
import { theme } from '../theme';
import { Button } from './Button';

export const Tooltip: React.FC<{ content: string; children: ReactNode }> = ({ content, children }) => {
  const [show, setShow] = useState(false);
  return (
    <div
      style={{ position: 'relative', display: 'inline-block' }}
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <div
          style={{
            position: 'absolute',
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginBottom: '6px',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '0.75rem',
            whiteSpace: 'nowrap',
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          }}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export const Drawer: React.FC<{ isOpen: boolean; onClose: () => void; children: ReactNode; title?: string }> = ({
  isOpen,
  onClose,
  children,
  title = 'Drawer Panel',
}) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 1200 }}>
      <div
        style={{
          position: 'absolute',
          top: 0, right: 0, bottom: 0,
          width: '360px',
          backgroundColor: '#ffffff',
          boxShadow: '-4px 0 25px rgba(0,0,0,0.15)',
          display: 'flex',
          flexDirection: 'column',
          padding: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600 }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>{children}</div>
      </div>
    </div>
  );
};

export const Popover: React.FC<{ trigger: ReactNode; content: ReactNode }> = ({ trigger, content }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer' }}>{trigger}</div>
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '8px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            padding: '1rem',
            boxShadow: theme.shadows.xl,
            border: '1px solid #e2e8f0',
            zIndex: 900,
            width: '240px',
          }}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export const ConfirmDialog: React.FC<{
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}> = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1500 }}>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '1.5rem', width: '380px', boxShadow: theme.shadows.xl }}>
        <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.1rem' }}>{title}</h3>
        <p style={{ margin: '0 0 1.5rem', color: '#64748b', fontSize: '0.9rem' }}>{message}</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <Button variant="ghost" size="sm" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" size="sm" onClick={onConfirm}>Confirm Action</Button>
        </div>
      </div>
    </div>
  );
};
