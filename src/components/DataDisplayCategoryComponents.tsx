import React, { ReactNode, useState } from 'react';
import { theme } from '../theme';
import { IfraLogo } from './IfraLogo';

export const AppLogo: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <IfraLogo size={size} showText={true} />
);

export const AvailabilityZone: React.FC<{ zone: string; status?: 'active' | 'degraded' }> = ({ zone, status = 'active' }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', backgroundColor: '#f1f5f9', borderRadius: '6px', fontSize: '0.8rem', fontFamily: 'monospace', fontWeight: 600, color: '#334155' }}>
    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: status === 'active' ? '#22c55e' : '#eab308' }} />
    {zone}
  </span>
);

export const CopyClipboard: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#0f172a', color: '#38bdf8', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', fontFamily: 'monospace' }}>
      <span>{text}</span>
      <button onClick={handleCopy} style={{ background: 'none', border: 'none', color: copied ? '#4ade80' : '#cbd5e1', cursor: 'pointer', fontSize: '0.75rem' }}>
        {copied ? '✓ Copied' : '📋'}
      </button>
    </div>
  );
};

export const CronDisplay: React.FC<{ expression: string; humanText?: string }> = ({ expression, humanText = 'At 12:00 AM, every day' }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#f8fafc', padding: '6px 12px', borderRadius: '6px', border: '1px solid #e2e8f0', fontSize: '0.8rem' }}>
    <span style={{ fontFamily: 'monospace', fontWeight: 600, color: '#6366f1' }}>{expression}</span>
    <span style={{ color: '#64748b' }}>({humanText})</span>
  </div>
);

export const DBIcon: React.FC<{ type: 'postgres' | 'mysql' | 'mongodb' | 'redis' }> = ({ type }) => {
  const getIcon = () => {
    switch (type) {
      case 'postgres': return '🐘';
      case 'mysql': return '🐬';
      case 'mongodb': return '🍃';
      case 'redis': return '⚡';
    }
  };
  return <span style={{ fontSize: '1.2rem' }}>{getIcon()}</span>;
};

export const DataChip: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: '#e0e7ff', color: '#3730a3', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600, overflow: 'hidden' }}>
    <span style={{ backgroundColor: '#c7d2fe', padding: '3px 8px' }}>{label}</span>
    <span style={{ padding: '3px 8px' }}>{value}</span>
  </div>
);

export const DataChipList: React.FC<{ items: { label: string; value: string }[] }> = ({ items }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
    {items.map((item, idx) => (
      <DataChip key={idx} label={item.label} value={item.value} />
    ))}
  </div>
);

export const DatabaseCard: React.FC<{ name: string; engine: string; status: string }> = ({ name, engine, status }) => (
  <div style={{ padding: '1rem', backgroundColor: '#ffffff', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: theme.shadows.sm }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{name}</span>
      <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '4px', backgroundColor: '#dcfce7', color: '#15803d', fontWeight: 600 }}>{status}</span>
    </div>
    <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>Engine: {engine}</div>
  </div>
);

export const DateDisplay: React.FC<{ date: string; format?: string }> = ({ date }) => (
  <span style={{ fontSize: '0.85rem', color: '#475569', fontFamily: theme.typography.fontFamily.sans }}>
    📅 {date}
  </span>
);

export const KeyValuePair: React.FC<{ label: string; value: ReactNode }> = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f1f5f9', fontSize: '0.85rem' }}>
    <span style={{ color: '#64748b', fontWeight: 500 }}>{label}</span>
    <span style={{ fontWeight: 600, color: '#0f172a' }}>{value}</span>
  </div>
);

export const KubernetesDistributionPlatformIcon: React.FC = () => (
  <span style={{ fontSize: '1.2rem', color: '#326ce5' }}>☸️</span>
);

export const LogsTerminal: React.FC<{ logs: string[] }> = ({ logs }) => (
  <div style={{ backgroundColor: '#0f172a', color: '#38bdf8', padding: '1rem', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.8rem', maxHeight: '160px', overflowY: 'auto' }}>
    {logs.map((log, idx) => (
      <div key={idx} style={{ marginBottom: '2px' }}>{log}</div>
    ))}
  </div>
);

export const MonitoringCard: React.FC<{ title: string; metric: string; status: 'ok' | 'alert' }> = ({ title, metric, status }) => (
  <div style={{ padding: '1rem', backgroundColor: '#ffffff', borderRadius: '8px', border: `1px solid ${status === 'ok' ? '#e2e8f0' : '#fee2e2'}` }}>
    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{title}</div>
    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: status === 'ok' ? '#0f172a' : '#ef4444', margin: '4px 0' }}>{metric}</div>
  </div>
);

export const NetworkCard: React.FC<{ vpc: string; cidr: string }> = ({ vpc, cidr }) => (
  <div style={{ padding: '0.85rem 1rem', backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div>
      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>🌐 {vpc}</div>
      <div style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'monospace' }}>{cidr}</div>
    </div>
    <span style={{ fontSize: '0.75rem', backgroundColor: '#e0e7ff', color: '#3730a3', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>VPC Connected</span>
  </div>
);

export const OSIcon: React.FC<{ os: 'ubuntu' | 'debian' | 'alpine' | 'rhel' }> = ({ os }) => {
  const getOSGlyph = () => {
    switch (os) {
      case 'ubuntu': return '🐧 Ubuntu';
      case 'debian': return '🌀 Debian';
      case 'alpine': return '🏔️ Alpine';
      case 'rhel': return '🎩 RHEL';
    }
  };
  return <span style={{ fontWeight: 600, fontSize: '0.85rem', color: '#334155' }}>{getOSGlyph()}</span>;
};

export const ResourceName: React.FC<{ name: string; type?: string }> = ({ name, type }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
    <span style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.9rem' }}>{name}</span>
    {type && <span style={{ fontSize: '0.7rem', color: '#64748b', backgroundColor: '#f1f5f9', padding: '1px 6px', borderRadius: '4px' }}>{type}</span>}
  </div>
);

export const StatusChip: React.FC<{ status: 'active' | 'pending' | 'failed' }> = ({ status }) => {
  const getStyle = () => {
    switch (status) {
      case 'active': return { bg: '#dcfce7', color: '#15803d' };
      case 'pending': return { bg: '#fef9c3', color: '#a16207' };
      case 'failed': return { bg: '#fee2e2', color: '#b91c1c' };
    }
  };
  const { bg, color } = getStyle();
  return <span style={{ padding: '2px 8px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600, backgroundColor: bg, color }}>{status.toUpperCase()}</span>;
};

export const UnitFilter: React.FC<{ units: string[]; selected: string; onSelect: (u: string) => void }> = ({ units, selected, onSelect }) => (
  <div style={{ display: 'inline-flex', gap: '4px', backgroundColor: '#f1f5f9', padding: '3px', borderRadius: '6px' }}>
    {units.map((u) => (
      <button
        key={u}
        onClick={() => onSelect(u)}
        style={{
          border: 'none',
          backgroundColor: selected === u ? '#ffffff' : 'transparent',
          color: selected === u ? '#0f172a' : '#64748b',
          fontWeight: selected === u ? 600 : 400,
          padding: '3px 8px',
          borderRadius: '4px',
          fontSize: '0.75rem',
          cursor: 'pointer',
          boxShadow: selected === u ? theme.shadows.sm : 'none',
        }}
      >
        {u}
      </button>
    ))}
  </div>
);
