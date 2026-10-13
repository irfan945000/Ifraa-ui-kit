import React, { useState } from 'react';
import { Button } from './Button';

export const ThemeCustomizer: React.FC = () => {
  const [primaryColor] = useState('#6366f1');
  const [mode, setMode] = useState<'light' | 'dark'>('light');

  return (
    <div style={{ padding: '1.5rem', backgroundColor: mode === 'dark' ? '#0f172a' : '#ffffff', color: mode === 'dark' ? '#f8fafc' : '#0f172a', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
      <h3 style={{ margin: '0 0 1rem', fontSize: '1.1rem' }}>🎨 Theme Customizer</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
        <Button size="sm" variant={mode === 'light' ? 'primary' : 'outline'} onClick={() => setMode('light')}>☀️ Light Theme</Button>
        <Button size="sm" variant={mode === 'dark' ? 'primary' : 'outline'} onClick={() => setMode('dark')}>🌙 Dark Theme</Button>
      </div>
      <div style={{ fontSize: '0.85rem' }}>
        Selected Brand Accent: <span style={{ fontWeight: 600, color: primaryColor }}>{primaryColor}</span>
      </div>
    </div>
  );
};
