import React, { useState } from 'react';
import { theme } from '../theme';

export interface CodeBlockProps {
  code: string;
  language?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'tsx' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      style={{
        position: 'relative',
        backgroundColor: '#0f172a',
        color: '#e2e8f0',
        borderRadius: theme.borderRadius.lg,
        overflow: 'hidden',
        fontFamily: theme.typography.fontFamily.mono,
        fontSize: '0.875rem',
        border: '1px solid #1e293b',
        boxShadow: theme.shadows.md,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.5rem 1rem',
          backgroundColor: '#1e293b',
          borderBottom: '1px solid #334155',
          fontSize: '0.75rem',
          color: '#94a3b8',
        }}
      >
        <span>{language.toUpperCase()}</span>
        <button
          onClick={handleCopy}
          style={{
            background: 'none',
            border: '1px solid #475569',
            borderRadius: '4px',
            color: copied ? '#4ade80' : '#cbd5e1',
            padding: '2px 8px',
            fontSize: '0.75rem',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
          }}
        >
          {copied ? '✓ Copied' : '📋 Copy Code'}
        </button>
      </div>
      <pre
        style={{
          margin: 0,
          padding: '1.25rem',
          overflowX: 'auto',
          lineHeight: 1.6,
          fontFamily: 'inherit',
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
};
