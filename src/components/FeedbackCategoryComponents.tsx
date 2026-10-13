import React, { ReactNode } from 'react';
import { Button } from './Button';

export const DangerConfirmDialog: React.FC<{ isOpen: boolean; title: string; message: string; onConfirm: () => void; onCancel: () => void }> = ({
  isOpen, title, message, onConfirm, onCancel,
}) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '1.5rem', width: '380px', borderTop: '4px solid #ef4444' }}>
        <h3 style={{ margin: '0 0 0.5rem', color: '#991b1b', fontSize: '1.1rem' }}>⚠️ {title}</h3>
        <p style={{ margin: '0 0 1.25rem', color: '#475569', fontSize: '0.875rem' }}>{message}</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <Button size="sm" variant="ghost" onClick={onCancel}>Cancel</Button>
          <Button size="sm" variant="danger" onClick={onConfirm}>Confirm Delete</Button>
        </div>
      </div>
    </div>
  );
};

export const PopConfirm: React.FC<{ title: string; onConfirm: () => void; children: ReactNode }> = ({ title, onConfirm, children }) => {
  const [show, setShow] = React.useState(false);
  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div onClick={() => setShow(!show)}>{children}</div>
      {show && (
        <div style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: '8px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.75rem', boxShadow: '0 10px 25px rgba(0,0,0,0.15)', zIndex: 1000, minWidth: '180px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem' }}>{title}</div>
          <div style={{ display: 'flex', gap: '0.25rem', justifyContent: 'flex-end' }}>
            <button onClick={() => setShow(false)} style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', border: '1px solid #cbd5e1', background: '#fff' }}>No</button>
            <button onClick={() => { onConfirm(); setShow(false); }} style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: '4px', border: 'none', background: '#ef4444', color: '#fff' }}>Yes</button>
          </div>
        </div>
      )}
    </div>
  );
};

export const LoadingScreen: React.FC<{ message?: string }> = ({ message = 'Initializing Cloud Workspace...' }) => (
  <div style={{ height: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
    <div style={{ width: '36px', height: '36px', border: '3px solid #6366f1', borderRightColor: 'transparent', borderRadius: '50%', animation: 'ifra-spin 0.75s linear infinite' }} />
    <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>{message}</div>
  </div>
);
