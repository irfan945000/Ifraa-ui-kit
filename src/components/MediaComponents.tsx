import React, { ImgHTMLAttributes, useState } from 'react';
import { theme } from '../theme';

export const Image: React.FC<ImgHTMLAttributes<HTMLImageElement> & { aspectRatio?: string }> = ({
  src,
  alt,
  style,
  ...props
}) => (
  <img
    src={src}
    alt={alt || 'image'}
    style={{
      maxWidth: '100%',
      height: 'auto',
      borderRadius: theme.borderRadius.md,
      objectFit: 'cover',
      ...style,
    }}
    {...props}
  />
);

export const Icon: React.FC<{ name: string; size?: number; color?: string }> = ({
  name,
  size = 20,
  color = 'currentColor',
}) => {
  const getIconGlyph = () => {
    switch (name) {
      case 'user': return '👤';
      case 'settings': return '⚙️';
      case 'search': return '🔍';
      case 'bell': return '🔔';
      case 'star': return '⭐';
      case 'check': return '✓';
      case 'lock': return '🔒';
      default: return '📦';
    }
  };
  return <span style={{ fontSize: `${size}px`, color, display: 'inline-flex', alignItems: 'center' }}>{getIconGlyph()}</span>;
};

export const Carousel: React.FC<{ items: string[] }> = ({ items }) => {
  const [current, setCurrent] = useState(0);
  if (!items || items.length === 0) return null;

  return (
    <div style={{ position: 'relative', width: '100%', borderRadius: '12px', overflow: 'hidden' }}>
      <img src={items[current]} alt={`slide-${current}`} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
      <button
        onClick={() => setCurrent((current - 1 + items.length) % items.length)}
        style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}
      >
        ‹
      </button>
      <button
        onClick={() => setCurrent((current + 1) % items.length)}
        style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}
      >
        ›
      </button>
    </div>
  );
};
